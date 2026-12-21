import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { Ellipsis, Plus, Star, ImageIcon } from "lucide-react";
import {
  useStudio,
  time,
  ratio,
  blank,
  statuses,
  uid,
  slugify,
  type RecordItem,
  type Status,
} from "@/data/admin/preview";
import { Drop } from "./Media";
import {
  Badge,
  Check,
  Confirm,
  Field,
  Heading,
  Modal,
  Panel,
  Views,
} from "./UI";

function Card({ p }: { p: RecordItem }) {
  const { data } = useStudio();
  return (
    <div className="min-w-0">
      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-lg bg-[var(--base)]">
        {p.thumbnail ? (
          <img
            className="absolute inset-0 size-full object-cover"
            alt={p.title}
            src={p.thumbnail}
          />
        ) : (
          <ImageIcon size={30} className="muted" />
        )}
        {p.duration && (
          <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2 py-1 text-xs text-white">
            {p.duration}
          </span>
        )}
      </div>
      <div className="spread mt-3">
        <small>{p.brand.toUpperCase() || "BRAND"}</small>
        <small>{p.year}</small>
      </div>
      <h2 className="my-1 line-clamp-2">{p.title || "Project title"}</h2>
      <p>{data.categories.find((c) => c.id === p.category)?.name}</p>
      <div className="row mt-3">
        {p.tags
          .split(",")
          .filter(Boolean)
          .slice(0, 2)
          .map((t, i) => (
            <Badge key={i}>{t.trim()}</Badge>
          ))}
      </div>
    </div>
  );
}
function PreviewProject({ p, close }: { p: RecordItem; close: () => void }) {
  return (
    <Modal title={p.title || "Project preview"} close={close}>
      <div className="stack">
        {p.video ? (
          <video controls className="max-h-[50vh]" src={p.video} />
        ) : (
          <div className="mx-auto w-full max-w-[280px]">
            <Card p={p} />
          </div>
        )}
        <p>{p.description}</p>
        <p>{p.overview}</p>
        <small>{p.tools}</small>
      </div>
    </Modal>
  );
}
function changed(p: RecordItem) {
  return { ...p, updated: new Date().toISOString() };
}
function Actions({ p }: { p: RecordItem }) {
  const { set, data, notify } = useStudio();
  const nav = useNavigate();
  const [preview, show] = useState(false),
    [confirm, ask] = useState("");
  function update(patch: Partial<RecordItem>) {
    set((d) => ({
      ...d,
      projects: d.projects.map((item) =>
        p.id === item.id ? changed({ ...item, ...patch }) : item,
      ),
    }));
  }
  function duplicate() {
    let slug = p.slug + "-copy";
    while (data.projects.some((item) => item.slug === slug)) slug += "-copy";
    const copy = changed({
      ...p,
      id: uid(),
      title: p.title + " (copy)",
      slug,
      status: "Draft",
      featured: false,
      order: data.projects.length + 1,
    });
    set((d) => ({ ...d, projects: [copy, ...d.projects] }));
    notify("Draft copy added to preview");
  }
  return (
    <>
      <Menu.Root>
        <Menu.Trigger className="ico" aria-label={"Actions for " + p.title}>
          <Ellipsis size={18} />
        </Menu.Trigger>
        <Menu.Portal>
          <div className="studio">
            <Menu.Content align="end" sideOffset={4} className="pop z-50">
              <Menu.Item
                onSelect={() =>
                  nav({
                    to: "/admin/projects/$projectId/edit",
                    params: { projectId: p.id },
                  })
                }
              >
                Edit
              </Menu.Item>
              <Menu.Item onSelect={() => show(true)}>Preview</Menu.Item>
              <Menu.Item onSelect={duplicate}>Duplicate</Menu.Item>
              <Menu.Item onSelect={() => update({ featured: !p.featured })}>
                {p.featured ? "Remove from Homepage" : "Feature on Homepage"}
              </Menu.Item>
              {p.status === "Published" ? (
                <Menu.Item onSelect={() => ask("Unpublish")}>
                  Unpublish
                </Menu.Item>
              ) : (
                <Menu.Item onSelect={() => update({ status: "Published" })}>
                  Publish in preview
                </Menu.Item>
              )}
              {p.status !== "Archived" && (
                <Menu.Item onSelect={() => ask("Archive")}>Archive</Menu.Item>
              )}
              <Menu.Item className="danger" onSelect={() => ask("Delete")}>
                Delete
              </Menu.Item>
            </Menu.Content>
          </div>
        </Menu.Portal>
      </Menu.Root>
      {preview && <PreviewProject p={p} close={() => show(false)} />}
      {confirm && (
        <Confirm
          label={confirm + " " + p.title}
          close={() => ask("")}
          run={() => {
            if (confirm === "Delete")
              set((d) => ({
                ...d,
                projects: d.projects.filter((x) => x.id !== p.id),
              }));
            else
              update({
                status: confirm === "Archive" ? "Archived" : "Hidden",
                featured: false,
              });
          }}
        />
      )}
    </>
  );
}
export function ProjectTable({
  items,
  compact = false,
  grid = false,
}: {
  items: RecordItem[];
  compact?: boolean;
  grid?: boolean;
}) {
  const { data, set } = useStudio();
  const [checked, select] = useState<string[]>([]),
    [confirm, ask] = useState(false);
  const ids = items.filter((p) => checked.includes(p.id)).map((p) => p.id);
  const check = (p: RecordItem) => (
    <input
      type="checkbox"
      aria-label={"Select " + p.title}
      checked={ids.includes(p.id)}
      onChange={(e) =>
        select(
          e.target.checked ? [...ids, p.id] : ids.filter((id) => id !== p.id),
        )
      }
    />
  );
  if (!items.length)
    return (
      <p>No projects found. Try changing your filters or adding a project.</p>
    );
  return (
    <>
      {ids.length > 0 && (
        <div className="row">
          <span>{ids.length} selected</span>
          <button className="act" onClick={() => ask(true)}>
            Archive selected
          </button>
          <button className="act" onClick={() => select([])}>
            Clear
          </button>
        </div>
      )}
      {confirm && (
        <Confirm
          label="Archive selected projects"
          close={() => ask(false)}
          run={() => {
            set((d) => ({
              ...d,
              projects: d.projects.map((p) =>
                ids.includes(p.id)
                  ? changed({ ...p, status: "Archived", featured: false })
                  : p,
              ),
            }));
            select([]);
          }}
        />
      )}
      {grid ? (
        <div className="tiles">
          {items.map((p) => (
            <div className="panel" key={p.id}>
              <Card p={p} />
              <div className="spread mt-3">
                {check(p)}
                <Badge on={p.status === "Published"}>{p.status}</Badge>
                <Actions p={p} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="scrolltable">
          <table>
            <thead>
              <tr>
                {!compact && (
                  <th>
                    <input
                      aria-label="Select page"
                      type="checkbox"
                      checked={ids.length === items.length}
                      onChange={(e) =>
                        select(e.target.checked ? items.map((p) => p.id) : [])
                      }
                    />
                  </th>
                )}
                <th>Project</th>
                <th>Brand</th>
                <th>Category</th>
                {!compact && (
                  <>
                    <th>Duration</th>
                    <th>Ratio</th>
                  </>
                )}
                <th>Status</th>
                {!compact && <th>Featured</th>}
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id}>
                  {!compact && <td>{check(p)}</td>}
                  <td>
                    <Link
                      to="/admin/projects/$projectId/edit"
                      params={{ projectId: p.id }}
                      className="flex items-center gap-3 hover:underline"
                    >
                      {p.thumbnail ? (
                        <img
                          src={p.thumbnail}
                          alt=""
                          className="h-12 w-10 rounded-md object-cover"
                        />
                      ) : (
                        <ImageIcon />
                      )}
                      <strong className="max-w-[220px] truncate">
                        {p.title}
                      </strong>
                    </Link>
                  </td>
                  <td>{p.brand}</td>
                  <td className="muted">
                    {data.categories.find((c) => c.id === p.category)?.name ||
                      "Unassigned"}
                  </td>
                  {!compact && (
                    <>
                      <td>{p.duration || "—"}</td>
                      <td>{p.aspect || "—"}</td>
                    </>
                  )}
                  <td>
                    <Badge on={p.status === "Published"}>{p.status}</Badge>
                  </td>
                  {!compact && (
                    <td>
                      {p.featured ? (
                        <Star
                          size={16}
                          className="green"
                          fill="currentColor"
                          aria-label="Featured"
                        />
                      ) : (
                        "—"
                      )}
                    </td>
                  )}
                  <td className="muted">
                    {p.updated ? new Date(p.updated).toLocaleDateString() : "—"}
                  </td>
                  <td>
                    <Actions p={p} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
export function Projects() {
  const { data } = useStudio();
  const [q, search] = useState(""),
    [grid, view] = useState(false),
    [page, go] = useState(1),
    [cat, category] = useState("All categories"),
    [brand, choose] = useState("All brands"),
    [status, filter] = useState("All statuses"),
    [sort, sortBy] = useState("Newest first");
  const items = data.projects
    .filter(
      (p) =>
        (p.title + " " + p.brand + " " + p.tags)
          .toLowerCase()
          .includes(q.trim().toLowerCase()) &&
        (cat === "All categories" ||
          data.categories.some(
            (c) => c.name === cat && [p.category, ...p.extra].includes(c.id),
          )) &&
        (brand === "All brands" || brand === p.brand) &&
        (status === "All statuses" || status === p.status),
    )
    .sort((a, b) =>
      sort === "Display order"
        ? a.order - b.order
        : (b.updated.localeCompare(a.updated) || b.year - a.year) *
          (sort === "Newest first" ? 1 : -1),
    );
  const pages = Math.max(1, Math.ceil(items.length / 8)),
    current = Math.min(page, pages);
  return (
    <>
      <Heading title="Projects" sub="Manage your local portfolio preview.">
        <Link className="act primary" to="/admin/projects/new">
          <Plus size={16} />
          Add Project
        </Link>
      </Heading>
      <Panel>
        <div
          className="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-5"
          onChange={() => go(1)}
        >
          <Field
            label="Search projects"
            type="search"
            placeholder="Title, brand, tag…"
            value={q}
            on={search}
          />
          <Field
            label="Category"
            value={cat}
            on={category}
            options={["All categories", ...data.categories.map((c) => c.name)]}
          />
          <Field
            label="Brand"
            value={brand}
            on={choose}
            options={[
              "All brands",
              ...new Set(data.projects.map((p) => p.brand)),
            ]}
          />
          <Field
            label="Status"
            value={status}
            on={filter}
            options={["All statuses", ...statuses]}
          />
          <Field
            label="Sort by"
            value={sort}
            on={sortBy}
            options={["Newest first", "Oldest first", "Display order"]}
          />
        </div>
        <div className="spread">
          <p>
            {items.length} projects · Original records show — for unknown update
            dates.
          </p>
          <Views grid={grid} on={view} />
        </div>
        <ProjectTable
          items={items.slice((current - 1) * 8, current * 8)}
          grid={grid}
        />
        <div className="spread">
          <small>
            Page {current} of {pages}
          </small>
          <div className="row">
            <button
              className="act"
              disabled={current === 1}
              onClick={() => go(current - 1)}
            >
              Previous
            </button>
            <button
              className="act"
              disabled={current === pages}
              onClick={() => go(current + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </Panel>
    </>
  );
}
export function Editor({ id }: { id?: string }) {
  const { data, set, notify } = useStudio();
  const nav = useNavigate();
  const original = data.projects.find((p) => p.id === id);
  const [p, edit] = useState<RecordItem>(
    () =>
      original ?? {
        ...blank(),
        category: data.categories[0]?.id ?? "",
        order: data.projects.length + 1,
      },
  );
  const [preview, show] = useState(false),
    [error, fail] = useState("");
  if (id && !original)
    return (
      <Panel title="Project unavailable">
        <p>This preview record may have reset.</p>
        <Link className="green" to="/admin/projects">
          Back to projects
        </Link>
      </Panel>
    );
  function patch(values: Partial<RecordItem>) {
    edit((old) => ({ ...old, ...values }));
    fail("");
  }
  function field(key: keyof RecordItem, label: string, type = "text") {
    return (
      <Field
        label={label}
        type={type}
        value={String(p[key])}
        on={(value) =>
          patch({
            [key]: type === "number" ? Number(value) : value,
            ...(key === "title" && (!p.slug || p.slug === slugify(p.title))
              ? { slug: slugify(value) }
              : {}),
          })
        }
      />
    );
  }
  function save(status: Status) {
    const slug = slugify(p.slug || p.title);
    if (!p.title.trim() || !slug || !p.category)
      return fail("Add a title, URL slug and primary category.");
    if (data.projects.some((item) => item.slug === slug && item.id !== p.id))
      return fail("That URL slug is already in use.");
    if (
      p.external &&
      (!URL.canParse(p.external) || !/^https?:\/\//i.test(p.external))
    )
      return fail("Provide an HTTP or HTTPS video URL.");
    const item = changed({ ...p, id: p.id || uid(), slug, status });
    set((d) => ({
      ...d,
      projects: id
        ? d.projects.map((x) => (x.id === id ? item : x))
        : [item, ...d.projects],
    }));
    notify(status + " · Preview only");
    void nav({ to: "/admin/projects" });
  }
  return (
    <>
      <Heading
        title={id ? "Edit Project" : "Add Project"}
        sub="Saving and publishing affect this preview only."
      />
      <div className="split">
        <div className="stack">
          <Panel title="Project information">
            <div className="grid gap-4 sm:grid-cols-2">
              {field("title", "Project title")}
              {field("brand", "Brand name")}
              {field("slug", "URL slug")}
              <label className="field">
                Primary category
                <select
                  value={p.category}
                  onChange={(e) =>
                    patch({
                      category: e.target.value,
                      extra: p.extra.filter((c) => c !== e.target.value),
                    })
                  }
                >
                  <option value="">Select category</option>
                  {data.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div>
              <h3>Additional categories</h3>
              <div className="row mt-3">
                {data.categories
                  .filter((c) => c.id !== p.category)
                  .map((c) => (
                    <Check
                      key={c.id}
                      label={c.name}
                      value={p.extra.includes(c.id)}
                      on={(v) =>
                        patch({
                          extra: v
                            ? [...p.extra, c.id]
                            : p.extra.filter((x) => x !== c.id),
                        })
                      }
                    />
                  ))}
              </div>
            </div>
            {field("tags", "Tags (comma separated)")}
            {field("description", "Short description", "area")}
            {field("overview", "Detailed project overview", "area")}
          </Panel>
          <Panel title="Project media">
            <Drop
              label="Main video"
              kind="Video"
              value={p.video}
              capture={(a) => patch({ thumbnail: a.url })}
              on={(a) =>
                patch({
                  video: a?.url ?? "",
                  duration: a?.duration ? time(a.duration) : "",
                  aspect: a?.width && a.height ? ratio(a.width, a.height) : "",
                })
              }
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Drop
                label="Thumbnail"
                kind="Thumbnail"
                value={p.thumbnail}
                on={(a) => patch({ thumbnail: a?.url ?? "" })}
              />
              <Drop
                label="Hover preview"
                kind="Preview clip"
                value={p.clip}
                on={(a) => patch({ clip: a?.url ?? "" })}
              />
            </div>
            <Drop
              multiple
              label="Supporting media"
              on={(a) => {
                if (a)
                  edit((old) => ({ ...old, support: [...old.support, a.url] }));
              }}
            />
            {p.support.map((url, i) => (
              <Drop
                key={url}
                label={"Supporting file " + (i + 1)}
                library={false}
                value={url}
                on={(a) =>
                  patch({
                    support: a
                      ? p.support.map((v) => (v === url ? a.url : v))
                      : p.support.filter((v) => v !== url),
                  })
                }
              />
            ))}
            {field("external", "External video URL (optional)", "url")}
          </Panel>
          <Panel title="Creative details">
            {field("role", "My role")}
            {field("approach", "Creative approach", "area")}
            {field("tools", "Tools used")}
            <div className="grid gap-3 sm:grid-cols-3">
              {field("year", "Project year", "number")}
              {field("platform", "Target platform")}
              {field("format", "Creative format")}
            </div>
          </Panel>
        </div>
        <div className="stack xl:sticky xl:top-20">
          <Panel title="Publication settings">
            <Field
              label="Status"
              value={p.status}
              on={(v) => patch({ status: v as Status })}
              options={statuses}
            />
            <Check
              label="Featured on Homepage"
              value={p.featured}
              on={(v) => patch({ featured: v })}
            />
            {field("order", "Display order", "number")}
            <button className="act" onClick={() => save(p.status)}>
              Save changes
            </button>
          </Panel>
          <Panel title="Live preview">
            <div className="mx-auto w-full max-w-[260px]">
              <Card p={p} />
            </div>
          </Panel>
        </div>
      </div>
      {error && (
        <p
          role="alert"
          className="danger sticky bottom-20 z-10 rounded-lg bg-[var(--surface)] p-3"
        >
          {error}
        </p>
      )}
      <div className="row divider">
        <Link to="/admin/projects" className="act">
          Cancel
        </Link>
        <button className="act" onClick={() => save("Draft")}>
          Save Draft
        </button>
        <button className="act" onClick={() => show(true)}>
          Preview Project
        </button>
        <button className="act primary" onClick={() => save("Published")}>
          Publish Project
        </button>
      </div>
      {preview && <PreviewProject p={p} close={() => show(false)} />}
    </>
  );
}
