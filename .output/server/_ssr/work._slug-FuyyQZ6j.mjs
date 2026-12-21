import { Zt as notFound, v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getRelatedProjects, i as getProjectBySlug, r as getAdjacentProjects, s as isValidWorkFilter } from "./repository-DVPAo8NB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work._slug-FuyyQZ6j.js
var $$splitComponentImporter = () => import("./work._slug-05VeNZT_.mjs");
var $$splitNotFoundComponentImporter = () => import("./work._slug-DkEVFDds.mjs");
var Route = createFileRoute("/work/$slug")({
	validateSearch: (search) => {
		const raw = search["category"];
		if (isValidWorkFilter(raw)) return { category: raw };
		return {};
	},
	loader: ({ params }) => {
		const project = getProjectBySlug(params.slug);
		if (!project) throw notFound();
		const { prev, next } = getAdjacentProjects(params.slug);
		return {
			project,
			prev,
			next,
			related: getRelatedProjects(project, 3)
		};
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [
			{ title: "Project Not Found — Mubeen" },
			{
				name: "description",
				content: "This project is unavailable."
			},
			{
				name: "robots",
				content: "noindex"
			},
			{
				property: "og:title",
				content: "Project Not Found — Mubeen"
			},
			{
				property: "og:description",
				content: "This project is unavailable."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
		const { project } = loaderData;
		const title = `${project.title} — ${project.brand ?? project.client} | Mubeen`;
		const description = project.description ?? `${project.subcategory ?? project.category} for ${project.brand ?? project.client}.`;
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
