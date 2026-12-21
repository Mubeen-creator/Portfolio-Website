import { useMotionPreference } from "@/lib/motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useMotionValue } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useWebsite } from "@/lib/public/useWebsite";

import { cn } from "@/lib/utils";

interface ToolkitCarouselProps {
  label?: string;
  className?: string;
  /** Seconds to travel one full loop width at natural speed. */
  cycleSeconds?: number;
}

function wrapOffset(value: number, width: number): number {
  if (width <= 0) return 0;
  let mod = value % width;
  if (mod > 0) mod -= width;
  return mod;
}

/**
 * Seamless, continuously sliding, draggable, touch-friendly toolkit carousel.
 * - Zero individual boxes/borders around tools.
 * - Uses measured content width (ResizeObserver + fonts.ready) for exact seamless loops.
 * - Drives position via MotionValue + rAF (zero React rerenders per frame).
 * - Pauses on hover, off-screen (IntersectionObserver), or manual pause toggle.
 * - Respects prefers-reduced-motion.
 */
export function ToolkitCarousel(props: ToolkitCarouselProps) {
  const { tools } = useWebsite();
  return tools.length ? <Carousel {...props} key={tools.length} /> : null;
}
function Carousel({
  label = "Toolkit & Workflow",
  className,
  cycleSeconds = 38,
}: ToolkitCarouselProps) {
  const { tools: toolkitItems } = useWebsite();
  const reduced = useMotionPreference() || toolkitItems.length === 1;
  const [copies, setCopies] = useState(3);
  const rootRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLUListElement>(null);

  const x = useMotionValue(0);
  const loopWidthRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const inViewRef = useRef(true);
  const pausedRef = useRef(false);
  const velocityRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Measure real loop width whenever layout or fonts change
  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = el.getBoundingClientRect().width;
      if (next > 0) {
        loopWidthRef.current = next;
        setCopies(Math.max(3, Math.ceil(window.innerWidth / next) + 2));
        x.set(wrapOffset(x.get(), next));
      }
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    if (rootRef.current) ro.observe(rootRef.current);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateWidth();
      });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [x, reduced]);

  // Pause animation when outside the viewport
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: "100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Main continuous rAF loop (zero React state updates per frame)
  useEffect(() => {
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const width = loopWidthRef.current;
      if (width > 0 && inViewRef.current && !draggingRef.current) {
        const autoSpeed = -width / cycleSeconds;

        // Smoothly decay any release momentum back to natural drift
        if (Math.abs(velocityRef.current) > 2) {
          x.set(wrapOffset(x.get() + velocityRef.current * dt, width));
          velocityRef.current *= Math.pow(0.06, dt);
        } else if (!hoveredRef.current && !pausedRef.current) {
          x.set(wrapOffset(x.get() + autoSpeed * dt, width));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [cycleSeconds, reduced, x]);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    draggingRef.current = true;
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const width = loopWidthRef.current;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max((now - lastPointerTimeRef.current) / 1000, 0.008);

    x.set(wrapOffset(x.get() + dx, width));
    // Smooth instantaneous drag velocity for natural release momentum
    velocityRef.current = velocityRef.current * 0.4 + (dx / dt) * 0.6;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
  }

  function onPointerEnd(e: PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
    // Clamp release inertia for smooth feel
    velocityRef.current = Math.max(-1400, Math.min(1400, velocityRef.current));
  }

  return (
    <section
      ref={rootRef}
      aria-label={label}
      className={cn("overflow-hidden py-10 md:py-15", className)}
    >
      <div className="site-container mb-8 flex items-center justify-between gap-4">
        <p className="text-eyebrow">{label}</p>
        {!reduced && (
          <button
            type="button"
            data-cursor="default"
            aria-pressed={paused}
            aria-label={
              paused ? "Resume toolkit carousel" : "Pause toolkit carousel"
            }
            onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border-0 bg-foreground/8 px-4 text-[14px] font-medium text-foreground-2 transition-colors duration-200 hover:bg-foreground/14 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden />
            )}
            <span>{paused ? "Resume" : "Pause"}</span>
          </button>
        )}
      </div>

      {/* Reduced-motion accessible wrapping fallback */}
      {reduced ? (
        <div className="site-container">
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
            {toolkitItems.map((tool) => (
              <li
                key={tool.name}
                className="flex items-center gap-3 text-foreground-2 transition-colors duration-200 hover:text-foreground"
              >
                <span className="font-display text-2xl font-semibold tracking-[-0.02em]">
                  {tool.logo && (
                    <img
                      alt=""
                      className="mr-2 inline size-7 object-contain"
                      src={tool.logo}
                      onError={(e) => (e.currentTarget.hidden = true)}
                    />
                  )}
                  {tool.name}
                  {tool.group && (
                    <small className="block font-mono text-xs font-normal">
                      {tool.group}
                    </small>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div
          data-cursor="drag"
          onPointerEnter={() => {
            hoveredRef.current = true;
          }}
          onPointerLeave={() => {
            hoveredRef.current = false;
            draggingRef.current = false;
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          className="relative w-full select-none overflow-hidden py-4 touch-pan-y [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
        >
          <motion.div
            style={{ x }}
            className="flex w-max items-center will-change-transform"
          >
            {Array.from({ length: copies }, (_, copyIndex) => (
              <ul
                key={copyIndex}
                ref={copyIndex === 0 ? measureRef : undefined}
                aria-hidden={copyIndex > 0 || undefined}
                className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16"
              >
                {toolkitItems.map((tool) => (
                  <li
                    key={`${copyIndex}-${tool.name}`}
                    className="group flex shrink-0 items-center gap-3.5 text-foreground-2 transition-colors duration-200 hover:text-foreground"
                  >
                    <span className="whitespace-nowrap font-display text-[clamp(1.45rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] transition-colors duration-200 group-hover:text-foreground">
                      {tool.logo && (
                        <img
                          alt=""
                          className="mr-2 inline size-7 object-contain"
                          src={tool.logo}
                          onError={(e) => (e.currentTarget.hidden = true)}
                        />
                      )}
                      {tool.name}
                      {tool.group && (
                        <small className="block font-mono text-xs font-normal">
                          {tool.group}
                        </small>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className="ml-8 h-1.5 w-1.5 rounded-full bg-accent/55 md:ml-12"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}
