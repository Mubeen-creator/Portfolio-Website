import { useState } from "react";
import { Link, useBlocker } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { move, slugify } from "@/data/admin/preview";
import type { Category } from "@/lib/admin/portfolio";
import { Field, Check, Heading, Panel, Modal, Order } from "./UI";
import { Feedback, Loading, ProjectPicker, Confirmation } from "./Portfolio";
import { usePortfolio, useWrite } from "@/lib/admin/usePortfolio";

export function Featured({ countOnly = false }: { countOnly?: boolean }) {
  const q = usePortfolio({ mode: "dashboard" }),
    w = useWrite();
  if (countOnly)
    return q.data?.stats && !q.error ? (
      <>{q.data.stats.featured} featured projects</>
    ) : null;
  return (
    <Panel title="Featured projects">
      <small>
        These selections save to Supabase. Public content remains static.
      </small>
      <fieldset disabled={w.busy}>
        <ProjectPicker
          render={(p) => (
            <Check
              label={p.title}
              value={p.featured}
              on={(featured) =>
                void w.run(
                  { op: "feature", id: p.id, featured },
                  "Featured status updated.",
                )
              }
            />
          )}
        />
      </fieldset>
      {w.busy && <small>Saving...</small>}
      <Feedback error={w.error} />
    </Panel>
  );
}
type Draft = Pick<Category, "id" | "name" | "slug" | "visible"> & {
  updated_at?: string;
};
function Edit({ item, close }: { item: Draft; close: () => void }) {
  const [c, set] = useState(item),
    [assign, change] = useState<Record<string, boolean>>({}),
    w = useWrite();
  const dirty = () => item !== c || Object.keys(assign).length > 0;
  useBlocker({
    shouldBlockFn: () =>
      w.busy || (dirty() && !window.confirm("Discard unsaved changes?")),
    enableBeforeUnload: dirty,
  });
  function cancel() {
    if (
      !w.busy &&
      ((item === c && !Object.keys(assign).length) ||
        window.confirm("Discard unsaved changes?"))
    )
      close();
  }
  async function save() {
    const keys = Object.keys(assign);
    if (
      await w.run(
        {
          op: "category",
          name: c.name,
          slug: c.slug,
          visible: c.visible,
          ...(c.updated_at ? { expected: c.updated_at } : {}),
          id: c.id || null,
          add: keys.filter((k) => assign[k]),
          remove: keys.filter((k) => !assign[k]),
        },
        c.id ? "Category updated." : "Category created.",
      )
    )
      close();
  }
  return (
    <Modal title={c.id ? "Edit category" : "Add category"} close={cancel}>
      <fieldset className="stack" disabled={w.busy}>
        <Field
          label="Category name"
          value={c.name}
          on={(name) =>
            set({
              ...c,
              name,
              slug:
                !c.id && c.slug === slugify(c.name) ? slugify(name) : c.slug,
            })
          }
        />
        <Field
          label="URL slug"
          value={c.slug}
          on={(slug) => set({ ...c, slug })}
        />
        <Check
          label="Visible"
          value={c.visible}
          on={(visible) => set({ ...c, visible })}
        />
        <h3>Project assignments</h3>
        <ProjectPicker
          render={(p) =>
            c.id && p.category === c.id ? (
              <Link
                className="green"
                to="/admin/projects/$projectId/edit"
                params={{ projectId: p.id }}
              >
                {p.title} (edit primary category)
              </Link>
            ) : (
              <Check
                label={p.title}
                value={assign[p.id] ?? p.extra.includes(c.id)}
                on={(v) => change({ ...assign, [p.id]: v })}
              />
            )
          }
        />
        <Feedback error={w.error} />
        <div className="row">
          <button className="act" onClick={cancel}>
            Cancel
          </button>
          <button className="act primary" onClick={save}>
            {w.busy ? "Saving..." : "Save category"}
          </button>
        </div>
      </fieldset>
    </Modal>
  );
}
export function Categories() {
  const q = usePortfolio({ mode: "categories" }),
    w = useWrite();
  const [draft, edit] = useState<Draft>(),
    [target, ask] = useState<Category>();
  if (!q.data || q.error) return <Loading query={q} />;
  const list = q.data.categories;
  return (
    <>
      <Heading
        title="Categories"
        sub={"All Work · " + q.data.total + " projects across all categories"}
      >
        <button
          className="act primary"
          onClick={() => edit({ id: "", name: "", slug: "", visible: true })}
        >
          <Plus size={16} />
          Add category
        </button>
      </Heading>
      <Panel>
        <fieldset disabled={w.busy} className="stack">
          {!list.length && (
            <p>
              No categories yet. Add your first category to organize projects.
            </p>
          )}
          {list.map((c, i) => (
            <div className="spread divider" key={c.id}>
              <button className="text-left" onClick={() => edit(c)}>
                <strong>{c.name}</strong>
                <p>
                  /{c.slug} · {c.projects} projects · {c.services} services
                </p>
              </button>
              <div className="row">
                <Check
                  label="Visible"
                  value={c.visible}
                  on={(visible) =>
                    void w.run(
                      { op: "visibility", id: c.id, visible },
                      "Visibility updated.",
                    )
                  }
                />
                <button className="act" onClick={() => edit(c)}>
                  Edit
                </button>
                <Order
                  index={i}
                  total={list.length}
                  move={(delta) =>
                    void w.run(
                      {
                        op: "reorder",
                        ids: move(list, i, delta).map((x) => x.id),
                      },
                      "Category order saved.",
                    )
                  }
                  remove={() => ask(c)}
                />
              </div>
            </div>
          ))}
        </fieldset>
        {w.busy && <small role="status">Saving...</small>}
        {!target && <Feedback error={w.error} />}
      </Panel>
      {draft && <Edit item={draft} close={() => edit(undefined)} />}
      {target &&
        (target.projects || target.services ? (
          <Modal title="Category in use" close={() => ask(undefined)}>
            <p>
              {target.name} is assigned to {target.projects} projects and{" "}
              {target.services} services. Reassign these before deletion.
              Service assignments must be changed separately.
            </p>
            <button
              className="act"
              onClick={() => {
                edit(target);
                ask(undefined);
              }}
            >
              Review projects
            </button>
          </Modal>
        ) : (
          <Confirmation
            permanent
            label={"Delete " + target.name + "?"}
            write={w}
            close={() => ask(undefined)}
            run={async () => {
              if (
                await w.run(
                  { op: "delete_category", id: target.id, confirmed: true },
                  "Category deleted.",
                )
              )
                ask(undefined);
            }}
          />
        ))}
    </>
  );
}
