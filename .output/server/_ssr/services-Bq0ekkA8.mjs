import { i as __toESM } from "../_runtime.mjs";
import { c as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { a as ButtonLink, n as ArrowHorizontal, o as cn, t as ArrowDiagonal } from "./brand-button-BH9ZSyTE.mjs";
import { a as MediaReveal, i as LineReveal, l as useMotionPreference, o as Reveal, r as EASE_PREMIUM } from "./Reveal-D1GjQB-r.mjs";
import { t as ToolkitCarousel } from "./ToolkitCarousel-CE4UCHUm.mjs";
import { c as listFeaturedProjects, u as listServices } from "./repository-DVPAo8NB.mjs";
import { n as VideoModal, t as ArchiveProjectCard } from "./ArchiveProjectCard-DhFr57hn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-Bq0ekkA8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ServicesPage() {
	const allServices = listServices();
	const [previewProject, setPreviewProject] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "relative overflow-clip pt-[var(--nav-height)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicesHero, { services: allServices }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceAccordionList, { services: allServices }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreativeStatement, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolkitCarousel, {
				label: "AI & DTC Toolkit",
				className: "border-b border-border"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Philosophy, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkPreview, { onQuickPreview: setPreviewProject }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoModal, {
				project: previewProject,
				onClose: () => setPreviewProject(null)
			})
		]
	});
}
function ServicesHero({ services }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "accent-wash border-b border-border py-12 md:py-16 lg:py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						trigger: "mount",
						delay: .08,
						y: 10,
						className: "text-eyebrow flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-2 w-2 rounded-full bg-accent",
							"aria-hidden": true
						}), "What I Do"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-display mt-4 text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.96]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
							delay: .16,
							lines: ["AI ads that", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent-text",
								children: "earn attention."
							}, "att")]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						trigger: "mount",
						delay: .42,
						as: "p",
						className: "mt-6 max-w-xl text-[17px] leading-[1.6] text-foreground-2 md:text-[19px]",
						children: "Direct response editing, AI UGC, cinematic AI commercials, storytelling and VSLs crafted for DTC brands."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "service-frames grid auto-rows-fr grid-cols-2 gap-3 lg:col-span-5",
				children: services.map((service, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaReveal, {
					trigger: "mount",
					delay: .2 + i * .06,
					className: "relative aspect-[4/3] w-full overflow-hidden rounded-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: service.media,
						alt: service.mediaLabel,
						className: "absolute inset-0 size-full object-cover"
					})
				}, service.id))
			})]
		})
	});
}
function ServiceAccordionList({ services }) {
	const reduced = useMotionPreference();
	const [activeId, setActiveId] = (0, import_react.useState)(services[0]?.id ?? "");
	const [hover, setHover] = (0, import_react.useState)("");
	const current = services.find((s) => s.id === (hover || activeId)) ?? services[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "Service offerings",
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "mb-8 flex items-end justify-between border-b border-border pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-eyebrow text-foreground",
					children: "Services / Index"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-[13px] tabular-nums text-foreground-2",
					children: [String(services.length).padStart(2, "0"), " Disciplines"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-12 lg:gap-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "lg:col-span-7",
					children: services.map((service, idx) => {
						const isOpen = service.id === activeId;
						const panelId = `service-panel-${service.id}`;
						const triggerId = `service-trigger-${service.id}`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							as: "li",
							delay: idx * .06,
							y: 24,
							className: "border-b border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								id: triggerId,
								type: "button",
								"data-cursor": "default",
								"aria-expanded": isOpen,
								"aria-controls": panelId,
								onMouseEnter: () => setHover(service.id),
								onMouseLeave: () => setHover(""),
								onFocus: () => setHover(service.id),
								onBlur: () => setHover(""),
								onClick: () => setActiveId(isOpen ? "" : service.id),
								className: cn("group flex w-full items-center gap-5 border-0 bg-transparent py-6 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:gap-8 md:py-8", isOpen ? "text-foreground" : "text-foreground-2 hover:text-foreground"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("shrink-0 font-mono text-[14px] font-medium tabular-nums transition-colors duration-200 md:text-[15px]", isOpen ? "text-accent-text" : "text-foreground-2"),
										children: service.index
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("block font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.02em] transition-colors duration-200", current === service ? "text-accent-text" : "text-foreground/75 group-hover:text-foreground"),
											children: service.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1.5 block text-[15px] leading-snug text-foreground-2 md:text-[16px]",
											children: service.line
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-200", isOpen ? "bg-accent text-accent-foreground" : "bg-foreground/8 text-foreground-2 group-hover:bg-foreground/14 group-hover:text-foreground"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": true,
											className: "relative h-0.5 w-4 bg-current transition-transform group-hover:scale-110",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute inset-0 bg-current transition-transform", !isOpen && "rotate-90") })
										})
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
								initial: false,
								children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									id: panelId,
									role: "region",
									"aria-labelledby": triggerId,
									initial: {
										height: 0,
										opacity: 0
									},
									animate: {
										height: "auto",
										opacity: 1
									},
									exit: {
										height: 0,
										opacity: 0
									},
									transition: {
										duration: reduced ? .15 : .34,
										ease: EASE_PREMIUM
									},
									className: "overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pb-8 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "lg:hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePreviewMedia, { service })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceDetails, { service })]
									})
								})
							})]
						}, service.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden lg:col-span-5 lg:block",
					children: current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sticky top-[calc(var(--nav-height)+2rem)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative aspect-[16/10]",
							children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								"aria-hidden": current !== service,
								className: "absolute inset-0",
								animate: { opacity: current === service ? 1 : 0 },
								transition: { duration: reduced ? 0 : .32 },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePreviewMedia, { service })
							}, service.id))
						})
					})
				})]
			})]
		})
	});
}
function ServicePreviewMedia({ service }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden rounded-lg bg-background-2 shadow-soft",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "aspect-[16/10]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: service.media,
				alt: `${service.title} preview frame`,
				className: "h-full w-full object-cover"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute left-3.5 top-3.5 rounded-full bg-black/65 px-3 py-1 font-mono text-[12px] font-medium text-white backdrop-blur-sm",
			children: service.mediaLabel
		})]
	});
}
function ServiceDetails({ service }) {
	const reduced = useMotionPreference();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[16px] leading-[1.65] text-foreground md:text-[17px]",
				children: service.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid sm:grid-cols-2 gap-6 border-t border-border pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-eyebrow mb-2.5",
					children: "Deliverables"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5 text-[15px] text-foreground",
					children: service.deliverables.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: d }, d))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-eyebrow mb-2.5",
					children: "Capabilities"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5 text-[15px] text-foreground-2",
					children: service.points.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.li, {
						initial: reduced ? false : {
							opacity: 0,
							y: 5
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { delay: i * .045 },
						children: p
					}, p))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[13px] text-foreground-2",
					children: service.tools.join(" · ")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					to: "/work",
					search: { category: service.relatedFilter },
					variant: "link",
					size: "none",
					className: "text-[15px]",
					children: ["View Related Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowHorizontal, {})]
				})]
			})
		]
	});
}
function CreativeStatement() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-y border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-display text-[clamp(2.25rem,6.5vw,5.75rem)] leading-[0.98]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
					trigger: "view",
					lines: [
						"From raw footage",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground-2",
							children: "to creative that"
						}, "b"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["stops the ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "scroll."
						})] }, "c")
					]
				})
			})
		})
	});
}
function Philosophy() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container grid gap-8 lg:grid-cols-12 lg:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-display text-[clamp(2.25rem,5.5vw,4.75rem)] lg:col-span-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
					trigger: "view",
					lines: ["The tool", "isn't the idea."]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				as: "p",
				delay: .1,
				className: "max-w-md text-[17px] leading-relaxed text-foreground-2 lg:col-span-5",
				children: "AI generation, voice synthesis and direct-response editing work together — each chosen for what the ad needs: attention in the first second, and a product that reads clearly."
			})]
		})
	});
}
function WorkPreview({ onQuickPreview }) {
	const picks = listFeaturedProjects().slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "mb-10 flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display text-[clamp(2rem,4.5vw,3.75rem)]",
					children: "See the work"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					to: "/work",
					variant: "link",
					size: "none",
					className: "text-[15px]",
					children: ["View All Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowHorizontal, {})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "portfolio-grid",
				children: picks.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveProjectCard, {
					project,
					index,
					onQuickPreview
				}, project.id))
			})]
		})
	});
}
function FinalCTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "accent-wash border-t border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-display max-w-3xl text-[clamp(2.25rem,5.5vw,4.75rem)]",
				children: [
					"Have a product",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground-2",
						children: "worth talking about?"
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					to: "/contact",
					size: "lg",
					children: ["Let's Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
				})
			})]
		})
	});
}
var SplitComponent = ServicesPage;
//#endregion
export { SplitComponent as component };
