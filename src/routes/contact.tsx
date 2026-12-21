import { loadPage, pageHead } from "@/lib/public/content";
import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/contact/ContactPage";

export const Route = createFileRoute("/contact")({
  loader: () => loadPage("contact"),
  headers: () => ({ "Cache-Control": "no-store" }),
  head: ({ loaderData }) => pageHead(loaderData, "contact"),
  component: ContactPage,
});
