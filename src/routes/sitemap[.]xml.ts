import { createFileRoute } from "@tanstack/react-router";
import { origin, productionRequest } from "@/lib/public/origin";
import { loadPage } from "@/lib/public/content";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!productionRequest(request))
          return new Response("Not found", { status: 404 });
        const { website } = await loadPage("work");
        if (!website)
          return new Response("Temporarily unavailable", {
            status: 503,
            headers: { "Retry-After": "300" },
          });
        const paths = [
          "/",
          "/work",
          "/services",
          "/about",
          "/contact",
          "/privacy",
          ...website.projects
            .filter((p) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug))
            .map((p) => "/work/" + encodeURIComponent(p.slug)),
        ];
        const urls = [...new Set(paths)].map(
          (path) =>
            "<url><loc>" +
            (origin + path)
              .replaceAll("&", "&amp;")
              .replaceAll("<", "&lt;")
              .replaceAll(">", "&gt;") +
            "</loc></url>",
        );
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("\n")}</urlset>`,
          {
            headers: {
              "Content-Type": "application/xml; charset=utf-8",
              "Cache-Control": "no-store",
            },
          },
        );
      },
    },
  },
});
