import { fallbackImage, useWebsite } from "@/lib/public/useWebsite";
import { ButtonLink, ArrowDiagonal } from "@/components/ui/brand-button";
import { LineReveal, Reveal, MediaReveal } from "@/components/motion/Reveal";
import { ToolkitCarousel } from "@/components/shared/ToolkitCarousel";
import { personalInfo as editorial } from "@/data/site";

import ryze from "@/assets/work-ryze-coffee.webp";
import nosea from "@/assets/work-nosea-ai.webp";
import serum from "@/assets/work-serum.webp";
import motionImg from "@/assets/work-motion.webp";
import drink from "@/assets/work-drink.webp";
import headphones from "@/assets/work-headphones.webp";

export function AboutPage() {
  return (
    <main
      id="main-content"
      className="relative overflow-hidden pt-[var(--nav-height)]"
    >
      <AboutHero />
      <Intro />
      <Experience />
      <ProfessionalExperience />
      <Vocabulary />
      <Craft />
      <Statement />
      <Workflow />
      <ToolkitCarousel
        label="08 / Toolkit"
        className="border-t border-border"
      />
      <Personality />
      <Ending />
    </main>
  );
}

function AboutHero() {
  const { site, home } = useWebsite();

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
            About {site.brand || site.fullName}
          </Reveal>
          <h1 className="text-display mt-4 text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.96]">
            <LineReveal
              delay={0.16}
              lines={[
                "I make ads",
                <span key="w" className="text-accent-text">
                  worth watching.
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
            {site.title}
          </Reveal>
          <Reveal
            trigger="mount"
            delay={0.56}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <ButtonLink to="/work" size="lg">
              {home.primary || "View work"} <ArrowDiagonal />
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline" size="lg">
              {home.secondary || "Contact"}
            </ButtonLink>
          </Reveal>
        </div>

        {/* Intentional portrait slot — ready for a real photograph via site.portrait */}
        <div className="lg:col-span-5">
          <MediaReveal
            trigger="mount"
            delay={0.38}
            className="relative mx-auto aspect-[4/5] max-w-[400px] overflow-hidden rounded-lg bg-card shadow-frame lg:ml-auto lg:mr-0"
          >
            {site.portrait ? (
              <img
                src={site.portrait}
                alt={site.fullName}
                onError={fallbackImage}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col justify-between bg-gradient-to-br from-background-2 via-card to-muted p-6 md:p-8">
                <div className="flex flex-1 items-center justify-center">
                  <span className="text-display text-[clamp(8rem,18vw,14rem)] text-foreground/80">
                    {(site.brand || site.fullName).slice(0, 1)}
                    <span className="text-accent-text">.</span>
                  </span>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="font-display text-lg font-semibold text-foreground">
                    {site.fullName}
                  </p>
                  <p className="mt-0.5 text-[14px] text-foreground-2">
                    {site.title}
                  </p>
                </div>
              </div>
            )}
          </MediaReveal>
        </div>
      </div>
    </header>
  );
}

function Intro() {
  const { site } = useWebsite();
  if (!site.bio) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="site-container grid gap-8 lg:grid-cols-12">
        <Reveal className="text-eyebrow lg:col-span-3">01 / Hello</Reveal>
        <div className="space-y-6 lg:col-span-8">
          <Reveal
            as="p"
            className="font-display text-[clamp(1.5rem,3vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] text-foreground"
          >
            {site.bio.split(/\n\s*\n/)[0]}
          </Reveal>
          <Reveal
            as="p"
            delay={0.08}
            className="max-w-2xl text-[17px] leading-[1.65] text-foreground-2 md:text-[18px]"
          >
            {site.bio
              .split(/\n\s*\n/)
              .slice(1)
              .join("\n\n")}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const { site } = useWebsite();
  if (site.years === null) return null;

  return (
    <section className="border-y border-border py-16 md:py-24">
      <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <p className="text-eyebrow">02 / Focus</p>
          <p className="text-display mt-4 text-[clamp(5.5rem,14vw,11rem)] leading-[0.88]">
            {site.years}
            <span className="text-accent-text">+</span>
          </p>
          <p className="text-display mt-3 text-[clamp(1.5rem,3vw,2.25rem)] text-foreground">
            {editorial.yearsLabel}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 lg:col-span-6">
          <p className="font-display text-2xl font-medium leading-[1.25] tracking-[-0.015em] text-foreground md:text-3xl">
            Focused on AI advertising and direct-response DTC video editing.
          </p>
          <div className="border-t border-border pt-6">
            <p className="text-eyebrow">Industry focus</p>
            <p className="text-display mt-2 text-2xl md:text-3xl">
              {editorial.industryFocus}
            </p>
            <p className="mt-2 max-w-md text-[16px] leading-relaxed text-foreground-2">
              {editorial.industrySummary}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProfessionalExperience() {
  const { experience } = useWebsite();
  if (!experience.length) return null;

  return (
    <section className="site-container grid gap-8 py-14 lg:grid-cols-12">
      <h2 className="text-eyebrow lg:col-span-4">
        03 / Professional Experience
      </h2>
      {experience.map((job, i) => (
        <Reveal
          key={i}
          className="font-display break-words text-4xl font-semibold lg:col-span-4"
        >
          {job.company}
          <p className="mt-2 text-lg">{job.role}</p>
          <p className="text-sm text-foreground-2">
            {[job.start, job.current ? "Present" : job.end]
              .filter(Boolean)
              .join(" \u2013 ")}
          </p>
          <p className="mt-2 text-base font-normal">{job.description}</p>
        </Reveal>
      ))}
    </section>
  );
}
const art: Record<string, string> = {
  "dtc-ads": serum,
  "ai-ugc": ryze,
  "ai-commercials": nosea,
  "ai-storytelling": drink,
  "ai-animation": motionImg,
  "ai-vsls": headphones,
};
function Vocabulary() {
  const vocab = useWebsite().categories.map((c) => ({
    word: c.label,
    img: art[c.key] || "/portfolio-frame.svg",
  }));
  if (!vocab.length) return null;
  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className="site-container">
        <Reveal className="text-eyebrow mb-8">04 / What I make</Reveal>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vocab.map((item, i) => (
            <Reveal
              key={item.word}
              delay={(i % 3) * 0.06}
              y={22}
              className="group flex h-full items-center gap-4 rounded-lg bg-card/65 p-4 transition-colors duration-200 hover:bg-card"
            >
              <img
                width={80}
                height={56}
                decoding="async"
                src={item.img}
                alt=""
                loading="lazy"
                className="h-14 w-20 shrink-0 rounded-md object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-display text-xl xl:text-2xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent-text">
                {item.word}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Craft() {
  const blocks = [
    {
      k: "05 / DTC & DR",
      title: "Raw footage, structured to sell.",
      body: "I take raw creator footage and product assets and edit them into direct-response ads — focused on retention, clarity and testing.",
      tags: [
        "Hooks",
        "Pacing",
        "Product demos",
        "Captions",
        "Pattern interrupts",
        "Hook variations",
        "Creative testing",
      ],
    },
    {
      k: "06 / AI Advertising",
      title: "Creative first. AI as production.",
      body: "AI powers my storytelling, UGC, voice, music and visual world-building — always guided by real direct-response editing.",
      tags: [
        "AI mini-dramas",
        "AI-generated UGC",
        "AI podcast ads",
        "AI song ads",
        "AI animated ads",
        "Faceless ads",
      ],
    },
  ];
  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className="site-container grid gap-12 md:grid-cols-2 md:gap-12">
        {blocks.map((block, i) => (
          <Reveal key={block.k} delay={i * 0.08}>
            <p className="text-eyebrow">{block.k}</p>
            <h3 className="text-display mt-4 text-[clamp(1.9rem,3.6vw,3rem)]">
              {block.title}
            </h3>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-foreground-2">
              {block.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {block.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-foreground/7 px-3.5 py-1.5 text-[14px] font-medium text-foreground-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="accent-wash border-y border-border py-16 md:py-24">
      <div className="site-container">
        <h2 className="text-display max-w-5xl text-[clamp(2.25rem,5.8vw,5rem)] leading-[0.98]">
          <LineReveal
            trigger="view"
            lines={[
              "The edit isn't just about",
              <span key="v" className="text-foreground-2">
                making a video look good.
              </span>,
            ]}
          />
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <Reveal
            as="p"
            className="text-[17px] leading-relaxed text-foreground md:col-span-6 md:text-[18px]"
          >
            A strong DTC edit has to earn attention fast, explain the product
            clearly and keep the viewer moving through the story.
          </Reveal>
          <Reveal
            as="p"
            delay={0.1}
            className="text-[16px] leading-relaxed text-foreground-2 md:col-span-5 md:col-start-8"
          >
            Hooks, pacing, AI visuals, captions, sound and supporting animation
            all serve the idea and the product.
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const { site } = useWebsite();

  const steps = site.workflow.map((value) => {
    const [title, ...rest] = value.split(/\r?\n/);
    return [title, rest.join(" ")];
  });
  if (!steps.length) return null;
  return (
    <section className="site-container py-16">
      <h2 className="text-eyebrow mb-8">07 / Creative Workflow</h2>
      {steps.map(([title, body], i) => (
        <Reveal key={i} delay={i * 0.04}>
          <details className="group border-t border-border py-5">
            <summary className="flex cursor-pointer list-none items-center gap-4 font-display text-xl font-semibold md:text-3xl">
              <span className="font-mono text-sm text-accent-text">
                0{i + 1}
              </span>
              {title}
              <span
                aria-hidden
                className="ml-auto transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 pl-8 text-foreground-2">{body}</p>
          </details>
        </Reveal>
      ))}
    </section>
  );
}
function Personality() {
  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className="site-container grid gap-8 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className="text-eyebrow">09 / Off the timeline</p>
          <p className="text-display mt-4 text-[clamp(1.85rem,3.5vw,2.85rem)] leading-[1.05]">
            Edit <span className="text-accent-text">+</span> AI{" "}
            <span className="text-accent-text">+</span> Story{" "}
            <span className="text-accent-text">+</span> Play
          </p>
        </Reveal>
        <Reveal
          delay={0.1}
          as="div"
          className="font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.015em] text-foreground lg:col-span-6 lg:col-start-7"
        >
          <blockquote>
            &ldquo;I like finding the point where direct-response editing and
            new AI creative tools come together — especially when they turn a
            simple product idea into an ad people actually want to watch.&rdquo;
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

function Ending() {
  const { site, home } = useWebsite();

  return (
    <section className="accent-wash border-t border-border py-16 md:py-24">
      <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <h2 className="text-display text-[clamp(2.5rem,6.5vw,5.5rem)]">
            Now, see <span className="text-accent-text">the work.</span>
          </h2>
          {home.available && <p>{site.availability || home.label}</p>}
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
          <ButtonLink to="/work" size="lg">
            {home.primary || "View work"} <ArrowDiagonal />
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline" size="lg">
            {home.secondary || "Contact"}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
