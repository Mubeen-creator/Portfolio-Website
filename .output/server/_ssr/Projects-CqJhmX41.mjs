import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { c as Plus, k as Ellipsis, s as Star, x as Image } from "../_libs/lucide-react.mjs";
import { a as statuses, c as uid, i as slugify, o as time, r as ratio, t as blank, u as useStudio } from "./preview-BYPBXcZF.mjs";
import { a as Heading, c as Panel, i as Field, n as Check$1, o as Modal, r as Confirm, t as Badge, u as Views } from "./UI-COHYbb37.mjs";
import { t as Drop } from "./Media-CkRMk6-W.mjs";
import { a as DropdownMenuTrigger, i as DropdownMenuPortal, n as DropdownMenuContent, r as DropdownMenuItem, t as DropdownMenu } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Projects-CqJhmX41.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Card({ p }) {
	const { data } = useStudio();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative grid aspect-[4/5] place-items-center overflow-hidden rounded-lg bg-[var(--base)]",
				children: [p.thumbnail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "absolute inset-0 size-full object-cover",
					alt: p.title,
					src: p.thumbnail
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
					size: 30,
					className: "muted"
				}), p.duration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute bottom-3 left-3 rounded-full bg-black/70 px-2 py-1 text-xs text-white",
					children: p.duration
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spread mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: p.brand.toUpperCase() || "BRAND" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: p.year })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "my-1 line-clamp-2",
				children: p.title || "Project title"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: data.categories.find((c) => c.id === p.category)?.name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row mt-3",
				children: p.tags.split(",").filter(Boolean).slice(0, 2).map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: t.trim() }, i))
			})
		]
	});
}
function PreviewProject({ p, close }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: p.title || "Project preview",
		close,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [
				p.video ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					controls: true,
					className: "max-h-[50vh]",
					src: p.video
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-full max-w-[280px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { p })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.description }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.overview }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: p.tools })
			]
		})
	});
}
function changed(p) {
	return {
		...p,
		updated: (/* @__PURE__ */ new Date()).toISOString()
	};
}
function Actions({ p }) {
	const { set, data, notify } = useStudio();
	const nav = useNavigate();
	const [preview, show] = (0, import_react.useState)(false), [confirm, ask] = (0, import_react.useState)("");
	function update(patch) {
		set((d) => ({
			...d,
			projects: d.projects.map((item) => p.id === item.id ? changed({
				...item,
				...patch
			}) : item)
		}));
	}
	function duplicate() {
		let slug = p.slug + "-copy";
		while (data.projects.some((item) => item.slug === slug)) slug += "-copy";
		const copy = changed({
			...p,
			id: uid(),
			title: p.title + " (copy)",
			slug,
			status: "Draft",
			featured: false,
			order: data.projects.length + 1
		});
		set((d) => ({
			...d,
			projects: [copy, ...d.projects]
		}));
		notify("Draft copy added to preview");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
			className: "ico",
			"aria-label": "Actions for " + p.title,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { size: 18 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "studio",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
				align: "end",
				sideOffset: 4,
				className: "pop z-50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: () => nav({
							to: "/admin/projects/$projectId/edit",
							params: { projectId: p.id }
						}),
						children: "Edit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: () => show(true),
						children: "Preview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: duplicate,
						children: "Duplicate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: () => update({ featured: !p.featured }),
						children: p.featured ? "Remove from Homepage" : "Feature on Homepage"
					}),
					p.status === "Published" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: () => ask("Unpublish"),
						children: "Unpublish"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: () => update({ status: "Published" }),
						children: "Publish in preview"
					}),
					p.status !== "Archived" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						onSelect: () => ask("Archive"),
						children: "Archive"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
						className: "danger",
						onSelect: () => ask("Delete"),
						children: "Delete"
					})
				]
			})
		}) })] }),
		preview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewProject, {
			p,
			close: () => show(false)
		}),
		confirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confirm, {
			label: confirm + " " + p.title,
			close: () => ask(""),
			run: () => {
				if (confirm === "Delete") set((d) => ({
					...d,
					projects: d.projects.filter((x) => x.id !== p.id)
				}));
				else update({
					status: confirm === "Archive" ? "Archived" : "Hidden",
					featured: false
				});
			}
		})
	] });
}
function ProjectTable({ items, compact = false, grid = false }) {
	const { data, set } = useStudio();
	const [checked, select] = (0, import_react.useState)([]), [confirm, ask] = (0, import_react.useState)(false);
	const ids = items.filter((p) => checked.includes(p.id)).map((p) => p.id);
	const check = (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type: "checkbox",
		"aria-label": "Select " + p.title,
		checked: ids.includes(p.id),
		onChange: (e) => select(e.target.checked ? [...ids, p.id] : ids.filter((id) => id !== p.id))
	});
	if (!items.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No projects found. Try changing your filters or adding a project." });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		ids.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [ids.length, " selected"] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					onClick: () => ask(true),
					children: "Archive selected"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					onClick: () => select([]),
					children: "Clear"
				})
			]
		}),
		confirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confirm, {
			label: "Archive selected projects",
			close: () => ask(false),
			run: () => {
				set((d) => ({
					...d,
					projects: d.projects.map((p) => ids.includes(p.id) ? changed({
						...p,
						status: "Archived",
						featured: false
					}) : p)
				}));
				select([]);
			}
		}),
		grid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "tiles",
			children: items.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { p }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spread mt-3",
					children: [
						check(p),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							on: p.status === "Published",
							children: p.status
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Actions, { p })
					]
				})]
			}, p.id))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "scrolltable",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": "Select page",
					type: "checkbox",
					checked: ids.length === items.length,
					onChange: (e) => select(e.target.checked ? items.map((p) => p.id) : [])
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Project" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Brand" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Category" }),
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Duration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Ratio" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Featured" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Updated" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Actions" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: items.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: check(p) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/admin/projects/$projectId/edit",
					params: { projectId: p.id },
					className: "flex items-center gap-3 hover:underline",
					children: [p.thumbnail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: p.thumbnail,
						alt: "",
						className: "h-12 w-10 rounded-md object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "max-w-[220px] truncate",
						children: p.title
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: p.brand }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "muted",
					children: data.categories.find((c) => c.id === p.category)?.name || "Unassigned"
				}),
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: p.duration || "—" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: p.aspect || "—" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					on: p.status === "Published",
					children: p.status
				}) }),
				!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: p.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
					size: 16,
					className: "green",
					fill: "currentColor",
					"aria-label": "Featured"
				}) : "—" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "muted",
					children: p.updated ? new Date(p.updated).toLocaleDateString() : "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Actions, { p }) })
			] }, p.id)) })] })
		})
	] });
}
function Projects() {
	const { data } = useStudio();
	const [q, search] = (0, import_react.useState)(""), [grid, view] = (0, import_react.useState)(false), [page, go] = (0, import_react.useState)(1), [cat, category] = (0, import_react.useState)("All categories"), [brand, choose] = (0, import_react.useState)("All brands"), [status, filter] = (0, import_react.useState)("All statuses"), [sort, sortBy] = (0, import_react.useState)("Newest first");
	const items = data.projects.filter((p) => (p.title + " " + p.brand + " " + p.tags).toLowerCase().includes(q.trim().toLowerCase()) && (cat === "All categories" || data.categories.some((c) => c.name === cat && [p.category, ...p.extra].includes(c.id))) && (brand === "All brands" || brand === p.brand) && (status === "All statuses" || status === p.status)).sort((a, b) => sort === "Display order" ? a.order - b.order : (b.updated.localeCompare(a.updated) || b.year - a.year) * (sort === "Newest first" ? 1 : -1));
	const pages = Math.max(1, Math.ceil(items.length / 8)), current = Math.min(page, pages);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
		title: "Projects",
		sub: "Manage your local portfolio preview.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			className: "act primary",
			to: "/admin/projects/new",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }), "Add Project"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-5",
			onChange: () => go(1),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Search projects",
					type: "search",
					placeholder: "Title, brand, tag…",
					value: q,
					on: search
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Category",
					value: cat,
					on: category,
					options: ["All categories", ...data.categories.map((c) => c.name)]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Brand",
					value: brand,
					on: choose,
					options: ["All brands", ...new Set(data.projects.map((p) => p.brand))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Status",
					value: status,
					on: filter,
					options: ["All statuses", ...statuses]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Sort by",
					value: sort,
					on: sortBy,
					options: [
						"Newest first",
						"Oldest first",
						"Display order"
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spread",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [items.length, " projects · Original records show — for unknown update dates."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Views, {
				grid,
				on: view
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectTable, {
			items: items.slice((current - 1) * 8, current * 8),
			grid
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spread",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
				"Page ",
				current,
				" of ",
				pages
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					disabled: current === 1,
					onClick: () => go(current - 1),
					children: "Previous"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					disabled: current === pages,
					onClick: () => go(current + 1),
					children: "Next"
				})]
			})]
		})
	] })] });
}
function Editor({ id }) {
	const { data, set, notify } = useStudio();
	const nav = useNavigate();
	const original = data.projects.find((p) => p.id === id);
	const [p, edit] = (0, import_react.useState)(() => original ?? {
		...blank(),
		category: data.categories[0]?.id ?? "",
		order: data.projects.length + 1
	});
	const [preview, show] = (0, import_react.useState)(false), [error, fail] = (0, import_react.useState)("");
	if (id && !original) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Project unavailable",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This preview record may have reset." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			className: "green",
			to: "/admin/projects",
			children: "Back to projects"
		})]
	});
	function patch(values) {
		edit((old) => ({
			...old,
			...values
		}));
		fail("");
	}
	function field(key, label, type = "text") {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label,
			type,
			value: String(p[key]),
			on: (value) => patch({
				[key]: type === "number" ? Number(value) : value,
				...key === "title" && (!p.slug || p.slug === slugify(p.title)) ? { slug: slugify(value) } : {}
			})
		});
	}
	function save(status) {
		const slug = slugify(p.slug || p.title);
		if (!p.title.trim() || !slug || !p.category) return fail("Add a title, URL slug and primary category.");
		if (data.projects.some((item) => item.slug === slug && item.id !== p.id)) return fail("That URL slug is already in use.");
		if (p.external && (!URL.canParse(p.external) || !/^https?:\/\//i.test(p.external))) return fail("Provide an HTTP or HTTPS video URL.");
		const item = changed({
			...p,
			id: p.id || uid(),
			slug,
			status
		});
		set((d) => ({
			...d,
			projects: id ? d.projects.map((x) => x.id === id ? item : x) : [item, ...d.projects]
		}));
		notify(status + " · Preview only");
		nav({ to: "/admin/projects" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: id ? "Edit Project" : "Add Project",
			sub: "Saving and publishing affect this preview only."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "split",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stack",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Project information",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [
									field("title", "Project title"),
									field("brand", "Brand name"),
									field("slug", "URL slug"),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "field",
										children: ["Primary category", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: p.category,
											onChange: (e) => patch({
												category: e.target.value,
												extra: p.extra.filter((c) => c !== e.target.value)
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select category"
											}), data.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: c.id,
												children: c.name
											}, c.id))]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Additional categories" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "row mt-3",
								children: data.categories.filter((c) => c.id !== p.category).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
									label: c.name,
									value: p.extra.includes(c.id),
									on: (v) => patch({ extra: v ? [...p.extra, c.id] : p.extra.filter((x) => x !== c.id) })
								}, c.id))
							})] }),
							field("tags", "Tags (comma separated)"),
							field("description", "Short description", "area"),
							field("overview", "Detailed project overview", "area")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Project media",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
								label: "Main video",
								kind: "Video",
								value: p.video,
								capture: (a) => patch({ thumbnail: a.url }),
								on: (a) => patch({
									video: a?.url ?? "",
									duration: a?.duration ? time(a.duration) : "",
									aspect: a?.width && a.height ? ratio(a.width, a.height) : ""
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
									label: "Thumbnail",
									kind: "Thumbnail",
									value: p.thumbnail,
									on: (a) => patch({ thumbnail: a?.url ?? "" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
									label: "Hover preview",
									kind: "Preview clip",
									value: p.clip,
									on: (a) => patch({ clip: a?.url ?? "" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
								multiple: true,
								label: "Supporting media",
								on: (a) => {
									if (a) edit((old) => ({
										...old,
										support: [...old.support, a.url]
									}));
								}
							}),
							p.support.map((url, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
								label: "Supporting file " + (i + 1),
								library: false,
								value: url,
								on: (a) => patch({ support: a ? p.support.map((v) => v === url ? a.url : v) : p.support.filter((v) => v !== url) })
							}, url)),
							field("external", "External video URL (optional)", "url")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Creative details",
						children: [
							field("role", "My role"),
							field("approach", "Creative approach", "area"),
							field("tools", "Tools used"),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-3",
								children: [
									field("year", "Project year", "number"),
									field("platform", "Target platform"),
									field("format", "Creative format")
								]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stack xl:sticky xl:top-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Publication settings",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Status",
							value: p.status,
							on: (v) => patch({ status: v }),
							options: statuses
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
							label: "Featured on Homepage",
							value: p.featured,
							on: (v) => patch({ featured: v })
						}),
						field("order", "Display order", "number"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "act",
							onClick: () => save(p.status),
							children: "Save changes"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Live preview",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto w-full max-w-[260px]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { p })
					})
				})]
			})]
		}),
		error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "alert",
			className: "danger sticky bottom-20 z-10 rounded-lg bg-[var(--surface)] p-3",
			children: error
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "row divider",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin/projects",
					className: "act",
					children: "Cancel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					onClick: () => save("Draft"),
					children: "Save Draft"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					onClick: () => show(true),
					children: "Preview Project"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act primary",
					onClick: () => save("Published"),
					children: "Publish Project"
				})
			]
		}),
		preview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewProject, {
			p,
			close: () => show(false)
		})
	] });
}
//#endregion
export { ProjectTable as n, Projects as r, Editor as t };
