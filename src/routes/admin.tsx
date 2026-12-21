import {
  createFileRoute,
  redirect,
  Outlet,
  useMatches,
} from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/Layout";

import { checkAdmin } from "@/lib/supabase/auth";
export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    const login = location.pathname.replace(/\/$/, "") === "/admin/login";
    const authorized = await checkAdmin().catch(() => false);
    if (!login && !authorized)
      throw redirect({ to: "/admin/login", replace: true });
    if (login && authorized) throw redirect({ to: "/admin", replace: true });
  },
  headers: () => ({ "Cache-Control": "private, no-store" }),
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

  return login ? <Outlet /> : <AdminLayout />;
}
