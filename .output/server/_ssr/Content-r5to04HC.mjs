import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { c as Plus } from "../_libs/lucide-react.mjs";
import { c as uid, i as slugify, n as move, u as useStudio } from "./preview-BYPBXcZF.mjs";
import { a as Heading, c as Panel, i as Field, l as Tabs, n as Check$1, o as Modal, r as Confirm, s as Order, t as Badge } from "./UI-COHYbb37.mjs";
import { t as Drop } from "./Media-CkRMk6-W.mjs";
import { r as Storage } from "./Dashboard-D-SoZ6R_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Content-r5to04HC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Categories() {
	const { data, set } = useStudio();
	const [draft, edit] = (0, import_react.useState)(null), [assigned, assign] = (0, import_react.useState)([]), [remove, ask] = (0, import_react.useState)(null);
	const { categories, projects } = data;
	const count = (c) => projects.filter((p) => [p.category, ...p.extra].includes(c.id));
	const valid = draft && draft.name.trim() && slugify(draft.slug) && !categories.some((c) => c.id !== draft.id && (c.slug === slugify(draft.slug) || c.name.toLowerCase() === draft.name.trim().toLowerCase())) && draft.name.trim().toLowerCase() !== "all work";
	function save(c, deleting = false) {
		const item = {
			...c,
			id: c.id || uid(),
			slug: slugify(c.slug),
			name: c.name.trim()
		};
		set((d) => ({
			...d,
			categories: deleting ? d.categories.filter((x) => x.id !== item.id) : c.id ? d.categories.map((x) => x.id === c.id ? item : x) : [...d.categories, item],
			projects: d.projects.map((p) => {
				const ids = [p.category, ...p.extra].filter(Boolean);
				if (deleting || !assigned.includes(p.id)) {
					const rest = ids.filter((x) => x !== item.id);
					return {
						...p,
						category: rest[0] ?? "",
						extra: rest.slice(1)
					};
				}
				if (ids.includes(item.id)) return p;
				return p.category ? {
					...p,
					extra: [...p.extra, item.id]
				} : {
					...p,
					category: item.id
				};
			}),
			services: deleting ? d.services.map((s) => ({
				...s,
				categories: s.categories.filter((x) => x !== item.id)
			})) : d.services
		}));
		edit(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: "Categories",
			sub: "All Work · " + projects.length + " projects across all categories",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "act primary",
				onClick: () => {
					assign([]);
					edit({
						id: "",
						name: "",
						slug: "",
						visible: true
					});
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }), "Add category"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: categories.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spread divider",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "text-left",
				onClick: () => {
					edit(c);
					assign(count(c).map((p) => p.id));
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: c.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"/",
					c.slug,
					" · ",
					count(c).length,
					" projects"
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
						label: "Visible",
						value: c.visible,
						on: (visible) => set({
							...data,
							categories: categories.map((x) => x === c ? {
								...x,
								visible
							} : x)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "act",
						onClick: () => {
							edit(c);
							assign(count(c).map((p) => p.id));
						},
						children: "Edit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Order, {
						index: i,
						total: categories.length,
						move: (delta) => set({
							...data,
							categories: move(categories, i, delta)
						}),
						remove: () => ask(c)
					})
				]
			})]
		}, c.id)) }),
		draft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			title: draft.id ? "Edit category" : "Add category",
			close: () => edit(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stack",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Category name",
						value: draft.name,
						on: (name) => edit({
							...draft,
							name,
							slug: draft.slug === slugify(draft.name) ? slugify(name) : draft.slug
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Slug",
						value: draft.slug,
						on: (slug) => edit({
							...draft,
							slug
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Use a unique name and URL slug. All Work is automatic." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
						label: "Visible",
						value: draft.visible,
						on: (visible) => edit({
							...draft,
							visible
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Assign projects" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid max-h-52 gap-3 overflow-auto",
						children: projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
							label: p.title,
							value: assigned.includes(p.id),
							on: (v) => assign(v ? [...assigned, p.id] : assigned.filter((x) => x !== p.id))
						}, p.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "act primary",
						disabled: !valid,
						onClick: () => save(draft),
						children: "Save category"
					})
				]
			})
		}),
		remove && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confirm, {
			label: "Remove " + remove.name + " and its assignments",
			close: () => ask(null),
			run: () => save(remove, true)
		})
	] });
}
function Fields({ names }) {
	const { data, set } = useStudio();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: names.map((name) => {
		const value = data.fields[name] ?? "";
		const on = (v) => set((d) => ({
			...d,
			fields: {
				...d.fields,
				[name]: v
			}
		}));
		if ([
			"Hero media",
			"Showreel",
			"Profile photograph",
			"Profile image",
			"Social sharing image",
			"Logo",
			"Favicon"
		].includes(name)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
			label: name,
			value,
			kind: name === "Showreel" ? "Video" : "Image",
			on: (a) => on(a?.url ?? "")
		}, name);
		if (name === "Theme preference") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: name,
			value,
			options: [
				"Dark",
				"Light",
				"System"
			],
			on
		}, name);
		const type = name === "Accent color" ? "color" : name === "Years of experience" ? "number" : /biography|metadata|description|social links|workflow|paragraph|marquee/i.test(name) ? "area" : "text";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: name,
			value,
			type,
			on
		}, name);
	}) });
}
function Entries({ field, title }) {
	const { data, set } = useStudio();
	const list = data[field];
	const update = (items) => set((d) => ({
		...d,
		[field]: items
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title,
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "act",
			onClick: () => update([...list, ""]),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }), "Add"]
		}),
		children: list.map((value, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-[120px] flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": title + " " + (i + 1),
					value,
					onChange: (e) => update(list.map((x, j) => j === i ? e.target.value : x))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Order, {
				index: i,
				total: list.length,
				move: (delta) => update(move(list, i, delta)),
				remove: () => update(list.filter((_, j) => i !== j))
			})]
		}, i))
	});
}
function ContentHeading({ title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
		title,
		sub: "Edits apply immediately to this temporary preview. The public site stays unchanged."
	});
}
function Homepage() {
	const { data, set } = useStudio();
	const [index, select] = (0, import_react.useState)(0);
	const f = data.fields;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentHeading, { title: "Homepage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "split",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Hero",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fields, { names: [
						"Professional title",
						"Main headline",
						"Supporting paragraph",
						"Primary CTA",
						"Secondary CTA",
						"Hero media",
						"Showreel"
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Entries, {
					title: "Typewriter phrases",
					field: "phrases"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Page content",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fields, { names: [
						"Specialization marquee",
						"Closing CTA",
						"Availability status"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
						label: "Show availability indicator",
						value: data.availability,
						on: (availability) => set({
							...data,
							availability
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Featured projects",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: data.projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
							label: p.title,
							value: p.featured,
							on: (featured) => set({
								...data,
								projects: data.projects.map((x) => p === x ? {
									...x,
									featured
								} : x)
							})
						}, p.id))
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "xl:sticky xl:top-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Homepage preview",
				children: [
					data.availability && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "green",
						children: ["● ", f["Availability status"]]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: f["Professional title"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "break-words font-display text-3xl font-bold leading-tight",
						children: [f["Main headline"], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "green",
							children: data.phrases[index] ?? data.phrases[0]
						})]
					}),
					data.phrases.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "act",
						onClick: () => select((index + 1) % data.phrases.length),
						children: "Next phrase"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: f["Supporting paragraph"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							on: true,
							children: f["Primary CTA"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: f["Secondary CTA"] })]
					}),
					f["Showreel"] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						className: "max-h-52",
						src: f["Showreel"],
						controls: true
					}) : f["Hero media"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: f["Hero media"],
						alt: "Hero preview",
						className: "h-40 rounded-lg object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [data.projects.filter((x) => x.featured).length, " featured projects"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: f["Closing CTA"] })
				]
			})
		})]
	})] });
}
function Services() {
	const { data, set } = useStudio();
	const [s, edit] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentHeading, { title: "Services" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "act primary",
			onClick: () => edit({
				id: "",
				title: "",
				capabilities: "",
				description: "",
				image: "",
				visible: true,
				order: data.services.length + 1,
				categories: []
			}),
			children: "Add service"
		}) }),
		[...data.services].sort((a, b) => a.order - b.order).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spread",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 basis-full items-center gap-4 sm:flex-1",
					children: [item.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						alt: "",
						className: "size-16 shrink-0 rounded-lg object-cover",
						src: item.image
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						item.order,
						". ",
						item.title
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "line-clamp-2",
						children: item.description
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					on: item.visible,
					children: item.visible ? "Visible" : "Hidden"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					onClick: () => edit(item),
					children: "Edit"
				})
			]
		}) }, item.id)),
		s && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			title: s.id ? "Edit service" : "Add service",
			close: () => edit(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stack",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						value: s.title,
						on: (title) => edit({
							...s,
							title
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Description",
						type: "area",
						value: s.description,
						on: (description) => edit({
							...s,
							description
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Capabilities · one per line",
						type: "area",
						value: s.capabilities,
						on: (capabilities) => edit({
							...s,
							capabilities
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
						label: "Supporting image",
						kind: "Image",
						value: s.image,
						on: (a) => edit({
							...s,
							image: a?.url ?? ""
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Portfolio categories" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "row",
						children: data.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
							label: c.name,
							value: s.categories.includes(c.id),
							on: (v) => edit({
								...s,
								categories: v ? [...s.categories, c.id] : s.categories.filter((x) => x !== c.id)
							})
						}, c.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						type: "number",
						label: "Display order",
						value: s.order,
						on: (order) => edit({
							...s,
							order: Number(order)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check$1, {
						label: "Visible",
						value: s.visible,
						on: (visible) => edit({
							...s,
							visible
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						disabled: !s.title.trim(),
						className: "act primary",
						onClick: () => {
							set({
								...data,
								services: s.id ? data.services.map((x) => x.id === s.id ? s : x) : [...data.services, {
									...s,
									id: uid()
								}]
							});
							edit(null);
						},
						children: "Save service"
					})
				]
			})
		})
	] });
}
function About() {
	const { data, set } = useStudio();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentHeading, { title: "About Me" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "split",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Profile",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fields, { names: [
					"Full name",
					"Professional title",
					"Profile photograph",
					"Personal biography",
					"Years of experience",
					"Companies",
					"Creative workflow",
					"Availability status"
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Entries, {
				title: "Professional experience",
				field: "experience"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Entries, {
				title: "AI toolkit",
				field: "tools"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Software logos",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
					multiple: true,
					kind: "Image",
					label: "Software logos",
					on: (a) => {
						if (a) set((d) => ({
							...d,
							fields: {
								...d.fields,
								["Software logo " + a.name]: a.url
							}
						}));
					}
				}), Object.entries(data.fields).filter(([k, v]) => k.startsWith("Software logo ") && v).map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							alt: k,
							src: v,
							className: "size-10 object-contain"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: k.slice(14) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "act",
							onClick: () => set({
								...data,
								fields: {
									...data.fields,
									[k]: ""
								}
							}),
							children: "Remove"
						})
					]
				}, k))]
			})]
		})]
	})] });
}
var tabs = {
	General: [
		"Website name",
		"Brand name",
		"Professional title",
		"Availability status"
	],
	Contact: [
		"Professional email",
		"LinkedIn URL",
		"Other social links"
	],
	Appearance: [
		"Logo",
		"Favicon",
		"Accent color",
		"Theme preference"
	],
	SEO: [
		"Website title",
		"Meta description",
		"Social sharing image",
		...[
			"Home",
			"Work",
			"About",
			"Services",
			"Contact"
		].map((page) => page + " metadata")
	],
	Account: ["Admin display name", "Profile image"],
	Storage: []
};
function Settings() {
	const [tab, choose] = (0, import_react.useState)("General");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentHeading, { title: "Settings" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
			options: Object.keys(tabs),
			value: tab,
			on: choose
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stack max-w-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: tab,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fields, { names: tabs[tab] ?? [] }),
					tab === "Account" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Password management and two-factor authentication are reserved for Phase 2." }),
					tab === "Storage" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Storage provider configuration will be available with backend storage." })
				]
			}), tab === "Storage" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Storage, {})]
		})
	] });
}
//#endregion
export { Settings as a, Services as i, Categories as n, Homepage as r, About as t };
