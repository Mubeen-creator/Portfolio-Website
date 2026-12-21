import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/about/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Muhammad Mubeen" },
      {
        name: "description",
        content:
          "Muhammad Mubeen: AI Creative Specialist & DTC Video Editor with 3+ years focused on health & wellness performance creative.",
      },
      { property: "og:title", content: "About — Muhammad Mubeen" },
      {
        property: "og:description",
        content:
          "I make ads worth watching. AI advertising, DTC editing and UGC creative.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
