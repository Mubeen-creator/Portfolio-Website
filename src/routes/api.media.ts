import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/media")({
  server: {
    handlers: {
      POST: async ({ request }) =>
        (await import("@/lib/media/r2.server")).manage(request),
    },
  },
});
