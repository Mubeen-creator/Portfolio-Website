import {
  createFileRoute,
  notFound,
  Outlet,
  useMatches,
} from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/Layout";

function requirePreview() {
  if (!import.meta.env.DEV || import.meta.env.PROD) throw notFound();
}
export const Route = createFileRoute("/admin")({
  beforeLoad: requirePreview,
  head: () => ({
    meta: [
      { title: "Studio Admin · Mubeen" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminBoundary,
  notFoundComponent: () => <main>Page not found</main>,
});
function AdminBoundary() {
  const login = useMatches({
    select: (matches) => matches.some((m) => m.routeId === "/admin/login"),
  });
  if (!import.meta.env.DEV) return null;
  return login ? <Outlet /> : <AdminLayout />;
}
