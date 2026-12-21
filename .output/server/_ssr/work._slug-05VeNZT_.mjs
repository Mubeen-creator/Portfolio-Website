import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { L as ArrowRight, R as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as ButtonLink, r as ArrowIcon } from "./brand-button-BH9ZSyTE.mjs";
import { o as Reveal } from "./Reveal-D1GjQB-r.mjs";
import { s as isValidWorkFilter } from "./repository-DVPAo8NB.mjs";
import { t as Route } from "./work._slug-FuyyQZ6j.mjs";
import { n as VideoModal, r as VideoPlayer, t as ArchiveProjectCard } from "./ArchiveProjectCard-DhFr57hn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work._slug-05VeNZT_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProjectDetail({ project, prevProject, nextProject, relatedProjects, returnCategory }) {
	const [previewProject, setPreviewProject] = (0, import_react.useState)(null);
	const validReturn = isValidWorkFilter(returnCategory) ? returnCategory : void 0;
	const backSearch = validReturn && validReturn !== "ALL" ? { category: validReturn } : {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "relative pt-[calc(var(--nav-height)+1.75rem)] md:pt-[calc(var(--nav-height)+2.5rem)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "site-container pb-16 md:pb-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8 flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/work",
							search: backSearch,
							"data-cursor": "default",
							className: "group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-foreground-2 transition-colors duration-200 hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1",
								"aria-hidden": true
							}), "Back to Work"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[13px] text-foreground-2",
							children: [
								project.year,
								" · ",
								project.duration
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "grid gap-6 border-t border-border pt-7 lg:grid-cols-12 lg:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-eyebrow text-accent-text",
								children: [project.brand ?? project.client, project.category ? ` · ${project.category}` : ""]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-display mt-3 text-[clamp(2.5rem,6.5vw,5.25rem)] leading-[0.98]",
								children: project.title
							})]
						}), project.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-lg text-[17px] leading-relaxed text-foreground-2 lg:col-span-4 lg:pb-1",
							children: project.description
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						trigger: "mount",
						delay: .1,
						className: "mt-10 md:mt-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoPlayer, {
							title: `${project.brand ?? project.client} — ${project.title}`,
							poster: project.thumbnail,
							posterAlt: `${project.brand ?? project.client} — ${project.title}`,
							aspect: project.aspect,
							duration: project.duration,
							youtubeId: project.youtubeId,
							videoUrl: project.videoUrl
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaItem, {
								label: "Brand / Client",
								value: `${project.brand ?? project.client}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaItem, {
								label: "Category",
								value: project.subcategory ?? project.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaItem, {
								label: "Format / Duration",
								value: `${project.aspect.replace("/", ":")} · ${project.duration}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaItem, {
								label: "Year",
								value: String(project.year)
							})
						]
					}),
					(project.description || project.role || project.approach || project.tools && project.tools.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12 grid gap-10 lg:grid-cols-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-8 lg:col-span-7",
							children: [
								project.description && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-eyebrow mb-3",
									children: "Overview"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-2xl text-[17px] leading-[1.65] text-foreground md:text-[18px]",
									children: project.description
								})] }),
								project.role && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-eyebrow mb-3",
									children: "My Role"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-2xl text-[17px] leading-[1.65] text-foreground-2",
									children: project.role
								})] }),
								project.approach && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-eyebrow mb-3",
									children: "Creative Approach"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-2xl text-[17px] leading-[1.65] text-foreground-2",
									children: project.approach
								})] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "space-y-8 lg:col-span-4 lg:col-start-9",
							children: [project.tools && project.tools.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-eyebrow mb-3",
								children: "Tools Used"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-wrap gap-2",
								children: project.tools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-full border border-border-strong bg-background-2/50 px-3.5 py-1.5 text-[14px] font-medium text-foreground",
									children: tool
								}, tool))
							})] }), project.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-eyebrow mb-3",
								children: "Tags"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-wrap gap-2",
								children: project.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-full border border-border px-3 py-1 text-[14px] text-foreground-2",
									children: tag
								}, tag))
							})] })]
						})]
					}),
					project.additionalMedia && project.additionalMedia.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-14 border-t border-border pt-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-eyebrow mb-6",
							children: "Supporting Frames"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-6 sm:grid-cols-2",
							children: project.additionalMedia.map((media) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "overflow-hidden rounded-lg border border-border bg-background-2",
								children: [media.type === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoPlayer, {
									title: media.alt,
									poster: project.thumbnail,
									aspect: media.aspect,
									videoUrl: media.url,
									constrainVertical: false
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: media.url,
									alt: media.alt,
									loading: "lazy",
									className: "h-auto w-full object-cover"
								}), media.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
									className: "px-4 py-3 text-[14px] text-foreground-2",
									children: media.caption
								})]
							}, media.id))
						})]
					}),
					(prevProject || nextProject) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Adjacent projects",
						className: "mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2",
						children: [prevProject ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/work/$slug",
							params: { slug: prevProject.slug },
							search: backSearch,
							"data-cursor": "default",
							className: "group flex flex-col gap-1 rounded-lg bg-card/65 p-5 transition-colors duration-200 hover:bg-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 font-mono text-[13px] text-foreground-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
										className: "h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1",
										"aria-hidden": true
									}), "Previous Project"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent-text",
									children: prevProject.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[14px] text-foreground-2",
									children: [
										prevProject.brand ?? prevProject.client,
										" ·",
										" ",
										prevProject.category
									]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), nextProject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/work/$slug",
							params: { slug: nextProject.slug },
							search: backSearch,
							"data-cursor": "default",
							className: "group flex flex-col items-end gap-1 rounded-lg bg-card/65 p-5 text-right transition-colors duration-200 hover:bg-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 font-mono text-[13px] text-foreground-2",
									children: ["Next Project", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										className: "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1",
										"aria-hidden": true
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent-text",
									children: nextProject.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[14px] text-foreground-2",
									children: [
										nextProject.brand ?? nextProject.client,
										" ·",
										" ",
										nextProject.category
									]
								})
							]
						})]
					})
				]
			}),
			relatedProjects.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border py-14 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-container",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8 flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-display text-[clamp(1.9rem,4vw,3rem)]",
							children: "Related Work"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							to: "/work",
							search: backSearch,
							variant: "link",
							size: "none",
							className: "text-[15px]",
							children: ["All Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "portfolio-grid",
						children: relatedProjects.map((related, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveProjectCard, {
							project: related,
							index: idx,
							activeFilter: validReturn,
							onQuickPreview: setPreviewProject
						}, related.id))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "accent-wash border-t border-border py-16 md:py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-eyebrow",
						children: "Like what you see?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-display mt-3 text-[clamp(2.25rem,5.5vw,4.5rem)]",
						children: [
							"Let's make",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent-text",
								children: "something great."
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
						to: "/contact",
						size: "lg",
						children: ["Let's Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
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
function MetaItem({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-eyebrow",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1.5 text-[16px] font-medium text-foreground",
		children: value
	})] });
}
function ProjectDetailRoute() {
	const { project, prev, next, related } = Route.useLoaderData();
	const { category } = Route.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectDetail, {
		project,
		prevProject: prev,
		nextProject: next,
		relatedProjects: related,
		returnCategory: category
	});
}
//#endregion
export { ProjectDetailRoute as component };
