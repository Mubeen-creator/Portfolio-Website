import { useMotionPreference } from "@/lib/motion";
import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE_PREMIUM, DUR, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  trigger?: "view" | "mount";
  amount?: number;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "li" | "section" | "article";
}

/**
 * Progressive scroll-triggered reveal (or mount reveal for above-the-fold hero content).
 * Respects prefers-reduced-motion and stays visible once revealed.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = DUR.base,
  y = 32,
  trigger = "view",
  amount = VIEWPORT.amount,
  as = "div",
}: RevealProps) {
  const reduced = useMotionPreference();
  const Comp = motion[as];
  const hidden = reduced ? { opacity: 0 } : { opacity: 0, y };
  const visible = { opacity: 1, y: 0 };
  const props =
    trigger === "view"
      ? {
          initial: hidden,
          whileInView: visible,
          viewport: { once: true, amount },
        }
      : { initial: hidden, animate: visible };

  return (
    <Comp
      {...props}
      transition={{
        duration: reduced ? 0.2 : duration,
        delay,
        ease: EASE_PREMIUM,
      }}
      className={className}
    >
      {children}
    </Comp>
  );
}

/** Line-by-line masked typography reveal using overflow-hidden wrappers. */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  trigger = "mount",
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  trigger?: "view" | "mount";
}) {
  const reduced = useMotionPreference();
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const line: Variants = {
    hidden: reduced ? { opacity: 0 } : { y: "108%", opacity: 0.01 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.2 : DUR.slow, ease: EASE_PREMIUM },
    },
  };
  const props =
    trigger === "view"
      ? {
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, amount: 0.2 },
        }
      : { initial: "hidden", animate: "visible" };

  return (
    <motion.span
      variants={container}
      {...props}
      className={cn("block", className)}
    >
      {lines.map((l, i) => (
        <span
          key={i}
          className="-mb-[0.06em] block overflow-hidden pb-[0.06em]"
        >
          <motion.span
            variants={line}
            className={cn("block will-change-transform", lineClassName)}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/**
 * Image clipping reveal — unveils media with an animated clip-path mask
 * while smoothly scaling inner content from 1.06 down to 1.0.
 */
export function MediaReveal({
  children,
  className,
  delay = 0,
  trigger = "view",
  duration = 0.85,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  trigger?: "view" | "mount";
  duration?: number;
}) {
  const reduced = useMotionPreference();
  const outerHidden = reduced
    ? { opacity: 0 }
    : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0 };
  const outerVisible = { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 };
  const props =
    trigger === "view"
      ? {
          initial: outerHidden,
          whileInView: outerVisible,
          viewport: { once: true, amount: 0.16 },
        }
      : { initial: outerHidden, animate: outerVisible };

  const innerProps =
    trigger === "view"
      ? {
          initial: reduced ? { scale: 1 } : { scale: 1.06 },
          whileInView: { scale: 1 },
          viewport: { once: true, amount: 0.16 },
        }
      : {
          initial: reduced ? { scale: 1 } : { scale: 1.06 },
          animate: { scale: 1 },
        };

  return (
    <motion.div
      {...props}
      transition={{
        duration: reduced ? 0.2 : duration,
        delay,
        ease: EASE_PREMIUM,
      }}
      className={className}
    >
      <motion.div
        {...innerProps}
        transition={{
          duration: reduced ? 0.2 : duration + 0.15,
          delay,
          ease: EASE_PREMIUM,
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Stagger wrapper for coordinated below-the-fold lists and card grids. */
export function StaggerGroup({
  children,
  className,
  stagger = 0.07,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduced = useMotionPreference();
  return (
    <motion.div
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduced ? 0.2 : DUR.base,
            ease: EASE_PREMIUM,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
