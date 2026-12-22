import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/analytics")({
  server: {
    handlers: {
      GET: async ({ request }) =>
        (await import("@/lib/analytics/api.server")).permission(request),
      POST: async ({ request }) =>
        (await import("@/lib/analytics/api.server")).handle(request),
    },
  },
});
