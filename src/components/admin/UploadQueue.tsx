import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useStudio } from "@/data/admin/preview";
import {
  type Asset,
  type Kind,
  type Stats,
  kinds,
  isMovie,
  size,
} from "@/lib/media/model";
import {
  media,
  validate,
  kindFor,
  transfer,
  cancel,
  capture,
  movieDetails,
  upload,
  accepts,
  type Metadata,
} from "@/lib/media/upload";
import { Check, Field } from "./UI";

function job(file: File, kind?: Kind, replace?: Asset) {
  return {
    id: crypto.randomUUID(),
    file,
    kind: kind ?? kindFor(file),
    visible: replace?.is_public ?? false,
    meta: {} as Metadata,
    poster: null as File | null,
    main: transfer(),
    cover: transfer(),
    stage: "Preparing",
    error: "",
    bytes: 0,
    speed: 0,
    controller: new AbortController(),
    manual: false,
    locked: false,
  };
}
type Job = ReturnType<typeof job>;
function useURL(file: File | null) {
  const [src, set] = useState("");
  useEffect(() => {
    if (!file) {
      set("");
      return;
    }
    const url = URL.createObjectURL(file);
    set(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return src;
}
function Preview({ j, change }: { j: Job; change: () => void }) {
  const url = useURL(j.file),
    poster = useURL(j.poster),
    video = useRef<HTMLVideoElement>(null),
    attempt = useRef(0);
  function ready() {
    if (j.stage === "Preparing") {
      j.stage = "Ready";
      change();
    }
  }
  useEffect(() => {
    const id = setTimeout(ready, 10000);
    return () => clearTimeout(id);
  });
  async function frame(auto: boolean) {
    const v = video.current;
    if (!v || j.locked || (auto && j.manual)) return;
    if (!auto) j.manual = true;
    try {
      const file = await capture(v, auto);
      if (file && (!auto || !j.manual) && !j.locked) {
        j.poster = file;
        change();
      } else if (
        auto &&
        !j.manual &&
        attempt.current < 2 &&
        Number.isFinite(v.duration)
      ) {
        attempt.current++;
        v.currentTime = v.duration * (attempt.current === 1 ? 0.35 : 0.65);
        return;
      }
    } catch {
      /* Custom poster is still available. */
    }
    ready();
  }
  if (!url) return null;
  return isMovie(j.kind) ? (
    <>
      <video
        ref={video}
        src={url}
        className="w-full max-h-56 rounded-lg"
        playsInline
        controls
        muted
        preload="metadata"
        onError={ready}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          j.meta = movieDetails(v);
          if (Number.isFinite(v.duration))
            v.currentTime = Math.min(v.duration * 0.1, 2);
          change();
        }}
        onSeeked={() => {
          if (j.stage === "Preparing") void frame(true);
        }}
      />
      <small>
        Scrub to a frame or choose a custom poster. If playback is unsupported,
        use MP4 with H.264 and AAC.
      </small>
      <div className="row">
        <button className="act" onClick={() => void frame(false)}>
          Use current frame
        </button>
        <label className="act cursor-pointer">
          Custom poster
          <input
            hidden
            type="file"
            accept={accepts("thumbnail")}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                j.manual = true;
                j.poster = f;
                ready();
                change();
              }
            }}
          />
        </label>
        {poster && (
          <>
            <img
              className="max-h-20 rounded-md"
              src={poster}
              alt="Selected poster"
            />
            <button
              className="act"
              onClick={() => {
                j.manual = true;
                j.poster = null;
                change();
              }}
            >
              Clear poster
            </button>
          </>
        )}
      </div>
    </>
  ) : (
    <img
      src={url}
      alt="Local preview"
      className="max-h-44 rounded-lg object-contain"
      onError={ready}
      onLoad={(e) => {
        j.meta = {
          width: e.currentTarget.naturalWidth,
          height: e.currentTarget.naturalHeight,
        };
        ready();
      }}
    />
  );
}
export function UploadQueue({
  stats,
  kind,
  replace,
  onSaved,
}: {
  stats: Stats;
  kind?: Kind | undefined;
  replace?: Asset | undefined;
  onSaved?: ((a: Asset) => void) | undefined;
}) {
  const [jobs, set] = useState<Job[]>([]),
    [running, busy] = useState(false),
    [message, show] = useState("");
  const active = useRef(false),
    cache = useQueryClient(),
    { notify } = useStudio(),
    queue = useRef<Job[]>([]);
  const change = () => set([...queue.current]);
  useEffect(
    () => () => {
      for (const j of queue.current) {
        if (j.stage === "Saved" || j.stage === "Finalizing") continue;
        j.controller.abort();
        void Promise.all([cancel(j.main), cancel(j.cover)]).catch(
          () => undefined,
        );
      }
    },
    [],
  );
  const single = !!replace || !!onSaved;
  function add(files: FileList | null) {
    if (!files || running) return;
    const all = Array.from(files);
    if (queue.current.length + all.length > (single ? 1 : 12)) {
      show(
        single
          ? "Select one file at a time."
          : "Choose up to 12 files per queue.",
      );
      return;
    }
    for (const f of all) {
      const k = kind ?? kindFor(f);
      if (
        !accepts(k).split(",").includes(f.type) ||
        f.size > stats.limits[k] ||
        !f.size
      ) {
        show(
          "Unsupported or oversized file. Check the selected format and limit.",
        );
        continue;
      }
      queue.current.push(job(f, k, replace));
    }
    change();
  }
  async function stop(j: Job) {
    if (j.stage === "Finalizing") return;
    j.controller.abort();
    try {
      await Promise.all([cancel(j.main), cancel(j.cover)]);
    } catch {
      show("Cleanup pending. Use storage reconciliation after expiry.");
    }
    queue.current = queue.current.filter((x) => x !== j);
    change();
  }
  async function start() {
    if (active.current) return;
    if (
      replace &&
      !window.confirm(
        "Replace this file everywhere, including all listed assignments?",
      )
    )
      return;
    active.current = true;
    busy(true);
    try {
      for (const j of [...queue.current]) {
        if (j.stage === "Saved" || j.controller.signal.aborted) continue;
        const signal = j.controller.signal;
        try {
          j.stage = "Validating";
          j.error = "";
          change();
          const valid = await validate(j.file, j.kind, stats.limits[j.kind]);
          let poster: string | undefined;
          if (j.poster) {
            const p = await validate(
              j.poster,
              "thumbnail",
              stats.limits.thumbnail,
            );
            const dimensions = await createImageBitmap(j.poster);
            const meta = { width: dimensions.width, height: dimensions.height };
            dimensions.close();
            j.locked = true;
            j.stage = "Saving poster";
            change();
            poster = await upload(
              j.poster,
              { ...p, ...meta, visible: j.visible },
              j.cover,
              signal,
              () => {},
            );
          }
          j.locked = true;
          j.stage = "Uploading";
          change();
          const started = performance.now(),
            offset = j.bytes;
          const id = await upload(
            j.file,
            {
              ...valid,
              ...j.meta,
              visible: j.visible,
              ...(replace
                ? {
                    replace: replace.id,
                    expected: replace.updated_at,
                    confirmed: true as const,
                  }
                : {}),
            },
            j.main,
            signal,
            (bytes) => {
              j.bytes = bytes;
              j.speed = Math.max(
                0,
                (bytes - offset) /
                  Math.max(0.2, (performance.now() - started) / 1000),
              );
              if (bytes === j.file.size) j.stage = "Finalizing";
              change();
            },
            poster,
          );
          j.stage = "Saved";
          change();
          await Promise.all(
            ["media", "content", "portfolio"].map((k) =>
              cache.invalidateQueries({ queryKey: [k] }),
            ),
          );
          notify("Media saved.");
          if (onSaved) {
            const saved = (await media({ op: "list", id })).items[0];
            if (saved) onSaved(saved);
          }
        } catch (e) {
          if (!signal.aborted) {
            j.stage = "Failed";
            j.error = e instanceof Error ? e.message : "Upload failed.";
            change();
          }
        }
      }
    } finally {
      busy(false);
      active.current = false;
    }
  }
  if (!stats.configured)
    return (
      <p role="status">
        Cloudflare R2 configuration is pending. Existing media can still be
        selected.
      </p>
    );
  return (
    <div className="stack">
      <label
        className="grid cursor-pointer place-items-center rounded-lg border border-dashed border-current p-7 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
      >
        <strong>Drop files or browse computer</strong>
        <small>JPG, PNG, WebP, AVIF · MP4, WebM, MOV</small>
        <input
          className="sr-only"
          type="file"
          aria-label="Upload files"
          multiple={!single}
          disabled={running}
          accept={
            kind ? accepts(kind) : accepts("image") + "," + accepts("video")
          }
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      <small>
        Private by default. Public delivery also requires a published
        assignment. Files save independently from the editor.
      </small>
      {message && <p role="alert">{message}</p>}
      {jobs.map((j) => (
        <div key={j.id} className="stack divider">
          <strong className="break-all">
            {j.file.name} · {size(j.file.size)}
          </strong>
          <fieldset className="stack min-w-0" disabled={running || j.locked}>
            {j.stage !== "Saved" && <Preview j={j} change={change} />}
            {!kind && (
              <Field
                label="Media type"
                options={kinds.filter((k) => isMovie(k) === isMovie(j.kind))}
                value={j.kind}
                on={(v) => {
                  j.kind = v as Kind;
                  change();
                }}
              />
            )}
            {!replace && (
              <Check
                label="Allow public delivery when published"
                value={j.visible}
                on={(v) => {
                  j.visible = v;
                  change();
                }}
              />
            )}
          </fieldset>
          <progress className="w-full" value={j.bytes} max={j.file.size} />
          <small role="status">
            {j.stage} · {Math.floor((100 * j.bytes) / j.file.size)}%{" "}
            {j.stage === "Uploading" &&
              j.speed > 0 &&
              size(j.speed) +
                "/s · " +
                Math.ceil((j.file.size - j.bytes) / j.speed) +
                "s left"}
          </small>
          {j.error && (
            <p role="alert" className="danger">
              {j.error}
            </p>
          )}
          <button
            className="act"
            disabled={j.stage === "Finalizing"}
            onClick={() => void stop(j)}
          >
            {j.stage === "Saved" ? "Dismiss" : "Cancel"}
          </button>
        </div>
      ))}
      {jobs.some((j) => j.stage !== "Saved") && (
        <button
          className="act primary"
          disabled={running || jobs.some((j) => j.stage === "Preparing")}
          onClick={() => void start()}
        >
          {running
            ? "Uploading…"
            : jobs.some((j) => j.stage === "Failed")
              ? "Retry failed uploads"
              : replace
                ? "Replace everywhere"
                : "Start upload"}
        </button>
      )}
    </div>
  );
}
