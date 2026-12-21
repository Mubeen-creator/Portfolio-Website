import { createFileRoute } from "@tanstack/react-router";
import { Editor } from "@/components/admin/Projects";
export const Route = createFileRoute("/admin/projects/new")({
  component: Editor,
});
