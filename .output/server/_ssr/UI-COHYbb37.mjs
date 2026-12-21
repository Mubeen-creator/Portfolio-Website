import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { N as ChevronUp, P as ChevronDown, a as Trash, t as X, v as List, y as LayoutGrid } from "../_libs/lucide-react.mjs";
import { a as DialogPortal, i as DialogOverlay, n as DialogClose, o as DialogTitle, r as DialogContent, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/UI-COHYbb37.js
var import_jsx_runtime = require_jsx_runtime();
function Heading({ title, sub, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "spread",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }), sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-[15px]",
			children: sub
		})] }), children]
	});
}
function Panel({ title, action, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel stack",
		children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spread",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }), action]
		}), children]
	});
}
function Modal({ title, close, children, drawer = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => {
			if (!v) close();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-[80] bg-black/55" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			"aria-describedby": void 0,
			className: "studio fixed z-[81] overflow-y-auto p-6 outline-none " + (drawer ? "right-0 top-0 h-dvh w-full max-w-md" : "left-1/2 top-1/2 max-h-[88dvh] w-[min(94vw,580px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spread mb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					className: "ico",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				})]
			}), children]
		})] })
	});
}
function Field({ label, value, on, type = "text", options, placeholder, required = false }) {
	const props = {
		value,
		required,
		placeholder,
		onChange: (e) => on(e.target.value)
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "field",
		children: [label, options ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			...props,
			children: options.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: v,
				children: v || "Select…"
			}, v))
		}) : type === "area" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { ...props }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type,
			...props
		})]
	});
}
function Check$1({ label, value, on }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "checkbox",
			checked: value,
			onChange: (e) => on(e.target.checked)
		}), label]
	});
}
function Tabs({ options, value, on }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "row",
		children: options.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "tab",
			"aria-pressed": v === value,
			onClick: () => on(v),
			children: v
		}, v))
	});
}
function Views({ grid, on }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex",
		children: [LayoutGrid, List].map((Icon, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "tab",
			"aria-label": i ? "List view" : "Grid view",
			"aria-pressed": grid === (i === 0),
			onClick: () => on(i === 0),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 17 })
		}, i))
	});
}
function Order({ index, total, move, remove }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "ico",
				"aria-label": "Move up",
				disabled: !index,
				onClick: () => move(-1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 16 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "ico",
				"aria-label": "Move down",
				disabled: index === total - 1,
				onClick: () => move(1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 16 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "ico danger",
				"aria-label": "Delete",
				onClick: remove,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { size: 15 })
			})
		]
	});
}
function Badge({ children, on = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "badge " + (on ? "on" : ""),
		children
	});
}
function Confirm({ label, close, run }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: label + "?",
		close,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This changes only the current development preview." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "row mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "act",
				onClick: close,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "act danger",
				onClick: () => {
					run();
					close();
				},
				children: "Confirm"
			})]
		})]
	});
}
//#endregion
export { Heading as a, Panel as c, Field as i, Tabs as l, Check$1 as n, Modal as o, Confirm as r, Order as s, Badge as t, Views as u };
