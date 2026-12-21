import { i as __toESM } from "../_runtime.mjs";
import { a as useScroll, c as AnimatePresence, i as useMotionValue, n as useSpring, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter, Zt as notFound, _ as Outlet, b as createRootRouteWithContext, d as Scripts, f as HeadContent, g as useMatches, h as createRouter, p as useRouterState, v as lazyRouteComponent, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { f as Moon, m as Menu, o as Sun, t as X } from "../_libs/lucide-react.mjs";
import { a as ButtonLink, i as Button, o as cn, r as ArrowIcon, t as ArrowDiagonal } from "./brand-button-BH9ZSyTE.mjs";
import { c as siteConfig, i as LineReveal, l as useMotionPreference, n as EASE_OUT_EXPO, r as EASE_PREMIUM, s as personalInfo, t as DUR } from "./Reveal-D1GjQB-r.mjs";
import { t as Route$19 } from "./admin.projects._projectId.edit-CENmifa4.mjs";
import { i as linkedIn, t as email } from "./contact-CfIkfv3V.mjs";
import { t as Route$20 } from "./work.index-Buq50KJk.mjs";
import { t as Route$21 } from "./work._slug-FuyyQZ6j.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-D-9PnDby.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DFBADbnh.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var STORAGE_KEY = "mubeen-theme";
var ThemeContext = (0, import_react.createContext)(null);
/**
* Inline script injected in <head> so the correct theme class is applied before paint.
* Respects stored preference first; defaults to dark (primary brand experience).
*/
var themeInitScript = `(function(){try{var k="${STORAGE_KEY}";var s=localStorage.getItem(k);var t=s==="light"||s==="dark"?s:"dark";document.documentElement.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.classList.add("dark");}})();`;
function ThemeProvider({ children }) {
	const [theme, setThemeState] = (0, import_react.useState)("dark");
	(0, import_react.useEffect)(() => {
		setThemeState(document.documentElement.classList.contains("dark") ? "dark" : "light");
	}, []);
	const apply = (0, import_react.useCallback)((t, persist = true) => {
		document.documentElement.classList.toggle("dark", t === "dark");
		if (persist) try {
			localStorage.setItem(STORAGE_KEY, t);
		} catch {}
		setThemeState(t);
	}, []);
	const setTheme = (0, import_react.useCallback)((t) => apply(t), [apply]);
	const toggle = (0, import_react.useCallback)(() => {
		setThemeState((prev) => {
			const next = prev === "dark" ? "light" : "dark";
			document.documentElement.classList.toggle("dark", next === "dark");
			try {
				localStorage.setItem(STORAGE_KEY, next);
			} catch {}
			return next;
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			setTheme,
			toggle
		},
		children
	});
}
function useTheme() {
	const ctx = (0, import_react.useContext)(ThemeContext);
	if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
	return ctx;
}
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
function CustomCursor() {
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	const [mode, setMode] = (0, import_react.useState)("hidden");
	const reduced = useReducedMotion();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const rawX = useMotionValue(-100);
	const rawY = useMotionValue(-100);
	const followX = useSpring(rawX, {
		stiffness: 280,
		damping: 28,
		mass: .45
	});
	const followY = useSpring(rawY, {
		stiffness: 280,
		damping: 28,
		mass: .45
	});
	(0, import_react.useEffect)(() => {
		setMode((prev) => prev === "hidden" ? "hidden" : "default");
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		if (!window.matchMedia("(pointer: fine)").matches || reduced) return;
		setEnabled(true);
		document.documentElement.classList.add("custom-cursor");
		const onMove = (e) => {
			rawX.set(e.clientX);
			rawY.set(e.clientY);
			const target = e.target;
			if (!target) {
				setMode((prev) => prev === "default" ? prev : "default");
				return;
			}
			if (target.closest("input, textarea, [contenteditable='true'], [data-cursor='text']")) {
				setMode((prev) => prev === "text" ? prev : "text");
				return;
			}
			const attr = target.closest("[data-cursor]")?.dataset["cursor"];
			if (attr === "play" || attr === "view" || attr === "drag") setMode((prev) => prev === attr ? prev : attr);
			else setMode((prev) => prev === "default" ? prev : "default");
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
	}, [
		rawX,
		rawY,
		reduced
	]);
	if (!enabled) return null;
	const isContextual = mode === "play" || mode === "view" || mode === "drag";
	const showArrow = mode === "default";
	const label = mode === "play" ? "PLAY" : mode === "view" ? "VIEW" : mode === "drag" ? "DRAG" : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 z-[110] hidden md:block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			style: {
				x: followX,
				y: followY
			},
			className: "fixed left-0 top-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				animate: {
					width: isContextual ? 76 : mode === "default" ? 40 : 0,
					height: isContextual ? 76 : mode === "default" ? 40 : 0,
					opacity: mode === "hidden" || mode === "text" ? 0 : 1,
					backgroundColor: isContextual ? "var(--accent)" : "transparent",
					borderWidth: isContextual ? 0 : 1
				},
				transition: {
					duration: .22,
					ease: EASE_PREMIUM
				},
				style: {
					borderStyle: "solid",
					borderColor: "color-mix(in oklab, var(--accent-text) 65%, transparent)"
				},
				className: "relative flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: isContextual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						initial: {
							opacity: 0,
							scale: .72
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						exit: {
							opacity: 0,
							scale: .72
						},
						transition: {
							duration: .16,
							ease: EASE_PREMIUM
						},
						className: "font-mono text-[11px] font-semibold tracking-[0.14em] text-accent-foreground",
						children: label
					}, label)
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			style: {
				x: rawX,
				y: rawY
			},
			animate: {
				opacity: showArrow ? 1 : 0,
				scale: showArrow ? 1 : .7
			},
			transition: {
				duration: .14,
				ease: EASE_PREMIUM
			},
			className: "fixed left-0 top-0 origin-top-left",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				width: "26",
				height: "26",
				viewBox: "0 0 26 26",
				fill: "none",
				className: "-ml-[2px] -mt-[2px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M3 2.5L22.5 11.2L13.6 13.8L10.4 22.8L3 2.5Z",
					fill: "var(--accent)",
					stroke: "oklch(0.14 0.02 130)",
					strokeWidth: "1.25",
					strokeLinejoin: "round"
				})
			})
		})]
	});
}
/**
* Ultra-thin lime-green scroll progress bar fixed at the top of the viewport.
* Uses Motion scroll values + spring smoothing with zero layout displacement.
*/
function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 240,
		damping: 32,
		restDelta: .001
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": true,
		style: {
			scaleX,
			transformOrigin: "0% 50%"
		},
		className: "pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] bg-accent"
	});
}
/**
* Smooth route-level page transition wrapper for TanStack Start.
* Keyed strictly by `pathname` (NEVER search params) so changing Work page
* category filters does not trigger a full-page transition.
*/
function PageTransition({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const reduced = useMotionPreference();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
		mode: "wait",
		initial: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: false,
			animate: {
				opacity: 1,
				y: 0
			},
			exit: reduced ? { opacity: 1 } : {
				opacity: .85,
				y: -6,
				transition: {
					duration: DUR.pageExit,
					ease: EASE_PREMIUM
				}
			},
			transition: {
				duration: reduced ? .18 : DUR.pageEnter,
				ease: EASE_PREMIUM
			},
			className: "flex-1",
			children
		}, pathname)
	});
}
function ThemeToggle({ className }) {
	const { theme, toggle } = useTheme();
	const isDark = theme === "dark";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: toggle,
		"data-cursor": "default",
		"aria-label": isDark ? "Switch to light theme" : "Switch to dark theme",
		"aria-pressed": isDark,
		title: isDark ? "Switch to light theme" : "Switch to dark theme",
		className: cn("inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-0 bg-foreground/8 text-foreground transition-colors duration-200 hover:bg-foreground/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className),
		children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
			className: "h-[18px] w-[18px]",
			"aria-hidden": true
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
			className: "h-[18px] w-[18px]",
			"aria-hidden": true
		})
	});
}
var navLinks = siteConfig.mainNav;
function isRouteActive(pathname, to) {
	if (to === "/") return pathname === "/";
	return pathname === to || pathname.startsWith(`${to}/`);
}
function Navbar() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const toggleBtnRef = (0, import_react.useRef)(null);
	const firstMobileLinkRef = (0, import_react.useRef)(null);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 16);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const triggerEl = toggleBtnRef.current;
		const raf = requestAnimationFrame(() => {
			firstMobileLinkRef.current?.focus();
		});
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				setOpen(false);
				triggerEl?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			cancelAnimationFrame(raf);
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);
	function handleClose() {
		setOpen(false);
		toggleBtnRef.current?.focus();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: cn("fixed inset-x-0 top-0 z-50 h-[var(--nav-height)] transition-[background-color,border-color,backdrop-filter] duration-200", scrolled || open ? "border-b border-border bg-background/92 backdrop-blur-md" : "border-b border-transparent bg-background/70 backdrop-blur-sm"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "Main navigation",
			className: "site-container flex h-full items-center justify-between gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					"data-cursor": "default",
					onClick: () => setOpen(false),
					className: "inline-flex min-h-11 shrink-0 items-center font-display text-[20px] font-bold tracking-[-0.03em] text-foreground transition-opacity duration-200 hover:opacity-85 md:text-[22px]",
					children: [siteConfig.brandName, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent-text",
						children: "."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "hidden items-center gap-8 md:flex lg:gap-10",
					children: navLinks.map((link) => {
						const active = isRouteActive(pathname, link.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: link.to,
							"data-cursor": "default",
							"aria-current": active ? "page" : void 0,
							className: cn("group relative inline-flex min-h-11 items-center text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 lg:text-[16px]", active ? "font-semibold text-foreground" : "text-foreground-2 hover:text-foreground"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: link.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: cn("absolute inset-x-0 bottom-2 h-[2px] origin-left rounded-full bg-accent transition-transform duration-200 ease-[var(--ease-out-expo)]", active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")
							})]
						}) }, link.to);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-2.5 md:gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden md:block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
								to: "/contact",
								size: "md",
								children: ["Let's Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							ref: toggleBtnRef,
							type: "button",
							"data-cursor": "default",
							"aria-label": open ? "Close navigation menu" : "Open navigation menu",
							"aria-expanded": open,
							"aria-controls": "mobile-nav-drawer",
							onClick: () => open ? handleClose() : setOpen(true),
							className: "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-0 bg-foreground/8 text-foreground transition-colors duration-200 hover:bg-foreground/14 md:hidden",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "h-5 w-5",
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
								className: "h-5 w-5",
								"aria-hidden": true
							})
						})
					]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		id: "mobile-nav-drawer",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Mobile navigation",
		initial: {
			opacity: 0,
			y: -12
		},
		animate: {
			opacity: 1,
			y: 0
		},
		exit: {
			opacity: 0,
			y: -12
		},
		transition: {
			duration: .25,
			ease: EASE_OUT_EXPO
		},
		className: "fixed inset-x-0 bottom-0 top-[var(--nav-height)] z-40 flex flex-col justify-between overflow-y-auto bg-background px-5 pb-8 pt-6 md:hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-col border-t border-border",
			children: navLinks.map((link, index) => {
				const active = isRouteActive(pathname, link.to);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border-b border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						ref: index === 0 ? firstMobileLinkRef : void 0,
						to: link.to,
						"aria-current": active ? "page" : void 0,
						onClick: () => setOpen(false),
						className: cn("flex min-h-16 items-center justify-between py-4 transition-colors duration-200", active ? "text-accent-text" : "text-foreground hover:text-accent-text"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-[clamp(2rem,9vw,2.75rem)] font-semibold leading-none tracking-[-0.025em] uppercase",
							children: link.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-3 font-mono text-[13px] text-foreground-2",
							children: [
								active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									className: "h-2 w-2 rounded-full bg-accent"
								}),
								"0",
								index + 1
							]
						})]
					})
				}, link.to);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 flex flex-col gap-5 border-t border-border pt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 text-[15px] text-foreground-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "relative flex h-2 w-2 shrink-0",
					"aria-hidden": true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-accent" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: personalInfo.availabilityLabel })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
				to: "/contact",
				size: "lg",
				className: "w-full",
				onClick: () => setOpen(false),
				children: ["Let's Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
			})]
		})]
	}) })] });
}
function Footer() {
	const reduced = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-background-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container pb-7 pt-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-9 md:grid-cols-[2fr_1fr_1fr]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-display text-2xl",
								children: personalInfo.fullName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-foreground-2",
								children: [
									"AI Creative Specialist",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"& DTC Video Editor"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-accent" }), personalInfo.availabilityLabel]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							"aria-label": "Footer",
							className: "flex flex-col items-start gap-2",
							children: siteConfig.footerNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								className: "after:block after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100",
								children: item.label
							}, item.to))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-start gap-3 md:justify-self-end",
							children: [
								(email || linkedIn) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-eyebrow",
									children: "Connect"
								}),
								email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "flex items-center gap-2 hover:text-accent-text",
									href: "mailto:" + email,
									children: ["Email ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
								}),
								linkedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "flex items-center gap-2 hover:text-accent-text",
									href: linkedIn,
									target: "_blank",
									rel: "noopener noreferrer",
									children: ["LinkedIn ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "group flex items-center gap-3 py-2 hover:text-accent-text",
									onClick: () => window.scrollTo({
										top: 0,
										behavior: reduced ? "instant" : "smooth"
									}),
									children: [
										"Back to Top",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											"aria-hidden": true,
											width: "18",
											height: "18",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.6",
											className: "transition-transform group-hover:-translate-y-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 17V2M2 9l7-7 7 7" })
										})
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "my-8 [container-type:inline-size]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center font-display text-[22cqw] font-bold leading-none tracking-[-.065em] text-foreground/45",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
							trigger: "view",
							lines: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["MUBEEN", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent-text",
								children: "."
							})] }, "mark")]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap justify-between gap-2 text-sm text-foreground-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Muhammad Mubeen. All rights reserved."
					] })
				})
			]
		})
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "main-content",
		className: "accent-wash flex min-h-[calc(100svh-var(--nav-height))] items-center py-24 pt-[calc(var(--nav-height)+4rem)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl border-y border-border py-14 md:py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-eyebrow",
						children: "Error / 404"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-display mt-5 text-[clamp(3rem,9vw,7rem)]",
						children: ["Page not ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "found."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-[17px] leading-relaxed text-foreground-2",
						children: "This frame doesn't exist or may have been moved. Head back home or browse the work archive."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							to: "/work",
							size: "lg",
							children: ["View My Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "/",
							variant: "outline",
							size: "lg",
							children: "Go Home"
						})]
					})
				]
			})
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "main-content",
		className: "flex min-h-[calc(100svh-var(--nav-height))] items-center py-24 pt-[calc(var(--nav-height)+4rem)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-xl border-y border-border py-14 md:py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-eyebrow",
						children: "Unexpected error"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-display mt-5 text-[clamp(2.25rem,6vw,4.5rem)]",
						children: "This page didn't load."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-[17px] leading-relaxed text-foreground-2",
						children: "Something interrupted this view. Try loading it again or return to the homepage."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							onClick: () => {
								router.invalidate();
								reset();
							},
							children: ["Try Again ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "/",
							variant: "outline",
							size: "lg",
							children: "Go Home"
						})]
					})
				]
			})
		})
	});
}
var Route$18 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "author",
				content: "Muhammad Mubeen"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
			}
		],
		scripts: [{ children: themeInitScript }]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const admin = useMatches({ select: (matches) => matches.some((m) => m.routeId === "/admin") });
	const { queryClient } = Route$18.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ThemeProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: "#main-content",
			className: "skip-link",
			children: "Skip to content"
		}), admin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollProgress, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomCursor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "grain-fixed"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-screen flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
				]
			})
		] })] })
	});
}
var $$splitComponentImporter$17 = () => import("./routes-D1iSWVvA.mjs");
var Route$17 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Mubeen — AI Creative Specialist & DTC Video Editor" },
		{
			name: "description",
			content: "I turn creative briefs into performance-driven DTC ads through realistic AI UGC, cinematic storytelling and direct response editing."
		},
		{
			property: "og:title",
			content: "Mubeen — AI Creative Specialist & DTC Video Editor"
		},
		{
			property: "og:description",
			content: "AI advertising, direct-response editing and UGC creative for DTC brands that want attention."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./about-HNtC9fJJ.mjs");
var Route$16 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About — Muhammad Mubeen" },
		{
			name: "description",
			content: "Muhammad Mubeen: AI Creative Specialist & DTC Video Editor with 3+ years focused on health & wellness performance creative."
		},
		{
			property: "og:title",
			content: "About — Muhammad Mubeen"
		},
		{
			property: "og:description",
			content: "I make ads worth watching. AI advertising, DTC editing and UGC creative."
		},
		{
			property: "og:type",
			content: "profile"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitNotFoundComponentImporter = () => import("./admin-DPkPpGHt.mjs");
var $$splitComponentImporter$15 = () => import("./admin-qmC9k4nI.mjs");
function requirePreview() {
	throw notFound();
}
var Route$15 = createFileRoute("/admin")({
	beforeLoad: requirePreview,
	head: () => ({ meta: [{ title: "Studio Admin · Mubeen" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var $$splitComponentImporter$14 = () => import("./contact-CzD5b7Qw.mjs");
var Route$14 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Mubeen" },
		{
			name: "description",
			content: "Start a project with Mubeen — AI Creative Specialist & DTC Video Editor crafting direct-response ads, AI UGC, commercials and VSLs."
		},
		{
			property: "og:title",
			content: "Contact — Mubeen"
		},
		{
			property: "og:description",
			content: "Tell me about your brand and what you're trying to make."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./services-Bq0ekkA8.mjs");
var Route$13 = createFileRoute("/services")({
	head: () => ({ meta: [
		{ title: "Services — Mubeen" },
		{
			name: "description",
			content: "DTC & direct response ads, AI UGC & avatar ads, AI storytelling & commercials, and AI VSLs & faceless ads."
		},
		{
			property: "og:title",
			content: "Services — Mubeen"
		},
		{
			property: "og:description",
			content: "AI advertising and direct-response DTC video editing built to earn attention."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./work-DIsLTtWr.mjs");
var Route$12 = createFileRoute("/work")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./admin.index-CX6tikJV.mjs");
var Route$11 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./admin.about-wakdHemE.mjs");
var Route$10 = createFileRoute("/admin/about")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./admin.analytics-CER781h7.mjs");
var Route$9 = createFileRoute("/admin/analytics")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./admin.categories-BeoF62kp.mjs");
var Route$8 = createFileRoute("/admin/categories")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./admin.homepage-Bc56_Cba.mjs");
var Route$7 = createFileRoute("/admin/homepage")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./admin.inquiries-CTXwsL7K.mjs");
var Route$6 = createFileRoute("/admin/inquiries")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./admin.login-pqnv_U5f.mjs");
var Route$5 = createFileRoute("/admin/login")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./admin.media-B0d5ya7p.mjs");
var Route$4 = createFileRoute("/admin/media")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./admin.services-DRzVxnDZ.mjs");
var Route$3 = createFileRoute("/admin/services")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./admin.settings-hD-n7XS3.mjs");
var Route$2 = createFileRoute("/admin/settings")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./admin.projects.index-qMX_0NHp.mjs");
var Route$1 = createFileRoute("/admin/projects/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./admin.projects.new-CsbUwI6O.mjs");
var Route = createFileRoute("/admin/projects/new")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$17.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$18
});
var AboutRoute = Route$16.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$18
});
var AdminRoute = Route$15.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$18
});
var ContactRoute = Route$14.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$18
});
var ServicesRoute = Route$13.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => Route$18
});
var WorkRoute = Route$12.update({
	id: "/work",
	path: "/work",
	getParentRoute: () => Route$18
});
var AdminIndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminAboutRoute = Route$10.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => AdminRoute
});
var AdminAnalyticsRoute = Route$9.update({
	id: "/analytics",
	path: "/analytics",
	getParentRoute: () => AdminRoute
});
var AdminCategoriesRoute = Route$8.update({
	id: "/categories",
	path: "/categories",
	getParentRoute: () => AdminRoute
});
var AdminHomepageRoute = Route$7.update({
	id: "/homepage",
	path: "/homepage",
	getParentRoute: () => AdminRoute
});
var AdminInquiriesRoute = Route$6.update({
	id: "/inquiries",
	path: "/inquiries",
	getParentRoute: () => AdminRoute
});
var AdminLoginRoute = Route$5.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => AdminRoute
});
var AdminMediaRoute = Route$4.update({
	id: "/media",
	path: "/media",
	getParentRoute: () => AdminRoute
});
var AdminServicesRoute = Route$3.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => AdminRoute
});
var AdminSettingsRoute = Route$2.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AdminRoute
});
var WorkIndexRoute = Route$20.update({
	id: "/",
	path: "/",
	getParentRoute: () => WorkRoute
});
var WorkSlugRoute = Route$21.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => WorkRoute
});
var AdminProjectsIndexRoute = Route$1.update({
	id: "/projects/",
	path: "/projects/",
	getParentRoute: () => AdminRoute
});
var AdminRouteChildren = {
	AdminAboutRoute,
	AdminAnalyticsRoute,
	AdminCategoriesRoute,
	AdminHomepageRoute,
	AdminInquiriesRoute,
	AdminLoginRoute,
	AdminMediaRoute,
	AdminServicesRoute,
	AdminSettingsRoute,
	AdminIndexRoute,
	AdminProjectsNewRoute: Route.update({
		id: "/projects/new",
		path: "/projects/new",
		getParentRoute: () => AdminRoute
	}),
	AdminProjectsIndexRoute,
	AdminProjectsProjectIdEditRoute: Route$19.update({
		id: "/projects/$projectId/edit",
		path: "/projects/$projectId/edit",
		getParentRoute: () => AdminRoute
	})
};
var AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
var WorkRouteChildren = {
	WorkSlugRoute,
	WorkIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AdminRoute: AdminRouteWithChildren,
	ContactRoute,
	ServicesRoute,
	WorkRoute: WorkRoute._addFileChildren(WorkRouteChildren)
};
var routeTree = Route$18._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
