import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/work/ProjectDetail";
import { ButtonLink, ArrowIcon } from "@/components/ui/brand-button";
import { getAdjacentProjects, getProjectBySlug, getRelatedProjects } from "@/data/repository";
import { isValidWorkFilter } from "@/data/work-projects";

interface ProjectDetailSearch {
  category?: string;
}

export const Route = createFileRoute("/work/$slug")({
  validateSearch: (search: Record<string, unknown>): ProjectDetailSearch => {
    const raw = search["category"];
    if (isValidWorkFilter(raw)) return { category: raw };
    return {};
  },
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    const { prev, next } = getAdjacentProjects(params.slug);
    const related = getRelatedProjects(project, 3);
    return { project, prev, next, related };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project Not Found — Mubeen" },
          { name: "description", content: "This project is unavailable." },
          { name: "robots", content: "noindex" },
          { property: "og:title", content: "Project Not Found — Mubeen" },
          { property: "og:description", content: "This project is unavailable." },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ],
      };
    }
    const { project } = loaderData;
    const title = `${project.title} — ${project.brand ?? project.client} | Mubeen`;
    const description = project.description ?? `${project.subcategory ?? project.category} for ${project.brand ?? project.client}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetailRoute,
});

function ProjectDetailRoute() {
  const { project, prev, next, related } = Route.useLoaderData();
  const { category } = Route.useSearch();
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
    <main id="main-content" className="flex min-h-[calc(100svh-var(--nav-height))] items-center py-24 pt-[calc(var(--nav-height)+4rem)]">
      <div className="site-container">
        <div className="max-w-2xl border-y border-border py-14 md:py-20">
          <p className="text-eyebrow">Work / Unavailable</p>
          <h1 className="text-display mt-4 text-[clamp(2.75rem,8vw,6rem)]">Lost frame.</h1>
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
