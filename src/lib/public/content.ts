import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { supabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";
import { validVideoUrl, type Project, type MediaAspect } from "@/types/project";

export const frame = "/portfolio-frame.svg";
const page = z.enum([
  "home",
  "work",
  "services",
  "about",
  "contact",
  "project",
]);
export type Page = z.infer<typeof page>;
const text = z.string().default("");
const list = z.array(z.string()).default([]);
const link = z
  .string()
  .optional()
  .transform((value) => {
    if (
      !value ||
      !/^https:\/\/[^\s\\]+$/i.test(value) ||
      /placeholder/i.test(value)
    )
      return "";
    try {
      const url = new URL(value);
      return url.username || url.password ? "" : url.href;
    } catch {
      return "";
    }
  });
const asset = z.union([
  z
    .string()
    .regex(/^\/files\/[a-f0-9-]{36}\.(?:jpg|png|webp|avif|mp4|mov|webm)$/),
  link,
]);

const meta = z.object({
  title: text,
  description: text,
  socialTitle: text,
  socialDescription: text,
  socialType: text,
  card: text,
});
const site = z.object({
  name: text,
  brand: text,
  fullName: text,
  title: text,
  availability: text,
  email: text.transform((v) =>
    !/[?#]/.test(v) &&
    z.string().email().safeParse(v).success &&
    v.toLowerCase() !== "hello@mubeen.studio"
      ? v
      : "",
  ),
  links: z
    .record(link)
    .default({})
    .transform((links) =>
      Object.entries(links)
        .filter(
          ([key, url]) =>
            url &&
            key.trim() &&
            (key.toLowerCase() !== "linkedin" ||
              /(^|\.)linkedin\.com$/i.test(new URL(url).hostname)),
        )
        .map(([key, href]) => ({
          label: key.toLowerCase() === "linkedin" ? "LinkedIn" : key,
          href,
        })),
    ),
  logo: asset,
  favicon: asset,
  share: asset,
  theme: text,
  accent: text,
  bio: text,
  years: z.number().nullable().default(null),
  workflow: list,
  portrait: asset,
  seo: z.record(meta).default({}),
});
const home = z.object({
  available: z.boolean().default(false),
  label: text,
  primary: text,
  secondary: text,
  title: text,
  headline: text,
  phrases: list.transform((items) =>
    items.flatMap((v) => {
      const [a, b, ...more] = v.split(/\r?\n/);
      return a?.trim() && b?.trim() && !more.length
        ? [[a, b] as [string, string]]
        : [];
    }),
  ),
  marquee: list,
  description: text,
  closing: text,
  poster: asset,
  video: asset,
});
const media = z.object({
  url: asset,
  poster: asset,
  aspect: z.enum(["16/9", "4/5", "9/16", "1/1"]).default("16/9"),
  type: text,
  alt: text,
  caption: text,
});
const row = z.object({
  slug: z.string(),
  title: z.string(),
  brand: text,
  featured: z.boolean(),
  thumbnail: asset,
  position: text,
  video: asset,
  external: link,
  preview: asset,
  year: z.number().nullable().default(null),
  duration: z.number().optional(),
  aspect: text,
  tags: list,
  description: text,
  categories: list,
  overview: text,
  role: text,
  approach: text,
  platform: text,
  format: text,
  tools: list,
  media: z.array(media).default([]),
});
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
function project(p: z.infer<typeof row>): Project {
  const seconds = Math.floor(p.duration ?? 0);
  const aspect = p.aspect.replace(":", "/");
  return {
    id: p.slug,
    slug: p.slug,
    title: p.title,
    client: p.brand,
    brand: p.brand,
    category: p.categories[0] ?? "",
    categories: p.categories,
    featured: p.featured,
    thumbnail: p.thumbnail || frame,
    thumbnailPosition: p.position || "center",
    ...videoSource(validVideoUrl(p.video) ? p.video : p.external || p.video),
    external: p.external || p.video,
    ratio: p.aspect,
    previewVideoUrl: validVideoUrl(p.preview) ? p.preview : "",
    year: p.year,
    duration: seconds
      ? Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
      : "",
    aspect: (["16/9", "9/16", "4/5", "1/1"].includes(aspect)
      ? aspect
      : "16/9") as MediaAspect,
    tags: [...new Set(p.tags)],
    description: p.description,
    overview: p.overview,
    role: p.role,
    approach: p.approach,
    platform: p.platform,
    format: p.format,
    tools: p.tools,
    additionalMedia: p.media
      .map((m, i) => ({ ...m, slot: i }))
      .filter(
        (m) =>
          m.url &&
          (!["video", "preview"].includes(m.type) || validVideoUrl(m.url)),
      )
      .map((m) => ({
        id: String(m.slot),
        url: m.url,
        alt: m.alt || p.title,
        caption: m.caption,
        aspect: m.aspect,
        poster: m.poster,
        type: ["video", "preview"].includes(m.type) ? "video" : "image",
      })),
  };
}
const payload = z.object({
  site,
  home: home.default({}),
  projects: z.array(row.transform(project)).default([]),
  categories: z
    .array(z.object({ key: z.string(), label: z.string() }))
    .default([]),
  services: z
    .array(
      z.object({
        title: text,
        description: text,
        line: text,
        points: list,
        deliverables: list,
        media: asset,
        filters: list,
      }),
    )
    .default([]),
  experience: z
    .array(
      z.object({
        company: text,
        role: text,
        description: text,
        start: text,
        end: text,
        current: z.boolean(),
      }),
    )
    .default([]),
  tools: z
    .array(z.object({ name: text, group: text, logo: asset }))
    .default([]),
});
export type Website = z.infer<typeof payload>;
export const empty = payload.parse({ site: {} });
export const publicPage = createServerFn({ method: "GET" })
  .inputValidator((input: { page: Page; slug?: string }) =>
    z.object({ page, slug: z.string().max(512).optional() }).parse(input),
  )
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    try {
      const { endpoint, publishable } = supabaseConfig();
      // Never attach request cookies or reuse a signed-in client.
      const db = createClient<Database>(endpoint, publishable, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      });
      const result = await db
        .rpc("website_page", {
          page: data.page,
          project_slug: data.slug ?? null,
        })
        .abortSignal(AbortSignal.timeout(8000));
      if (result.error) throw Error();
      return payload.parse(result.data);
    } catch {
      return null;
    }
  });
export async function loadPage(page: Page, slug?: string) {
  if (
    page === "project" &&
    (!slug || slug.length > 512 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
  )
    return { website: empty };
  const website = await publicPage({
    data: { page, ...(slug ? { slug } : {}) },
  }).catch(() => null);
  return { website };
}
export type PageData = Awaited<ReturnType<typeof loadPage>>;
export function pageHead(data: PageData | undefined, key: Page, slug?: string) {
  const website = data?.website;
  const s = website?.site;
  const p = website?.projects.find((v) => v.slug === slug);
  const defaults = s?.seo["website"],
    specific = s?.seo[key];
  const missing = key === "project" && !p;
  const title = missing
    ? "Project unavailable"
    : p
      ? [p.title, p.brand, s?.brand].filter(Boolean).join(" — ")
      : specific?.title ||
        defaults?.title ||
        s?.name ||
        s?.brand ||
        "Creative portfolio";
  const description =
    p?.description ||
    specific?.description ||
    defaults?.description ||
    s?.title ||
    "Creative portfolio";
  const picture = p && p.thumbnail !== frame ? p.thumbnail : s?.share;
  const socialTitle = p
    ? title
    : specific?.socialTitle ||
      specific?.title ||
      defaults?.socialTitle ||
      title;
  const socialDescription = p
    ? description
    : specific?.socialDescription ||
      specific?.description ||
      defaults?.socialDescription ||
      description;
  const domain = import.meta.env["VITE_SITE_URL"]?.trim();
  const origin =
    domain &&
    /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/?$/i.test(domain) &&
    URL.canParse(domain)
      ? new URL(domain).origin
      : "";
  const canonical =
    origin && !missing
      ? origin +
        (key === "home"
          ? "/"
          : p
            ? "/work/" + encodeURIComponent(p.slug)
            : "/" + key)
      : "";
  const image =
    picture?.startsWith("/files/") && origin ? origin + picture : picture;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: s?.fullName || s?.brand || "" },
      ...(!website || missing ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:title", content: socialTitle },
      { property: "og:description", content: socialDescription },
      {
        property: "og:type",
        content: specific?.socialType || defaults?.socialType || "website",
      },
      {
        name: "twitter:card",
        content: specific?.card || defaults?.card || "summary_large_image",
      },
      { name: "twitter:title", content: socialTitle },
      { name: "twitter:description", content: socialDescription },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
    ],
    links: [
      { rel: "icon", href: s?.favicon || "/favicon.ico" },
      ...(canonical ? [{ rel: "canonical", href: canonical }] : []),
    ],
  };
}
