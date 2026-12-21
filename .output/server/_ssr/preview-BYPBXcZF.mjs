import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/preview-BYPBXcZF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var uid = () => crypto.randomUUID();
var slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
var statuses = [
	"Published",
	"Draft",
	"Hidden",
	"Archived"
];
function blank() {
	return {
		id: "",
		title: "",
		brand: "",
		slug: "",
		category: "",
		extra: [],
		tags: "",
		description: "",
		overview: "",
		thumbnail: "",
		video: "",
		clip: "",
		support: [],
		external: "",
		role: "",
		approach: "",
		tools: "",
		year: (/* @__PURE__ */ new Date()).getFullYear(),
		platform: "",
		format: "",
		status: "Draft",
		featured: false,
		order: 1,
		updated: "",
		duration: "",
		aspect: ""
	};
}
var traffic = Array.from({ length: 90 }, (_, i) => ({
	day: i + 1,
	visitors: 40 + Math.round(12 * Math.sin(i) + i * .7),
	views: 25 + i * 17 % 44,
	plays: 16 + i * 9 % 31,
	submissions: i % 5
}));
var Preview = (0, import_react.createContext)(null);
function useStudio() {
	const ctx = (0, import_react.useContext)(Preview);
	if (!ctx) throw Error("Missing preview provider");
	return ctx;
}
var unread = (m) => !m.read && !m.archived;
function move(items, index, delta) {
	const copy = [...items];
	copy.splice(index + delta, 0, ...copy.splice(index, 1));
	return copy;
}
var uses = (p, url) => [
	p.thumbnail,
	p.video,
	p.clip,
	...p.support
].includes(url);
function time(seconds) {
	return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}
function ratio(w, h) {
	const gcd = (a, b) => b ? gcd(b, a % b) : a;
	const d = gcd(w, h);
	return w / d + ":" + h / d;
}
//#endregion
export { statuses as a, uid as c, uses as d, slugify as i, unread as l, move as n, time as o, ratio as r, traffic as s, blank as t, useStudio as u };
