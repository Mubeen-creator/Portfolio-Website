import { productionRequest } from "./public/origin";

export function secureResponse(request: Request, response: Response) {
  const headers = new Headers(response.headers);
  const path = new URL(request.url).pathname;
  const internal =
    /^\/(admin|api|_serverFn)(?:\/|$)/i.test(path) ||
    path.startsWith("/files/private-");
  if (internal || !productionRequest(request) || response.status >= 400)
    headers.set("X-Robots-Tag", "noindex, nofollow");
  if (internal || response.status >= 400 || headers.has("set-cookie"))
    headers.set("Cache-Control", "private, no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("X-Frame-Options", "DENY");
  headers.set(
    "Content-Security-Policy",
    "base-uri 'self'; frame-ancestors 'none'; object-src 'none'",
  );
  if (
    headers.get("content-type")?.includes("text/html") &&
    import.meta.env.PROD
  )
    headers.set(
      "Content-Security-Policy-Report-Only",
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; media-src 'self' blob: https:; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com; connect-src 'self' https://*.r2.cloudflarestorage.com https://challenges.cloudflare.com https://*.supabase.co",
    );
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
