import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mubeen — AI Creative Specialist & DTC Video Editor" },
      {
        name: "description",
        content:
          "I turn creative briefs into performance-driven DTC ads through realistic AI UGC, cinematic storytelling and direct response editing.",
      },
      {
        property: "og:title",
        content: "Mubeen — AI Creative Specialist & DTC Video Editor",
      },
      {
        property: "og:description",
        content:
          "AI advertising, direct-response editing and UGC creative for DTC brands that want attention.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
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
