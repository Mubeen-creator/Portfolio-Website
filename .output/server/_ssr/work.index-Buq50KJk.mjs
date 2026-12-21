import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as isValidWorkFilter } from "./repository-DVPAo8NB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work.index-Buq50KJk.js
var $$splitComponentImporter = () => import("./work.index-BfTO0goL.mjs");
var Route = createFileRoute("/work/")({
	validateSearch: (search) => {
		const raw = search["category"];
		if (isValidWorkFilter(raw)) return { category: raw };
		return {};
	},
	head: () => ({ meta: [
		{ title: "Selected Work — Mubeen" },
		{
			name: "description",
			content: "DTC ads, AI creative, motion design and visual storytelling by Mubeen."
		},
		{
			property: "og:title",
			content: "Selected Work — Mubeen"
		},
		{
			property: "og:description",
			content: "A visual archive of DTC ads, AI creative and motion design."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
