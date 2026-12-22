import { z } from "zod";
export const slug = z
  .string()
  .max(160)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
export const path = z
  .string()
  .max(166)
  .regex(/^\/(?:about|services|contact|work(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?)?$/);
const count = z.number().int().min(0).max(10000);
const seconds = z.number().finite().nonnegative().max(86400);
const stats = z
  .object({
    watch: seconds,
    repeat: seconds,
    duration: seconds.optional(),
    coverage: z.number().min(0).max(100).optional(),
    pauses: count,
    resumes: count,
    fullscreen: count,
    ended: z.union([z.literal(0), z.literal(1)]),
    replay: z.union([z.literal(0), z.literal(1)]),
    revision: count,
  })
  .strict()
  .refine(
    (s) =>
      s.repeat <= s.watch &&
      (s.coverage === undefined
        ? !s.duration
        : !!s.duration && (s.coverage * s.duration) / 100 <= s.watch + 0.1),
  );
export type Stats = z.infer<typeof stats>;
const video = {
  kind: z.enum(["main", "gallery", "showreel"]),
  project: slug.optional(),
  slot: z.number().int().min(0).max(500).optional(),
};
export const event = z
  .object({
    id: z.string().uuid(),
    page: path,
    type: z.enum([
      "visit",
      "impression",
      "open",
      "engagement",
      "filter",
      "video_play",
      "hover",
      "error",
      "cta",
      "form",
    ]),
    ...video,
    kind: video.kind.or(z.literal("hover")).optional(),
    stats: stats.optional(),
    filter: slug.or(z.literal("ALL")).optional(),
    action: z
      .enum([
        "work",
        "contact",
        "email",
        "copy",
        "linkedin",
        "social",
        "network",
        "decode",
        "unsupported",
        "unknown",
      ])
      .optional(),
    seconds: z.number().positive().max(35).optional(),
  })
  .strict()
  .refine((e) => {
    const movie =
      e.type === "video_play" || e.type === "error" || e.type === "hover";
    if (
      movie !== !!e.kind ||
      !!e.stats !== (e.type === "video_play") ||
      (e.kind === "gallery") !== (e.slot !== undefined)
    )
      return false;
    if (e.kind === "showreel" && e.page !== "/") return false;
    if ((e.kind === "hover") !== (e.type === "hover")) return false;
    if (
      !!e.project !==
      (e.type === "open" ||
        e.type === "impression" ||
        (movie && e.kind !== "showreel"))
    )
      return false;
    if (e.kind === "gallery" && e.page !== "/work/" + e.project) return false;
    if (e.type === "form" && e.page !== "/contact") return false;
    if (
      (e.type === "filter") !== !!e.filter ||
      (e.filter && e.page !== "/work")
    )
      return false;
    if ((e.type === "engagement") !== !!e.seconds) return false;
    if (e.type === "cta")
      return [
        "work",
        "contact",
        "email",
        "copy",
        "linkedin",
        "social",
      ].includes(e.action ?? "");
    if (e.type === "error")
      return ["network", "decode", "unsupported", "unknown"].includes(
        e.action ?? "",
      );
    return !e.action;
  });
export type Hit = z.infer<typeof event>;
export type Interaction = Omit<Hit, "id" | "page">;
export type Video = Pick<Hit, "kind" | "project" | "slot">;
export const tags = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;
export function safeTag(raw: string | null) {
  const v = raw?.trim().toLowerCase() || "";
  return /^[a-z0-9][a-z0-9 _-]{0,47}$/.test(v) &&
    !/(?:token|secret|password|bearer|auth|[0-9]{7}|[a-z0-9]{24}|[0-9a-f]{8}-[0-9a-f]{4}-)/.test(
      v,
    )
    ? v
    : "";
}
export const batch = z
  .object({
    sid: z.string().uuid(),
    visitor: z.string().uuid(),
    referring: z
      .string()
      .max(100)
      .regex(/^(?:[a-z0-9-]+\.)+[a-z]{2,20}$|^$/),
    campaign: z.array(z.string().max(48)).length(5),
    events: z.array(event).min(1).max(25),
  })
  .strict();
export type Session = Omit<z.infer<typeof batch>, "events"> & { last: number };
