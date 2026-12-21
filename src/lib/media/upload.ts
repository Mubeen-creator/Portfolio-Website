import {
  extensions,
  isMovie,
  signature,
  spec,
  type Command,
  type Kind,
  type Results,
  type Spec,
} from "./model";
export async function media<C extends Command>(
  input: C,
): Promise<Results[C["op"]]> {
  const response = await fetch("/api/media", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Studio": "media" },
    body: JSON.stringify(input),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result || !("value" in result))
    throw Error(
      result?.error || "Media request failed. Check your connection and retry.",
    );
  return result.value;
}
export function kindFor(file: File): Kind {
  return file.type.startsWith("video/") || /\.(mov|webm|mp4)$/i.test(file.name)
    ? "video"
    : "image";
}
export async function validate(file: File, kind: Kind, limit: number) {
  const mime =
    file.type ||
    Object.entries(extensions).find(([, ext]) =>
      file.name.toLowerCase().endsWith("." + ext),
    )?.[0];
  const parsed = spec.safeParse({
    mime,
    name: file.name,
    kind,
    bytes: file.size,
    visible: false,
  });
  if (file.size > limit) throw Error("Exceeds the configured size limit.");
  if (
    !parsed.success ||
    !signature(
      new Uint8Array(await file.slice(0, 512).arrayBuffer()),
      parsed.data.mime,
    )
  )
    throw Error(
      "Unsupported file or incorrect extension. Use JPG, PNG, WebP, AVIF, MP4, WebM or MOV.",
    );
  return parsed.data;
}
export async function capture(video: HTMLVideoElement, auto = false) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(
    1,
    1600 / Math.max(video.videoWidth, video.videoHeight),
  );
  canvas.width = Math.round(video.videoWidth * scale);
  canvas.height = Math.round(video.videoHeight * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx || !canvas.width || video.readyState < 2) return;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  if (auto) {
    let light = 0;
    for (let i = 1; i < 6; i++)
      for (let j = 1; j < 6; j++) {
        const [r = 0, g = 0, b = 0] = ctx.getImageData(
          (i * canvas.width) / 6,
          (j * canvas.height) / 6,
          1,
          1,
        ).data;
        light += r + g + b;
      }
    if (light < 850) return;
  }
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.91),
  );
  if (blob) return new File([blob], "poster.jpg", { type: "image/jpeg" });
  return undefined;
}
export type Metadata = { width?: number; height?: number; duration?: number };
export type Transfer = {
  session?: Results["begin"];
  done: Set<number>;
  saved?: string;
};
export const transfer = (): Transfer => ({ done: new Set() });
export async function cancel(t: Transfer) {
  if (t.session && !t.saved) await media({ op: "cancel", id: t.session.id });
}
function put(
  url: string,
  blob: Blob,
  signal: AbortSignal,
  progress: (v: number) => void,
) {
  return new Promise<void>((resolve, reject) => {
    signal.throwIfAborted();
    const xhr = new XMLHttpRequest();
    const abort = () => xhr.abort();
    xhr.open("PUT", url);
    xhr.timeout = 14 * 60 * 1000;
    signal.addEventListener("abort", abort, { once: true });
    xhr.onloadend = () => signal.removeEventListener("abort", abort);
    xhr.upload.onprogress = (e) => progress(e.loaded);
    xhr.onload = () => {
      if (xhr.status < 200 || xhr.status >= 300)
        reject(Error("Upload rejected. Check R2 credentials and CORS."));
      else if (!xhr.getResponseHeader("ETag"))
        reject(Error("Expose ETag in R2 CORS settings."));
      else resolve();
    };
    xhr.onerror =
      xhr.ontimeout =
      xhr.onabort =
        () =>
          reject(
            Error("Transfer interrupted. Check your connection and CORS."),
          );
    xhr.send(blob);
  });
}
export async function upload(
  file: File,
  details: Spec,
  state: Transfer,
  signal: AbortSignal,
  progress: (v: number) => void,
  poster?: string,
) {
  if (state.saved) return state.saved;
  signal.throwIfAborted();
  state.session ??= await media({ op: "begin", spec: details });
  const { id, chunk } = state.session;
  if (signal.aborted) {
    await cancel(state);
    signal.throwIfAborted();
  }
  const length = chunk || file.size,
    count = Math.ceil(file.size / length);
  const sent = Array.from({ length: count }, (_, i) =>
    state.done.has(i) ? Math.min(length, file.size - i * length) : 0,
  );
  let next = 0,
    failed: unknown;
  async function worker() {
    while (next < count && !failed) {
      const i = next++;
      if (state.done.has(i)) continue;
      const body = chunk ? file.slice(i * length, (i + 1) * length) : file;
      const update = (bytes: number) => {
        sent[i] = bytes;
        progress(sent.reduce((a, b) => a + b, 0));
      };
      for (let retry = 0; retry < 3; retry++) {
        signal.throwIfAborted();
        try {
          const url = await media({ op: "sign", id, part: i + 1 });
          await put(url, body, signal, update);
          state.done.add(i);
          update(body.size);
          break;
        } catch (e) {
          update(0);
          if (signal.aborted || retry === 2) {
            failed = e;
            return;
          }
          await new Promise((resolve) =>
            setTimeout(resolve, 600 * (retry + 1)),
          );
        }
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(3, count) }, worker));
  signal.throwIfAborted();
  if (failed) throw failed;
  state.saved = await media({
    op: "finish",
    id,
    ...(poster ? { poster } : {}),
  });
  return state.saved;
}
export function movieDetails(v: HTMLVideoElement): Metadata {
  return {
    width: v.videoWidth,
    height: v.videoHeight,
    ...(Number.isFinite(v.duration) ? { duration: v.duration } : {}),
  };
}
export function accepts(kind: Kind) {
  return Object.keys(extensions)
    .filter((m) => m.startsWith(isMovie(kind) ? "video/" : "image/"))
    .join(",");
}
