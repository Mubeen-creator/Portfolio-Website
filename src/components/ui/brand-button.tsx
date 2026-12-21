import {
  forwardRef,
  useRef,
  type ComponentPropsWithoutRef,
  type MouseEvent,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shared borderless button system.
 * Strictly zero visible borders, outlines, or border-like shadows in both themes.
 */
const buttonVariants = cva(
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap border-0 font-sans font-semibold tracking-[-0.01em] transition-[background-color,color,opacity] duration-250 ease-[var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        /** Solid lime-green pill — primary CTA */
        primary:
          "rounded-full bg-accent text-accent-foreground hover:bg-accent-hover active:brightness-95",
        /** Subtle borderless secondary pill (replaces bordered outline buttons) */
        outline:
          "rounded-full bg-foreground/8 text-foreground hover:bg-foreground/14 active:bg-foreground/18",
        /** Solid warm off-white / foreground pill */
        solid:
          "rounded-full bg-foreground text-background hover:bg-foreground/90 active:bg-foreground/85",
        /** Accent pill alias */
        accent:
          "rounded-full bg-accent text-accent-foreground hover:bg-accent-hover active:brightness-95",
        /** Transparent subtle button */
        ghost:
          "rounded-full bg-transparent text-foreground-2 hover:bg-foreground/8 hover:text-foreground",
        /** Text link with animated underline, zero border */
        link: "rounded-none bg-transparent p-0 text-foreground after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-accent-text after:transition-transform after:duration-250 after:ease-[var(--ease-premium)] hover:text-accent-text hover:after:origin-left hover:after:scale-x-100",
      },
      size: {
        sm: "min-h-11 px-5 text-[15px]",
        md: "min-h-11 px-6 text-[15px]",
        lg: "min-h-12 px-7 text-[16px]",
        icon: "h-11 w-11 rounded-full p-0",
        none: "",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type BaseProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  loading?: boolean;
  /** Subtle pointer-based magnetic motion (~5-7px). Disabled on touch & reduced motion. */
  magnetic?: boolean;
  children: React.ReactNode;
};

type ButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "children">;
type ButtonLinkProps = BaseProps &
  Omit<LinkProps, "children"> & {
    className?: string;
    onClick?: () => void;
    "aria-label"?: string;
  };

function useMagnetic(enabled: boolean, maxShift = 6) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  const onMouseMove = (e: MouseEvent) => {
    if (!enabled || reduced || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(Math.max(-maxShift, Math.min(maxShift, relX * maxShift)));
    y.set(Math.max(-maxShift, Math.min(maxShift, relY * maxShift)));
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, sx, sy, onMouseMove, onMouseLeave };
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      disabled,
      magnetic = true,
      children,
      ...props
    },
    ref,
  ) => {
    const canMagnet = magnetic && variant !== "link" && !disabled;
    const m = useMagnetic(canMagnet, 6);

    return (
      <motion.span
        ref={m.ref}
        {...(canMagnet
          ? {
              style: { x: m.sx, y: m.sy },
              onMouseMove: m.onMouseMove,
              onMouseLeave: m.onMouseLeave,
            }
          : {})}
        className="inline-flex"
      >
        <button
          ref={ref}
          data-cursor="default"
          disabled={disabled || loading}
          aria-busy={loading || undefined}
          className={cn(buttonVariants({ variant, size }), className)}
          {...props}
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {children}
        </button>
      </motion.span>
    );
  },
);
Button.displayName = "Button";

export function ButtonLink({
  className,
  variant,
  size,
  loading: _loading,
  magnetic = true,
  children,
  ...props
}: ButtonLinkProps) {
  const canMagnet = magnetic && variant !== "link";
  const m = useMagnetic(canMagnet, 6);

  return (
    <motion.span
      ref={m.ref}
      {...(canMagnet
        ? {
            style: { x: m.sx, y: m.sy },
            onMouseMove: m.onMouseMove,
            onMouseLeave: m.onMouseLeave,
          }
        : {})}
      className="inline-flex"
    >
      <Link
        data-cursor="default"
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </Link>
    </motion.span>
  );
}

/** Custom SVG diagonal arrow for primary actions — slides diagonally on hover. */
export function ArrowDiagonal({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={cn(
        "shrink-0 transition-transform duration-250 ease-[var(--ease-premium)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5",
        className,
      )}
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Custom SVG horizontal arrow for directional navigation — slides right on hover. */
export function ArrowHorizontal({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={cn(
        "shrink-0 transition-transform duration-250 ease-[var(--ease-premium)] group-hover/btn:translate-x-1",
        className,
      )}
    >
      <path
        d="M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Custom SVG vertical arrow for scrolling / back-to-top actions. */
export function ArrowVertical({
  direction = "up",
  className,
}: {
  direction?: "up" | "down";
  className?: string;
}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={cn(
        "shrink-0 transition-transform duration-250 ease-[var(--ease-premium)]",
        direction === "up"
          ? "group-hover/btn:-translate-y-0.5"
          : "group-hover/btn:translate-y-0.5",
        className,
      )}
    >
      {direction === "up" ? (
        <path
          d="M8 13.5V2.5M8 2.5L3.5 7M8 2.5L12.5 7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M8 2.5V13.5M8 13.5L3.5 9M8 13.5L12.5 9"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/** Backwards-compatible default arrow alias. */
export const ArrowIcon = ArrowDiagonal;

export { buttonVariants };
