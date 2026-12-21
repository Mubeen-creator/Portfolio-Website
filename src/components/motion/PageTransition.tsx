import { useMotionPreference } from "@/lib/motion";
import { AnimatePresence, motion } from "motion/react";
import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { DUR, EASE_PREMIUM } from "@/lib/motion";

/**
 * Smooth route-level page transition wrapper for TanStack Start.
 * Keyed strictly by `pathname` (NEVER search params) so changing Work page
 * category filters does not trigger a full-page transition.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduced = useMotionPreference();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        exit={
          reduced
            ? { opacity: 1 }
            : {
                opacity: 0.85,
                y: -6,
                transition: { duration: DUR.pageExit, ease: EASE_PREMIUM },
              }
        }
        transition={{
          duration: reduced ? 0.18 : DUR.pageEnter,
          ease: EASE_PREMIUM,
        }}
        className="flex-1"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
