import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireAdministrator } from "../supabase/server";

const id = z.string().uuid(),
  ids = z.array(id).max(1000),
  visible = z.boolean();
const text = z
  .string()
  .trim()
  .max(30000)
  .refine((v) => !v.includes("\0"));
const slug = z
  .string()
  .trim()
  .max(300)
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers and single hyphens for the slug.",
  );
const status = z.enum(["draft", "published", "hidden", "archived"]);
const query = z.object({
  mode: z.enum([
    "list",
    "editor",
    "dashboard",
    "categories",
    "search",
    "media",
  ]),
  id: id.optional(),
  category: id.optional(),
  search: z.string().trim().max(300).optional(),
  brand: text.optional(),
  status: status.optional(),
  sort: z.enum(["newest", "oldest", "order", "title"]).optional(),
  page: z.number().int().positive().max(1000000).optional(),
});
export type Options = z.infer<typeof query>;
const names = z.array(z.string().trim().min(1).max(300)).max(300);
const fields = z
  .object({
    title: z.string().trim().min(1, "Enter a project title.").max(500),
    slug,
    brand: text,
    description: text,
    overview: text,
    primary_category_id: id.nullable(),
    tags: names,
    thumbnail_id: id.nullable(),
    main_video_id: id.nullable(),
    preview_video_id: id.nullable(),
    thumbnail_position: text,
    external_video_url: z
      .string()
      .max(2048)
      .url()
      .refine((v) => {
        if (!/^https:\/\/[^\s\\]+$/.test(v)) return false;
        try {
          const url = new URL(v);
          return !url.username && !url.password;
        } catch {
          return false;
        }
      }, "Enter a valid HTTPS video URL.")
      .nullable(),
    duration_seconds: z.number().min(0).max(999999999.999).nullable(),
    aspect_ratio: z
      .string()
      .regex(/^[1-9]\d*:[1-9]\d*$/, "Use a ratio like 9:16.")
      .nullable(),
    project_year: z.number().int().min(1900).max(9999).nullable(),
    creative_approach: text.nullable(),
    professional_role: text.nullable(),
    target_platform: text.nullable(),
    creative_format: text.nullable(),
    featured: z.boolean(),
    status,
    display_order: z.number().int().min(0).max(2147483647),
  })
  .strict();
const command = z.discriminatedUnion("op", [
  z.object({
    op: z.literal("save"),
    id: id.nullable(),
    expected: z.string().datetime({ offset: true }).optional(),
    fields,
    extra: ids,
    support: ids,
    tools: names,
  }),
  z.object({ op: z.literal("archive_many"), ids: ids.min(1) }),
  z.object({ op: z.literal("status"), id, status }),
  z.object({ op: z.literal("feature"), id, featured: z.boolean() }),
  z.object({ op: z.literal("duplicate"), id }),
  z.object({ op: z.literal("delete"), id, confirmed: z.literal(true) }),
  z.object({
    op: z.literal("category"),
    id: id.nullable(),
    expected: z.string().datetime({ offset: true }).optional(),
    name: z.string().trim().min(1, "Enter a category name.").max(300),
    slug,
    visible,
    add: ids,
    remove: ids,
  }),
  z.object({ op: z.literal("visibility"), id, visible }),
  z.object({ op: z.literal("reorder"), ids }),
  z.object({
    op: z.literal("delete_category"),
    id,
    confirmed: z.literal(true),
  }),
]);
export type Command = z.infer<typeof command>;
export type AssetRef = {
  id: string;
  file_name: string;
  file_type: string;
  url?: string | null;
};
export type Row = z.infer<typeof fields> & {
  id: string;
  updated_at: string;
  created_at: string;
  category_name: string | null;
  extra: string[];
  support: string[];
  tools: string[];
  assets: AssetRef[];
};
export type Category = {
  id: string;
  name: string;
  slug: string;
  visible: boolean;
  display_order: number;
  projects: number;
  services: number;
  updated_at: string;
  created_at: string;
};
type Stats = Record<
  | "total"
  | "published"
  | "draft"
  | "hidden"
  | "archived"
  | "featured"
  | "categories",
  number
>;
type Result<T> = {
  items: T[];
  total: number;
  categories: Category[];
  brands: string[];
  stats?: Stats;
};
const expired =
  "Administrator access expired or unavailable. Please sign in again.";
function failure(error: unknown) {
  const { code, message } = error as { code?: string; message?: string };
  if (
    code === "42501" ||
    message === "Authentication required" ||
    message === "Administrator access required"
  )
    return expired;
  if (code === "PGRST202" || code === "42883")
    return "Apply Supabase migration 004 and retry.";
  if (code === "23505")
    return message?.includes("name")
      ? "This name is already in use."
      : "This slug is already in use.";
  if (code === "23503")
    return "A linked record is missing or still in use. Check assignments and retry.";
  switch (message) {
    case "primary_required":
      return "Choose a primary category before publishing.";
    case "reserved_category":
      return "All Work is reserved for the aggregate filter.";
    case "stale_record":
      return "This record changed elsewhere. Reload before editing.";
    case "change_primary":
      return "Change the primary category in the project editor first.";
    case "invalid_media":
      return "Choose an image for the thumbnail and videos for the video fields.";
    case "missing_record":
      return "Record no longer exists. Refresh and retry.";
    default:
      return "Unable to complete the database request. Check your connection and retry.";
  }
}
export const readPortfolio = createServerFn({ method: "POST" })
  .inputValidator((v: Options) => v)
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    try {
      const { client } = await requireAdministrator();
      const parsed = query.safeParse(data);
      if (!parsed.success) return { error: "Invalid project ID or filter." };
      const { data: result, error } = await client.rpc(
        "studio_portfolio_read",
        { options: parsed.data },
      );
      if (error) throw error;
      const r = result as Result<Row | AssetRef>;
      const media = parsed.data.mode === "media";
      return {
        value: {
          ...r,
          items: media ? [] : (r.items as Row[]),
          media: media ? (r.items as AssetRef[]) : [],
          categories: r.categories ?? [],
          brands: r.brands ?? [],
        },
      };
    } catch (e) {
      return { error: failure(e) };
    }
  });
export const writePortfolio = createServerFn({ method: "POST" })
  .inputValidator((v: Command) => v)
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    try {
      const { client } = await requireAdministrator();
      const parsed = command.safeParse(data);
      if (!parsed.success) {
        const issue = parsed.error.issues[0];
        return {
          error: issue?.path.includes("external_video_url")
            ? "Enter a valid HTTPS video URL."
            : (issue?.path.at(-1) ?? "Input") +
              " — " +
              (issue?.message ?? "Invalid value"),
        };
      }
      const input = parsed.data;
      if (
        input.op === "save" &&
        input.fields.status === "published" &&
        !input.fields.primary_category_id
      )
        return { error: "Choose a primary category before publishing." };
      const rpc = [
        "category",
        "visibility",
        "reorder",
        "delete_category",
      ].includes(input.op)
        ? "studio_category_write"
        : input.op === "save"
          ? "studio_project_gallery_save"
          : "studio_project_write";
      const { data: result, error } = await client.rpc(rpc, { input });
      if (error) throw error;
      if (!result)
        return {
          error: "The database did not confirm the change. Refresh and retry.",
        };
      return { value: result };
    } catch (e) {
      return { error: failure(e) };
    }
  });
