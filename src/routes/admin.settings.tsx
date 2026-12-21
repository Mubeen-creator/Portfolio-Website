import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "@/components/admin/Content";
export const Route = createFileRoute("/admin/settings")({
  component: Settings,
});
