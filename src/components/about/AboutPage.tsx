import { ButtonLink, ArrowDiagonal } from "@/components/ui/brand-button";
import { LineReveal, Reveal, MediaReveal } from "@/components/motion/Reveal";
import { ToolkitCarousel } from "@/components/shared/ToolkitCarousel";
import { personalInfo } from "@/data/site";

import ryze from "@/assets/work-ryze-coffee.jpg";
import nosea from "@/assets/work-nosea-ai.jpg";
import serum from "@/assets/work-serum.jpg";
import motionImg from "@/assets/work-motion.jpg";
import drink from "@/assets/work-drink.jpg";
import headphones from "@/assets/work-headphones.jpg";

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
            About {personalInfo.brandMark}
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
            {personalInfo.shortBio}
          </Reveal>
          <Reveal
            trigger="mount"
            delay={0.56}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <ButtonLink to="/work" size="lg">
              View My Work <ArrowDiagonal />
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline" size="lg">
              Let&apos;s Work
            </ButtonLink>
          </Reveal>
        </div>

        {/* Intentional portrait slot — ready for a real photograph via personalInfo.portraitUrl */}
        <div className="lg:col-span-5">
          <MediaReveal
            trigger="mount"
            delay={0.38}
            className="relative mx-auto aspect-[4/5] max-w-[400px] overflow-hidden rounded-lg bg-card shadow-frame lg:ml-auto lg:mr-0"
          >
            {personalInfo.portraitUrl ? (
              <img
                src={personalInfo.portraitUrl}
                alt={personalInfo.portraitAlt}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col justify-between bg-gradient-to-br from-background-2 via-card to-muted p-6 md:p-8">
                <div className="flex flex-1 items-center justify-center">
                  <span className="text-display text-[clamp(8rem,18vw,14rem)] text-foreground/80">
                    M<span className="text-accent-text">.</span>
                  </span>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="font-display text-lg font-semibold text-foreground">
                    {personalInfo.fullName}
                  </p>
                  <p className="mt-0.5 text-[14px] text-foreground-2">
                    {personalInfo.title}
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
  return (
    <section className="py-16 md:py-24">
      <div className="site-container grid gap-8 lg:grid-cols-12">
        <Reveal className="text-eyebrow lg:col-span-3">01 / Hello</Reveal>
        <div className="space-y-6 lg:col-span-8">
          <Reveal
            as="p"
            className="font-display text-[clamp(1.5rem,3vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] text-foreground"
          >
            {personalInfo.introHeadline}
          </Reveal>
          <Reveal
            as="p"
            delay={0.08}
            className="max-w-2xl text-[17px] leading-[1.65] text-foreground-2 md:text-[18px]"
          >
            {personalInfo.introBody}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="border-y border-border py-16 md:py-24">
      <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <p className="text-eyebrow">02 / Focus</p>
          <p className="text-display mt-4 text-[clamp(5.5rem,14vw,11rem)] leading-[0.88]">
            {personalInfo.yearsExperience}
            <span className="text-accent-text">+</span>
          </p>
          <p className="text-display mt-3 text-[clamp(1.5rem,3vw,2.25rem)] text-foreground">
            {personalInfo.yearsLabel}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 lg:col-span-6">
          <p className="font-display text-2xl font-medium leading-[1.25] tracking-[-0.015em] text-foreground md:text-3xl">
            Focused on AI advertising and direct-response DTC video editing.
          </p>
          <div className="border-t border-border pt-6">
            <p className="text-eyebrow">Industry focus</p>
            <p className="text-display mt-2 text-2xl md:text-3xl">
              {personalInfo.industryFocus}
            </p>
            <p className="mt-2 max-w-md text-[16px] leading-relaxed text-foreground-2">
              {personalInfo.industrySummary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {["Resilia", "Ryze", "Nosea"].map((brand) => (
                <span
                  key={brand}
                  className="rounded-full bg-foreground/7 px-3.5 py-1.5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-foreground"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProfessionalExperience() {
  return (
    <section className="site-container grid gap-8 py-14 lg:grid-cols-12">
      <h2 className="text-eyebrow lg:col-span-4">
        03 / Professional Experience
      </h2>
      {["Reverse Tech", "Resilia"].map((name) => (
        <Reveal
          key={name}
          className="font-display text-4xl font-semibold lg:col-span-4"
        >
          {name}
        </Reveal>
      ))}
    </section>
  );
}
const vocab = [
  { word: "DTC Ads", img: serum },
  { word: "AI UGC", img: ryze },
  { word: "AI Commercials", img: nosea },
  { word: "AI Storytelling", img: drink },
  { word: "AI Animation", img: motionImg },
  { word: "AI VSLs", img: headphones },
];

function Vocabulary() {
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
  const steps = [
    ["Understand the Brief", "Identify the audience, offer and goal."],
    ["Develop the Creative Concept", "Map the hook, script and shot list."],
    ["Generate AI Assets", "Create the characters, scenes and voiceover."],
    ["Edit & Refine", "Tighten the pacing, captions and sound mix."],
    [
      "Deliver Creative Variations",
      "Export alternate hooks and platform formats.",
    ],
  ];
  return (
    <section className="site-container py-16">
      <h2 className="text-eyebrow mb-8">07 / Creative Workflow</h2>
      {steps.map(([title, body], i) => (
        <Reveal key={title} delay={i * 0.04}>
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
  return (
    <section className="accent-wash border-t border-border py-16 md:py-24">
      <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <h2 className="text-display text-[clamp(2.5rem,6.5vw,5.5rem)]">
            Now, see <span className="text-accent-text">the work.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
          <ButtonLink to="/work" size="lg">
            View My Work <ArrowDiagonal />
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline" size="lg">
            Let&apos;s Work
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
