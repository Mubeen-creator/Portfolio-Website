import { createFileRoute } from "@tanstack/react-router";
import { Categories } from "@/components/admin/Content";
export const Route = createFileRoute("/admin/categories")({
  component: Categories,
});
