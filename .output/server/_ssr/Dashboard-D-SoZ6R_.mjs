import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { C as HardDrive, E as FilePenLine, I as ArrowUpRight, T as FolderOpen, b as Inbox, c as Plus, d as PanelsTopLeft, g as Mail, i as Upload, w as Globe } from "../_libs/lucide-react.mjs";
import { l as unread, s as traffic, u as useStudio } from "./preview-BYPBXcZF.mjs";
import { a as Heading, c as Panel, i as Field, t as Badge } from "./UI-COHYbb37.mjs";
import { n as ProjectTable } from "./Projects-CqJhmX41.mjs";
import { a as CartesianGrid, i as Area, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Dashboard-D-SoZ6R_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Storage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: "Storage overview",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 18 }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spread",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "6.4 GB of 10 GB" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Sample" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-2 overflow-hidden rounded-full bg-[var(--line)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[52%] bg-[var(--highlight)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[12%] bg-[var(--sub)]" })]
			}),
			[
				["Videos", "5.2 GB"],
				["Images", "1.2 GB"],
				["Available", "3.6 GB"]
			].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spread",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value })]
			}, label))
		]
	});
}
function Stats({ counts, analytics = false }) {
	const labels = analytics ? [
		"Website visitors",
		"Portfolio views",
		"Video plays",
		"Contact submissions"
	] : [
		"Total Projects",
		"Published Projects",
		"Draft Projects",
		"New Inquiries"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5",
		children: [
			FolderOpen,
			Globe,
			FilePenLine,
			Mail
		].map((Icon, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel flex min-h-36 flex-col justify-between gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spread",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: labels[i]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: i === 3 ? "green" : "muted",
						size: 18
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-display text-[34px] tracking-tight",
					children: counts[i]?.toLocaleString("en-US")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: analytics ? "Sample period total" : [
					"All portfolio records",
					"Visible in preview",
					"Work in progress",
					"Unread · Sample inbox"
				][i] })
			]
		}, i))
	});
}
function Dashboard() {
	const { data } = useStudio();
	const { projects, messages } = data;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: "Welcome back, Mubeen.",
			sub: "Here's what's happening with your portfolio."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, { counts: [
			projects.length,
			projects.filter((p) => p.status === "Published").length,
			projects.filter((p) => p.status === "Draft").length,
			messages.filter(unread).length
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "row",
			children: [
				[
					"Add New Project",
					"/admin/projects/new",
					Plus
				],
				[
					"Upload Media",
					"/admin/media",
					Upload
				],
				[
					"Manage Homepage",
					"/admin/homepage",
					PanelsTopLeft
				],
				[
					"View Inquiries",
					"/admin/inquiries",
					Inbox
				]
			].map(([name, to, Icon], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to,
				className: i ? "act" : "act primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 16 }), name]
			}, to))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Recent projects",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				className: "row green",
				to: "/admin/projects",
				children: ["All projects ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectTable, {
				compact: true,
				items: [...projects].sort((a, b) => b.updated.localeCompare(a.updated) || b.year - a.year).slice(0, 4)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Original projects use project year for sorting. Exact update dates are unavailable." })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "split",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Recent inquiries",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Sample inbox" }),
				children: [messages.filter((m) => !m.archived).slice(0, 3).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/admin/inquiries",
					className: "spread divider",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: m.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						m.company,
						" · ",
						m.projectType
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: m.date }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							on: !m.read,
							children: m.read ? "Read" : "Unread"
						})]
					})]
				}, m.id)), !messages.some((m) => !m.archived) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No active inquiries." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Storage, {})]
		})
	] });
}
function Breakdown({ title, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title,
		children: items.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spread",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: k }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [v, "%"] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 h-1.5 rounded-full bg-[var(--line)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full bg-[var(--highlight)]",
				style: { width: v + "%" }
			})
		})] }, k))
	});
}
function Analytics() {
	const { data } = useStudio();
	const [range, choose] = (0, import_react.useState)("30 days");
	const rows = traffic.slice(-parseInt(range));
	const totals = [
		"visitors",
		"views",
		"plays",
		"submissions"
	].map((k) => rows.reduce((n, r) => n + r[k], 0));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: "Analytics",
			sub: "Demonstration data only · No visitor tracking is active.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Date range",
				value: range,
				on: choose,
				options: [
					"7 days",
					"30 days",
					"90 days"
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {
			analytics: true,
			counts: totals
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Visitors by day",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Sample" }),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-64 min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
						data: rows,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								stroke: "var(--line)",
								vertical: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "day",
								tick: {
									fontSize: 12,
									fill: "var(--sub)"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								width: 35,
								tick: {
									fontSize: 12,
									fill: "var(--sub)"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
								background: "var(--surface)",
								border: "none"
							} }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
								type: "monotone",
								dataKey: "visitors",
								stroke: "var(--highlight)",
								fill: "var(--highlight)",
								fillOpacity: .09,
								strokeWidth: 2
							})
						]
					})
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 lg:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Most viewed projects",
					children: data.projects.slice(0, 4).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "spread",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [Math.round(totals[1] * (.3 - i * .065)), " views"] })]
					}, p.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breakdown, {
					title: "Traffic sources",
					items: [
						["Direct", 46],
						["Social", 32],
						["Search", 22]
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breakdown, {
					title: "Device breakdown",
					items: [
						["Mobile", 54],
						["Desktop", 42],
						["Tablet", 4]
					]
				})
			]
		})
	] });
}
//#endregion
export { Dashboard as n, Storage as r, Analytics as t };
