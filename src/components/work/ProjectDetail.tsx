import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project, WorkFilterKey } from "@/types/project";
import { useWebsite, fallbackImage } from "@/lib/public/useWebsite";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { ArchiveProjectCard } from "@/components/work/ArchiveProjectCard";
import { VideoModal } from "@/components/video/VideoModal";
import { ButtonLink, ArrowIcon } from "@/components/ui/brand-button";
import { Reveal } from "@/components/motion/Reveal";

interface ProjectDetailProps {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
  relatedProjects: Project[];
  returnCategory?: string | undefined;
}

export function ProjectDetail({
  project,
  prevProject,
  nextProject,
  relatedProjects,
  returnCategory,
}: ProjectDetailProps) {
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const validReturn: WorkFilterKey | undefined = useWebsite().categories.find(
    (c) => c.key === returnCategory,
  )?.key;
  const backSearch =
    validReturn && validReturn !== "ALL" ? { category: validReturn } : {};

  return (
    <main
      id="main-content"
      className="relative pt-[calc(var(--nav-height)+1.75rem)] md:pt-[calc(var(--nav-height)+2.5rem)]"
    >
      <article className="site-container pb-16 md:pb-24">
        {/* Back navigation */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            to="/work"
            search={backSearch}
            data-cursor="default"
            className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-foreground-2 transition-colors duration-200 hover:text-foreground"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden
            />
            Back to Work
          </Link>
          <span className="font-mono text-[13px] text-foreground-2">
            {[project.year, project.duration].filter(Boolean).join(" / ")}
          </span>
        </div>

        {/* Title Header */}
        <header className="grid gap-6 border-t border-border pt-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-eyebrow text-accent-text">
              {[project.brand, project.category].filter(Boolean).join(" / ")}
            </p>
            <h1 className="text-display break-words mt-3 text-[clamp(2.5rem,6.5vw,5.25rem)] leading-[0.98]">
              {project.title}
            </h1>
          </div>
          {project.description && (
            <p className="max-w-lg text-[17px] leading-relaxed text-foreground-2 lg:col-span-4 lg:pb-1">
              {project.description}
            </p>
          )}
        </header>

        {/* Primary Media Player — preserves original aspect ratio */}
        <Reveal trigger="mount" delay={0.1} className="mt-10 md:mt-12">
          <VideoPlayer
            projectSlug={project.slug}
            title={`${project.brand ?? project.client} — ${project.title}`}
            poster={project.thumbnail}
            posterAlt={`${project.brand ?? project.client} — ${project.title}`}
            aspect={project.aspect}
            duration={project.duration}
            youtubeId={project.youtubeId}
            videoUrl={project.videoUrl}
          />
        </Reveal>

        {/* Metadata Bar */}
        <dl className="mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-4">
          <MetaItem
            label="Brand / Client"
            value={`${project.brand ?? project.client}`}
          />
          <MetaItem
            label="Category"
            value={project.categories?.join(", ") || ""}
          />
          <MetaItem
            label="Format / Duration"
            value={[project.ratio, project.duration]
              .filter(Boolean)
              .join(" / ")}
          />
          <MetaItem
            label="Year"
            value={project.year ? String(project.year) : ""}
          />
          <MetaItem label="Platform" value={project.platform ?? ""} />
          <MetaItem label="Creative format" value={project.format ?? ""} />
        </dl>
        {project.external && !project.videoUrl && !project.youtubeId && (
          <a
            href={project.external}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block text-accent-text"
          >
            Open video
          </a>
        )}
        {project.overview && (
          <p className="mt-8 whitespace-pre-line text-lg">{project.overview}</p>
        )}

        {/* Optional Narrative Sections — only rendered when populated */}
        {(project.description ||
          project.role ||
          project.approach ||
          (project.tools && project.tools.length > 0)) && (
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              {project.description && (
                <section>
                  <h2 className="text-eyebrow mb-3">Overview</h2>
                  <p className="max-w-2xl text-[17px] leading-[1.65] text-foreground md:text-[18px]">
                    {project.description}
                  </p>
                </section>
              )}
              {project.role && (
                <section>
                  <h2 className="text-eyebrow mb-3">My Role</h2>
                  <p className="max-w-2xl text-[17px] leading-[1.65] text-foreground-2">
                    {project.role}
                  </p>
                </section>
              )}
              {project.approach && (
                <section>
                  <h2 className="text-eyebrow mb-3">Creative Approach</h2>
                  <p className="max-w-2xl text-[17px] leading-[1.65] text-foreground-2">
                    {project.approach}
                  </p>
                </section>
              )}
            </div>

            <aside className="space-y-8 lg:col-span-4 lg:col-start-9">
              {project.tools && project.tools.length > 0 && (
                <section>
                  <h2 className="text-eyebrow mb-3">Tools Used</h2>
                  <ul className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-border-strong bg-background-2/50 px-3.5 py-1.5 text-[14px] font-medium text-foreground"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {project.tags.length > 0 && (
                <section>
                  <h2 className="text-eyebrow mb-3">Tags</h2>
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-[14px] text-foreground-2"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </aside>
          </div>
        )}

        {/* Optional Supporting Media Gallery */}
        {project.additionalMedia && project.additionalMedia.length > 0 && (
          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-eyebrow mb-6">Supporting Frames</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {project.additionalMedia.map((media) => (
                <figure
                  key={media.id}
                  className="overflow-hidden rounded-lg border border-border bg-background-2"
                >
                  {media.type === "video" ? (
                    <VideoPlayer
                      projectSlug={project.slug}
                      gallerySlot={Number(media.id)}
                      title={media.alt}
                      poster={media.poster || project.thumbnail}
                      aspect={media.aspect}
                      videoUrl={media.url}
                      constrainVertical={false}
                    />
                  ) : (
                    <img
                      onError={fallbackImage}
                      src={media.url}
                      alt={media.alt}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  )}
                  {media.caption && (
                    <figcaption className="px-4 py-3 text-[14px] text-foreground-2">
                      {media.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Previous / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent projects"
            className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                to="/work/$slug"
                params={{ slug: prevProject.slug }}
                search={backSearch}
                data-cursor="default"
                className="group flex flex-col gap-1 rounded-lg bg-card/65 p-5 transition-colors duration-200 hover:bg-card"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[13px] text-foreground-2">
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden
                  />
                  Previous Project
                </span>
                <span className="mt-1 font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent-text">
                  {prevProject.title}
                </span>
                <span className="text-[14px] text-foreground-2">
                  {prevProject.brand ?? prevProject.client} ·{" "}
                  {prevProject.category}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextProject && (
              <Link
                to="/work/$slug"
                params={{ slug: nextProject.slug }}
                search={backSearch}
                data-cursor="default"
                className="group flex flex-col items-end gap-1 rounded-lg bg-card/65 p-5 text-right transition-colors duration-200 hover:bg-card"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[13px] text-foreground-2">
                  Next Project
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
                <span className="mt-1 font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent-text">
                  {nextProject.title}
                </span>
                <span className="text-[14px] text-foreground-2">
                  {nextProject.brand ?? nextProject.client} ·{" "}
                  {nextProject.category}
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>

      {/* Related Work */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-border py-14 md:py-20">
          <div className="site-container">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="text-display text-[clamp(1.9rem,4vw,3rem)]">
                Related Work
              </h2>
              <ButtonLink
                to="/work"
                search={backSearch}
                variant="link"
                size="none"
                className="text-[15px]"
              >
                All Work <ArrowIcon />
              </ButtonLink>
            </div>
            <div className="portfolio-grid">
              {relatedProjects.map((related, idx) => (
                <ArchiveProjectCard
                  key={related.id}
                  project={related}
                  index={idx}

                  activeFilter={validReturn}
                  onQuickPreview={setPreviewProject}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="accent-wash border-t border-border py-16 md:py-24">
        <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow">Like what you see?</p>
            <h2 className="text-display break-words mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)]">
              Let&apos;s make{" "}
              <span className="text-accent-text">something great.</span>
            </h2>
          </div>
          <ButtonLink to="/contact" size="lg">
            Let&apos;s Work <ArrowIcon />
          </ButtonLink>
        </div>
      </section>

      <VideoModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </main>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-eyebrow">{label}</dt>
      <dd className="mt-1.5 text-[16px] font-medium text-foreground">
        {value}
      </dd>
    </div>
  );
}
