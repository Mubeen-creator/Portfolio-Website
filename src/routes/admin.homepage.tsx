import { createFileRoute } from "@tanstack/react-router";
import { Homepage } from "@/components/admin/Content";
export const Route = createFileRoute("/admin/homepage")({
  component: Homepage,
});
