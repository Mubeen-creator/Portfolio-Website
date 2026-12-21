import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as ButtonLink, r as ArrowIcon } from "./brand-button-BH9ZSyTE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work._slug-DkEVFDds.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectNotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "main-content",
		className: "flex min-h-[calc(100svh-var(--nav-height))] items-center py-24 pt-[calc(var(--nav-height)+4rem)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "site-container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl border-y border-border py-14 md:py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-eyebrow",
						children: "Work / Unavailable"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-display mt-4 text-[clamp(2.75rem,8vw,6rem)]",
						children: "Lost frame."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-[17px] leading-relaxed text-foreground-2",
						children: "This project is no longer in the current archive."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ButtonLink, {
							to: "/work",
							size: "lg",
							children: ["Return to Work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowIcon, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ButtonLink, {
							to: "/",
							variant: "outline",
							size: "lg",
							children: "Go Home"
						})]
					})
				]
			})
		})
	});
}
//#endregion
export { ProjectNotFound as notFoundComponent };
