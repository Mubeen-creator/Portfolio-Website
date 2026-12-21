import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/brand-button";
import { Reveal, LineReveal } from "@/components/motion/Reveal";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface PagePlaceholderProps {
  section: string;
  headline: string[];
  description: string;
  index: string;
}

export function PagePlaceholder({ section, headline, description, index }: PagePlaceholderProps) {
  const reduced = useReducedMotion();

  return (
    <main className="accent-wash relative flex min-h-screen overflow-hidden px-5 pb-8 pt-32 md:px-10 md:pb-10 md:pt-40 lg:px-14">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col">
        <div className="flex items-center justify-between border-b border-border pb-5">
          <Reveal trigger="mount" delay={0.25} y={8} className="flex items-center gap-3 text-eyebrow">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Currently in progress
          </Reveal>
          <Reveal trigger="mount" delay={0.35} y={8} className="text-eyebrow">
            {index} / 04
          </Reveal>
        </div>

        <div className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="relative z-10 lg:col-span-9">
            <Reveal trigger="mount" delay={0.35} y={10} className="mb-6 text-eyebrow">
              {section}
            </Reveal>
            <h1 className="text-display text-[clamp(3.2rem,11vw,10rem)]">
              <LineReveal
                lines={headline.map((line, lineIndex) =>
                  lineIndex === headline.length - 1 ? (
                    <span key={line} className="text-accent-foreground dark:text-accent">
                      {line}
                    </span>
                  ) : (
                    line
                  ),
                )}
                delay={0.45}
              />
            </h1>
            <Reveal
              trigger="mount"
              delay={0.9}
              as="p"
              className="mt-8 max-w-lg text-[15px] leading-relaxed text-foreground-2 md:mt-10 md:text-base"
            >
              {description}
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, scaleY: reduced ? 1 : 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 1.2, delay: 0.75, ease: EASE_OUT_EXPO }}
            className="hidden h-full min-h-64 origin-bottom border-l border-border lg:col-span-1 lg:col-start-12 lg:block"
          >
            <motion.span
              aria-hidden
              {...(!reduced ? { animate: { y: [0, 224, 0] } } : {})}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
              className="-ml-1 block h-2 w-2 rounded-full bg-accent shadow-glow"
            />
          </motion.div>
        </div>

        <div className="flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Reveal trigger="mount" delay={1.05}>
            <ButtonLink to="/" variant="link" size="none">
              <ArrowLeft className="h-3 w-3 transition-transform duration-500 group-hover/btn:-translate-x-1" />
              Back to studio
            </ButtonLink>
          </Reveal>
          <Reveal trigger="mount" delay={1.15} className="flex items-center gap-3 text-eyebrow">
            <span className="h-px w-10 bg-border" />
            Building with intention
          </Reveal>
        </div>
      </div>
    </main>
  );
}