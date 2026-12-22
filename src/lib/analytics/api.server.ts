import "@tanstack/react-start/server-only";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { supabaseConfig } from "../supabase/config";
import { requireAdministrator, hasSessionCookie } from "../supabase/server";
import type { Database } from "../supabase/database.types";
import { batch, safeTag, tags } from "./model";

function settings() {
  const env =
    process.env["ANALYTICS_ENVIRONMENT"]?.trim() ||
    (import.meta.env.DEV ? "development" : "production");
  const key = process.env["ANALYTICS_SERVER_KEY"]?.trim();
  const retention = Number(process.env["ANALYTICS_RETENTION_DAYS"] || 90);
  const zone = process.env["ANALYTICS_TIMEZONE"]?.trim() || "Asia/Karachi";
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: zone }).format(
    new Date(),
  );
  const enabled =
    process.env["ANALYTICS_ENABLED"] === "true" &&
    !!key &&
    /^[a-f0-9]{64}$/.test(key) &&
    ["development", "production"].includes(env) &&
    Number.isInteger(retention) &&
    retention >= 7 &&
    retention <= 730;
  return { key, env, retention, zone, enabled, today };
}
const json = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
function eligible(req: Request) {
  const { env, enabled } = settings(),
    h = req.headers;
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(
    new URL(req.url).hostname,
  );
  return (
    enabled &&
    !(env === "production" && (local || import.meta.env.DEV)) &&
    !hasSessionCookie() &&
    h.get("sec-gpc") !== "1" &&
    h.get("dnt") !== "1" &&
    !/bot|spider|crawler|lighthouse|headless|monitor|uptime|preview|curl|wget|playwright|selenium/i.test(
      h.get("user-agent") || "",
    ) &&
    !/prefetch|prerender/i.test(
      (h.get("purpose") || "") + (h.get("sec-purpose") || ""),
    )
  );
}
export function permission(req: Request) {
  try {
    return json({ enabled: eligible(req) });
  } catch {
    return json({ enabled: false });
  }
}
async function ingest(payload: Record<string, unknown>, timeout = 4000) {
  const { endpoint, publishable } = supabaseConfig();
  const { key, env } = settings();
  const db = createClient<Database>(endpoint, publishable, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  const { data, error } = await db
    .rpc("analytics_ingest", { input: { ...payload, key, env } })
    .abortSignal(AbortSignal.timeout(timeout));
  if (error) throw Error();
  return data === true;
}
// Called only for a newly committed inquiry. No client conversion event is accepted.
export async function conversion(req: Request) {
  try {
    const sid = req.headers.get("x-analytics-session");
    if (sid && z.string().uuid().safeParse(sid).success && eligible(req))
      await ingest({ op: "conversion", sid, event: crypto.randomUUID() }, 1200);
  } catch {
    /* An unavailable analytics service cannot change inquiry acceptance. */
  }
}
function acquisition(ref: string, values: string[]) {
  const [src, medium] = values;
  const host = ref.replace(/^www\./, "");
  const matches = (pattern: RegExp) => pattern.test(src || host);
  const source =
    medium === "email"
      ? "Email"
      : matches(/(^|\.)linkedin(\.com)?$/)
        ? "LinkedIn"
        : matches(/(^|\.)google(\.[a-z.]+)?$/)
          ? "Google"
          : matches(/(^|\.)(facebook|fb)(\.com)?$/)
            ? "Facebook"
            : matches(/(^|\.)instagram(\.com)?$/)
              ? "Instagram"
              : matches(/(^|\.)tiktok(\.com)?$/)
                ? "TikTok"
                : matches(/(^|\.)(youtube|youtu)(\.com|\.be)?$/)
                  ? "YouTube"
                  : matches(/(^|\.)(twitter|x|t\.co)(\.com)?$/)
                    ? "X"
                    : matches(/(^|\.)behance(\.net)?$/)
                      ? "Behance"
                      : matches(/(^|\.)vimeo(\.com)?$/)
                        ? "Vimeo"
                        : matches(/(^|\.)(bing|duckduckgo|yahoo|baidu)\./) ||
                            medium === "organic"
                          ? "Organic Search"
                          : values.some(Boolean)
                            ? "Campaign"
                            : ref
                              ? "Referral"
                              : "Direct / Unknown";
  return {
    source,
    referring: host || "None",
    campaign:
      values
        .map((v, i) => (v ? tags[i] + "=" + v : ""))
        .filter(Boolean)
        .join(" / ") || "Untagged",
  };
}
function device(req: Request) {
  const ua = req.headers.get("user-agent") || "";
  const country = (req as Request & { cf?: { country?: string } }).cf?.country;
  return {
    country:
      country && /^[A-Z]{2}$/.test(country) && country !== "XX"
        ? country
        : "Unknown",
    device: /ipad|tablet|android(?!.*mobile)/i.test(ua)
      ? "Tablet"
      : /mobi|iphone/i.test(ua)
        ? "Mobile"
        : /windows|macintosh|linux|x11/i.test(ua)
          ? "Desktop"
          : "Unknown",
    browser: /edg/i.test(ua)
      ? "Edge"
      : /firefox|fxios/i.test(ua)
        ? "Firefox"
        : /chrome|crios/i.test(ua)
          ? "Chrome"
          : /safari/i.test(ua)
            ? "Safari"
            : "Other",
    os: /android/i.test(ua)
      ? "Android"
      : /iphone|ipad|ipod/i.test(ua)
        ? "iOS"
        : /windows/i.test(ua)
          ? "Windows"
          : /mac os/i.test(ua)
            ? "macOS"
            : /linux/i.test(ua)
              ? "Linux"
              : "Other",
  };
}
async function read(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = "",
    bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if ((bytes += value.length) > 24000) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}
const report = z
  .object({
    op: z.enum(["config", "active", "report", "manage", "prune", "clear"]),
    env: z.enum(["development", "production"]).optional(),
    from: z.string().date().optional(),
    to: z.string().date().optional(),
    scope: z
      .enum([
        "summary",
        "overview",
        "pages",
        "projects",
        "audience",
        "traffic",
        "videos",
        "conversions",
      ])
      .optional(),
    confirm: z.enum(["clear", "prune"]).optional(),
  })
  .strict();
export async function handle(req: Request) {
  const deny = (status = 400) =>
    json({ error: "Analytics unavailable." }, status);
  try {
    if (
      req.headers.get("origin") !== new URL(req.url).origin ||
      req.headers.get("content-type")?.split(";")[0] !== "application/json"
    )
      return deny(403);
    const body = await read(req).catch(() => null);
    if (!body) return deny();
    const { env, zone, retention, enabled, today, key } = settings();
    if (body.op) {
      const user = await requireAdministrator().catch(() => null);
      if (!user) return deny(401);
      const q = report.safeParse(body);
      if (!q.success) return deny();
      const arg = q.data;
      if (arg.op === "config")
        return json({
          env,
          zone,
          retention,
          today,
          enabled,
          connected:
            enabled && (await ingest({ op: "check" }).catch(() => false)),
        });
      if (
        !arg.env ||
        (arg.op === "report" && (!arg.from || !arg.to || !arg.scope))
      )
        return deny();
      const { data, error } = await user.client.rpc("studio_analytics", {
        input: { ...arg, zone, retention },
      });
      return error ? deny() : json(data);
    }
    if (!eligible(req)) return deny(403);
    const parsed = batch.safeParse(body);
    if (!parsed.success) return deny();
    const { sid, visitor, events, campaign, referring } = parsed.data;
    const edge = !!(req as Request & { cf?: unknown }).cf;
    const ip = edge ? req.headers.get("cf-connecting-ip") : null;
    const bytes = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(key + ":" + today + ":" + (ip || "shared")),
    );
    const bucket = Array.from(new Uint8Array(bytes), (v) =>
      v.toString(16).padStart(2, "0"),
    ).join("");
    const ref =
      referring === new URL(req.url).hostname ||
      /[0-9]{7}|[a-z0-9]{24}/.test(referring)
        ? ""
        : referring;
    const ok = await ingest({
      op: "batch",
      sid,
      visitor,
      events,
      bucket,
      ...acquisition(ref, campaign.map(safeTag)),
      ...device(req),
    });
    return ok ? json(true) : deny(429);
  } catch {
    return deny(503);
  }
}
