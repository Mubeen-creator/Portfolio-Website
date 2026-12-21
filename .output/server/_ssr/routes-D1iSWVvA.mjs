import { i as __toESM } from "../_runtime.mjs";
import { i as useMotionValue, n as useSpring, r as useTransform } from "../_libs/framer-motion+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { I as ArrowUpRight, l as Play, u as Pause } from "../_libs/lucide-react.mjs";
import { a as ButtonLink, o as cn, r as ArrowIcon, t as ArrowDiagonal } from "./brand-button-BH9ZSyTE.mjs";
import { a as MediaReveal, c as siteConfig, i as LineReveal, l as useMotionPreference, o as Reveal, s as personalInfo } from "./Reveal-D1GjQB-r.mjs";
import { c as listFeaturedProjects, l as listHomepageProjects } from "./repository-DVPAo8NB.mjs";
import { i as hasVideo, n as VideoModal, t as ArchiveProjectCard } from "./ArchiveProjectCard-DhFr57hn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D1iSWVvA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var phrases = [
	["ADS THAT", "SELL."],
	["AI UGC", "ADS."],
	["AI MINI-", "MOVIES."],
	["CINEMATIC", "AI ADS."],
	["PIXAR-STYLE", "ADS."],
	["AI SONG", "ADS."],
	["SCROLL-", "STOPPING ADS."],
	["AI", "DRAMAS."],
	["FACELESS", "ADS."],
	["AI PODCAST", "ADS."],
	["CLAYMATION", "ADS."],
	["AI", "VSLs."],
	["AI-POWERED", "STORIES."],
	["3D ANIMATED", "ADS."],
	["DIRECT", "RESPONSE ADS."],
	["CINEMATIC", "MINI-DRAMAS."],
	["MUSICAL", "COMMERCIALS."],
	["HIGH-IMPACT", "UGC."]
];
function TypewriterHeadline() {
	const ref = (0, import_react.useRef)(null);
	const reduced = useMotionPreference();
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [visible, setVisible] = (0, import_react.useState)(false);
	const [{ index, count, deleting }, setFrame] = (0, import_react.useState)({
		index: 0,
		count: 0,
		deleting: false
	});
	const [first, second] = phrases[reduced ? 0 : index];
	const length = first.length + second.length;
	const running = visible && !paused && !reduced;
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		let inView = false;
		const sync = () => setVisible(inView && !document.hidden);
		const observer = new IntersectionObserver(([entry]) => {
			inView = !!entry?.isIntersecting;
			sync();
		});
		observer.observe(node);
		document.addEventListener("visibilitychange", sync);
		return () => {
			observer.disconnect();
			document.removeEventListener("visibilitychange", sync);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!running) return;
		const full = count === length;
		const delay = deleting ? 32 : full ? 2450 : count === 0 ? index === 0 ? 500 : 300 : 65;
		const timer = window.setTimeout(() => {
			if (deleting && count === 1) setFrame({
				index: (index + 1) % phrases.length,
				count: 0,
				deleting: false
			});
			else if (full && !deleting) setFrame({
				index,
				count: count - 1,
				deleting: true
			});
			else setFrame({
				index,
				count: count + (deleting ? -1 : 1),
				deleting
			});
		}, delay);
		return () => window.clearTimeout(timer);
	}, [
		running,
		index,
		count,
		deleting,
		length
	]);
	const shown = reduced ? length : count;
	const caret = running ? "typing-caret " + (shown === length || !shown ? "waiting" : "") : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "relative [container-type:inline-size]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
			className: "text-display text-[min(12.4cqw,6.25rem)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "I create ads that sell."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"aria-hidden": "true",
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
					delay: .1,
					lines: ["I CREATE"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block h-[2em] whitespace-nowrap text-accent-text leading-none normal-case",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block h-[1em] " + (shown <= first.length ? caret : ""),
						children: first.slice(0, shown)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block h-[1em] " + (shown > first.length ? caret : ""),
						children: second.slice(0, Math.max(0, shown - first.length))
					})]
				})]
			})]
		}), !reduced && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": paused ? "Resume headline" : "Pause headline",
			onClick: () => setPaused((p) => !p),
			className: "absolute right-0 top-0 grid size-11 place-items-center rounded-full text-foreground-2 transition-colors hover:text-accent-text motion-reduce:hidden",
			children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 15 })
		})]
	});
}
/**
* Homepage project exports now source directly from the unified work project
* records so featured projects always stay consistent across the site.
*/
var projects = listHomepageProjects(6);
listFeaturedProjects();
var [main, tall, wide] = [
	projects[0],
	projects[1],
	projects[2]
];
function Hero() {
	const reduced = useMotionPreference();
	const heroRef = (0, import_react.useRef)(null);
	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const sx = useSpring(mx, {
		stiffness: 120,
		damping: 24,
		mass: .5
	});
	const sy = useSpring(my, {
		stiffness: 120,
		damping: 24,
		mass: .5
	});
	const mainX = useTransform(sx, [-.5, .5], [-10, 10]);
	const mainY = useTransform(sy, [-.5, .5], [-8, 8]);
	const wideX = useTransform(sx, [-.5, .5], [13, -13]);
	const wideY = useTransform(sy, [-.5, .5], [12, -12]);
	const tallX = useTransform(sx, [-.5, .5], [-14, 14]);
	const tallY = useTransform(sy, [-.5, .5], [14, -14]);
	function onMouseMove(e) {
		if (reduced || !heroRef.current) return;
		if (!window.matchMedia("(pointer: fine)").matches) return;
		const rect = heroRef.current.getBoundingClientRect();
		mx.set((e.clientX - rect.left) / rect.width - .5);
		my.set((e.clientY - rect.top) / rect.height - .5);
	}
	function onMouseLeave() {
		mx.set(0);
		my.set(0);
	}
	const showreel = siteConfig.showreel;
	const [open, setOpen] = (0, import_react.useState)(false);
	const hasRealShowreel = hasVideo(showreel);
	if (!main || !tall || !wide) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: heroRef,
		onMouseMove,
		onMouseLeave,
		"aria-label": "Introduction",
		className: "accent-wash relative overflow-hidden pb-12 pt-[calc(var(--nav-height)+2rem)] md:pb-16 md:pt-[calc(var(--nav-height)+2.75rem)] lg:pt-[calc(var(--nav-height)+3rem)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "site-container",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-center gap-10 lg:grid-cols-12 lg:gap-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col lg:col-span-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
								trigger: "mount",
								delay: .12,
								y: 12,
								duration: .55,
								className: "text-eyebrow mb-5 flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative flex h-2 w-2 shrink-0",
									"aria-hidden": true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-accent" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: personalInfo.title })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypewriterHeadline, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								trigger: "mount",
								delay: .56,
								y: 18,
								duration: .65,
								as: "p",
								className: "mt-6 max-w-xl text-[17px] leading-[1.6] text-foreground-2 md:text-[19px]",
								children: "I turn creative briefs into performance-driven DTC ads through realistic AI UGC, cinematic storytelling and direct response editing."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
								trigger: "mount",
								delay: .72,
								y: 16,
								duration: .6,
								className: "mt-7 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
									to: "/work",
									size: "lg",
									children: ["View My Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
									to: "/contact",
									variant: "outline",
									size: "lg",
									children: ["Let's Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-5",
						children: hasRealShowreel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaReveal, {
							trigger: "mount",
							delay: .45,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"data-cursor": "play",
								onClick: () => setOpen(true),
								"aria-label": "Play showreel",
								className: "group relative grid w-full place-items-center overflow-hidden rounded-lg",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										className: "aspect-video w-full object-cover",
										src: showreel.poster ?? main.thumbnail,
										alt: ""
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute rounded-full bg-accent p-5 text-accent-foreground transition-transform group-hover:scale-105",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "fill-current" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1 text-sm text-white",
										children: showreel.duration
									})
								]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mx-auto w-full max-w-[460px] lg:max-w-none xl:-ml-[6%] xl:w-[112%]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": true,
								className: "pointer-events-none absolute inset-6 -z-10 rounded-full blur-3xl [box-shadow:var(--shadow-glow)]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-12 items-end gap-3.5 sm:gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									style: reduced ? {} : {
										x: mainX,
										y: mainY
									},
									className: "col-span-7",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaReveal, {
										trigger: "mount",
										delay: .46,
										duration: .82,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/work/$slug",
											params: { slug: main.slug },
											"data-cursor": "view",
											"aria-label": `View featured project: ${main.brand ?? main.client} — ${main.title}`,
											className: "group block overflow-hidden rounded-lg bg-background-2 shadow-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative aspect-[4/5] w-full overflow-hidden",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: main.thumbnail,
														alt: `${main.brand ?? main.client} — ${main.title}`,
														width: 720,
														height: 900,
														fetchPriority: "high",
														className: "h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
															className: "size-4",
															"aria-hidden": true
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "absolute inset-x-0 bottom-0 p-3.5 text-white",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "font-mono text-[12px] uppercase tracking-[0.06em] text-white/80",
															children: [
																main.brand ?? main.client,
																" · ",
																main.duration
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-0.5 font-display text-[17px] font-semibold leading-tight",
															children: main.title
														})]
													})
												]
											})
										})
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "col-span-5 flex flex-col gap-3.5 sm:gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
										style: reduced ? {} : {
											x: wideX,
											y: wideY
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaReveal, {
											trigger: "mount",
											delay: .62,
											duration: .78,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/work/$slug",
												params: { slug: wide.slug },
												"data-cursor": "view",
												"aria-label": `View featured project: ${wide.brand ?? wide.client} — ${wide.title}`,
												className: "group block overflow-hidden rounded-lg bg-background-2 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "relative aspect-[16/10] w-full overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: wide.thumbnail,
														alt: `${wide.brand ?? wide.client} — ${wide.title}`,
														width: 640,
														height: 400,
														className: "h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
													})
												})
											})
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
										style: reduced ? {} : {
											x: tallX,
											y: tallY
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaReveal, {
											trigger: "mount",
											delay: .76,
											duration: .78,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/work/$slug",
												params: { slug: tall.slug },
												"data-cursor": "view",
												"aria-label": `View featured project: ${tall.brand ?? tall.client} — ${tall.title}`,
												className: "group block overflow-hidden rounded-lg bg-background-2 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative aspect-[4/5] w-full overflow-hidden",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: tall.thumbnail,
															alt: `${tall.brand ?? tall.client} — ${tall.title}`,
															width: 600,
															height: 750,
															className: "h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "absolute bottom-2.5 left-3 right-3 truncate font-mono text-[12px] text-white/90",
															children: [
																tall.brand ?? tall.client,
																" · ",
																tall.duration
															]
														})
													]
												})
											})
										})
									})]
								})]
							})]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Specializations, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoModal, {
				project: open ? {
					...showreel,
					thumbnail: showreel.poster ?? main.thumbnail
				} : null,
				onClose: () => setOpen(false)
			})
		]
	});
}
function Specializations() {
	const [paused, setPaused] = (0, import_react.useState)(false);
	const topics = [...siteConfig.categories.slice(1).map((c) => c.label), "Direct Response Advertising"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "site-container mt-12 flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-0 flex-1 overflow-hidden motion-safe:[mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "specializations flex w-max motion-reduce:w-auto",
				style: { animationPlayState: paused ? "paused" : "running" },
				children: [0, 1].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"aria-hidden": i === 1,
					className: "flex min-w-[1520px] justify-around text-sm font-medium uppercase tracking-wider text-foreground-2 motion-reduce:min-w-0 motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:last:hidden",
					children: topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-6 px-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1 rounded-full bg-accent" }), topic]
					}, topic))
				}, i))
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "p-3 motion-reduce:hidden",
			"aria-label": paused ? "Resume specializations" : "Pause specializations",
			onClick: () => setPaused(!paused),
			children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 16 })
		})]
	});
}
/** Editorial section header: index + eyebrow rule, balanced display title, readable description. */
function SectionHeading({ index, eyebrow, title, description, className, align = "split" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("grid gap-5 md:grid-cols-12 md:items-end", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "md:col-span-7",
			children: [(index || eyebrow) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "mb-4 flex items-center gap-3 text-eyebrow",
				y: 10,
				children: [
					index && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent-text",
						children: index
					}),
					index && eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hairline w-8" }),
					eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: eyebrow })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-display text-[clamp(2.25rem,5.2vw,4.5rem)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
					trigger: "view",
					lines: [title]
				})
			})]
		}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			as: "p",
			delay: .1,
			className: cn("max-w-md text-[16px] leading-relaxed text-foreground-2 md:col-span-5 md:text-[17px]", align === "split" ? "md:justify-self-end md:text-right" : "md:justify-self-start md:text-left"),
			children: description
		})]
	});
}
function SelectedWork() {
	const [previewProject, setPreviewProject] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "work",
		className: "relative border-t border-border py-16 md:py-24 lg:py-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						index: "01",
						eyebrow: "Portfolio",
						title: "Selected Work",
						description: "A selection of DTC ads, AI UGC, AI commercials and storytelling-led edits."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 portfolio-grid",
						children: projects.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveProjectCard, {
							project,
							index,
							priority: index < 3,
							onQuickPreview: setPreviewProject
						}, project.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-14 flex justify-center md:mt-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							to: "/work",
							variant: "outline",
							size: "lg",
							children: ["View All Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "site-container mt-16 grid items-end gap-7 md:mt-24 md:grid-cols-[1.5fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-eyebrow mb-4",
					children: personalInfo.availabilityLabel
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display text-[min(11vw,6rem)] md:text-[min(6.7vw,6rem)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
						trigger: "view",
						lines: ["Have a brief?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "Let's talk."
						}, "talk")]
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-5 max-w-md text-lg text-foreground-2",
					children: "Whether you need a single creative or ongoing ad production, I'd love to hear what you're working on."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					to: "/contact",
					size: "lg",
					children: ["Start a Conversation ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoModal, {
				project: previewProject,
				onClose: () => setPreviewProject(null)
			})
		]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectedWork, {})]
	});
}
//#endregion
export { Index as component };
