import { createFileRoute } from "@tanstack/react-router";
import { AdminAuthLayout } from "@/components/admin/Layout";
export const Route = createFileRoute("/admin/login")({
  component: AdminAuthLayout,
});
