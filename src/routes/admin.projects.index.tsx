import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/admin/Projects";
export const Route = createFileRoute("/admin/projects/")({
  component: Projects,
});
