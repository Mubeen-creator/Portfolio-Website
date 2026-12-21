import { loadPage, pageHead } from "@/lib/public/content";
import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";

export const Route = createFileRoute("/")({
  loader: () => loadPage("home"),
  headers: () => ({ "Cache-Control": "no-store" }),
  head: ({ loaderData }) => pageHead(loaderData, "home"),
  component: Index,
});

function Index() {
  return (
    <main id="main-content">
      <Hero />
      <SelectedWork />
    </main>
  );
}
