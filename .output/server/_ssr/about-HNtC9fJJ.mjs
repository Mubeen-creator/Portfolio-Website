import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as ButtonLink, t as ArrowDiagonal } from "./brand-button-BH9ZSyTE.mjs";
import { a as MediaReveal, i as LineReveal, o as Reveal, s as personalInfo } from "./Reveal-D1GjQB-r.mjs";
import { a as work_motion_default, c as work_serum_default, i as work_headphones_default, o as work_nosea_ai_default, r as work_drink_default, s as work_ryze_coffee_default } from "./services-DqztNper.mjs";
import { t as ToolkitCarousel } from "./ToolkitCarousel-CE4UCHUm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-HNtC9fJJ.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "relative overflow-hidden pt-[var(--nav-height)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutHero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intro, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfessionalExperience, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vocabulary, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Craft, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statement, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolkitCarousel, {
				label: "08 / Toolkit",
				className: "border-t border-border"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Personality, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ending, {})
		]
	});
}
function AboutHero() {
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
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-2 w-2 rounded-full bg-accent",
								"aria-hidden": true
							}),
							"About ",
							personalInfo.brandMark
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-display mt-4 text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.96]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
							delay: .16,
							lines: ["I make ads", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent-text",
								children: "worth watching."
							}, "w")]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						trigger: "mount",
						delay: .42,
						as: "p",
						className: "mt-6 max-w-xl text-[17px] leading-[1.6] text-foreground-2 md:text-[19px]",
						children: personalInfo.shortBio
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						trigger: "mount",
						delay: .56,
						className: "mt-7 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							to: "/work",
							size: "lg",
							children: ["View My Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "/contact",
							variant: "outline",
							size: "lg",
							children: "Let's Work"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaReveal, {
					trigger: "mount",
					delay: .38,
					className: "relative mx-auto aspect-[4/5] max-w-[400px] overflow-hidden rounded-lg bg-card shadow-frame lg:ml-auto lg:mr-0",
					children: personalInfo.portraitUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: personalInfo.portraitUrl,
						alt: personalInfo.portraitAlt,
						className: "h-full w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-full flex-col justify-between bg-gradient-to-br from-background-2 via-card to-muted p-6 md:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-1 items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-display text-[clamp(8rem,18vw,14rem)] text-foreground/80",
								children: ["M", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-accent-text",
									children: "."
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg font-semibold text-foreground",
								children: personalInfo.fullName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-[14px] text-foreground-2",
								children: personalInfo.title
							})]
						})]
					})
				})
			})]
		})
	});
}
function Intro() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container grid gap-8 lg:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "text-eyebrow lg:col-span-3",
				children: "01 / Hello"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6 lg:col-span-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					as: "p",
					className: "font-display text-[clamp(1.5rem,3vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] text-foreground",
					children: personalInfo.introHeadline
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					as: "p",
					delay: .08,
					className: "max-w-2xl text-[17px] leading-[1.65] text-foreground-2 md:text-[18px]",
					children: personalInfo.introBody
				})]
			})]
		})
	});
}
function Experience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-y border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container grid gap-10 lg:grid-cols-12 lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "lg:col-span-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-eyebrow",
						children: "02 / Focus"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-display mt-4 text-[clamp(5.5rem,14vw,11rem)] leading-[0.88]",
						children: [personalInfo.yearsExperience, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "+"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-display mt-3 text-[clamp(1.5rem,3vw,2.25rem)] text-foreground",
						children: personalInfo.yearsLabel
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				delay: .1,
				className: "space-y-6 lg:col-span-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl font-medium leading-[1.25] tracking-[-0.015em] text-foreground md:text-3xl",
					children: "Focused on AI advertising and direct-response DTC video editing."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-eyebrow",
							children: "Industry focus"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-display mt-2 text-2xl md:text-3xl",
							children: personalInfo.industryFocus
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-md text-[16px] leading-relaxed text-foreground-2",
							children: personalInfo.industrySummary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 flex flex-wrap gap-2.5",
							children: [
								"Resilia",
								"Ryze",
								"Nosea"
							].map((brand) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-foreground/7 px-3.5 py-1.5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-foreground",
								children: brand
							}, brand))
						})
					]
				})]
			})]
		})
	});
}
function ProfessionalExperience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "site-container grid gap-8 py-14 lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-eyebrow lg:col-span-4",
			children: "03 / Professional Experience"
		}), ["Reverse Tech", "Resilia"].map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			className: "font-display text-4xl font-semibold lg:col-span-4",
			children: name
		}, name))]
	});
}
var vocab = [
	{
		word: "DTC Ads",
		img: work_serum_default
	},
	{
		word: "AI UGC",
		img: work_ryze_coffee_default
	},
	{
		word: "AI Commercials",
		img: work_nosea_ai_default
	},
	{
		word: "AI Storytelling",
		img: work_drink_default
	},
	{
		word: "AI Animation",
		img: work_motion_default
	},
	{
		word: "AI VSLs",
		img: work_headphones_default
	}
];
function Vocabulary() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "text-eyebrow mb-8",
				children: "04 / What I make"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: vocab.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: i % 3 * .06,
					y: 22,
					className: "group flex h-full items-center gap-4 rounded-lg bg-card/65 p-4 transition-colors duration-200 hover:bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: item.img,
						alt: "",
						loading: "lazy",
						className: "h-14 w-20 shrink-0 rounded-md object-cover transition-transform duration-300 group-hover:scale-105"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl xl:text-2xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent-text",
						children: item.word
					})]
				}, item.word))
			})]
		})
	});
}
function Craft() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container grid gap-12 md:grid-cols-2 md:gap-12",
			children: [{
				k: "05 / DTC & DR",
				title: "Raw footage, structured to sell.",
				body: "I take raw creator footage and product assets and edit them into direct-response ads — focused on retention, clarity and testing.",
				tags: [
					"Hooks",
					"Pacing",
					"Product demos",
					"Captions",
					"Pattern interrupts",
					"Hook variations",
					"Creative testing"
				]
			}, {
				k: "06 / AI Advertising",
				title: "Creative first. AI as production.",
				body: "AI powers my storytelling, UGC, voice, music and visual world-building — always guided by real direct-response editing.",
				tags: [
					"AI mini-dramas",
					"AI-generated UGC",
					"AI podcast ads",
					"AI song ads",
					"AI animated ads",
					"Faceless ads"
				]
			}].map((block, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				delay: i * .08,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-eyebrow",
						children: block.k
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-display mt-4 text-[clamp(1.9rem,3.6vw,3rem)]",
						children: block.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-[17px] leading-relaxed text-foreground-2",
						children: block.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: block.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-foreground/7 px-3.5 py-1.5 text-[14px] font-medium text-foreground-2",
							children: tag
						}, tag))
					})
				]
			}, block.k))
		})
	});
}
function Statement() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "accent-wash border-y border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-display max-w-5xl text-[clamp(2.25rem,5.8vw,5rem)] leading-[0.98]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, {
					trigger: "view",
					lines: ["The edit isn't just about", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground-2",
						children: "making a video look good."
					}, "v")]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-6 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					as: "p",
					className: "text-[17px] leading-relaxed text-foreground md:col-span-6 md:text-[18px]",
					children: "A strong DTC edit has to earn attention fast, explain the product clearly and keep the viewer moving through the story."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					as: "p",
					delay: .1,
					className: "text-[16px] leading-relaxed text-foreground-2 md:col-span-5 md:col-start-8",
					children: "Hooks, pacing, AI visuals, captions, sound and supporting animation all serve the idea and the product."
				})]
			})]
		})
	});
}
function Workflow() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "site-container py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-eyebrow mb-8",
			children: "07 / Creative Workflow"
		}), [
			["Understand the Brief", "Identify the audience, offer and goal."],
			["Develop the Creative Concept", "Map the hook, script and shot list."],
			["Generate AI Assets", "Create the characters, scenes and voiceover."],
			["Edit & Refine", "Tighten the pacing, captions and sound mix."],
			["Deliver Creative Variations", "Export alternate hooks and platform formats."]
		].map(([title, body], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			delay: i * .04,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "group border-t border-border py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "flex cursor-pointer list-none items-center gap-4 font-display text-xl font-semibold md:text-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-sm text-accent-text",
							children: ["0", i + 1]
						}),
						title,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "ml-auto transition-transform group-open:rotate-45",
							children: "+"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 pl-8 text-foreground-2",
					children: body
				})]
			})
		}, title))]
	});
}
function Personality() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container grid gap-8 lg:grid-cols-12 lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "lg:col-span-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-eyebrow",
					children: "09 / Off the timeline"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-display mt-4 text-[clamp(1.85rem,3.5vw,2.85rem)] leading-[1.05]",
					children: [
						"Edit ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "+"
						}),
						" AI",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "+"
						}),
						" Story",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-text",
							children: "+"
						}),
						" Play"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				as: "div",
				className: "font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.015em] text-foreground lg:col-span-6 lg:col-start-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: "“I like finding the point where direct-response editing and new AI creative tools come together — especially when they turn a simple product idea into an ad people actually want to watch.”" })
			})]
		})
	});
}
function Ending() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "accent-wash border-t border-border py-16 md:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-display text-[clamp(2.5rem,6.5vw,5.5rem)]",
				children: ["Now, see ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-accent-text",
					children: "the work."
				})]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				delay: .1,
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
					to: "/work",
					size: "lg",
					children: ["View My Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
					to: "/contact",
					variant: "outline",
					size: "lg",
					children: "Let's Work"
				})]
			})]
		})
	});
}
var SplitComponent = AboutPage;
//#endregion
export { SplitComponent as component };
