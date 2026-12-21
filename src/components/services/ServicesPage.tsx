import { useMotionPreference } from "@/lib/motion";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  ButtonLink,
  ArrowDiagonal,
  ArrowHorizontal,
} from "@/components/ui/brand-button";
import { LineReveal, Reveal, MediaReveal } from "@/components/motion/Reveal";
import { ToolkitCarousel } from "@/components/shared/ToolkitCarousel";
import { ArchiveProjectCard } from "@/components/work/ArchiveProjectCard";
import { VideoModal } from "@/components/video/VideoModal";
import { useWebsite, fallbackImage } from "@/lib/public/useWebsite";
import { frame, type Website } from "@/lib/public/content";
import { services as artwork } from "@/data/services";
type Service = Website["services"][number] & {
  id: string;
  index: string;
  mediaLabel: string;
};
import type { Project } from "@/types/project";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ServicesPage() {
  const { services } = useWebsite();
  const allServices = services.map((s, i) => ({
    ...s,
    id: String(i),
    index: String(i + 1).padStart(2, "0"),
    mediaLabel: s.title,
    media: s.media || artwork.find((a) => a.title === s.title)?.media || frame,
  }));
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  return (
    <main
      id="main-content"
      className="relative overflow-clip pt-[var(--nav-height)]"
    >
      <ServicesHero services={allServices} />
      {allServices.length ? (
        <ServiceAccordionList services={allServices} />
      ) : (
        <p className="site-container py-12">No published services yet.</p>
      )}
      <CreativeStatement />
      <ToolkitCarousel
        label="AI & DTC Toolkit"
        className="border-b border-border"
      />
      <Philosophy />
      <WorkPreview onQuickPreview={setPreviewProject} />
      <FinalCTA />
      <VideoModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </main>
  );
}

function ServicesHero({ services }: { services: Service[] }) {
  return (
    <header className="accent-wash border-b border-border py-12 md:py-16 lg:py-20">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal
            trigger="mount"
            delay={0.08}
            y={10}
            className="text-eyebrow flex items-center gap-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
            What I Do
          </Reveal>
          <h1 className="text-display mt-4 text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.96]">
            <LineReveal
              delay={0.16}
              lines={[
                "AI ads that",
                <span key="att" className="text-accent-text">
                  earn attention.
                </span>,
              ]}
            />
          </h1>
          <Reveal
            trigger="mount"
            delay={0.42}
            as="p"
            className="mt-6 max-w-xl text-[17px] leading-[1.6] text-foreground-2 md:text-[19px]"
          >
            Direct response editing, AI UGC, cinematic AI commercials,
            storytelling and VSLs crafted for DTC brands.
          </Reveal>
        </div>

        <div className="service-frames grid auto-rows-fr grid-cols-2 gap-3 lg:col-span-5">
          {services.slice(0, 4).map((service, i) => (
            <MediaReveal
              key={service.id}
              trigger="mount"
              delay={0.2 + i * 0.06}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-lg"
            >
              <img
                onError={fallbackImage}
                src={service.media}
                alt={service.mediaLabel}
                className="absolute inset-0 size-full object-cover"
              />
            </MediaReveal>
          ))}
        </div>
      </div>
    </header>
  );
}

function ServiceAccordionList({ services }: { services: Service[] }) {
  const reduced = useMotionPreference();
  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? "");
  const [hover, setHover] = useState("");
  const current =
    services.find((s) => s.id === (hover || activeId)) ?? services[0];

  return (
    <section aria-label="Service offerings" className="py-16 md:py-24">
      <div className="site-container">
        <Reveal className="mb-8 flex items-end justify-between border-b border-border pb-4">
          <h2 className="text-eyebrow text-foreground">Services / Index</h2>
          <p className="font-mono text-[13px] tabular-nums text-foreground-2">
            {String(services.length).padStart(2, "0")} Disciplines
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Accessible borderless accordion list */}
          <ul className="lg:col-span-7">
            {services.map((service, idx) => {
              const isOpen = service.id === activeId;
              const panelId = `service-panel-${service.id}`;
              const triggerId = `service-trigger-${service.id}`;
              return (
                <Reveal
                  as="li"
                  key={service.id}
                  delay={idx * 0.06}
                  y={24}
                  className="border-b border-border"
                >
                  <button
                    id={triggerId}
                    type="button"
                    data-cursor="default"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onMouseEnter={() => setHover(service.id)}
                    onMouseLeave={() => setHover("")}
                    onFocus={() => setHover(service.id)}
                    onBlur={() => setHover("")}
                    onClick={() => setActiveId(isOpen ? "" : service.id)}
                    className={cn(
                      "group flex w-full items-center gap-5 border-0 bg-transparent py-6 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:gap-8 md:py-8",
                      isOpen
                        ? "text-foreground"
                        : "text-foreground-2 hover:text-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "shrink-0 font-mono text-[14px] font-medium tabular-nums transition-colors duration-200 md:text-[15px]",
                        isOpen ? "text-accent-text" : "text-foreground-2",
                      )}
                    >
                      {service.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em] transition-colors duration-200",
                          current === service
                            ? "text-accent-text"
                            : "text-foreground/75 group-hover:text-foreground",
                        )}
                      >
                        {service.title}
                      </span>
                      <span className="mt-1.5 block text-[15px] leading-snug text-foreground-2 md:text-[16px]">
                        {service.line}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-200",
                        isOpen
                          ? "bg-accent text-accent-foreground"
                          : "bg-foreground/8 text-foreground-2 group-hover:bg-foreground/14 group-hover:text-foreground",
                      )}
                    >
                      <span
                        aria-hidden
                        className="relative h-0.5 w-4 bg-current transition-transform group-hover:scale-110"
                      >
                        <span
                          className={cn(
                            "absolute inset-0 bg-current transition-transform",
                            !isOpen && "rotate-90",
                          )}
                        />
                      </span>
                    </span>
                  </button>

                  {/* Inline expanded panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduced ? 0.15 : 0.34,
                          ease: EASE_PREMIUM,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pt-2">
                          <div className="lg:hidden">
                            <ServicePreviewMedia service={service} />
                          </div>
                          <ServiceDetails service={service} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              );
            })}
          </ul>

          {/* Desktop sticky detail view */}
          <div className="hidden lg:col-span-5 lg:block">
            {current && (
              <div className="sticky top-[calc(var(--nav-height)+2rem)]">
                <div className="relative aspect-[16/10]">
                  {services.map((service) => (
                    <motion.div
                      key={service.id}
                      aria-hidden={current !== service}
                      className="absolute inset-0"
                      animate={{ opacity: current === service ? 1 : 0 }}
                      transition={{ duration: reduced ? 0 : 0.32 }}
                    >
                      <ServicePreviewMedia service={service} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicePreviewMedia({ service }: { service: Service }) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-background-2 shadow-soft">
      <div className="aspect-[16/10]">
        <img
          onError={fallbackImage}
          src={service.media}
          alt={`${service.title} preview frame`}
          className="h-full w-full object-cover"
        />
      </div>
      <span className="absolute left-3.5 top-3.5 rounded-full bg-black/65 px-3 py-1 font-mono text-[12px] font-medium text-white backdrop-blur-sm">
        {service.mediaLabel}
      </span>
    </div>
  );
}

function ServiceDetails({ service }: { service: Service }) {
  const { categories } = useWebsite();
  const reduced = useMotionPreference();
  return (
    <div className="mt-6">
      <p className="text-[16px] leading-[1.65] text-foreground md:text-[17px]">
        {service.description}
      </p>
      <div className="mt-6 grid sm:grid-cols-2 gap-6 border-t border-border pt-5">
        {!!service.deliverables.length && (
          <div>
            <p className="text-eyebrow mb-2.5">Deliverables</p>
            <ul className="space-y-1.5 text-[15px] text-foreground">
              {service.deliverables.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        )}
        {!!service.points.length && (
          <div>
            <p className="text-eyebrow mb-2.5">Capabilities</p>
            <ul className="space-y-1.5 text-[15px] text-foreground-2">
              {service.points.map((p, i) => (
                <motion.li
                  key={i}
                  initial={reduced ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.045 }}
                >
                  {p}
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
        <p className="flex flex-wrap gap-3 font-mono text-[13px] text-foreground-2">
          {service.filters.map((key) => (
            <ButtonLink
              key={key}
              to="/work"
              search={{ category: key }}
              variant="link"
              size="none"
            >
              {categories.find((c) => c.key === key)?.label}
            </ButtonLink>
          ))}
        </p>
        <ButtonLink
          to="/work"
          search={service.filters[0] ? { category: service.filters[0] } : {}}
          variant="link"
          size="none"
          className="text-[15px]"
        >
          View Related Work <ArrowHorizontal />
        </ButtonLink>
      </div>
    </div>
  );
}

function CreativeStatement() {
  return (
    <section className="border-y border-border py-16 md:py-24">
      <div className="site-container">
        <h2 className="text-display text-[clamp(2.25rem,6.5vw,5.75rem)] leading-[0.98]">
          <LineReveal
            trigger="view"
            lines={[
              "From raw footage",
              <span key="b" className="text-foreground-2">
                to creative that
              </span>,
              <span key="c">
                stops the <span className="text-accent-text">scroll.</span>
              </span>,
            ]}
          />
        </h2>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="py-16 md:py-24">
      <div className="site-container grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 className="text-display text-[clamp(2.25rem,5.5vw,4.75rem)] lg:col-span-7">
          <LineReveal trigger="view" lines={["The tool", "isn't the idea."]} />
        </h2>
        <Reveal
          as="p"
          delay={0.1}
          className="max-w-md text-[17px] leading-relaxed text-foreground-2 lg:col-span-5"
        >
          AI generation, voice synthesis and direct-response editing work
          together — each chosen for what the ad needs: attention in the first
          second, and a product that reads clearly.
        </Reveal>
      </div>
    </section>
  );
}

function WorkPreview({
  onQuickPreview,
}: {
  onQuickPreview: (project: Project) => void;
}) {
  const picks = useWebsite().projects.slice(0, 3);
  if (!picks.length) return null;
  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className="site-container">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-display text-[clamp(2rem,4.5vw,3.75rem)]">
            See the work
          </h2>
          <ButtonLink
            to="/work"
            variant="link"
            size="none"
            className="text-[15px]"
          >
            View All Work <ArrowHorizontal />
          </ButtonLink>
        </Reveal>
        <div className="portfolio-grid">
          {picks.map((project, index) => (
            <ArchiveProjectCard
              key={project.id}
              project={project}
              index={index}

              onQuickPreview={onQuickPreview}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const { home } = useWebsite();
  return (
    <section className="accent-wash border-t border-border py-16 md:py-24">
      <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <h2 className="text-display max-w-3xl text-[clamp(2.25rem,5.5vw,4.75rem)]">
            Have a product{" "}
            <span className="text-foreground-2">worth talking about?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ButtonLink to="/contact" size="lg">
            {home.secondary || "Contact"} <ArrowDiagonal />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
