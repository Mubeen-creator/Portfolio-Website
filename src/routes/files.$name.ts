import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/files/$name")({
  server: {
    handlers: {
      GET: async ({ request, params }) =>
        (await import("@/lib/media/r2.server")).deliver(request, params.name),
      HEAD: async ({ request, params }) =>
        (await import("@/lib/media/r2.server")).deliver(request, params.name),
    },
  },
});
