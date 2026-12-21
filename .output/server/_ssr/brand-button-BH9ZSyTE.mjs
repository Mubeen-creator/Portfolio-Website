import { i as __toESM } from "../_runtime.mjs";
import { i as useMotionValue, n as useSpring, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { _ as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand-button-BH9ZSyTE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/**
* Shared borderless button system.
* Strictly zero visible borders, outlines, or border-like shadows in both themes.
*/
var buttonVariants = cva("group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap border-0 font-sans font-semibold tracking-[-0.01em] transition-[background-color,color,opacity] duration-250 ease-[var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50", {
	variants: {
		variant: {
			/** Solid lime-green pill — primary CTA */
			primary: "rounded-full bg-accent text-accent-foreground hover:bg-accent-hover active:brightness-95",
			/** Subtle borderless secondary pill (replaces bordered outline buttons) */
			outline: "rounded-full bg-foreground/8 text-foreground hover:bg-foreground/14 active:bg-foreground/18",
			/** Solid warm off-white / foreground pill */
			solid: "rounded-full bg-foreground text-background hover:bg-foreground/90 active:bg-foreground/85",
			/** Accent pill alias */
			accent: "rounded-full bg-accent text-accent-foreground hover:bg-accent-hover active:brightness-95",
			/** Transparent subtle button */
			ghost: "rounded-full bg-transparent text-foreground-2 hover:bg-foreground/8 hover:text-foreground",
			/** Text link with animated underline, zero border */
			link: "rounded-none bg-transparent p-0 text-foreground after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-right after:scale-x-0 after:bg-accent-text after:transition-transform after:duration-250 after:ease-[var(--ease-premium)] hover:text-accent-text hover:after:origin-left hover:after:scale-x-100"
		},
		size: {
			sm: "min-h-11 px-5 text-[15px]",
			md: "min-h-11 px-6 text-[15px]",
			lg: "min-h-12 px-7 text-[16px]",
			icon: "h-11 w-11 rounded-full p-0",
			none: ""
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function useMagnetic(enabled, maxShift = 6) {
	const ref = (0, import_react.useRef)(null);
	const reduced = useReducedMotion();
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const sx = useSpring(x, {
		stiffness: 260,
		damping: 22,
		mass: .4
	});
	const sy = useSpring(y, {
		stiffness: 260,
		damping: 22,
		mass: .4
	});
	const onMouseMove = (e) => {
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
	return {
		ref,
		sx,
		sy,
		onMouseMove,
		onMouseLeave
	};
}
var Button = (0, import_react.forwardRef)(({ className, variant, size, loading = false, disabled, magnetic = true, children, ...props }, ref) => {
	const canMagnet = magnetic && variant !== "link" && !disabled;
	const m = useMagnetic(canMagnet, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
		ref: m.ref,
		...canMagnet ? {
			style: {
				x: m.sx,
				y: m.sy
			},
			onMouseMove: m.onMouseMove,
			onMouseLeave: m.onMouseLeave
		} : {},
		className: "inline-flex",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			ref,
			"data-cursor": "default",
			disabled: disabled || loading,
			"aria-busy": loading || void 0,
			className: cn(buttonVariants({
				variant,
				size
			}), className),
			...props,
			children: [loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
				className: "h-4 w-4 animate-spin",
				"aria-hidden": true
			}), children]
		})
	});
});
Button.displayName = "Button";
function ButtonLink({ className, variant, size, loading: _loading, magnetic = true, children, ...props }) {
	const canMagnet = magnetic && variant !== "link";
	const m = useMagnetic(canMagnet, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
		ref: m.ref,
		...canMagnet ? {
			style: {
				x: m.sx,
				y: m.sy
			},
			onMouseMove: m.onMouseMove,
			onMouseLeave: m.onMouseLeave
		} : {},
		className: "inline-flex",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			"data-cursor": "default",
			className: cn(buttonVariants({
				variant,
				size
			}), className),
			...props,
			children
		})
	});
}
/** Custom SVG diagonal arrow for primary actions — slides diagonally on hover. */
function ArrowDiagonal({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": true,
		className: cn("shrink-0 transition-transform duration-250 ease-[var(--ease-premium)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
/** Custom SVG horizontal arrow for directional navigation — slides right on hover. */
function ArrowHorizontal({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": true,
		className: cn("shrink-0 transition-transform duration-250 ease-[var(--ease-premium)] group-hover/btn:translate-x-1", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
/** Backwards-compatible default arrow alias. */
var ArrowIcon = ArrowDiagonal;
//#endregion
export { ButtonLink as a, Button as i, ArrowHorizontal as n, cn as o, ArrowIcon as r, ArrowDiagonal as t };
