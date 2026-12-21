import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { s as Star } from "../_libs/lucide-react.mjs";
import { l as unread, u as useStudio } from "./preview-BYPBXcZF.mjs";
import { a as Heading, c as Panel, i as Field, r as Confirm, t as Badge } from "./UI-COHYbb37.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.inquiries-CTXwsL7K.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Inquiries() {
	const { data, set, notify } = useStudio();
	const [folder, choose] = (0, import_react.useState)("All Inquiries"), [selected, select] = (0, import_react.useState)(""), [remove, ask] = (0, import_react.useState)(false), [reply, open] = (0, import_react.useState)(false);
	const folders = {
		"All Inquiries": (m) => !m.archived,
		Unread: unread,
		Starred: (m) => m.star && !m.archived,
		Replied: (m) => m.replied && !m.archived,
		Archived: (m) => m.archived
	};
	const items = data.messages.filter(folders[folder]);
	const m = items.find((x) => x.id === selected) ?? items[0];
	function patch(values) {
		set((d) => ({
			...d,
			messages: d.messages.map((x) => x.id === m?.id ? {
				...x,
				...values
			} : x)
		}));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
		title: "Inquiries",
		sub: "Sample inbox · No messages are sent or received."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid items-start gap-4 xl:grid-cols-[165px_minmax(265px,1fr)_minmax(340px,1.35fr)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-1",
				children: Object.entries(folders).map(([name, fn]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "navitem " + (folder === name ? "active" : ""),
					onClick: () => {
						choose(name);
						select("");
						open(false);
					},
					children: [name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
						className: "ml-auto",
						children: data.messages.filter(fn).length
					})]
				}, name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stack",
				children: [items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: "This folder is empty." }), items.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "panel text-left",
					style: x.id === m?.id ? { background: "var(--tint)" } : {},
					onClick: () => {
						select(x.id);
						open(false);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "spread",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: x.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								on: !x.read,
								children: x.replied ? "Replied" : x.read ? "Read" : "Unread"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							x.email,
							" · ",
							x.company
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "row my-2",
							children: [
								x.star && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
									size: 14,
									className: "green"
								}),
								x.projectType,
								" · ",
								x.budget
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "line-clamp-2",
							children: x.details
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: x.date })
					]
				}, x.id))]
			}),
			m && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: m.projectType,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": m.star ? "Unstar" : "Star",
					className: "ico",
					onClick: () => patch({ star: !m.star }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
						size: 19,
						fill: m.star ? "var(--highlight)" : "none"
					})
				}),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
							m.name,
							" · ",
							m.company
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: m.email }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							m.date,
							" · ",
							m.budget
						] })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divider",
						children: m.details
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "act",
								onClick: () => patch({ read: !m.read }),
								children: m.read ? "Mark unread" : "Mark as Read"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "act primary",
								onClick: () => open(!reply),
								children: "Reply"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "act",
								onClick: () => patch({ archived: !m.archived }),
								children: m.archived ? "Restore" : "Archive"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "act danger",
								onClick: () => ask(true),
								children: "Delete"
							})
						]
					}),
					reply && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						type: "area",
						label: "Reply draft · Local only",
						value: m.reply,
						on: (reply) => patch({ reply })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "act",
						onClick: () => {
							patch({
								replied: true,
								read: true
							});
							open(false);
							notify("Marked replied in preview. No email sent.");
						},
						children: "Mark replied without sending"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Internal notes",
						value: m.notes,
						type: "area",
						on: (notes) => patch({ notes })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Changes stay in memory until the preview resets." }),
					remove && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confirm, {
						label: "Delete this sample inquiry",
						close: () => ask(false),
						run: () => set((d) => ({
							...d,
							messages: d.messages.filter((x) => x.id !== m.id)
						}))
					})
				]
			})
		]
	})] });
}
var SplitComponent = Inquiries;
//#endregion
export { SplitComponent as component };
