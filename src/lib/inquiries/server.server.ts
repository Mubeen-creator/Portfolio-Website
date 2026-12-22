import { conversion } from "../analytics/api.server";
import "@tanstack/react-start/server-only";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireAdministrator } from "../supabase/server";
import { supabaseConfig } from "../supabase/config";
import type { Database } from "../supabase/database.types";
import { validateInquiry } from "../contact";
import { config, deliver, testMail, type Gateway } from "./mail.server";

const id = z.string().uuid(),
  field = z.string().trim();
const schema = z.union([
  z
    .object({
      op: z.literal("submit"),
      request: id,
      token: z.string().min(1).max(2048),
      website: z.literal(""),
      name: field.max(100),
      email: field.email().max(254),
      company: field.max(150),
      projectType: field.max(120),
      budget: field.max(80),
      details: field
        .min(20)
        .max(4000)
        .refine((s) => !/\p{Cc}/u.test(s.replace(/[\r\n\t]/g, ""))),
    })
    .strict(),
  z.object({ op: z.enum(["summary", "settings", "test"]) }).strict(),
  z
    .object({
      op: z.literal("list"),
      folder: z.enum([
        "all",
        "read",
        "unread",
        "starred",
        "replied",
        "archived",
      ]),
      type: field.max(200),
      budget: field.max(200),
      day: z.union([z.literal(""), z.string().date()]),
      search: field.max(250),
      sort: z.enum(["newest", "oldest"]),
      page: z.number().int().min(1).max(100000),
    })
    .strict(),
  z.object({ op: z.literal("detail"), id }).strict(),
  z
    .object({
      op: z.literal("retry"),
      id,
      channel: z.enum(["admin", "client"]),
    })
    .strict(),
  z
    .object({
      op: z.enum(["star", "archived", "restore", "replied", "read", "unread"]),
      id,
      expected: field.datetime({ offset: true }),
    })
    .strict(),
  z
    .object({
      op: z.literal("notes"),
      id,
      expected: field.datetime({ offset: true }),
      notes: z.string().max(8000),
    })
    .strict(),
  z
    .object({
      op: z.literal("delete"),
      id,
      expected: field.datetime({ offset: true }),
      confirmed: z.literal(true),
    })
    .strict(),
]);
async function body(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) return null;
  let raw = "",
    length = 0;
  const decoder = new TextDecoder();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if ((length += value.length) > 52000) {
      await reader.cancel();
      return null;
    }
    raw += decoder.decode(value, { stream: true });
  }
  return JSON.parse(raw + decoder.decode());
}
async function fingerprint(key: string, value: string) {
  const bytes = new TextEncoder();
  const secret = await crypto.subtle.importKey(
    "raw",
    bytes.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const hash = await crypto.subtle.sign(
    "HMAC",
    secret,
    bytes.encode(Math.floor(Date.now() / 86400000) + "-" + value),
  );
  return Array.from(new Uint8Array(hash), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
function gateway(key: string): Gateway {
  const { endpoint, publishable } = supabaseConfig();
  const db = createClient<Database>(endpoint, publishable, {
    global: {
      fetch: (url, init) =>
        fetch(url, { ...init, signal: AbortSignal.timeout(4500) }),
    },
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
  return async (input) => {
    if (!key) throw Error();
    const { data, error } = await db.rpc("inquiry_gateway", {
      input: { ...input, key },
    });
    if (error) throw Error();
    return data;
  };
}
export async function handle(req: Request) {
  const reply = (value: unknown, status = 200) =>
    Response.json(value, {
      status,
      headers: { "Cache-Control": "private, no-store" },
    });
  const fail = (
    status = 400,
    error = "Unable to submit. Please check your information and try again.",
  ) => reply({ error }, status);
  try {
    const c = config(),
      origin = new URL(req.url).origin;
    if (
      req.headers.get("origin") !== origin ||
      req.headers.get("content-type")?.split(";")[0] !== "application/json"
    )
      return fail(403);
    const parsed = schema.safeParse(await body(req).catch(() => null));
    if (!parsed.success) return fail();
    const input = parsed.data;
    const db = gateway(c.key);
    if (input.op === "submit") {
      if (!c.origin || origin !== c.origin || !c.challenge || !c.key)
        return fail(503);
      if (Object.keys(validateInquiry(input)).length) return fail();
      const limit = async (v: string, n: number) =>
        Number(await db({ op: "limit", bucket: await fingerprint(c.key, v) })) >
        n;
      const ip = req.headers.get("cf-connecting-ip");
      if (
        (await limit("email:" + input.email.toLowerCase(), 12)) ||
        (await limit("network:" + (ip || "shared"), ip ? 100 : 500))
      )
        return fail(429);
      const res = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({
            secret: c.secret,
            response: input.token,
          }),
          signal: AbortSignal.timeout(5000),
        },
      );
      const check = (await res.json()) as {
        success: boolean;
        hostname: string;
        action: string;
      };
      if (
        !res.ok ||
        check.success !== true ||
        (!c.testing &&
          (check.hostname !== new URL(origin).hostname ||
            check.action !== "inquiry"))
      )
        return fail(400);
      const saved = await db({
        op: "submit",
        request: input.request,
        name: input.name,
        email: input.email,
        details: input.details,
        company: input.company,
        projectType: input.projectType,
        budget: input.budget,
        admin: c.admin,
        client: c.client && !c.testSender,
      });
      if (saved === false) return fail(429);
      if (saved === "duplicate") return reply({ success: true });
      if (!id.safeParse(saved).success || typeof saved !== "string")
        return fail(503);
      await Promise.allSettled([
        conversion(req),
        ...(c.admin ? [deliver(c, db, saved, "admin")] : []),
        ...(c.client && !c.testSender ? [deliver(c, db, saved, "client")] : []),
      ]);
      return reply({ success: true });
    }
    const auth = await requireAdministrator().catch(() => null);
    if (!auth) return fail(401, "Sign in as an administrator.");
    const { client } = auth;
    if (input.op === "settings") {
      const { error } = await client.rpc("studio_inquiries", {
        input: { op: "summary" },
      });
      const connected =
        !error && (await db({ op: "check" }).catch(() => false)) === true;
      return reply({
        value: {
          database: !error,
          connected,
          ready: !!(connected && c.challenge && c.origin === origin),
          turnstile: c.challenge,
          testing: c.testing,
          resend: !!c.api,
          admin: c.admin,
          client: c.client,
          problem:
            c.problem ||
            (!c.origin || origin !== c.origin
              ? "Check SITE_URL."
              : c.testSender
                ? "Test sender only. Use a verified custom domain for client replies."
                : ""),
        },
      });
    }
    if (input.op === "test") {
      const reason = await testMail(c);
      return reason ? fail(400, reason) : reply({ value: true });
    }
    if (input.op === "retry") {
      if (!c.origin || origin !== c.origin) return fail(400, "Check SITE_URL.");
      const reason = await deliver(c, db, input.id, input.channel);
      return reason ? fail(400, reason) : reply({ value: true });
    }
    const { data, error } = await client.rpc("studio_inquiries", { input });
    if (error)
      return fail(
        400,
        error.code === "PGRST202"
          ? "Apply migration 008."
          : error.message === "stale"
            ? "Inquiry changed. Refresh and retry."
            : "Inquiry unavailable. Refresh and try again.",
      );
    return reply({ value: data });
  } catch {
    return fail(503, "Service unavailable. Please try again shortly.");
  }
}
