import { useSyncExternalStore } from "react";
const preference = "(prefers-reduced-motion: reduce)";
function subscribe(notify: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}
// Match server markup on hydration before applying the browser preference.
export function useMotionPreference() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(preference).matches,
    () => false,
  );
}
/** Shared motion language — single source of truth for easing and durations. */
export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT_EXPO = EASE_PREMIUM;
export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1] as const;

export const DUR = {
  micro: 0.2,
  button: 0.28,
  filter: 0.38,
  pageExit: 0.2,
  pageEnter: 0.52,
  fast: 0.32,
  base: 0.7,
  slow: 0.85,
} as const;

export const VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

export const springSoft = {
  type: "spring",
  stiffness: 180,
  damping: 24,
  mass: 0.6,
} as const;
export const springSnappy = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.4,
} as const;
export const springCursor = {
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 0.45,
} as const;
