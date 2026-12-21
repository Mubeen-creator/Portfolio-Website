import { createFileRoute } from "@tanstack/react-router";
import { Analytics } from "@/components/admin/Dashboard";
export const Route = createFileRoute("/admin/analytics")({
  component: Analytics,
});
