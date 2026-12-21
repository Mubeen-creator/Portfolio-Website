import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/work/ProjectDetail";
import { ButtonLink, ArrowIcon } from "@/components/ui/brand-button";
import { loadPage, pageHead } from "@/lib/public/content";
interface ProjectDetailSearch {
  category?: string;
}

export const Route = createFileRoute("/work/$slug")({
  validateSearch: (search: Record<string, unknown>): ProjectDetailSearch => {
    const raw = search["category"];
    if (typeof raw === "string") return { category: raw };
    return {};
  },
  loader: async ({ params }) => {
    const data = await loadPage("project", params.slug);
    if (
      data.website &&
      !data.website.projects.some((p) => p.slug === params.slug)
    )
      throw notFound();
    return data;
  },
  headers: () => ({ "Cache-Control": "no-store" }),
  head: ({ loaderData, params }) =>
    pageHead(loaderData, "project", params.slug),
  notFoundComponent: ProjectNotFound,
  component: ProjectDetailRoute,
});

function ProjectDetailRoute() {
  const { website } = Route.useLoaderData();
  const { slug } = Route.useParams();
  const { category } = Route.useSearch();
  const all = website?.projects ?? [];
  const index = all.findIndex((p) => p.slug === slug);
  const project = all[index];
  if (!project) return <ProjectNotFound />;
  const prev = all[index - 1] ?? null,
    next = all[index + 1] ?? null;
  const related = all
    .filter(
      (p) =>
        p !== project &&
        p.categories?.some((c) => project.categories?.includes(c)),
    )
    .slice(0, 3);
  return (
    <ProjectDetail
      project={project}
      prevProject={prev}
      nextProject={next}
      relatedProjects={related}
      returnCategory={category}
    />
  );
}

function ProjectNotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[calc(100svh-var(--nav-height))] items-center py-24 pt-[calc(var(--nav-height)+4rem)]"
    >
      <div className="site-container">
        <div className="max-w-2xl border-y border-border py-14 md:py-20">
          <p className="text-eyebrow">Work / Unavailable</p>
          <h1 className="text-display mt-4 text-[clamp(2.75rem,8vw,6rem)]">
            Lost frame.
          </h1>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-foreground-2">
            This project is no longer in the current archive.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink to="/work" size="lg">
              Return to Work <ArrowIcon />
            </ButtonLink>
            <ButtonLink to="/" variant="outline" size="lg">
              Go Home
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  );
}
