import { z } from "zod";
export const kinds = [
  "image",
  "video",
  "thumbnail",
  "preview",
  "logo",
] as const;
export type Kind = (typeof kinds)[number];
export const extensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
} as const;
export type Mime = keyof typeof extensions;
export const isMovie = (k: string) => k === "video" || k === "preview";
export const mib = 1048576;
export const id = z.string().uuid();
const filename = z
  .string()
  .trim()
  .min(1)
  .max(255)
  .regex(/^[^/\\:\p{Cc}]+$/u);
const stamp = z.string().datetime({ offset: true });
export const spec = z
  .object({
    name: filename,
    mime: z.enum(Object.keys(extensions) as [Mime, ...Mime[]]),
    bytes: z
      .number()
      .int()
      .positive()
      .max(5 * 1024 * mib),
    kind: z.enum(kinds),
    visible: z.boolean(),
    width: z.number().int().positive().max(100000).optional(),
    height: z.number().int().positive().max(100000).optional(),
    duration: z.number().finite().nonnegative().max(99999999).optional(),
    replace: id.optional(),
    expected: stamp.optional(),
    confirmed: z.literal(true).optional(),
  })
  .strict()
  .refine(
    (s) =>
      isMovie(s.kind) === s.mime.startsWith("video/") &&
      (!s.replace || (s.expected && s.confirmed)) &&
      s.name
        .toLowerCase()
        .replace(/\.jpeg$/, ".jpg")
        .endsWith("." + extensions[s.mime]),
  );
export type Spec = z.infer<typeof spec>;
export const command = z.discriminatedUnion("op", [
  z.object({
    op: z.literal("list"),
    id: id.optional(),
    kind: z
      .enum([...kinds, "cover", "motion", "visual", "unused", ""])
      .optional(),
    visibility: z.enum(["true", "false", ""]).optional(),
    sort: z.enum(["latest", "oldest", "largest", "name"]).optional(),
    search: z.string().max(180).optional(),
    page: z.number().int().min(1).max(1000000).optional(),
  }),
  z.object({ op: z.literal("stats") }),
  z.object({ op: z.literal("test") }),
  z.object({ op: z.literal("cleanup"), confirmed: z.literal(true) }),
  z.object({
    op: z.literal("update"),
    id,
    name: filename,
    alt: z.string().trim().max(1000),
    visible: z.boolean(),
    expected: stamp,
  }),
  z.object({
    op: z.literal("delete"),
    id,
    expected: stamp,
    confirmed: z.literal(true),
  }),
  z.object({ op: z.literal("begin"), spec }),
  z.object({
    op: z.literal("sign"),
    id,
    part: z.number().int().positive().max(10000),
  }),
  z.object({ op: z.literal("cancel"), id }),
  z.object({ op: z.literal("finish"), id, poster: id.optional() }),
]);
export type Command = z.infer<typeof command>;
export type Asset = {
  id: string;
  file_name: string;
  original_file_name: string;
  file_type: Kind;
  mime_type: string;
  file_size: number;
  width: number | null;
  height: number | null;
  duration_seconds: number | null;
  is_public: boolean;
  usages: string[];
  alt_text: string | null;
  created_at: string;
  updated_at: string;
  url: string | null;
  external: string | null;
  tracked: boolean;
  thumbnail_id: string | null;
};
export type Stats = {
  configured: boolean;
  bytes: number;
  count: number;
  videos: number;
  images: number;
  thumbnails: number;
  previews: number;
  unused: number;
  largest: string[];
  recent: string[];
  limits: Record<Kind, number>;
};
export type Results = {
  stats: Stats;
  list: { items: Asset[]; total: number };
  begin: { id: string; chunk: number };
  finish: string;
  sign: string;
  cancel: boolean;
  test: boolean;
  update: string;
  cleanup: number;
  delete: string;
};
export const fileURL = (id: string) => "/files/private-" + id;
export function size(bytes: number) {
  return bytes >= 1024 * mib
    ? (bytes / mib / 1024).toFixed(2) + " GB"
    : bytes >= mib
      ? (bytes / mib).toFixed(1) + " MB"
      : Math.ceil(bytes / 1024) + " KB";
}
export function signature(data: Uint8Array, mime: Mime) {
  const ascii = (start: number, n: number) =>
    String.fromCharCode(...data.slice(start, start + n));
  const hex = (...seq: number[]) => seq.every((v, i) => data[i] === v);
  switch (mime) {
    case "image/jpeg":
      return hex(255, 216, 255);
    case "image/png":
      return hex(137, 80, 78, 71, 13, 10, 26, 10) && ascii(12, 4) === "IHDR";
    case "image/webp":
      return (
        ascii(0, 4) === "RIFF" &&
        ascii(8, 4) === "WEBP" &&
        /^VP8[LX ]$/.test(ascii(12, 4))
      );
    case "image/avif":
      return ascii(4, 4) === "ftyp" && /avif|avis/.test(ascii(8, 48));
    case "video/webm":
      return hex(26, 69, 223, 163) && ascii(0, 256).includes("webm");
    case "video/mp4":
      return (
        ascii(4, 4) === "ftyp" &&
        /^(iso.|mp4.|avc1|M4V |MSNV|dash)/.test(ascii(8, 4))
      );
    case "video/quicktime":
      return (
        (ascii(4, 4) === "ftyp" && ascii(8, 4) === "qt  ") ||
        ["moov", "mdat", "wide"].includes(ascii(4, 4))
      );
  }
}
