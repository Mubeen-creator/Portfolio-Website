import "@tanstack/react-start/server-only";
import { z } from "zod";
export type Channel = "admin" | "client";
export type Gateway = (data: Record<string, unknown>) => Promise<unknown>;
type Job = {
  attempt: number;
  name: string;
  email: string;
  company: string | null;
  budget: string | null;
  project_type: string | null;
  project_details: string;
  submitted_at: string;
};
const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const address = z.string().email().max(254);
export function config() {
  const env = process.env;
  const value = (k: string) => env[k]?.trim() || "";
  const from = value("CONTACT_FROM_EMAIL") || "onboarding@resend.dev",
    to = value("CONTACT_NOTIFICATION_EMAIL"),
    api = value("RESEND_API_KEY");
  const admin =
    (value("CONTACT_ADMIN_NOTIFICATIONS_ENABLED") || "true").toLowerCase() ===
    "true";
  const client = value("CONTACT_AUTOREPLY_ENABLED").toLowerCase() === "true";
  const testSender = from.toLowerCase().endsWith("@resend.dev");
  const problem = !api
    ? "Resend key missing."
    : !address.safeParse(from).success
      ? "Invalid sender address."
      : !address.safeParse(to).success
        ? "Invalid notification recipient."
        : "";
  const site =
    value("SITE_URL") || (import.meta.env.DEV ? "http://localhost:8080" : "");
  const url = URL.canParse(site) ? new URL(site) : null;
  const local =
    !!url && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  const origin =
    url &&
    site.replace(/\/$/, "") === url.origin &&
    ((local && import.meta.env.DEV) ||
      (!local && url.protocol === "https:" && url.hostname.includes(".")))
      ? url.origin
      : "";
  const sitekey = import.meta.env["VITE_TURNSTILE_SITE_KEY"]?.trim() || "",
    secret = value("TURNSTILE_SECRET_KEY");
  const dummy = (s: string) => /^[123]x000000/.test(s);
  const testing = dummy(sitekey) || dummy(secret);
  const challenge =
    !!(sitekey && secret) &&
    (!testing ||
      (import.meta.env.DEV && local && dummy(sitekey) && dummy(secret)));
  return {
    from,
    to,
    api,
    admin,
    client,
    testSender,
    problem,
    origin,
    local,
    testing,
    challenge,
    secret,
    key: value("INQUIRY_SERVER_KEY"),
  };
}
type Config = ReturnType<typeof config>;
export function template(c: Config, channel: Channel, id: string, j: Job) {
  const admin = channel === "admin";
  const first = j.name.split(/\s+/)[0] || "";
  const greeting = /^[\p{L}\p{M}'-]{1,40}$/u.test(first) ? first : "there";
  const subject = admin
    ? [
        "New Project Inquiry",
        j.project_type || "General",
        j.name,
        `[INQ-${id.slice(0, 8).toUpperCase()}]`,
      ]
        .join(" — ")
        .replace(/\p{Cc}/gu, " ")
    : "Thanks for reaching out, " + greeting + "!";
  const title = admin ? "New project inquiry" : "Hi " + greeting + ",";
  const body = admin
    ? [
        "Client: " + j.name,
        "Email: " + j.email,
        "Company: " + (j.company || "—"),
        "Project: " + (j.project_type || "—"),
        "Budget: " + (j.budget || "—"),
        "Submitted: " + new Date(j.submitted_at).toUTCString(),
        j.project_details,
      ]
    : [
        "Thank you for sharing your project details. I’ll personally review your inquiry and get back to you soon to discuss the next steps.",
        "In the meantime, feel free to explore more of my work.",
        "Best regards,\nMuhammad Mubeen\nAI Creative Specialist & DTC Video Editor",
      ];
  const links = admin
    ? [
        [
          "Reply to client",
          "mailto:" + encodeURIComponent(j.email).replace("%40", "@"),
        ],
        ["View inquiry in dashboard", c.origin + "/admin/inquiries#" + id],
      ]
    : c.local
      ? []
      : [["View my work", c.origin + "/work"]];
  const html =
    '<div style="max-width:580px;margin:auto;padding:28px;background:#191b19;color:#fafafa;font:16px/1.6 Arial,sans-serif;overflow-wrap:anywhere"><strong style="color:#c0ff47">MUBEEN.</strong><h1 style="font-size:25px">' +
    escape(title) +
    "</h1>" +
    body
      .map((line) => "<p>" + escape(line).replaceAll("\n", "<br>") + "</p>")
      .join("") +
    links
      .map(
        ([label, url]) =>
          '<a style="display:inline-block;background:#c0ff47;color:#131513;border-radius:24px;padding:10px 16px;margin:6px;text-decoration:none" href="' +
          escape(url!) +
          '">' +
          label +
          "</a>",
      )
      .join("") +
    "</div>";
  return {
    subject,
    html,
    text: [title, ...body, ...links.map((l) => l.join(" — "))].join("\n\n"),
    to: admin ? c.to : j.email,
    from: c.from,
    reply_to: admin ? j.email : c.to,
  };
}
async function send(c: Config, payload: object, key: string) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + c.api,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
    });
    const result = await res.json().catch(() => null);
    if (res.ok && typeof result?.id === "string")
      return { provider: result.id, reason: "", temporary: false };
    return {
      reason:
        res.status === 403
          ? "Check sender domain verification and test recipient permissions."
          : res.status === 401
            ? "Check Resend API key."
            : res.status === 422
              ? "Check sender and recipient addresses."
              : "Provider unavailable or request rejected.",
      temporary: res.status === 429 || res.status >= 500,
    };
  } catch {
    return { reason: "Provider request timed out or failed.", temporary: true };
  }
}
export async function testMail(c: Config) {
  if (c.problem) return c.problem;
  return (
    await send(
      c,
      {
        from: c.from,
        to: c.to,
        subject: "MUBEEN. Notification test",
        text: "Your studio notification settings are working.",
      },
      crypto.randomUUID(),
    )
  ).reason;
}
export async function deliver(
  c: Config,
  db: Gateway,
  id: string,
  channel: Channel,
) {
  const j = (await db({ op: "claim", channel, id })) as Job | null;
  if (!j) return "Already processed, busy or retry window closed.";
  const problem =
    c.problem ||
    (!c[channel]
      ? "Disabled by configuration."
      : channel === "client" && c.testSender
        ? "A verified custom domain is required."
        : "");
  let result: { reason: string; provider?: string } = { reason: problem };
  if (!problem) {
    const payload = template(c, channel, id, j);
    for (let i = 0; i < 2; i++) {
      const outcome = await send(c, payload, "inquiry-" + id + "-" + channel);
      result = outcome;
      if (!outcome.temporary) break;
      if (!i) await new Promise((r) => setTimeout(r, 1100));
    }
  }
  await db({
    op: "finish",
    id,
    channel,
    attempt: j.attempt,
    reason: result.reason,
    provider: result.provider,
  });
  return result.reason;
}
