import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useStudio, blank, time, type Status } from "@/data/admin/preview";
import {
  readPortfolio,
  writePortfolio,
  type Command,
  type Options,
  type Row,
  type AssetRef,
} from "@/lib/admin/portfolio";

export function initial(r?: Row) {
  const base = {
    ...blank(),
    year: "" as number | "",
    categoryName: "",
    seconds: "",
    position: "center",
    thumbnailId: "",
    videoId: "",
    clipId: "",
    mediaIds: [] as string[],
    assets: [] as AssetRef[],
    originalTags: [] as string[],
    originalTools: [] as string[],
  };
  if (!r) return base;
  return {
    ...base,
    id: r.id,
    title: r.title,
    slug: r.slug,
    brand: r.brand,
    category: r.primary_category_id ?? "",
    categoryName: r.category_name ?? "",
    extra: r.extra,
    tags: r.tags.join(", "),
    description: r.description,
    overview: r.overview,
    external: r.external_video_url ?? "",
    role: r.professional_role ?? "",
    approach: r.creative_approach ?? "",
    tools: r.tools.join(", "),
    year: r.project_year ?? ("" as const),
    platform: r.target_platform ?? "",
    format: r.creative_format ?? "",
    status: (r.status[0]?.toUpperCase() + r.status.slice(1)) as Status,
    featured: r.featured,
    order: r.display_order,
    updated: r.updated_at,
    duration: r.duration_seconds == null ? "" : time(r.duration_seconds),
    seconds: String(r.duration_seconds ?? ""),
    aspect: r.aspect_ratio ?? "",
    position: r.thumbnail_position,
    thumbnailId: r.thumbnail_id ?? "",
    videoId: r.main_video_id ?? "",
    clipId: r.preview_video_id ?? "",
    mediaIds: r.support,
    assets: r.assets,
    originalTags: r.tags,
    originalTools: r.tools,
  };
}
export type Project = ReturnType<typeof initial>;
export function payload(p: Project, status: Status): Command {
  const csv = (v: string) =>
    Array.from(
      new Set(
        v
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      ),
    );
  return {
    op: "save",
    id: p.id || null,
    ...(p.id ? { expected: p.updated } : {}),
    extra: p.extra,
    support: p.mediaIds,
    tools:
      p.tools === p.originalTools.join(", ") ? p.originalTools : csv(p.tools),
    fields: {
      title: p.title,
      slug: p.slug,
      brand: p.brand,
      description: p.description,
      overview: p.overview,
      primary_category_id: p.category || null,
      tags: p.tags === p.originalTags.join(", ") ? p.originalTags : csv(p.tags),
      thumbnail_id: p.thumbnailId || null,
      main_video_id: p.videoId || null,
      preview_video_id: p.clipId || null,
      thumbnail_position: p.position.trim() || "center",
      external_video_url: p.external.trim() || null,
      duration_seconds: p.seconds.trim() ? Number(p.seconds) : null,
      aspect_ratio: p.aspect.trim().replace(/\s*[x/:]\s*/i, ":") || null,
      project_year: p.year === "" ? null : p.year,
      creative_approach: p.approach || null,
      professional_role: p.role || null,
      target_platform: p.platform || null,
      creative_format: p.format || null,
      featured: p.featured,
      status: status.toLowerCase() as Row["status"],
      display_order: p.order,
    },
  };
}
const key = ["portfolio"];
export function usePortfolio(options: Options) {
  return useQuery({
    queryKey: [...key, options],
    enabled: typeof window !== "undefined",
    gcTime: 0,
    retry: false,
    queryFn: async () => {
      const result = await readPortfolio({ data: options }).catch(() => {
        throw Error("Connection failed. Please retry.");
      });
      if ("error" in result) throw Error(result.error);
      return { ...result.value, items: result.value.items.map(initial) };
    },
  });
}
export function useWrite() {
  const cache = useQueryClient(),
    { notify } = useStudio();
  const lock = useRef(false),
    [busy, set] = useState(false),
    [error, fail] = useState("");
  async function run(data: Command, message: string) {
    if (lock.current) return false;
    lock.current = true;
    set(true);
    fail("");
    try {
      const result = await writePortfolio({ data });
      if ("error" in result) {
        fail(result.error);
        return false;
      }
      notify(message);
      await cache.invalidateQueries({ queryKey: key });
      return true;
    } catch {
      fail("Connection interrupted. Check the record before retrying.");
      return false;
    } finally {
      lock.current = false;
      set(false);
    }
  }
  return { busy, error, run };
}
