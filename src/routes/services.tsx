import { loadPage, pageHead } from "@/lib/public/content";
import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/services/ServicesPage";

export const Route = createFileRoute("/services")({
  loader: () => loadPage("services"),
  headers: () => ({ "Cache-Control": "no-store" }),
  head: ({ loaderData }) => pageHead(loaderData, "services"),
  component: ServicesPage,
});
