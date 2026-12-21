import { i as __toESM } from "../_runtime.mjs";
import { i as useMotionValue, l as performance_default } from "../_libs/framer-motion+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { l as Play, u as Pause } from "../_libs/lucide-react.mjs";
import { o as cn } from "./brand-button-BH9ZSyTE.mjs";
import { l as useMotionPreference } from "./Reveal-D1GjQB-r.mjs";
import { n as toolkitItems } from "./services-DqztNper.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ToolkitCarousel-CE4UCHUm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function wrapOffset(value, width) {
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
function ToolkitCarousel({ label = "Toolkit & Workflow", className, cycleSeconds = 38 }) {
	const reduced = useMotionPreference();
	const rootRef = (0, import_react.useRef)(null);
	const measureRef = (0, import_react.useRef)(null);
	const x = useMotionValue(0);
	const loopWidthRef = (0, import_react.useRef)(0);
	const hoveredRef = (0, import_react.useRef)(false);
	const draggingRef = (0, import_react.useRef)(false);
	const inViewRef = (0, import_react.useRef)(true);
	const pausedRef = (0, import_react.useRef)(false);
	const velocityRef = (0, import_react.useRef)(0);
	const lastPointerXRef = (0, import_react.useRef)(0);
	const lastPointerTimeRef = (0, import_react.useRef)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		pausedRef.current = paused;
	}, [paused]);
	(0, import_react.useEffect)(() => {
		const el = measureRef.current;
		if (!el) return;
		const updateWidth = () => {
			const next = el.getBoundingClientRect().width;
			if (next > 0) {
				loopWidthRef.current = next;
				x.set(wrapOffset(x.get(), next));
			}
		};
		updateWidth();
		const ro = new ResizeObserver(updateWidth);
		ro.observe(el);
		let cancelled = false;
		if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => {
			if (!cancelled) updateWidth();
		});
		return () => {
			cancelled = true;
			ro.disconnect();
		};
	}, [x]);
	(0, import_react.useEffect)(() => {
		const el = rootRef.current;
		if (!el || typeof IntersectionObserver === "undefined") return;
		const io = new IntersectionObserver((entries) => {
			inViewRef.current = Boolean(entries[0]?.isIntersecting);
		}, { rootMargin: "100px" });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
		if (reduced) return;
		let rafId = 0;
		let lastTime = performance_default.now();
		const tick = (now) => {
			const dt = Math.min((now - lastTime) / 1e3, .05);
			lastTime = now;
			const width = loopWidthRef.current;
			if (width > 0 && inViewRef.current && !draggingRef.current) {
				const autoSpeed = -width / cycleSeconds;
				if (Math.abs(velocityRef.current) > 2) {
					x.set(wrapOffset(x.get() + velocityRef.current * dt, width));
					velocityRef.current *= Math.pow(.06, dt);
				} else if (!hoveredRef.current && !pausedRef.current) x.set(wrapOffset(x.get() + autoSpeed * dt, width));
			}
			rafId = requestAnimationFrame(tick);
		};
		rafId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(rafId);
	}, [
		cycleSeconds,
		reduced,
		x
	]);
	function onPointerDown(e) {
		if (e.button !== 0 && e.pointerType === "mouse") return;
		draggingRef.current = true;
		velocityRef.current = 0;
		lastPointerXRef.current = e.clientX;
		lastPointerTimeRef.current = performance_default.now();
		e.currentTarget.setPointerCapture(e.pointerId);
	}
	function onPointerMove(e) {
		if (!draggingRef.current) return;
		const width = loopWidthRef.current;
		const now = performance_default.now();
		const dx = e.clientX - lastPointerXRef.current;
		const dt = Math.max((now - lastPointerTimeRef.current) / 1e3, .008);
		x.set(wrapOffset(x.get() + dx, width));
		velocityRef.current = velocityRef.current * .4 + dx / dt * .6;
		lastPointerXRef.current = e.clientX;
		lastPointerTimeRef.current = now;
	}
	function onPointerEnd(e) {
		if (!draggingRef.current) return;
		draggingRef.current = false;
		try {
			e.currentTarget.releasePointerCapture(e.pointerId);
		} catch {}
		velocityRef.current = Math.max(-1400, Math.min(1400, velocityRef.current));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: rootRef,
		"aria-label": label,
		className: cn("overflow-hidden py-10 md:py-15", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container mb-8 flex items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-eyebrow",
				children: label
			}), !reduced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"data-cursor": "default",
				"aria-pressed": paused,
				"aria-label": paused ? "Resume toolkit carousel" : "Pause toolkit carousel",
				onClick: () => setPaused((p) => !p),
				className: "inline-flex min-h-10 items-center gap-2 rounded-full border-0 bg-foreground/8 px-4 text-[14px] font-medium text-foreground-2 transition-colors duration-200 hover:bg-foreground/14 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
				children: [paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
					className: "h-3.5 w-3.5 fill-current",
					"aria-hidden": true
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
					className: "h-3.5 w-3.5",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: paused ? "Resume" : "Pause" })]
			})]
		}), reduced ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-wrap items-center gap-x-10 gap-y-6",
				children: toolkitItems.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "flex items-center gap-3 text-foreground-2 transition-colors duration-200 hover:text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-2xl font-semibold tracking-[-0.02em]",
						children: tool.name
					})
				}, tool.id))
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-cursor": "drag",
			onPointerEnter: () => {
				hoveredRef.current = true;
			},
			onPointerLeave: () => {
				hoveredRef.current = false;
				draggingRef.current = false;
			},
			onPointerDown,
			onPointerMove,
			onPointerUp: onPointerEnd,
			onPointerCancel: onPointerEnd,
			className: "relative w-full select-none overflow-hidden py-4 touch-pan-y [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: { x },
				className: "flex w-max items-center will-change-transform",
				children: [
					0,
					1,
					2
				].map((copyIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					ref: copyIndex === 0 ? measureRef : void 0,
					"aria-hidden": copyIndex > 0 || void 0,
					className: "flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16",
					children: toolkitItems.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "group flex shrink-0 items-center gap-3.5 text-foreground-2 transition-colors duration-200 hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "whitespace-nowrap font-display text-[clamp(1.45rem,2.6vw,2.2rem)] font-semibold tracking-[-0.025em] transition-colors duration-200 group-hover:text-foreground",
							children: tool.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "ml-8 h-1.5 w-1.5 rounded-full bg-accent/55 md:ml-12"
						})]
					}, `${copyIndex}-${tool.id}`))
				}, copyIndex))
			})
		})]
	});
}
//#endregion
export { ToolkitCarousel as t };
