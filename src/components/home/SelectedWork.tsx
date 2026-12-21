import { useWebsite } from "@/lib/public/useWebsite";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveProjectCard } from "@/components/work/ArchiveProjectCard";
import { VideoModal } from "@/components/video/VideoModal";
import { ButtonLink, ArrowIcon } from "@/components/ui/brand-button";
import { LineReveal, Reveal } from "@/components/motion/Reveal";

import type { Project } from "@/types/project";

export function SelectedWork() {
  const { projects, home } = useWebsite();
  const words = home.closing.split(/(?<=\?)\s+|\n/);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  return (
    <section
      id="work"
      className="relative border-t border-border py-16 md:py-24 lg:py-28"
    >
      {!!projects.length && (
        <div className="site-container">
          <SectionHeading
            index="01"
            eyebrow="Portfolio"
            title="Selected Work"
            description="A selection of DTC ads, AI UGC, AI commercials and storytelling-led edits."
          />

          <div className="mt-12 portfolio-grid">
            {projects.map((project, index) => (
              <ArchiveProjectCard
                key={project.id}
                project={project}
                index={index}

                priority={index < 3}
                onQuickPreview={setPreviewProject}
              />
            ))}
          </div>

          <Reveal className="mt-14 flex justify-center md:mt-16">
            <ButtonLink to="/work" variant="outline" size="lg">
              View All Work <ArrowIcon />
            </ButtonLink>
          </Reveal>
        </div>
      )}

      <div className="site-container mt-16 grid items-end gap-7 md:mt-24 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-eyebrow mb-4">{home.available && home.label}</p>
          <h2 className="text-display text-[min(11vw,6rem)] md:text-[min(6.7vw,6rem)]">
            <LineReveal
              trigger="view"
              lines={words.map((word, i) =>
                i ? (
                  <span key={i} className="text-accent-text">
                    {word}
                  </span>
                ) : (
                  word
                ),
              )}
            />
          </h2>
        </div>
        <Reveal>
          <p className="mb-5 max-w-md text-lg text-foreground-2">
            Whether you need a single creative or ongoing ad production, I'd
            love to hear what you're working on.
          </p>
          <ButtonLink to="/contact" size="lg">
            Start a Conversation <ArrowIcon />
          </ButtonLink>
        </Reveal>
      </div>
      <VideoModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
