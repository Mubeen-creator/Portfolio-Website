export const publicPath =
  /^\/(?:about|services|contact|work(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?)?$/;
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
