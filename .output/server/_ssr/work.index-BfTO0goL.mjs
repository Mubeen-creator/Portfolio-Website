import { i as __toESM } from "../_runtime.mjs";
import { c as AnimatePresence, s as LayoutGroup, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as ButtonLink, i as Button, o as cn, t as ArrowDiagonal } from "./brand-button-BH9ZSyTE.mjs";
import { i as LineReveal, o as Reveal, r as EASE_PREMIUM } from "./Reveal-D1GjQB-r.mjs";
import { n as filterProjects, o as getSiteConfig, s as isValidWorkFilter, t as countProjectsByFilter } from "./repository-DVPAo8NB.mjs";
import { t as Route } from "./work.index-Buq50KJk.mjs";
import { n as VideoModal, t as ArchiveProjectCard } from "./ArchiveProjectCard-DhFr57hn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work.index-BfTO0goL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Borderless sticky category filter bar with smooth shared Framer Motion `layoutId` pill.
* - Inactive: completely transparent, zero borders, readable high-contrast text.
* - Active: solid lime-green rounded pill, dark charcoal text, zero border/shadow/glow.
* - Mobile: smooth horizontal scroll row with edge fade cue.
*/
function WorkFilterBar({ categories, activeFilter, counts, onSelect }) {
	const reduced = useReducedMotion();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const activeBtnRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const btn = activeBtnRef.current;
		const container = scrollContainerRef.current;
		if (!btn || !container) return;
		const center = () => container.scrollTo({
			left: btn.offsetLeft + (btn.offsetWidth - container.clientWidth) / 2,
			behavior: reduced ? "instant" : "smooth"
		});
		const observer = new ResizeObserver(center);
		observer.observe(container);
		for (const child of container.children) observer.observe(child);
		window.addEventListener("pageshow", center);
		return () => {
			observer.disconnect();
			window.removeEventListener("pageshow", center);
		};
	}, [activeFilter, reduced]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sticky top-[var(--nav-height)] z-30 bg-background/94 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative py-3 md:py-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent md:hidden"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					ref: scrollContainerRef,
					"aria-label": "Filter projects by category",
					className: "relative no-scrollbar flex flex-nowrap items-center overflow-x-auto py-1 gap-1 pr-8 md:pr-0 xl:gap-2",
					children: categories.map((category) => {
						const active = category.key === activeFilter;
						const count = counts[category.key] ?? 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							ref: active ? activeBtnRef : void 0,
							type: "button",
							"data-cursor": "default",
							"aria-pressed": active,
							onClick: (event) => {
								if (active) event.currentTarget.scrollIntoView({
									inline: "center",
									block: "nearest",
									behavior: reduced ? "instant" : "smooth"
								});
								onSelect(category.key);
							},
							className: cn("relative inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full border-0 bg-transparent px-2 text-[14px] tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:ring-offset-background md:min-h-[46px] xl:px-3 xl:text-[15px]", active ? "font-semibold text-accent-foreground" : "font-medium text-foreground-2 hover:bg-foreground/7 hover:text-foreground"),
							children: [
								active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									layoutId: "work-filter-active-pill",
									transition: reduced ? { duration: 0 } : {
										duration: .36,
										ease: EASE_PREMIUM
									},
									"aria-hidden": true,
									className: "absolute inset-0 rounded-full bg-accent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "relative z-10 whitespace-nowrap",
									children: category.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[12px] font-medium tabular-nums", active ? "bg-accent-foreground/12 text-accent-foreground" : "text-foreground-2/85"),
									children: count
								})
							]
						}, category.key);
					})
				})]
			})
		})
	});
}
var STORAGE_KEY = "mubeen-work-filter";
function WorkArchive({ initialCategory }) {
	const navigate = useNavigate();
	const siteConfig = getSiteConfig();
	const resolvedInitial = isValidWorkFilter(initialCategory) ? initialCategory : "ALL";
	const [activeFilter, setActiveFilter] = (0, import_react.useState)(resolvedInitial);
	const [previewProject, setPreviewProject] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (isValidWorkFilter(initialCategory)) {
			setActiveFilter(initialCategory);
			try {
				sessionStorage.setItem(STORAGE_KEY, initialCategory);
			} catch {}
		} else if (!initialCategory) try {
			const saved = sessionStorage.getItem(STORAGE_KEY);
			if (isValidWorkFilter(saved) && saved !== "ALL") setActiveFilter(saved);
			else setActiveFilter("ALL");
		} catch {
			setActiveFilter("ALL");
		}
	}, [initialCategory]);
	const counts = (0, import_react.useMemo)(() => {
		const map = {};
		for (const cat of siteConfig.categories) map[cat.key] = countProjectsByFilter(cat.key);
		return map;
	}, [siteConfig.categories]);
	const filtered = (0, import_react.useMemo)(() => filterProjects(activeFilter), [activeFilter]);
	function handleSelectFilter(filter) {
		setActiveFilter(filter);
		try {
			sessionStorage.setItem(STORAGE_KEY, filter);
		} catch {}
		navigate({
			to: "/work",
			search: filter === "ALL" ? {} : { category: filter },
			replace: true,
			resetScroll: false
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "relative pt-[var(--nav-height)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "accent-wash  py-7 md:py-9",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "site-container",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							trigger: "mount",
							delay: .05,
							y: 8,
							className: "text-eyebrow flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-2 w-2 rounded-full bg-accent",
								"aria-hidden": true
							}), "Selected Work"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-display mt-2.5 text-[clamp(2.5rem,6vw,5rem)] leading-[0.95]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
								delay: .1,
								lines: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["The work", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-accent-text",
									children: "."
								})] }, "w")]
							})
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							trigger: "mount",
							delay: .22,
							y: 12,
							as: "p",
							className: "max-w-md text-[15px] leading-relaxed text-foreground-2 md:pb-1 md:text-[17px]",
							children: "DTC ads, AI UGC, cinematic AI commercials, storytelling, animation, song ads and VSLs."
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGroup, {
				id: "work-archive-filters",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkFilterBar, {
					categories: siteConfig.categories,
					activeFilter,
					counts,
					onSelect: handleSelectFilter
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-8 md:py-10 lg:py-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-container",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex items-baseline justify-between gap-4 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-eyebrow text-foreground",
							children: activeFilter === "ALL" ? "Selected Projects" : siteConfig.categories.find((c) => c.key === activeFilter)?.label ?? activeFilter
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[13px] font-medium tabular-nums text-foreground-2",
							children: [
								filtered.length,
								" ",
								filtered.length === 1 ? "project" : "projects"
							]
						})]
					}), filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						className: "portfolio-grid",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							mode: "popLayout",
							children: filtered.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveProjectCard, {
								project,
								index,
								priority: index < 3,
								activeFilter,
								onQuickPreview: setPreviewProject
							}, project.id))
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg bg-card/60 px-6 py-16 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-semibold text-foreground",
								children: "No projects in this category yet."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[16px] text-foreground-2",
								children: "Explore another category or view the full archive."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "primary",
									size: "md",
									onClick: () => handleSelectFilter("ALL"),
									children: "View All Work"
								})
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "accent-wash border-t border-border py-16 md:py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-eyebrow",
						children: "Have a project in mind?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-display mt-3 text-[clamp(2.5rem,6vw,5.25rem)]",
						children: ["Let's work", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "."
						})]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							to: "/contact",
							size: "lg",
							children: ["Start a Project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoModal, {
				project: previewProject,
				onClose: () => setPreviewProject(null)
			})
		]
	});
}
function WorkPage() {
	const { category } = Route.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkArchive, { initialCategory: category });
}
//#endregion
export { WorkPage as component };
