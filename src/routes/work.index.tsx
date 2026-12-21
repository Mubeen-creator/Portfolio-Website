import { createFileRoute } from "@tanstack/react-router";
import { WorkArchive } from "@/components/work/WorkArchive";
import { isValidWorkFilter } from "@/data/work-projects";

interface WorkSearch {
  category?: string;
}

export const Route = createFileRoute("/work/")({
  validateSearch: (search: Record<string, unknown>): WorkSearch => {
    const raw = search["category"];
    if (isValidWorkFilter(raw)) return { category: raw };
    return {};
  },
  head: () => ({
    meta: [
      { title: "Selected Work — Mubeen" },
      { name: "description", content: "DTC ads, AI creative, motion design and visual storytelling by Mubeen." },
      { property: "og:title", content: "Selected Work — Mubeen" },
      { property: "og:description", content: "A visual archive of DTC ads, AI creative and motion design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const { category } = Route.useSearch();
  return <WorkArchive initialCategory={category} />;
}
