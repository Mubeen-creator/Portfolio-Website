import { createContext, useContext } from "react";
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
export const Preview = createContext<{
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
