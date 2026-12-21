import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { EASE_PREMIUM } from "@/lib/motion";

type CursorMode = "default" | "play" | "view" | "drag" | "text" | "hidden";

/**
 * Persistent global custom cursor (desktop fine-pointer devices only).
 * - Default: sharp geometric lime-green SVG arrow (exact tip hotspot) + subtle circular follower.
 * - Contextual pills ONLY on explicit opt-in regions:
 *   `data-cursor="play"` (playable media),
 *   `data-cursor="view"` (portfolio images opening detail pages),
 *   `data-cursor="drag"` (draggable carousel).
 * - Native text cursor restored inside inputs, textareas, contenteditable, and `data-cursor="text"`.
 * - Navigation links, logo, buttons, filters, accordions, and footer always keep the default arrow.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("hidden");
  const reduced = useReducedMotion();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Raw pointer coordinates for instant arrow tracking (zero React rerenders per move)
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth spring coordinates for the circular follower
  const followX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.45 });
  const followY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.45 });

  // Reset contextual state on every route change so cursors never get stuck
  useEffect(() => {
    setMode((prev) => (prev === "hidden" ? "hidden" : "default"));
  }, [pathname]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const onMove = (e: PointerEvent | MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode((prev) => (prev === "default" ? prev : "default"));
        return;
      }

      // Restore native text cursor inside editable fields
      if (target.closest("input, textarea, [contenteditable='true'], [data-cursor='text']")) {
        setMode((prev) => (prev === "text" ? prev : "text"));
        return;
      }

      // Walk up to nearest explicit data-cursor marker
      const marked = target.closest<HTMLElement>("[data-cursor]");
      const attr = marked?.dataset["cursor"];

      if (attr === "play" || attr === "view" || attr === "drag") {
        setMode((prev) => (prev === attr ? prev : attr));
      } else {
        setMode((prev) => (prev === "default" ? prev : "default"));
      }
    };

    const onLeave = () => setMode("hidden");
    const onEnter = () => setMode("default");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [rawX, rawY, reduced]);

  if (!enabled) return null;

  const isContextual = mode === "play" || mode === "view" || mode === "drag";
  const showArrow = mode === "default";
  const label = mode === "play" ? "PLAY" : mode === "view" ? "VIEW" : mode === "drag" ? "DRAG" : "";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[110] hidden md:block">
      {/* Smooth spring circular follower */}
      <motion.div
        style={{ x: followX, y: followY }}
        className="fixed left-0 top-0"
      >
        <motion.div
          animate={{
            width: isContextual ? 76 : mode === "default" ? 40 : 0,
            height: isContextual ? 76 : mode === "default" ? 40 : 0,
            opacity: mode === "hidden" || mode === "text" ? 0 : 1,
            backgroundColor: isContextual ? "var(--accent)" : "transparent",
            borderWidth: isContextual ? 0 : 1,
          }}
          transition={{ duration: 0.22, ease: EASE_PREMIUM }}
          style={{
            borderStyle: "solid",
            borderColor: "color-mix(in oklab, var(--accent-text) 65%, transparent)",
          }}
          className="relative flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        >
          <AnimatePresence mode="wait">
            {isContextual && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.72 }}
                transition={{ duration: 0.16, ease: EASE_PREMIUM }}
                className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent-foreground"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Instant geometric lime-green SVG pointer arrow (hotspot at exact top-left tip) */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{ opacity: showArrow ? 1 : 0, scale: showArrow ? 1 : 0.7 }}
        transition={{ duration: 0.14, ease: EASE_PREMIUM }}
        className="fixed left-0 top-0 origin-top-left"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          className="-ml-[2px] -mt-[2px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]"
        >
          <path
            d="M3 2.5L22.5 11.2L13.6 13.8L10.4 22.8L3 2.5Z"
            fill="var(--accent)"
            stroke="oklch(0.14 0.02 130)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
