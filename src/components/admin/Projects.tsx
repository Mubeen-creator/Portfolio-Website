import { Confirmation, Feedback, Loading, Pages } from "./Portfolio";
import {
  usePortfolio,
  useWrite,
  initial,
  payload,
  type Project,
} from "@/lib/admin/usePortfolio";
import type { Row, Category } from "@/lib/admin/portfolio";
import { useBlocker } from "@tanstack/react-router";
import { useRef, useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { Ellipsis, Plus, Star, ImageIcon } from "lucide-react";
import {
  time,
  move,
  ratio,
  statuses,
  slugify,
  type Status,
} from "@/data/admin/preview";
import { fileURL } from "@/lib/media/model";
import { Order } from "./UI";
import { MediaField } from "./Media";
import { Badge, Check, Field, Heading, Modal, Panel, Views } from "./UI";

function source(p: Project, id: string) {
  return p.assets.find((a) => a.id === id)?.url || (id ? fileURL(id) : "");
}
function Card({ p }: { p: Project }) {
  return (
    <div className="min-w-0">
      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-lg bg-[var(--base)]">
        {p.thumbnail || source(p, p.thumbnailId) ? (
          <img
            className="absolute inset-0 size-full object-cover"
            alt={p.title}
            src={p.thumbnail || source(p, p.thumbnailId)}
            style={{ objectPosition: p.position }}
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
      <p>{p.categoryName}</p>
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
function PreviewProject({ p, close }: { p: Project; close: () => void }) {
  return (
    <Modal title={p.title || "Project preview"} close={close}>
      <div className="stack">
        {p.video || source(p, p.videoId) ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={source(p, p.thumbnailId) || undefined}
            className="max-h-[50vh]"
            src={p.video || source(p, p.videoId)}
          />
        ) : (
          <div className="mx-auto w-full max-w-[280px]">
            <Card p={p} />
          </div>
        )}
        {p.external.startsWith("https://") && (
          <a
            className="green"
            target="_blank"
            rel="noreferrer"
            href={p.external}
          >
            Open external video
          </a>
        )}
        <p>{p.description}</p>
        <p>{p.overview}</p>
        <small>{p.tools}</small>
      </div>
    </Modal>
  );
}
function Actions({ p }: { p: Project }) {
  const nav = useNavigate(),
    write = useWrite();
  const [preview, show] = useState(false),
    [confirm, ask] = useState("");
  function status(status: Row["status"]) {
    return write.run(
      { op: "status", id: p.id, status },
      "Project status updated.",
    );
  }
  return (
    <>
      <Menu.Root>
        <Menu.Trigger
          disabled={write.busy}
          className="ico"
          aria-label={"Actions for " + p.title}
        >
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
              <Menu.Item
                onSelect={() =>
                  void nav({ to: "/admin/analytics", hash: p.id })
                }
              >
                View Analytics
              </Menu.Item>
              <Menu.Item
                onSelect={() =>
                  void write.run(
                    { op: "duplicate", id: p.id },
                    "Draft copy created.",
                  )
                }
              >
                Duplicate
              </Menu.Item>
              <Menu.Item
                onSelect={() =>
                  void write.run(
                    { op: "feature", id: p.id, featured: !p.featured },
                    "Featured status updated.",
                  )
                }
              >
                {p.featured ? "Remove from Featured" : "Feature"}
              </Menu.Item>
              {p.status === "Published" ? (
                <Menu.Item onSelect={() => ask("Unpublish")}>
                  Unpublish
                </Menu.Item>
              ) : (
                <Menu.Item onSelect={() => void status("published")}>
                  Publish
                </Menu.Item>
              )}
              {p.status === "Archived" ? (
                <Menu.Item onSelect={() => void status("draft")}>
                  Restore to draft
                </Menu.Item>
              ) : (
                p.status !== "Hidden" && (
                  <Menu.Item onSelect={() => void status("hidden")}>
                    Hide
                  </Menu.Item>
                )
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
      {write.busy && <small role="status">Saving...</small>}
      {confirm ? (
        <Confirmation
          label={confirm + " " + p.title + "?"}
          permanent={confirm === "Delete"}
          write={write}
          close={() => ask("")}
          run={async () => {
            if (
              await (confirm === "Delete"
                ? write.run(
                    { op: "delete", id: p.id, confirmed: true },
                    "Project deleted.",
                  )
                : status(confirm === "Archive" ? "archived" : "draft"))
            )
              ask("");
          }}
        />
      ) : (
        <Feedback error={write.error} />
      )}
    </>
  );
}
export function ProjectTable({
  items,
  compact = false,
  grid = false,
}: {
  items: Project[];
  compact?: boolean;
  grid?: boolean;
}) {
  const write = useWrite();
  const [checked, select] = useState<string[]>([]),
    [confirm, ask] = useState(false);
  const ids = items.filter((p) => checked.includes(p.id)).map((p) => p.id);
  const check = (p: Project) => (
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
      <div className="stack">
        <h2>No projects yet.</h2>
        <p>Create your first project to start building your portfolio.</p>
        <Link className="act primary" to="/admin/projects/new">
          Add Project
        </Link>
      </div>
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
        <Confirmation
          label="Archive selected projects?"
          write={write}
          close={() => ask(false)}
          run={async () => {
            if (
              await write.run({ op: "archive_many", ids }, "Projects archived.")
            ) {
              select([]);
              ask(false);
            }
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
                      {p.thumbnail || source(p, p.thumbnailId) ? (
                        <img
                          src={p.thumbnail || source(p, p.thumbnailId)}
                          style={{ objectPosition: p.position }}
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
                  <td className="muted">{p.categoryName || "Unassigned"}</td>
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
  const [q, search] = useState(""),
    [grid, view] = useState(false),
    [page, go] = useState(1),
    [cat, category] = useState(""),
    [brand, choose] = useState(""),
    [status, filter] = useState("All statuses"),
    [sort, sortBy] = useState("Newest first");
  const query = usePortfolio({
    mode: "list",
    page,
    search: q,
    ...(cat ? { category: cat } : {}),
    ...(brand ? { brand } : {}),
    ...(status === "All statuses"
      ? {}
      : { status: status.toLowerCase() as Row["status"] }),
    sort:
      sort === "Display order"
        ? "order"
        : sort === "Oldest first"
          ? "oldest"
          : sort === "Title"
            ? "title"
            : "newest",
  });
  const data = query.data,
    total = data?.total ?? 0;
  useEffect(() => {
    if (data && page > 1 && !data.items.length)
      go(Math.max(1, Math.ceil(total / 8)));
  }, [data, page, total]);
  return (
    <>
      <Heading title="Projects" sub="Manage your saved portfolio projects.">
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
          <label className="field">
            Category
            <select value={cat} onChange={(e) => category(e.target.value)}>
              <option value="">All categories</option>
              {data?.categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            Brand
            <select value={brand} onChange={(e) => choose(e.target.value)}>
              <option value="">All brands</option>
              {data?.brands.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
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
            options={["Newest first", "Oldest first", "Title", "Display order"]}
          />
        </div>
        {!data || query.error ? (
          <Loading query={query} />
        ) : (
          <>
            <div className="spread">
              <p>
                {total} {total === 1 ? "project" : "projects"}
              </p>
              <Views grid={grid} on={view} />
            </div>
            {!total && (q || cat || brand || status !== "All statuses") ? (
              <p>No matches. Try changing your filters.</p>
            ) : (
              <ProjectTable items={data.items} grid={grid} />
            )}
            <Pages page={page} total={total} on={go} />
          </>
        )}
      </Panel>
    </>
  );
}
export function Editor({ id }: { id?: string }) {
  const query = usePortfolio({
    mode: "editor",
    ...(id !== undefined ? { id } : {}),
  });
  if (!query.data) return <Loading query={query} />;
  const original = query.data.items[0];
  if (id && !original)
    return (
      <Panel>
        <p>Project not found.</p>
        <Link to="/admin/projects">Back to projects</Link>
      </Panel>
    );
  return (
    <Form
      key={id ?? "new"}
      original={original ?? initial()}
      categories={query.data.categories}
    />
  );
}
function Form({
  original,
  categories,
}: {
  original: Project;
  categories: Category[];
}) {
  const baseline = useRef(original);
  const [p, edit] = useState(original),
    [preview, show] = useState(false);
  const id = p.id,
    write = useWrite(),
    nav = useNavigate(),
    saved = useRef(false),
    auto = useRef(!id);
  const dirty = () => p !== baseline.current && !saved.current;
  useBlocker({
    shouldBlockFn: () =>
      !saved.current &&
      (write.busy || (dirty() && !window.confirm("Discard unsaved changes?"))),
    enableBeforeUnload: dirty,
  });
  function patch(values: Partial<Project>) {
    if ("slug" in values) auto.current = false;
    edit((old) => ({
      ...old,
      ...values,
      ...(values.title !== undefined && auto.current
        ? { slug: slugify(values.title) }
        : {}),
      ...(values.category !== undefined
        ? {
            categoryName:
              categories.find((c) => c.id === values.category)?.name ?? "",
          }
        : {}),
    }));
  }
  function field(key: keyof Project, label: string, type = "text") {
    return (
      <Field
        label={label}
        type={type}
        value={String(p[key])}
        on={(value) =>
          patch({
            [key]:
              type === "number" && (value || key !== "year")
                ? Number(value)
                : value,
          })
        }
      />
    );
  }
  async function save(status: Status) {
    if (
      await write.run(
        payload(p, status),
        status === "Published"
          ? "Project published successfully."
          : status === "Draft"
            ? "Project saved as draft."
            : id
              ? "Project updated successfully."
              : "Project created successfully.",
      )
    ) {
      saved.current = true;
      await nav({ to: "/admin/projects" });
    }
  }
  return (
    <>
      <Heading
        title={id ? "Edit Project" : "Add Project"}
        sub="Only published projects appear on the public site."
      />
      <fieldset disabled={write.busy} className="split min-w-0">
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
                  {categories.map((c) => (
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
                {categories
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
            <MediaField
              label="Main video"
              kind="Video"
              value={p.videoId}
              on={(id, a) =>
                patch({
                  videoId: id ?? "",
                  ...(a?.thumbnail_id && !p.thumbnailId
                    ? { thumbnailId: a.thumbnail_id }
                    : {}),
                  ...(a?.duration_seconds
                    ? {
                        seconds: String(a.duration_seconds),
                        duration: time(a.duration_seconds),
                      }
                    : {}),
                  ...(a?.width && a.height
                    ? { aspect: ratio(a.width, a.height) }
                    : {}),
                })
              }
            />
            <MediaField
              label="Thumbnail"
              purpose="thumbnail"
              value={p.thumbnailId}
              on={(id) => patch({ thumbnailId: id ?? "" })}
            />
            <MediaField
              label="Hover preview"
              purpose="preview"
              kind="Video"
              value={p.clipId}
              on={(id) => patch({ clipId: id ?? "" })}
            />
            {p.mediaIds.map((id, i) => (
              <div key={id} className="spread">
                <MediaField
                  label={"Gallery " + (i + 1)}
                  value={id}
                  kind="Both"
                  on={(next) => {
                    if (!next || !p.mediaIds.includes(next))
                      patch({
                        mediaIds: next
                          ? p.mediaIds.map((v) => (v === id ? next : v))
                          : p.mediaIds.filter((v) => v !== id),
                      });
                  }}
                />
                <Order
                  index={i}
                  total={p.mediaIds.length}
                  move={(d) => patch({ mediaIds: move(p.mediaIds, i, d) })}
                  remove={() =>
                    patch({ mediaIds: p.mediaIds.filter((v) => v !== id) })
                  }
                />
              </div>
            ))}
            <MediaField
              label="Add gallery media"
              kind="Both"
              value={null}
              on={(id) => {
                if (id && !p.mediaIds.includes(id))
                  patch({ mediaIds: [...p.mediaIds, id] });
              }}
            />
            {field("seconds", "Duration in seconds")}
            {field("aspect", "Aspect ratio")}
            {field("position", "Thumbnail position")}

            {field("external", "External video URL (optional)", "url")}
          </Panel>
          <Panel title="Creative details">
            {field("role", "My role")}
            {field("approach", "Creative approach", "area")}
            {field("tools", "Tools used (comma separated)")}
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
            <button
              disabled={write.busy}
              className="act"
              onClick={() => save(p.status)}
            >
              Save changes
            </button>
          </Panel>
          <Panel title="Live preview">
            <div className="mx-auto w-full max-w-[260px]">
              <Card p={p} />
            </div>
          </Panel>
        </div>
      </fieldset>
      {write.busy && <p role="status">Saving...</p>}
      <Feedback error={write.error} />
      <div className="row divider">
        <Link to="/admin/projects" className="act">
          Cancel
        </Link>
        <button
          disabled={write.busy}
          className="act"
          onClick={() => save("Draft")}
        >
          Save Draft
        </button>
        <button className="act" onClick={() => show(true)}>
          Preview Project
        </button>
        <button
          disabled={write.busy}
          className="act primary"
          onClick={() => save("Published")}
        >
          Publish Project
        </button>
      </div>
      {preview && <PreviewProject p={p} close={() => show(false)} />}
    </>
  );
}
