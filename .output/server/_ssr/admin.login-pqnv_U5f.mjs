import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { D as Eye, O as EyeOff } from "../_libs/lucide-react.mjs";
import { c as Panel } from "./UI-COHYbb37.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.login-pqnv_U5f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Brand({ mini = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
			className: "font-display text-xl tracking-tight",
			children: [mini ? "M" : "MUBEEN", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "green",
				children: "."
			})]
		}), !mini && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs",
			children: "Studio Admin"
		})]
	});
}
function AdminAuthLayout() {
	const [visible, toggle] = (0, import_react.useState)(false), [help, setHelp] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "studio grid min-h-dvh place-items-center p-5",
		id: "main-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full max-w-[420px]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Studio Administration" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Authentication preview only. Credential entry is disabled until Phase 2." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: ["Email address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						disabled: true,
						type: "email",
						autoComplete: "off"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							disabled: true,
							type: visible ? "text" : "password",
							autoComplete: "off"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": visible ? "Hide password" : "Show password",
							onClick: () => toggle(!visible),
							className: "ico absolute right-1 top-1",
							children: visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 17 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 17 })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "spread",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							disabled: true
						}), "Remember me"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "green",
						onClick: () => setHelp(!help),
						children: "Forgot Password?"
					})]
				}),
				help && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Password recovery will be available with authentication in Phase 2." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "act",
					disabled: true,
					children: "Sign In"
				}),
				false
			] })
		})
	});
}
var SplitComponent = AdminAuthLayout;
//#endregion
export { SplitComponent as component };
