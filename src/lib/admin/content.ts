import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireAdministrator } from "../supabase/server";

const id = z.string().uuid();
const stamp = z.string().datetime({ offset: true });
const version = z.object({ id, updated_at: stamp });
export type Version = z.infer<typeof version>;
const text = z
  .string()
  .trim()
  .max(20000)
  .refine(
    (v) => !/(?:blob:|data:[^,\s]*;base64,|[a-z]:\\|\0)/i.test(v),
    "Remove local paths or embedded files.",
  );
const optional = text.nullable();
const name = text.refine(
  (v) => v.length > 0 && v.length <= 300,
  "Enter a name or title of up to 300 characters.",
);
const list = z.array(text.refine((v) => !!v, "Remove empty entries.")).max(300);
const media = id.nullable();
export const statuses = ["draft", "published", "hidden", "archived"] as const;
const status = z.enum(statuses);
const identity = {
  full_name: optional,
  professional_title: optional,
  availability: optional,
};
const metadata = z
  .object({
    title: text.optional(),
    description: text.optional(),
    socialTitle: text.optional(),
    socialDescription: text.optional(),
    socialType: text.optional(),
    card: text.optional(),
  })
  .strict();
// seo is keyed by website (defaults) or route. Each value follows metadata above.
// social_links maps account labels to HTTPS profile URLs, with "linkedin" reserved.
export const pages = [
  "website",
  "home",
  "work",
  "services",
  "about",
  "contact",
] as const;
const seo = z.record(z.enum(pages), metadata);
const social = z
  .record(
    z
      .string()
      .trim()
      .min(1)
      .max(80)
      .refine((s) => !["constructor", "__proto__", "prototype"].includes(s)),
    z.string().trim().max(2048).url("Enter a valid HTTPS profile URL."),
  )
  .superRefine((links, ctx) => {
    for (const [key, url] of Object.entries(links)) {
      try {
        const u = new URL(url);
        if (
          !/^https:\/\/[^\s\\]+$/.test(url) ||
          u.username ||
          u.password ||
          (key.toLowerCase() === "linkedin" &&
            !/(^|\.)linkedin\.com$/i.test(u.hostname))
        )
          throw Error();
      } catch {
        ctx.addIssue({
          code: "custom",
          message: "Use HTTPS profile URLs and a LinkedIn domain for LinkedIn.",
        });
      }
    }
  });
const date = z.string().date().nullable();
const shapes = {
  homepage: z.object({
    professional_title: optional,
    headline: optional,
    phrases: z
      .array(
        z
          .string()
          .max(240)
          .transform((v) => v.replace(/\r\n/g, "\n"))
          .refine(
            (v) =>
              v.split("\n").length === 2 &&
              v
                .split("\n")
                .every((line) => line.trim() && text.safeParse(line).success),
            "Each phrase needs two nonempty lines.",
          ),
      )
      .max(200),
    supporting_text: optional,
    primary_cta: optional,
    secondary_cta: optional,
    hero_media_id: media,
    showreel_id: media,
    marquee: list,
    closing_cta: optional,
    availability_label: optional,
    show_availability: z.boolean(),
    status,
  }),
  about: z.object({
    ...identity,
    biography: optional,
    years_experience: z.number().int().min(0).max(150).nullable(),
    workflow: list,
    profile_photo_id: media,
  }),
  settings: z.object({
    ...identity,
    website_name: optional,
    brand_name: optional,
    professional_email: z
      .string()
      .trim()
      .email("Enter a valid email address.")
      .max(254)
      .nullable(),
    social_links: social,
    seo,
    theme: z.enum(["light", "dark", "system"]).nullable(),
    accent: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i, "Use a six-digit hex color.")
      .nullable(),
    logo_id: media,
    favicon_id: media,
    share_image_id: media,
  }),
  services: z.object({
    title: name,
    description: text,
    tagline: optional,
    capabilities: list,
    deliverables: list,
    image_id: media,
    status,
    categories: z.array(id).max(500),
  }),
  experience: z.object({
    company: name,
    role_title: optional,
    description: optional,
    start_date: date,
    end_date: date,
    is_current: z.boolean(),
    status,
  }),
  tools: z.object({
    name,
    tool_group: optional,
    visible: z.boolean(),
    logo_id: media,
  }),
};
export type Section = keyof typeof shapes;
export type Values = { [K in Section]: z.infer<(typeof shapes)[K]> };
export type Collection = "tools" | "experience" | "services";
export type RecordRow<K extends Section> = Version & {
  fields: Values[K];
  uses: number;
};
type Edit = {
  [K in Section]: {
    section: K;
    action: "save";
    id: string | null;
    expected: string | null;
    fields: Values[K];
  };
}[Section];
export type Change =
  | Edit
  | {
      section: Collection;
      action: "delete";
      id: string;
      expected: string;
      confirmed: true;
    }
  | { section: Collection; action: "reorder"; order: Version[] };
const section = z.enum([
  "homepage",
  "about",
  "settings",
  "tools",
  "experience",
  "services",
]);
const collection = z.enum(["tools", "experience", "services"]);
const command = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("save"),
    section,
    id: id.nullable(),
    expected: stamp.nullable(),
    fields: z.record(z.unknown()),
  }),
  z.object({
    action: z.literal("delete"),
    section: collection,
    id,
    expected: stamp,
    confirmed: z.literal(true),
  }),
  z.object({
    action: z.literal("reorder"),
    section: collection,
    order: z.array(version).min(1).max(3000),
  }),
]);
function failure(e: unknown) {
  const { code, message } = e as { code?: string; message?: string };
  if (
    code === "42501" ||
    message === "Administrator access required" ||
    message === "Authentication required"
  )
    return "Session expired or access denied. Please sign in again.";
  if (code === "PGRST202" || code === "42883")
    return "Apply migration 005 in Supabase and retry.";
  if (message === "stale_record")
    return "Another edit was saved. Copy your changes and reload before retrying.";
  if (message === "tool_assigned")
    return "This tool is assigned to projects. Remove those assignments first.";
  if (code === "23503")
    return "Check the selected categories, project assignments or media references.";
  if (code === "23505") return "That name is already in use.";
  return "Could not complete the request. Check your connection and retry.";
}
export const readContent = createServerFn({ method: "POST" })
  .inputValidator((v: Section) => v)
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    try {
      const { client } = await requireAdministrator();
      const key = section.parse(data);
      const result = await client.rpc("studio_content_read", {
        options: { section: key },
      });
      if (result.error) throw result.error;
      const rows = z
        .array(version.extend({ uses: z.number().default(0) }).passthrough())
        .parse(result.data);
      return {
        rows: rows.map((row) => ({
          id: row.id,
          updated_at: row.updated_at,
          uses: row.uses,
          fields: shapes[key].parse(row),
        })),
      };
    } catch (e) {
      return {
        error:
          e instanceof z.ZodError
            ? "Saved content has an unsupported format. Review the database fields before editing."
            : failure(e),
      };
    }
  });
export const writeContent = createServerFn({ method: "POST" })
  .inputValidator((v: Change) => v)
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    try {
      const { client } = await requireAdministrator();
      const input = command.parse(data);
      if (input.action === "save") {
        if (!!input.id !== !!input.expected)
          return { error: "Reload the record before saving." };
        const fields = shapes[input.section].strict().safeParse(input.fields);
        if (!fields.success) {
          const issue = fields.error.issues[0];
          return {
            error:
              (issue?.path.join(" ") ?? "Field") +
              " — " +
              (issue?.message ?? "Invalid input"),
          };
        }
        const f = fields.data;
        if (
          "end_date" in f &&
          f.end_date &&
          (f.is_current || (f.start_date && f.start_date > f.end_date))
        )
          return {
            error:
              "Check employment dates. Current roles cannot have an end date.",
          };
        input.fields = f;
      }
      const result = await client.rpc("studio_content_write", { input });
      if (result.error || !result.data) throw result.error ?? Error();
      return { ok: true };
    } catch (e) {
      return {
        error:
          e instanceof z.ZodError
            ? "Invalid request. Check your edits and retry."
            : failure(e),
      };
    }
  });
