import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useStudio, ratio } from "@/data/admin/preview";
import {
  type Asset,
  type Kind,
  type Stats,
  type Command,
  kinds,
  isMovie,
  size,
  fileURL,
} from "@/lib/media/model";
import { media } from "@/lib/media/upload";
import { UploadQueue } from "./UploadQueue";
import { Loading, Pages } from "./Portfolio";
import { Heading, Panel, Modal, Field, Check, Views } from "./UI";

type Filter = Extract<Command, { op: "list" }>;
const opts = {
  enabled: typeof window !== "undefined",
  retry: false,
  gcTime: 0,
};
function useStats() {
  return useQuery({
    ...opts,
    queryKey: ["media", "stats"],
    queryFn: () => media({ op: "stats" }),
  });
}
function useFiles(input: Filter) {
  return useQuery({
    ...opts,
    queryKey: ["media", input],
    queryFn: () => media(input),
  });
}
function message(e: unknown) {
  return e instanceof Error ? e.message : "Operation failed.";
}
export function Storage() {
  const q = useStats(),
    s = q.data,
    [status, set] = useState(""),
    [busy, wait] = useState(false);
  async function check(clean: boolean) {
    if (
      clean &&
      !confirm(
        "Remove expired uploads and retired files permanently from storage?",
      )
    )
      return;
    wait(true);
    try {
      set(
        clean
          ? "Cleaned up " +
              (await media({ op: "cleanup", confirmed: true })) +
              " sessions."
          : (await media({ op: "test" }))
            ? "Bucket accessible."
            : "Unavailable",
      );
      await q.refetch();
    } catch (e) {
      set(message(e));
    } finally {
      wait(false);
    }
  }
  return (
    <Panel title="Storage overview">
      {!s ? (
        <Loading query={q} />
      ) : (
        <>
          <strong>
            {s.configured
              ? "R2 settings present"
              : "Cloudflare R2 configuration pending"}
          </strong>
          <p>
            {size(s.bytes)} across {s.count} files / {s.videos} videos /{" "}
            {s.images} images / {s.thumbnails} thumbnails / {s.previews}{" "}
            previews / {s.unused} unused
          </p>
          <details className="break-all">
            <summary>Largest and recent files</summary>
            <h3>Largest files</h3>
            {s.largest.map((v, i) => {
              const split = v.lastIndexOf(" / ");
              return (
                <p key={i}>
                  {v.slice(0, split)} ({size(Number(v.slice(split + 3)))})
                </p>
              );
            })}
            <h3>Recent uploads</h3>
            {s.recent.map((v, i) => (
              <p key={i}>{v}</p>
            ))}
          </details>
          <div className="row">
            <button
              className="act"
              disabled={busy}
              onClick={() => void check(false)}
            >
              Test connection
            </button>
            <button
              className="act"
              disabled={busy || !s.configured}
              onClick={() => void check(true)}
            >
              Clean up storage
            </button>
          </div>
          <p role="status">{status}</p>
        </>
      )}
    </Panel>
  );
}
function Preview({ a, full = false }: { a: Asset; full?: boolean }) {
  const cls = full
      ? "w-full max-h-72 object-contain"
      : "h-24 w-full object-contain",
    src = a.external || fileURL(a.id);
  if (!isMovie(a.file_type))
    return (
      <img
        className={cls}
        loading="lazy"
        src={src}
        alt={a.alt_text || a.file_name}
      />
    );
  const poster = a.thumbnail_id ? fileURL(a.thumbnail_id) : undefined;
  return full ? (
    <video
      className={cls}
      controls
      playsInline
      preload="metadata"
      src={src}
      poster={poster}
    />
  ) : poster ? (
    <img className={cls} loading="lazy" src={poster} alt="" />
  ) : (
    <span className="grid h-24 place-items-center">Play video</span>
  );
}
function Details({
  a,
  stats,
  close,
}: {
  a: Asset;
  stats?: Stats | undefined;
  close: () => void;
}) {
  const [name, rename] = useState(a.file_name),
    [alt, describe] = useState(a.alt_text ?? ""),
    [visible, show] = useState(a.is_public),
    [replace, toggle] = useState(false),
    [error, set] = useState(""),
    [busy, wait] = useState(false);
  const cache = useQueryClient(),
    { notify } = useStudio();
  async function save(remove: boolean) {
    if (
      remove &&
      !confirm(
        "Delete this unused record and schedule its stored file for permanent removal?",
      )
    )
      return;
    wait(true);
    try {
      const base = { id: a.id, expected: a.updated_at };
      await media(
        remove
          ? { ...base, op: "delete", confirmed: true }
          : { ...base, op: "update", name, alt, visible },
      );
      await Promise.all(
        ["media", "portfolio", "content"].map((k) =>
          cache.invalidateQueries({ queryKey: [k] }),
        ),
      );
      notify(
        remove
          ? "Deleted. Run storage cleanup to purge retired files."
          : "Media saved.",
      );
      close();
    } catch (e) {
      set(message(e));
    } finally {
      wait(false);
    }
  }
  return (
    <Modal title="File information" close={close}>
      <div className="stack break-words">
        <Preview a={a} full />
        <p>
          {a.original_file_name} / {a.mime_type} / {size(a.file_size)} /{" "}
          {new Date(a.created_at).toLocaleString()}
        </p>
        <p>
          {a.width && a.height
            ? a.width + " x " + a.height + " / " + ratio(a.width, a.height)
            : ""}{" "}
          {a.duration_seconds ? a.duration_seconds + " seconds" : ""}
        </p>
        <strong>Used in {a.usages.length} places</strong>
        {a.usages.map((u, i) => (
          <p key={i}>{u}</p>
        ))}
        <div className="row">
          <a className="act" href={fileURL(a.id) + "?download=1"} download>
            Download
          </a>
          {a.url && (
            <button
              className="act"
              onClick={() =>
                navigator.clipboard
                  .writeText(new URL(a.url!, location.origin).href)
                  .then(
                    () => notify("URL copied."),
                    () => set("Clipboard unavailable."),
                  )
              }
            >
              Copy public URL
            </button>
          )}
        </div>
        <Field label="File name" value={name} on={rename} />
        <Field label="Alt text" type="area" value={alt} on={describe} />
        <Check
          label="Allow public delivery when published"
          value={visible}
          on={show}
        />
        {error && <p role="alert">{error}</p>}
        <div className="row">
          <button
            className="act primary"
            disabled={busy}
            onClick={() => void save(false)}
          >
            Save changes
          </button>
          <button
            className="act"
            disabled={busy || !stats?.configured}
            onClick={() => toggle(!replace)}
          >
            Replace media
          </button>
          <button
            className="act danger"
            disabled={busy || !!a.usages.length}
            onClick={() => void save(true)}
          >
            Delete unused file
          </button>
        </div>
        {replace && stats && (
          <>
            <p>
              Replacement affects all listed uses. The previous public link will
              expire.
            </p>
            <UploadQueue
              stats={stats}
              kind={a.file_type}
              replace={a}
              onSaved={close}
            />
          </>
        )}
      </div>
    </Modal>
  );
}
type PickProps = {
  kind?: "Image" | "Video" | "Both";
  purpose?: Kind | undefined;
  pick?: (a: Asset) => void;
};
function Library({ kind, purpose, pick }: PickProps) {
  const q = useStats(),
    [grid, view] = useState(true),
    [active, open] = useState<Asset>(),
    [adding, add] = useState(false);
  const [f, filter] = useState<Filter>({
    op: "list",
    page: 1,
    sort: "latest",
    kind:
      purpose === "thumbnail"
        ? "cover"
        : kind === "Image"
          ? "visual"
          : kind === "Video"
            ? "motion"
            : "",
  });
  const files = useFiles(f),
    page = f.page ?? 1;
  function update(change: Partial<Filter>) {
    filter({ ...f, page: 1, ...change });
  }
  return (
    <div className="stack">
      <div className="spread">
        <button className="act primary" onClick={() => add(!adding)}>
          {adding ? "Close uploader" : "Upload Media"}
        </button>
        <Views grid={grid} on={view} />
      </div>
      {adding &&
        (!q.data ? (
          <Loading query={q} />
        ) : q.data.configured ? (
          <UploadQueue
            stats={q.data}
            kind={
              purpose ??
              (kind === "Image"
                ? "image"
                : kind === "Video"
                  ? "video"
                  : undefined)
            }
            onSaved={pick}
          />
        ) : (
          <p>
            Cloudflare R2 configuration pending. Existing library files remain
            available.
          </p>
        ))}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          label="Search media"
          value={f.search ?? ""}
          on={(search) => update({ search })}
        />
        {(!kind || kind === "Both") && (
          <Field
            label="Type"
            options={["All Media", ...kinds, "unused"]}
            value={f.kind || "All Media"}
            on={(k) =>
              update({ kind: k === "All Media" ? "" : (k as Kind | "unused") })
            }
          />
        )}
        <Field
          label="Visibility"
          options={["All", "Public", "Private"]}
          value={
            f.visibility === "true"
              ? "Public"
              : f.visibility === "false"
                ? "Private"
                : "All"
          }
          on={(v) =>
            update({
              visibility: v === "All" ? "" : v === "Public" ? "true" : "false",
            })
          }
        />
        <Field
          label="Sort"
          options={["latest", "oldest", "name", "largest"]}
          value={f.sort!}
          on={(sort) => update({ sort: sort as Filter["sort"] })}
        />
      </div>
      {!files.data ? (
        <Loading query={files} />
      ) : (
        <>
          <div
            className={
              grid ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3" : "stack"
            }
          >
            {files.data.items.map((a) => (
              <div className="panel min-w-0" key={a.id}>
                <button
                  className={
                    grid
                      ? "grid w-full gap-2 text-left"
                      : "grid w-full grid-cols-[25%_1fr] items-center gap-3 text-left"
                  }
                  onClick={() => open(a)}
                >
                  <Preview a={a} />
                  <span className="break-all">
                    {a.file_name}
                    <small className="block">
                      {a.file_type} / {size(a.file_size)} /{" "}
                      {a.is_public ? "Public allowed" : "Private"} /{" "}
                      {a.usages.length} uses
                    </small>
                  </span>
                </button>
                {pick && (
                  <button className="act" onClick={() => pick(a)}>
                    Select
                  </button>
                )}
              </div>
            ))}
          </div>
          {!files.data.items.length && <p>No matching files.</p>}
          <Pages
            page={page}
            total={files.data.total}
            size={12}
            on={(page) => update({ page })}
          />
        </>
      )}
      {active && (
        <Details a={active} stats={q.data} close={() => open(undefined)} />
      )}
    </div>
  );
}
export function Media() {
  return (
    <div className="stack">
      <Heading
        title="Media library"
        sub="Upload, organize and reuse your portfolio files."
      />
      <Panel title="All Media">
        <Library />
      </Panel>
      <Storage />
    </div>
  );
}
function Selected({ id }: { id: string }) {
  const q = useFiles({ op: "list", id }),
    a = q.data?.items[0];
  return a ? (
    <>
      <Preview a={a} full />
      <small className="break-all">
        {a.file_name} {a.is_public ? "" : "(Private)"}
      </small>
    </>
  ) : q.data ? (
    <p>Unavailable</p>
  ) : (
    <Loading query={q} />
  );
}
export function MediaField({
  label,
  value,
  on,
  kind = "Image",
  fallback,
  preview,
  purpose,
}: {
  label: string;
  value: string | null;
  on: (id: string | null, a?: Asset) => void;
  fallback?: string;
  preview?: (url: string, video: boolean) => void;
} & PickProps) {
  const [open, toggle] = useState(false);
  return (
    <div className="stack min-w-0">
      <strong>{label}</strong>
      {value ? (
        <Selected id={value} />
      ) : fallback ? (
        <img className="max-h-28 object-contain" src={fallback} alt="" />
      ) : null}
      <div className="row">
        <button type="button" className="act" onClick={() => toggle(true)}>
          {value ? "Change media" : "Choose or upload"}
        </button>
        {value && (
          <button
            type="button"
            className="act"
            onClick={() => {
              on(null);
              preview?.("", false);
            }}
          >
            Remove
          </button>
        )}
      </div>
      {open && (
        <Modal title={label} close={() => toggle(false)}>
          <Library
            kind={kind}
            purpose={
              purpose ?? (/logo|favicon/i.test(label) ? "logo" : undefined)
            }
            pick={(a) => {
              on(a.id, a);
              preview?.(a.external || fileURL(a.id), isMovie(a.file_type));
              toggle(false);
            }}
          />
        </Modal>
      )}
    </div>
  );
}
