import { motion, useScroll, useSpring } from "motion/react";

/**
 * Ultra-thin lime-green scroll progress bar fixed at the top of the viewport.
 * Uses Motion scroll values + spring smoothing with zero layout displacement.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] bg-accent"
    />
  );
}
