import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/services/ServicesPage";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Mubeen" },
      { name: "description", content: "DTC & direct response ads, AI UGC & avatar ads, AI storytelling & commercials, and AI VSLs & faceless ads." },
      { property: "og:title", content: "Services — Mubeen" },
      { property: "og:description", content: "AI advertising and direct-response DTC video editing built to earn attention." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});
