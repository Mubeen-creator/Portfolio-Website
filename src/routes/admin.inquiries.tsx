import { createFileRoute } from "@tanstack/react-router";
import { Inquiries } from "@/components/admin/Inquiries";
export const Route = createFileRoute("/admin/inquiries")({
  component: Inquiries,
});
