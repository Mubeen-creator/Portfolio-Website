import { loadPage, pageHead } from "@/lib/public/content";
import { createFileRoute } from "@tanstack/react-router";
import { WorkArchive } from "@/components/work/WorkArchive";

interface WorkSearch {
  category?: string;
}

export const Route = createFileRoute("/work/")({
  validateSearch: (search: Record<string, unknown>): WorkSearch => {
    const raw = search["category"];
    if (typeof raw === "string") return { category: raw };
    return {};
  },
  loader: () => loadPage("work"),
  headers: () => ({ "Cache-Control": "no-store" }),
  head: ({ loaderData }) => pageHead(loaderData, "work"),
  component: WorkPage,
});

function WorkPage() {
  const { category } = Route.useSearch();
  return <WorkArchive initialCategory={category} />;
}
