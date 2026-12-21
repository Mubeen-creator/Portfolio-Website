import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import { workProjects } from "@/data/work-projects";
import { services, toolkitItems } from "@/data/services";
import { personalInfo as user, siteConfig } from "@/data/site";
import type { Inquiry } from "@/lib/contact";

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
export type Message = Inquiry & {
  id: string;
  date: string;
  read: boolean;
  star: boolean;
  archived: boolean;
  replied: boolean;
  notes: string;
  reply: string;
};
const samples = [
  [
    "Avery Chen",
    "North Studio",
    "AI UGC",
    "$1,000–$2,500",
    "Could you create three vertical product demos with different opening hooks for our next launch?",
    "Dec 19, 2026",
  ],
  [
    "Sam Rivera",
    "Field Goods",
    "DTC Ads",
    "$500–$1,000",
    "We have raw footage for a 30-second social campaign. Can you deliver two versions?",
    "Dec 17, 2026",
  ],
  [
    "Riley Morgan",
    "Arc & Co",
    "AI Storytelling",
    "Let's discuss",
    "We would like a short narrative film introducing our new collection.",
    "Dec 14, 2026",
  ],
  [
    "Taylor Lane",
    "Tempo",
    "AI Song Ads",
    "$2,500–$5,000",
    "Can you develop a musical spot and three cutdowns?",
    "Dec 10, 2026",
  ],
] as const;
export const traffic = Array.from({ length: 90 }, (_, i) => ({
  day: i + 1,
  visitors: 40 + Math.round(12 * Math.sin(i) + i * 0.7),
  views: 25 + ((i * 17) % 44),
  plays: 16 + ((i * 9) % 31),
  submissions: i % 5,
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
    year: p.year,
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
  const assets = [
    ...new Set([
      ...projects.map((p) => p.thumbnail),
      ...services.map((s) => s.media),
    ]),
  ].map((url): Asset => ({
    url,
    name: url.split("/").pop() ?? "Thumbnail",
    kind: "Thumbnail",
  }));
  const messages = samples.map(
    ([name, company, projectType, budget, details, date], i): Message => ({
      id: String(i),
      name,
      company,
      projectType,
      budget,
      details,
      date,
      email: "sample" + i + "@example.invalid",
      read: i > 1,
      star: i === 1,
      archived: i === 3,
      replied: i === 2,
      notes: "",
      reply: "",
    }),
  );
  const fields: Record<string, string> = {
    "Website name": user.fullName,
    "Brand name": siteConfig.brandName,
    "Professional title": user.title,
    "Availability status": user.availabilityLabel,
    "Main headline": "I CREATE",
    "Supporting paragraph":
      "I turn creative briefs into performance-driven DTC ads through realistic AI UGC, cinematic storytelling and direct response editing.",
    "Primary CTA": "View My Work",
    "Secondary CTA": "Let's Work",
    "Specialization marquee": categories
      .map((c) => c.name)
      .concat("Direct Response Advertising")
      .join(" · "),
    "Closing CTA": "Have a brief? Let's talk.",
    "Hero media": projects[0]?.thumbnail ?? "",
    "Full name": user.fullName,
    "Personal biography": user.introHeadline + "\n\n" + user.introBody,
    "Years of experience": String(user.yearsExperience),
    Companies: "Reverse Tech, Resilia",
    "Creative workflow":
      "Understand the Brief\nDevelop the Creative Concept\nGenerate AI Assets\nEdit & Refine\nDeliver Creative Variations",
    "Professional email": user.email,
    "Accent color": "#c5ff3d",
    "Theme preference": "Dark",
    "Website title": "Mubeen — " + user.title,
    "Meta description": user.shortBio,
    "Admin display name": user.fullName,
  };
  return {
    demoProjects: projects,
    demoCategories: categories,
    assets,
    messages,
    fields,
    availability: true,
    phrases: [
      "ADS THAT SELL.",
      "AI UGC ADS.",
      "AI MINI-MOVIES.",
      "CINEMATIC AI ADS.",
      "PIXAR-STYLE ADS.",
      "AI SONG ADS.",
      "SCROLL-STOPPING ADS.",
      "AI DRAMAS.",
      "FACELESS ADS.",
      "AI PODCAST ADS.",
      "CLAYMATION ADS.",
      "AI VSLs.",
      "AI-POWERED STORIES.",
      "3D ANIMATED ADS.",
      "DIRECT RESPONSE ADS.",
      "CINEMATIC MINI-DRAMAS.",
      "MUSICAL COMMERCIALS.",
      "HIGH-IMPACT UGC.",
    ],
    tools: toolkitItems.map((t) => t.name),
    experience: ["Reverse Tech", "Resilia"],
    services: services.map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      capabilities: s.points.join("\n"),
      image: s.media,
      categories: [s.relatedFilter as string],
      order: s.displayOrder,
      visible: true,
    })),
  };
}
export type Studio = ReturnType<typeof createPreview>;
export const Preview = createContext<{
  data: Studio;
  set: Dispatch<SetStateAction<Studio>>;
  localURL: (file: Blob) => string;
  notify: (message: string) => void;
} | null>(null);
export function useStudio() {
  const ctx = useContext(Preview);
  if (!ctx) throw Error("Missing preview provider");
  return ctx;
}
export const unread = (m: Message) => !m.read && !m.archived;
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
