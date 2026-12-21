import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/admin/Content";
export const Route = createFileRoute("/admin/services")({
  component: Services,
});
