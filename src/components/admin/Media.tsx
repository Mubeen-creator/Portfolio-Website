import { useRef, useState, useEffect } from "react";
import { UploadCloud, Download, ImagePlus } from "lucide-react";
import {
  time,
  ratio,
  useStudio,
  uses,
  type Asset,
  type Studio,
} from "@/data/admin/preview";
import { Heading, Modal, Views, Confirm, Field, Panel } from "./UI";

function size(n?: number) {
  return n === undefined
    ? ""
    : n > 1048576
      ? (n / 1048576).toFixed(1) + " MB"
      : Math.ceil(n / 1024) + " KB";
}
function info(a: Asset) {
  return [
    a.kind,
    size(a.size),
    a.width &&
      a.height &&
      a.width + " × " + a.height + " · " + ratio(a.width, a.height),
    a.duration != null && time(a.duration),
  ]
    .filter(Boolean)
    .join(" · ");
}
function isVideo(a: Asset) {
  return a.kind === "Video" || a.kind === "Preview clip";
}
function metadata(a: Asset): Promise<Asset> {
  return new Promise((resolve) => {
    if (isVideo(a)) {
      const el = document.createElement("video");
      el.preload = "metadata";
      el.onloadedmetadata = () =>
        resolve({
          ...a,
          width: el.videoWidth,
          height: el.videoHeight,
          ...(Number.isFinite(el.duration) ? { duration: el.duration } : {}),
        });
      el.onerror = () => resolve(a);
      el.src = a.url;
    } else {
      const el = new Image();
      el.onload = () =>
        resolve({ ...a, width: el.naturalWidth, height: el.naturalHeight });
      el.onerror = () => resolve(a);
      el.src = a.url;
    }
  });
}
function replace(data: Studio, old: string, next: Asset | null): Studio {
  const url = next?.url ?? "";
  const swap = (v: string) => (v === old ? url : v);
  return {
    ...data,
    assets: data.assets.filter((a) => a.url !== old),
    demoProjects: data.demoProjects.map((p) => ({
      ...p,
      thumbnail: swap(p.thumbnail),
      video: swap(p.video),
      clip: swap(p.clip),
      support: p.support.map(swap).filter(Boolean),
      ...(p.video === old
        ? {
            duration: next?.duration ? time(next.duration) : "",
            aspect:
              next?.width && next.height ? ratio(next.width, next.height) : "",
          }
        : {}),
    })),
    fields: Object.fromEntries(
      Object.entries(data.fields).map(([k, v]) => [k, swap(v)]),
    ),
    services: data.services.map((s) => ({ ...s, image: swap(s.image) })),
  };
}

export function Drop({
  label,
  kind,
  value = "",
  on,
  capture,
  multiple = false,
  library = true,
}: {
  label: string;
  kind?: Asset["kind"] | undefined;
  value?: string;
  on?: (asset: Asset | null) => void;
  capture?: (a: Asset) => void;
  multiple?: boolean;
  library?: boolean;
}) {
  const { data, set, localURL } = useStudio();
  const ref = useRef<HTMLVideoElement>(null),
    input = useRef<HTMLInputElement>(null);
  const [over, hover] = useState(false),
    [error, fail] = useState(""),
    [busy, wait] = useState(false);
  const current = data.assets.find((a) => a.url === value);
  const accept = kind
    ? kind === "Image" || kind === "Thumbnail"
      ? "image/*"
      : "video/*"
    : "video/*,image/*";
  const available =
    library && !multiple
      ? data.assets.filter(
          (a) =>
            a.url !== value && accept.includes(isVideo(a) ? "video" : "image"),
        )
      : [];
  async function choose(files: File[], frame = false) {
    if (!files.length) return;
    fail("");
    wait(true);
    try {
      const assets = await Promise.all(
        files.slice(0, multiple ? files.length : 1).map((file) => {
          const video = file.type.startsWith("video/");
          if (
            !frame &&
            ((!video && !file.type.startsWith("image/")) ||
              !accept.includes(video ? "video" : "image"))
          )
            throw Error("Select a compatible image or video.");
          return metadata({
            url: localURL(file),
            kind: frame ? "Thumbnail" : (kind ?? (video ? "Video" : "Image")),
            name: file.name,
            size: file.size,
          });
        }),
      );
      if (assets.some((a) => !a.width))
        throw Error(
          "This browser could not preview the file. Choose another format.",
        );
      set((d) => ({ ...d, assets: [...assets, ...d.assets] }));
      if (frame) capture?.(assets[0]!);
      else assets.forEach((a) => on?.(a));
    } catch (e) {
      fail(e instanceof Error ? e.message : "Unable to preview file.");
    } finally {
      wait(false);
    }
  }
  function grab() {
    const video = ref.current;
    if (!video || video.readyState < 2) {
      fail("Play or seek the video first.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (blob)
          void choose(
            [new File([blob], "frame.jpg", { type: "image/jpeg" })],
            true,
          );
      },
      "image/jpeg",
      0.93,
    );
  }
  return (
    <div
      className={"drop " + (over ? "over" : "")}
      onDragOver={(e) => {
        e.preventDefault();
        hover(true);
      }}
      onDragLeave={() => hover(false)}
      onDrop={(e) => {
        e.preventDefault();
        hover(false);
        void choose(Array.from(e.dataTransfer.files));
      }}
    >
      <strong>{label}</strong>
      {current ? (
        <>
          {isVideo(current) ? (
            <video
              ref={ref}
              src={value}
              controls
              playsInline
              className="max-h-56 w-full"
            />
          ) : (
            <img
              src={value}
              alt={current.name}
              className="max-h-40 rounded-lg"
            />
          )}
          <small>
            {current.name} · {info(current)}
          </small>
        </>
      ) : (
        <>
          <UploadCloud className="muted" size={24} />
          <small>Drop files here · Local preview only</small>
        </>
      )}
      <input
        ref={input}
        hidden
        type="file"
        aria-label={label}
        multiple={multiple}
        accept={accept}
        onChange={(e) => {
          void choose(Array.from(e.target.files ?? []));
          e.target.value = "";
        }}
      />
      <div className="row justify-center">
        <button
          type="button"
          className="act"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          {busy ? "Reading…" : current ? "Replace file" : "Browse Files"}
        </button>
        {current && (
          <button type="button" className="act" onClick={() => on?.(null)}>
            Remove
          </button>
        )}
        {current && capture && (
          <button type="button" className="act" onClick={grab}>
            <ImagePlus size={15} />
            Capture frame
          </button>
        )}
      </div>
      {available.length > 0 && (
        <select
          aria-label={"Choose " + label + " from library"}
          value=""
          onChange={(e) => {
            const a = available.find((item) => item.url === e.target.value);
            if (a) on?.(a);
          }}
        >
          <option disabled value="">
            Choose from library
          </option>
          {available.map((a) => (
            <option value={a.url} key={a.url}>
              {a.name}
            </option>
          ))}
        </select>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
function usage(d: Studio, url: string) {
  return [
    ...d.demoProjects.filter((p) => uses(p, url)).map((p) => p.title),
    ...d.services.filter((s) => s.image === url).map((s) => s.title),
    ...Object.keys(d.fields).filter((k) => d.fields[k] === url),
  ];
}
export function Media() {
  const { data, set } = useStudio();
  const [q, query] = useState(""),
    [filter, filterBy] = useState("All Files"),
    [grid, view] = useState(true),
    [selected, select] = useState(""),
    [upload, show] = useState(false),
    [remove, confirm] = useState(false);
  const a = data.assets.find((a) => a.url === selected);
  const initialAssets = useRef(data.assets);
  useEffect(() => {
    for (const image of initialAssets.current.filter(
      (a) => !a.url.startsWith("blob:") && !a.size,
    )) {
      void Promise.all([
        metadata(image),
        fetch(image.url).then((r) => r.blob()),
      ])
        .then(([asset, blob]) =>
          set((d) => ({
            ...d,
            assets: d.assets.map((item) =>
              item.url === asset.url ? { ...asset, size: blob.size } : item,
            ),
          })),
        )
        .catch(() => {});
    }
  }, [set]);
  const list = data.assets.filter(
    (item) =>
      item.name.toLowerCase().includes(q.toLowerCase()) &&
      (filter === "All Files" ||
        (filter === "Videos" && isVideo(item)) ||
        (filter === "Images" && !isVideo(item)) ||
        (filter === "Thumbnails" && item.kind === "Thumbnail") ||
        (filter === "Preview Clips" && item.kind === "Preview clip") ||
        (filter === "Unused Media" && !usage(data, item.url).length)),
  );
  return (
    <>
      <Heading
        title="Media Library"
        sub="Browser previews only. Nothing is uploaded."
      >
        <button className="act primary" onClick={() => show(true)}>
          <UploadCloud size={17} />
          Upload Media
        </button>
      </Heading>
      <div className="spread">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            type="search"
            label="Search files"
            placeholder="File name"
            value={q}
            on={query}
          />
          <Field
            label="Media type"
            value={filter}
            on={filterBy}
            options={[
              "All Files",
              "Videos",
              "Images",
              "Thumbnails",
              "Preview Clips",
              "Unused Media",
            ]}
          />
        </div>
        <Views grid={grid} on={view} />
      </div>
      {!list.length && <Panel>No files match this search.</Panel>}
      <div className={grid ? "tiles" : "stack"}>
        {list.map((item) => {
          const used = usage(data, item.url);
          const css = grid
            ? "aspect-video w-full rounded-lg object-cover"
            : "size-16 rounded-lg object-cover";
          return (
            <button
              className={"panel text-left " + (grid ? "stack" : "row")}
              key={item.url}
              onClick={() => select(item.url)}
            >
              {isVideo(item) ? (
                <video src={item.url} muted className={css} />
              ) : (
                <img src={item.url} alt="" className={css} />
              )}
              <div className="min-w-0">
                <strong>{item.name}</strong>
                <p className="mt-1 text-xs">{info(item)}</p>
                <small>
                  {used.length ? used.length + " references" : "Unused"}
                </small>
              </div>
            </button>
          );
        })}
      </div>
      {upload && (
        <Modal title="Upload Media" close={() => show(false)}>
          <Drop label="Images and videos" multiple on={() => show(false)} />
        </Modal>
      )}
      {a && (
        <Modal drawer title="Media details" close={() => select("")}>
          <div className="stack">
            {isVideo(a) ? (
              <video controls src={a.url} className="max-h-80" />
            ) : (
              <img
                className="max-h-80 object-contain"
                src={a.url}
                alt={a.name}
              />
            )}
            <strong>{a.name}</strong>
            <p>{info(a)}</p>
            <h2>Used by</h2>
            <p>{usage(data, a.url).join(", ") || "Unused"}</p>
            <Drop
              library={false}
              label="Replace media in all preview references"
              kind={a.kind}
              on={(next) => {
                if (next) {
                  set((d) => replace(d, a.url, next));
                  select(next.url);
                }
              }}
            />
            <div className="row">
              <a className="act" href={a.url} download={a.name}>
                <Download size={16} />
                Download
              </a>
              <button className="act danger" onClick={() => confirm(true)}>
                Remove
              </button>
            </div>
          </div>
        </Modal>
      )}
      {remove && a && (
        <Confirm
          label="Remove media from the library and all preview references"
          close={() => confirm(false)}
          run={() => {
            set((d) => replace(d, a.url, null));
            select("");
          }}
        />
      )}
    </>
  );
}
