import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { CategoryDefinition } from "@/types/site";
import type { WorkFilterKey } from "@/types/project";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface WorkFilterBarProps {
  categories: CategoryDefinition[];
  activeFilter: WorkFilterKey;
  counts: Record<WorkFilterKey, number>;
  onSelect: (filter: WorkFilterKey) => void;
}

/**
 * Borderless sticky category filter bar with smooth shared Framer Motion `layoutId` pill.
 * - Inactive: completely transparent, zero borders, readable high-contrast text.
 * - Active: solid lime-green rounded pill, dark charcoal text, zero border/shadow/glow.
 * - Mobile: smooth horizontal scroll row with edge fade cue.
 */
export function WorkFilterBar({
  categories,
  activeFilter,
  counts,
  onSelect,
}: WorkFilterBarProps) {
  const reduced = useReducedMotion();
  const scrollContainerRef = useRef<HTMLElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = activeBtnRef.current;
    const container = scrollContainerRef.current;
    if (!btn || !container) return;

    const center = () =>
      container.scrollTo({
        left: btn.offsetLeft + (btn.offsetWidth - container.clientWidth) / 2,
        behavior: reduced ? "instant" : "smooth",
      });
    const observer = new ResizeObserver(center);
    observer.observe(container);
    for (const child of container.children) observer.observe(child);
    window.addEventListener("pageshow", center);
    return () => {
      observer.disconnect();
      window.removeEventListener("pageshow", center);
    };
  }, [activeFilter, reduced]);
  return (
    <div className="sticky top-[var(--nav-height)] z-30 bg-background/94 backdrop-blur-md">
      <div className="site-container">
        <div className="relative py-3 md:py-3.5">
          {/* Subtle mobile horizontal scroll fade cue */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent md:hidden"
          />
          <nav
            ref={scrollContainerRef}
            aria-label="Filter projects by category"
            className="relative no-scrollbar flex flex-nowrap items-center overflow-x-auto py-1 gap-1 pr-8 md:pr-0 xl:gap-2"
          >
            {categories.map((category) => {
              const active = category.key === activeFilter;
              const count = counts[category.key] ?? 0;
              return (
                <button
                  key={category.key}
                  ref={active ? activeBtnRef : undefined}
                  type="button"
                  data-cursor="default"
                  aria-pressed={active}
                  onClick={(event) => {
                    if (active)
                      event.currentTarget.scrollIntoView({
                        inline: "center",
                        block: "nearest",
                        behavior: reduced ? "instant" : "smooth",
                      });
                    onSelect(category.key);
                  }}
                  className={cn(
                    "relative inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full border-0 bg-transparent px-2 text-[14px] tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:ring-offset-background md:min-h-[46px] xl:px-3 xl:text-[15px]",
                    active
                      ? "font-semibold text-accent-foreground"
                      : "font-medium text-foreground-2 hover:bg-foreground/7 hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-active-pill"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { duration: 0.36, ease: EASE_PREMIUM }
                      }
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {category.label}
                  </span>
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[12px] font-medium tabular-nums",
                      active
                        ? "bg-accent-foreground/12 text-accent-foreground"
                        : "text-foreground-2/85",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
