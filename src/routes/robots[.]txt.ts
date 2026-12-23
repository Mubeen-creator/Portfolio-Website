import { createFileRoute } from "@tanstack/react-router";
import { origin, productionRequest } from "@/lib/public/origin";
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) =>
        new Response(
          productionRequest(request)
            ? `User-agent: *
Disallow: /admin
Disallow: /api/
Disallow: /_serverFn/
Disallow: /files/private-
Sitemap: ${origin}/sitemap.xml
`
            : "User-agent: *\nDisallow: /\n",
          {
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
            },
          },
        ),
    },
  },
});
