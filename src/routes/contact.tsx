import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/contact/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Mubeen" },
      {
        name: "description",
        content:
          "Start a project with Mubeen — AI Creative Specialist & DTC Video Editor crafting direct-response ads, AI UGC, commercials and VSLs.",
      },
      { property: "og:title", content: "Contact — Mubeen" },
      {
        property: "og:description",
        content: "Tell me about your brand and what you're trying to make.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});
