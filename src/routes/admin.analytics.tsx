import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
const Analytics = lazy(() =>
  import("@/components/admin/Analytics").then((m) => ({
    default: m.Analytics,
  })),
);
export const Route = createFileRoute("/admin/analytics")({
  component: () => (
    <Suspense fallback={<p>Loading analytics...</p>}>
      <Analytics />
    </Suspense>
  ),
});
