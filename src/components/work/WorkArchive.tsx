import { record } from "@/lib/analytics/client";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  Button,
  ButtonLink,
  ArrowDiagonal,
} from "@/components/ui/brand-button";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { WorkFilterBar } from "@/components/work/WorkFilterBar";
import { ArchiveProjectCard } from "@/components/work/ArchiveProjectCard";
import { VideoModal } from "@/components/video/VideoModal";
import { useWebsite } from "@/lib/public/useWebsite";
import type { Project, WorkFilterKey } from "@/types/project";

interface WorkArchiveProps {
  initialCategory?: string | undefined;
}

export function WorkArchive({ initialCategory }: WorkArchiveProps) {
  const navigate = useNavigate();

  const { projects, categories } = useWebsite();
  const siteConfig = {
    categories: [
      { key: "ALL", label: "All Work", matches: [] },
      ...categories.map((c) => ({ ...c, matches: [c.label] })),
    ],
  };
  const selected = categories.find(
    (c) =>
      c.key === initialCategory ||
      c.key === initialCategory?.toLowerCase().replaceAll("_", "-"),
  );
  const activeFilter = selected?.key ?? "ALL";
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const counts = Object.fromEntries(
    siteConfig.categories.map((c) => [
      c.key,
      c.key === "ALL"
        ? projects.length
        : projects.filter((p) => p.categories?.includes(c.label)).length,
    ]),
  );
  const filtered = selected
    ? projects.filter((p) => p.categories?.includes(selected.label))
    : projects;
  function handleSelectFilter(filter: WorkFilterKey) {
    record({ type: "filter", filter });
    navigate({
      to: "/work",
      search: filter === "ALL" ? {} : { category: filter },
      replace: true,
      resetScroll: false,
    });
  }

  return (
    <main id="main-content" className="relative pt-[var(--nav-height)]">
      {/* Compact editorial header — filters & first thumbnails stay visible above the fold */}
      <header className="accent-wash  py-7 md:py-9">
        <div className="site-container">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
            <div>
              <Reveal
                trigger="mount"
                delay={0.05}
                y={8}
                className="text-eyebrow flex items-center gap-2.5"
              >
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                Selected Work
              </Reveal>
              <h1 className="text-display mt-2.5 text-[clamp(2.5rem,6vw,5rem)] leading-[0.95]">
                <LineReveal
                  delay={0.1}
                  lines={[
                    <span key="w">
                      The work<span className="text-accent-text">.</span>
                    </span>,
                  ]}
                />
              </h1>
            </div>
            <Reveal
              trigger="mount"
              delay={0.22}
              y={12}
              as="p"
              className="max-w-md text-[15px] leading-relaxed text-foreground-2 md:pb-1 md:text-[17px]"
            >
              {categories.map((c) => c.label).join(", ")}
            </Reveal>
          </div>
        </div>
      </header>

      {/* Borderless Sticky Filter Bar with shared layoutId lime pill */}
      <LayoutGroup id="work-archive-filters">
        <WorkFilterBar
          categories={siteConfig.categories}
          activeFilter={activeFilter}
          counts={counts}
          onSelect={handleSelectFilter}
        />
      </LayoutGroup>

      {/* Portfolio Content — smooth local filter transitions (never full-page transition) */}
      <section className="py-8 md:py-10 lg:py-12">
        <div className="site-container">
          <div className="mb-6 flex items-baseline justify-between gap-4 pb-3">
            <h2 className="text-eyebrow text-foreground">
              {activeFilter === "ALL"
                ? "Selected Projects"
                : (siteConfig.categories.find((c) => c.key === activeFilter)
                    ?.label ?? activeFilter)}
            </h2>
            <p className="font-mono text-[13px] font-medium tabular-nums text-foreground-2">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}
            </p>
          </div>

          {filtered.length ? (
            <motion.div className="portfolio-grid">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, index) => (
                  <ArchiveProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    priority={index < 3}
                    activeFilter={activeFilter}
                    onQuickPreview={setPreviewProject}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="rounded-lg bg-card/60 px-6 py-16 text-center">
              <p className="font-display text-2xl font-semibold text-foreground">
                {projects.length
                  ? "No projects in this category yet."
                  : "No published work yet."}
              </p>
              <p className="mt-2 text-[16px] text-foreground-2">
                {projects.length
                  ? "Explore another category or view the full archive."
                  : "New projects will appear here when published."}
              </p>
              {!!projects.length && (
                <div className="mt-6">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => handleSelectFilter("ALL")}
                  >
                    View All Work
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="accent-wash border-t border-border py-16 md:py-24">
        <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <p className="text-eyebrow">Have a project in mind?</p>
            <h2 className="text-display mt-3 text-[clamp(2.5rem,6vw,5.25rem)]">
              Let&apos;s work<span className="text-accent-text">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink to="/contact" size="lg">
              Start a Project <ArrowDiagonal />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <VideoModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </main>
  );
}
