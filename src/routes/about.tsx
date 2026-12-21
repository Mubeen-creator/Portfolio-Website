import { loadPage, pageHead } from "@/lib/public/content";
import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/about/AboutPage";

export const Route = createFileRoute("/about")({
  loader: () => loadPage("about"),
  headers: () => ({ "Cache-Control": "no-store" }),
  head: ({ loaderData }) => pageHead(loaderData, "about"),
  component: AboutPage,
});
