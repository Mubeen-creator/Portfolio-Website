import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import { workProjects } from "@/data/work-projects";

import { siteConfig } from "@/data/site";

export const uid = () => crypto.randomUUID() as string;
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const statuses = ["Published", "Draft", "Hidden", "Archived"] as const;
export type Status = (typeof statuses)[number];
export type Asset = {
  url: string;
  name: string;
  kind: "Image" | "Video" | "Thumbnail" | "Preview clip";
  size?: number;
  width?: number;
  height?: number;
  duration?: number;
};
export type RecordItem = {
  id: string;
  title: string;
  brand: string;
  slug: string;
  category: string;
  extra: string[];
  tags: string;
  description: string;
  overview: string;
  thumbnail: string;
  video: string;
  clip: string;
  support: string[];
  external: string;
  role: string;
  approach: string;
  tools: string;
  year: number;
  platform: string;
  format: string;
  status: Status;
  featured: boolean;
  order: number;
  updated: string;
  duration: string;
  aspect: string;
};
export function blank(): RecordItem {
  return {
    id: "",
    title: "",
    brand: "",
    slug: "",
    category: "",
    extra: [],
    tags: "",
    description: "",
    overview: "",
    thumbnail: "",
    video: "",
    clip: "",
    support: [],
    external: "",
    role: "",
    approach: "",
    tools: "",
    year: new Date().getFullYear(),
    platform: "",
    format: "",
    status: "Draft",
    featured: false,
    order: 1,
    updated: "",
    duration: "",
    aspect: "",
  };
}
export const traffic = Array.from({ length: 90 }, (_, i) => ({
  day: i + 1,
  visitors: 40 + Math.round(12 * Math.sin(i) + i * 0.7),
  views: 25 + ((i * 17) % 44),
  plays: 16 + ((i * 9) % 31),
}));
export function createPreview() {
  const categories = siteConfig.categories.slice(1).map((c) => ({
    id: c.key as string,
    name: c.label,
    slug: slugify(c.label),
    visible: true,
  }));
  const key = (label: string) =>
    categories.find((c) => c.name === label)?.id ?? "";
  const projects = workProjects.map((p, i): RecordItem => ({
    ...blank(),
    id: p.id,
    title: p.title,
    brand: p.brand ?? p.client,
    slug: p.slug,
    category: key(p.category),
    extra: (p.categories ?? []).filter((c) => c !== p.category).map(key),
    tags: p.tags.join(", "),
    description: p.description ?? "",
    thumbnail: p.thumbnail,
    role: p.role ?? "",
    approach: p.approach ?? "",
    tools: p.tools?.join(", ") ?? "",
    year: p.year ?? 0,
    format: p.subcategory ?? "",
    featured: !!p.featured,
    order: p.displayOrder ?? i + 1,
    duration: p.duration,
    aspect: p.aspect.replace("/", ":"),
    status:
      p.status === "draft"
        ? "Draft"
        : p.status === "archived"
          ? "Archived"
          : "Published",
  }));
  return { demoProjects: projects };
}
export type Studio = ReturnType<typeof createPreview>;
export const Preview = createContext<{
  data: Studio;
  set: Dispatch<SetStateAction<Studio>>;

  notify: (message: string) => void;
} | null>(null);
export function useStudio() {
  const ctx = useContext(Preview);
  if (!ctx) throw Error("Missing preview provider");
  return ctx;
}

export function move<T>(items: T[], index: number, delta: number) {
  const copy = [...items];
  copy.splice(index + delta, 0, ...copy.splice(index, 1));
  return copy;
}
export const uses = (p: RecordItem, url: string) =>
  [p.thumbnail, p.video, p.clip, ...p.support].includes(url);

export function time(seconds: number) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}
export function ratio(w: number, h: number) {
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const d = gcd(w, h);
  return w / d + ":" + h / d;
}
