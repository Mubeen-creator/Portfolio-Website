import { origin, indexable } from "./origin";
import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { supabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";
import { frame } from "./video";
export { frame, videoSource } from "./video";
import { page, payload, type Page, type Website } from "./schema.server";
export type { Page, Website };

// Used only when the route has no data, including the global 404 shell.
export const empty: Website = {
  site: {
    name: "",
    brand: "",
    fullName: "",
    title: "",
    availability: "",
    email: "",
    links: [],
    logo: "",
    favicon: "",
    share: "",
    theme: "",
    accent: "",
    bio: "",
    years: null,
    workflow: [],
    portrait: "",
    seo: {},
  },
  home: {
    available: false,
    label: "",
    primary: "",
    secondary: "",
    title: "",
    headline: "",
    phrases: [],
    marquee: [],
    description: "",
    closing: "",
    poster: "",
    video: "",
  },
  projects: [],
  categories: [],
  services: [],
  experience: [],
  tools: [],
};
export const publicPage = createServerFn({ method: "GET" })
  .validator((input: { page: Page; slug?: string }) =>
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
export function pageHead(
  data: PageData | undefined,
  key: Page | "privacy",
  slug?: string,
) {
  const website = data?.website;
  const s = website?.site;
  const p = website?.projects.find((v) => v.slug === slug);
  const defaults = s?.seo["website"],
    specific: Partial<NonNullable<typeof defaults>> | undefined =
      key === "privacy"
        ? {
            title: "Privacy | " + (s?.brand || "Portfolio"),
            description:
              "How this portfolio handles inquiries, media delivery and optional analytics.",
          }
        : s?.seo[key];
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
  const picture =
    (p && p.thumbnail !== frame ? p.thumbnail : s?.share) || "/share.png";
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
  const canonical =
    origin && !missing
      ? origin +
        (key === "home"
          ? "/"
          : p
            ? "/work/" + encodeURIComponent(p.slug)
            : "/" + key)
      : "";
  const image = picture.startsWith("/")
    ? origin
      ? origin + picture
      : ""
    : picture;
  const person = s?.fullName
    ? {
        "@type": "Person",
        name: s.fullName,
        jobTitle: s.title || undefined,
        url: origin + "/about",
      }
    : undefined;
  const graph = [
    {
      "@type": "WebSite",
      url: origin + "/",
      name: s?.name || s?.brand,
      author: person,
    },
    ...(key === "about" && person
      ? [{ "@type": "ProfilePage", url: canonical, mainEntity: person }]
      : []),
    ...(p
      ? [
          {
            "@type": "CreativeWork",
            name: p.title,
            url: canonical,
            description,
            image: image || undefined,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              ["Home", "/"],
              ["Work", "/work"],
              [p.title, "/work/" + p.slug],
            ].map(([name, path], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: origin + path,
            })),
          },
        ]
      : []),
  ];
  return {
    scripts:
      website && canonical
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": graph,
              }).replace(/</g, "\\u003c"),
            },
          ]
        : [],
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: s?.fullName || s?.brand || "" },
      ...(!indexable || !website || missing
        ? [{ name: "robots", content: "noindex" }]
        : []),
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
      { rel: "icon", href: s?.favicon || "/mark.svg" },
      ...(canonical ? [{ rel: "canonical", href: canonical }] : []),
    ],
  };
}
