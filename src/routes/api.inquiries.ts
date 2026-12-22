import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/inquiries")({
  server: {
    handlers: {
      POST: async ({ request }) =>
        (await import("@/lib/inquiries/server.server")).handle(request),
    },
  },
});
