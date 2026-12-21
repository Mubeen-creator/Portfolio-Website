import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/admin/Content";
export const Route = createFileRoute("/admin/about")({ component: About });
