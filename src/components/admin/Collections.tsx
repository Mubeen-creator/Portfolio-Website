import { useState, type ReactNode } from "react";
import { useContent, useSave, useDraft } from "@/lib/admin/useContent";
import type { Collection, RecordRow, Values } from "@/lib/admin/content";
import { usePortfolio } from "@/lib/admin/usePortfolio";
import { move } from "@/data/admin/preview";
import { services } from "@/data/services";
import { Panel, Modal, Order, Field, Check, Heading, Badge } from "./UI";
import { Controls, Entries, MediaField, Publication } from "./ContentFields";
import { Feedback, Loading } from "./Portfolio";

type Props<K extends Collection> = {
  section: K;
  title: string;
  singular: string;
  empty: Values[K];
  name: (f: Values[K]) => string;
  render: (f: Values[K], patch: (v: Partial<Values[K]>) => void) => ReactNode;
};
function Edit<K extends Collection>({
  config,
  row,
  close,
}: {
  config: Props<K>;
  row: RecordRow<K> | undefined;
  close: () => void;
}) {
  const form = useDraft(config.section, row, config.empty);
  return (
    <Modal
      title={(row ? "Edit " : "Add ") + config.singular}
      close={() => {
        if (form.discard()) close();
      }}
    >
      <fieldset
        className="stack min-w-0"
        disabled={form.busy}
        key={form.revision}
      >
        {config.render(form.fields, form.patch)}
        <Controls form={form} close={close} />
      </fieldset>
    </Modal>
  );
}
function CollectionList<K extends Collection>(config: Props<K>) {
  const { section, title, singular, name } = config;
  const query = useContent(section),
    write = useSave();
  const [editing, edit] = useState<RecordRow<K> | "new">(),
    [target, ask] = useState<RecordRow<K>>();
  const rows = query.data;
  if (!rows) return <Loading query={query} />;
  const close = () => edit(undefined);
  return (
    <Panel
      title={title}
      action={
        <button
          disabled={write.busy}
          className="act primary"
          onClick={() => edit("new")}
        >
          Add {singular}
        </button>
      }
    >
      {query.error && <Loading query={query} />}
      {!rows.length && (
        <p>
          No records yet. Add your first {singular} or run the optional content
          import.
        </p>
      )}
      <fieldset className="stack min-w-0" disabled={write.busy}>
        {rows.map((r, i) => {
          const f = r.fields;
          return (
            <div key={r.id} className="spread divider">
              <div className="min-w-0 break-words">
                <strong>{name(f)}</strong>
                {"description" in f && (
                  <p className="line-clamp-2">{f.description}</p>
                )}
                {"tool_group" in f && (
                  <p>
                    {f.tool_group} · {r.uses} projects
                  </p>
                )}
                {"is_current" in f && (
                  <p>
                    {f.role_title} {f.is_current ? " · Current" : ""}
                  </p>
                )}
                <Badge
                  on={"visible" in f ? f.visible : f.status === "published"}
                >
                  {"visible" in f
                    ? f.visible
                      ? "Visible"
                      : "Hidden"
                    : f.status}
                </Badge>
              </div>
              <div className="row">
                <button className="act" onClick={() => edit(r)}>
                  Edit
                </button>
                <Order
                  index={i}
                  total={rows.length}
                  move={(d) =>
                    void write.save({
                      action: "reorder",
                      section,
                      order: move(rows, i, d).map(({ id, updated_at }) => ({
                        id,
                        updated_at,
                      })),
                    })
                  }
                  remove={() => {
                    write.fail("");
                    ask(r);
                  }}
                />
              </div>
            </div>
          );
        })}
      </fieldset>
      {write.busy && <small role="status">Saving…</small>}
      {!target && <Feedback error={write.error} />}
      {editing && (
        <Edit
          config={config}
          row={editing === "new" ? undefined : editing}
          close={close}
        />
      )}
      {target && (
        <Modal
          title={"Delete " + name(target.fields) + "?"}
          close={() => {
            if (!write.busy) ask(undefined);
          }}
        >
          <div className="stack">
            {target.uses ? (
              <p>
                Assigned to {target.uses} projects. Remove those assignments
                before deleting this tool.
              </p>
            ) : (
              <p>
                This permanently deletes this {singular}. Media files are
                preserved.
              </p>
            )}
            <Feedback error={write.error} />
            <div className="row">
              <button
                disabled={write.busy}
                className="act"
                onClick={() => ask(undefined)}
              >
                Cancel
              </button>
              {!target.uses && (
                <button
                  className="act primary"
                  disabled={write.busy}
                  onClick={async () => {
                    if (
                      await write.save({
                        section,
                        action: "delete",
                        confirmed: true,
                        id: target.id,
                        expected: target.updated_at,
                      })
                    )
                      ask(undefined);
                  }}
                >
                  {write.busy ? "Deleting…" : "Delete permanently"}
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </Panel>
  );
}
function Categories({
  value,
  on,
}: {
  value: string[];
  on: (v: string[]) => void;
}) {
  const q = usePortfolio({ mode: "categories" });
  if (!q.data || q.error) return <Loading query={q} />;
  return (
    <>
      <h3>Portfolio categories</h3>
      <div className="row">
        {!q.data.categories.length && <small>No categories yet.</small>}
        {q.data.categories.map((c) => (
          <Check
            key={c.id}
            label={c.name}
            value={value.includes(c.id)}
            on={(v) =>
              on(v ? [...value, c.id] : value.filter((x) => x !== c.id))
            }
          />
        ))}
      </div>
    </>
  );
}
export function Services() {
  return (
    <>
      <Heading
        title="Services"
        sub="Edit services and their portfolio categories. Only published services appear publicly."
      />
      <CollectionList
        section="services"
        title="Services"
        singular="service"
        name={(f) => f.title}
        empty={{
          title: "",
          description: "",
          tagline: null,
          image_id: null,
          status: "draft",
          categories: [],
          capabilities: [],
          deliverables: [],
        }}
        render={(f, set) => (
          <>
            <Field
              label="Title"
              value={f.title}
              on={(title) => set({ title })}
            />
            <Field
              label="Tagline"
              value={f.tagline ?? ""}
              on={(tagline) => set({ tagline })}
            />
            <Field
              label="Description"
              type="area"
              value={f.description}
              on={(description) => set({ description })}
            />
            <Entries
              title="Capability"
              items={f.capabilities}
              on={(capabilities) => set({ capabilities })}
            />
            <Entries
              title="Deliverable"
              items={f.deliverables}
              on={(deliverables) => set({ deliverables })}
            />
            <MediaField
              label="Supporting image"
              value={f.image_id}
              on={(image_id) => set({ image_id })}
              fallback={services.find((x) => x.title === f.title)?.media ?? ""}
            />
            <Categories
              value={f.categories}
              on={(categories) => set({ categories })}
            />
            <Publication value={f.status} on={(status) => set({ status })} />
          </>
        )}
      />
    </>
  );
}
export function Experience() {
  return (
    <CollectionList
      section="experience"
      title="Professional experience"
      singular="experience"
      name={(f) => f.company}
      empty={{
        company: "",
        role_title: null,
        description: null,
        start_date: null,
        end_date: null,
        is_current: false,
        status: "draft",
      }}
      render={(f, set) => (
        <>
          <Field
            label="Company"
            value={f.company}
            on={(company) => set({ company })}
          />
          <Field
            label="Role title"
            value={f.role_title ?? ""}
            on={(role_title) => set({ role_title })}
          />
          <Field
            type="area"
            label="Description"
            value={f.description ?? ""}
            on={(description) => set({ description })}
          />
          <Field
            label="Start date"
            type="date"
            value={f.start_date ?? ""}
            on={(v) => set({ start_date: v || null })}
          />
          <Check
            label="Current position"
            value={f.is_current}
            on={(is_current) => set({ is_current, end_date: null })}
          />
          {!f.is_current && (
            <Field
              label="End date"
              type="date"
              value={f.end_date ?? ""}
              on={(v) => set({ end_date: v || null })}
            />
          )}
          <Publication value={f.status} on={(status) => set({ status })} />
        </>
      )}
    />
  );
}
export function Tools() {
  return (
    <CollectionList
      section="tools"
      title="Creative toolkit"
      singular="tool"
      name={(f) => f.name}
      empty={{ name: "", tool_group: null, visible: false, logo_id: null }}
      render={(f, set) => (
        <>
          <Field
            label="Tool name"
            value={f.name}
            on={(name) => set({ name })}
          />
          <label className="field">
            Tool group
            <input
              list="tool-groups"
              value={f.tool_group ?? ""}
              onChange={(e) => set({ tool_group: e.target.value })}
            />
          </label>
          <datalist id="tool-groups">
            {[
              "AI Video Generation",
              "AI Workflows",
              "Voice and Music",
              "Post-Production",
            ].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </datalist>
          <Check
            label="Visible"
            value={f.visible}
            on={(visible) => set({ visible })}
          />
          <MediaField
            label="Tool logo"
            value={f.logo_id}
            on={(logo_id) => set({ logo_id })}
          />
        </>
      )}
    />
  );
}
