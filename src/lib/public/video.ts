import { validVideoUrl } from "@/types/project";
export const frame = "/portfolio-frame.svg";
export function videoSource(url: string) {
  if (validVideoUrl(url)) return { videoUrl: url, youtubeId: "" };
  if (url) {
    const u = new URL(url);
    const youtubeId =
      u.hostname === "youtu.be"
        ? u.pathname.slice(1)
        : /^(www\.|m\.)?youtube(-nocookie)?\.com$/.test(u.hostname)
          ? u.searchParams.get("v") ||
            u.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)$/)?.[1]
          : "";
    if (youtubeId && /^[\w-]{11}$/.test(youtubeId)) return { youtubeId };
  }
  return { youtubeId: "" };
}
