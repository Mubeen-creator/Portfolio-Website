globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/admin-CoBSAKcP.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"17a9-neQh/nlWpP8cnQGqipo/vcPJPs4\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 6057,
		"path": "../public/assets/admin-CoBSAKcP.css"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-12-21T04:29:12.443Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/about-DQd65yWr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c94-iOYijucZLAp03nLm5Ox9sJ6DJuA\"",
		"mtime": "2026-12-21T06:13:47.767Z",
		"size": 11412,
		"path": "../public/assets/about-DQd65yWr.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-21T04:29:15.794Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/admin-y24TgstA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-T5/cZlF01zoz6T/vTrUhEIgA+Ys\"",
		"mtime": "2026-12-21T06:13:47.768Z",
		"size": 139,
		"path": "../public/assets/admin-y24TgstA.js"
	},
	"/assets/admin.about-B-KoaDWH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-FqayMIZ4KW7J8CUcqqwybiuIMfM\"",
		"mtime": "2026-12-21T06:13:47.768Z",
		"size": 73,
		"path": "../public/assets/admin.about-B-KoaDWH.js"
	},
	"/assets/admin-D6xexCg7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf-pP6cIE2vF42+Z/a1Gjp01YKsvMQ\"",
		"mtime": "2026-12-21T06:13:47.767Z",
		"size": 191,
		"path": "../public/assets/admin-D6xexCg7.js"
	},
	"/assets/admin.analytics-CGjSg6k7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-6pjB85qUecVw1m6f32cPZrzpROE\"",
		"mtime": "2026-12-21T06:13:47.768Z",
		"size": 75,
		"path": "../public/assets/admin.analytics-CGjSg6k7.js"
	},
	"/assets/admin.index-3_rwJwsq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-0nvYmdxd3G7lmYR3LDJ9ZNYmBv8\"",
		"mtime": "2026-12-21T06:13:47.769Z",
		"size": 75,
		"path": "../public/assets/admin.index-3_rwJwsq.js"
	},
	"/assets/admin.homepage-DyT15PBN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-SzwaG5jk0+BMrDAQgGJGM+imC0c\"",
		"mtime": "2026-12-21T06:13:47.769Z",
		"size": 73,
		"path": "../public/assets/admin.homepage-DyT15PBN.js"
	},
	"/assets/admin.inquiries-Cts7kOeA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"da7-uwov8tHVVzAeNiL4eJtqYBGaTQk\"",
		"mtime": "2026-12-21T06:13:47.770Z",
		"size": 3495,
		"path": "../public/assets/admin.inquiries-Cts7kOeA.js"
	},
	"/assets/admin.categories-CVoBfYph.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-Q4nb1Bi3IhyepWn/veJSGD/8K4s\"",
		"mtime": "2026-12-21T06:13:47.769Z",
		"size": 73,
		"path": "../public/assets/admin.categories-CVoBfYph.js"
	},
	"/assets/admin.login-BXJ59O7-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d1-MGvZLsfQRoFFc5gwBK1LcET4tNI\"",
		"mtime": "2026-12-21T06:13:47.770Z",
		"size": 2513,
		"path": "../public/assets/admin.login-BXJ59O7-.js"
	},
	"/assets/admin.projects.index-ojlE80bU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a-RFK/1CVFF4W4sXGk0/iv3H4YTCs\"",
		"mtime": "2026-12-21T06:13:47.771Z",
		"size": 74,
		"path": "../public/assets/admin.projects.index-ojlE80bU.js"
	},
	"/assets/admin.projects.new-BM84MPTA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a-R3oT3jBHKqFi0rSo3MvZUCsKkD8\"",
		"mtime": "2026-12-21T06:13:47.771Z",
		"size": 74,
		"path": "../public/assets/admin.projects.new-BM84MPTA.js"
	},
	"/assets/admin.services-CPS8RT96.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-VgrPuvZGu13n0HqLZ2/pzHGi8Vw\"",
		"mtime": "2026-12-21T06:13:47.772Z",
		"size": 73,
		"path": "../public/assets/admin.services-CPS8RT96.js"
	},
	"/assets/admin.projects._projectId.edit-D6kc0H5Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-vgQE4yrAtsStfPU8sIe5guY5cmQ\"",
		"mtime": "2026-12-21T06:13:47.771Z",
		"size": 230,
		"path": "../public/assets/admin.projects._projectId.edit-D6kc0H5Q.js"
	},
	"/assets/admin.media-ALUvzApC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-AiyjbaJXVzTK9awM5144LhA7ZE4\"",
		"mtime": "2026-12-21T06:13:47.770Z",
		"size": 71,
		"path": "../public/assets/admin.media-ALUvzApC.js"
	},
	"/assets/admin.settings-B8wRanfI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49-op9sUg8G/1ea+zos+t0D2CqUWcQ\"",
		"mtime": "2026-12-21T06:13:47.772Z",
		"size": 73,
		"path": "../public/assets/admin.settings-B8wRanfI.js"
	},
	"/assets/ArchiveProjectCard-DAFruDDz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e46-RfSLOqiVBGdzUQv/2TiZf7cM9nI\"",
		"mtime": "2026-12-21T06:13:47.760Z",
		"size": 15942,
		"path": "../public/assets/ArchiveProjectCard-DAFruDDz.js"
	},
	"/assets/aria-hidden-6z6BDGtY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab28-cBHDc61F76p0IQJwkFz72ozTJPI\"",
		"mtime": "2026-12-21T06:13:47.773Z",
		"size": 43816,
		"path": "../public/assets/aria-hidden-6z6BDGtY.js"
	},
	"/assets/arrow-up-right-BkGcVK74.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-BocgenbJviEEgT4nqdOErypsuz4\"",
		"mtime": "2026-12-21T06:13:47.773Z",
		"size": 207,
		"path": "../public/assets/arrow-up-right-BkGcVK74.js"
	},
	"/assets/clsx-CjueKrWZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"170-hIN6XMVOMUzluNGmYPaM/SbauwQ\"",
		"mtime": "2026-12-21T06:13:47.774Z",
		"size": 368,
		"path": "../public/assets/clsx-CjueKrWZ.js"
	},
	"/assets/contact-R75LpzDU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6867-yfTZ6xSaMyjXh+hDINNkvv03sRI\"",
		"mtime": "2026-12-21T06:13:47.774Z",
		"size": 26727,
		"path": "../public/assets/contact-R75LpzDU.js"
	},
	"/assets/brand-button-D4Y5HC3K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27344-t5o+225jD9eX8Q+24xp3se6dDW0\"",
		"mtime": "2026-12-21T06:13:47.773Z",
		"size": 160580,
		"path": "../public/assets/brand-button-D4Y5HC3K.js"
	},
	"/assets/Content-Cf76zfFO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ac9-MeAJ7i4bhHmh+ShbiLIG3wpFEDE\"",
		"mtime": "2026-12-21T06:13:47.764Z",
		"size": 10953,
		"path": "../public/assets/Content-Cf76zfFO.js"
	},
	"/assets/createLucideIcon-CSmOuWpq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cd4-aWMj1uaMbjvLhf8njoR7Yod2s+k\"",
		"mtime": "2026-12-21T06:13:47.774Z",
		"size": 3284,
		"path": "../public/assets/createLucideIcon-CSmOuWpq.js"
	},
	"/assets/dist-WfrK0gmw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8731-6d5o2KLYk4iCh1LkOtt21ghJ9fQ\"",
		"mtime": "2026-12-21T06:13:47.775Z",
		"size": 34609,
		"path": "../public/assets/dist-WfrK0gmw.js"
	},
	"/assets/link-BMpKwYyb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1146-UCwPcVOa6Pd0yBLmndvaXz/Sd+8\"",
		"mtime": "2026-12-21T06:13:47.776Z",
		"size": 4422,
		"path": "../public/assets/link-BMpKwYyb.js"
	},
	"/assets/jsx-runtime-Cx0BB4qO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"440-7GwVHNgO4EUMk3cR4Bh6KGJPPX4\"",
		"mtime": "2026-12-21T06:13:47.775Z",
		"size": 1088,
		"path": "../public/assets/jsx-runtime-Cx0BB4qO.js"
	},
	"/assets/matchContext-BrGC7CNW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be-Mc/J1peK/ABncwMOPMVLZZpOE/U\"",
		"mtime": "2026-12-21T06:13:47.776Z",
		"size": 190,
		"path": "../public/assets/matchContext-BrGC7CNW.js"
	},
	"/assets/Media-K-Vi4epr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2108-/u4WZKIsIiN/3BmfQNtxPpWXrnY\"",
		"mtime": "2026-12-21T06:13:47.765Z",
		"size": 8456,
		"path": "../public/assets/Media-K-Vi4epr.js"
	},
	"/assets/not-found-i5RsCZif.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76-Trmr7GZIBZuvfg4uM18tBiRtOXg\"",
		"mtime": "2026-12-21T06:13:47.776Z",
		"size": 118,
		"path": "../public/assets/not-found-i5RsCZif.js"
	},
	"/assets/path-BocSuZ3G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1347-+pUF+gH6aj9OjaGWC5TcAbx4rr0\"",
		"mtime": "2026-12-21T06:13:47.777Z",
		"size": 4935,
		"path": "../public/assets/path-BocSuZ3G.js"
	},
	"/assets/play-C0DRJrC8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19d-GUWUwFaiVnmv2nJxWqI7McnWUuI\"",
		"mtime": "2026-12-21T06:13:47.777Z",
		"size": 413,
		"path": "../public/assets/play-C0DRJrC8.js"
	},
	"/assets/Dashboard-BiJ94yad.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61834-5Cs94LUzuhSPvQrk0pKthBTJut0\"",
		"mtime": "2026-12-21T06:13:47.765Z",
		"size": 399412,
		"path": "../public/assets/Dashboard-BiJ94yad.js"
	},
	"/assets/preview-DXhz5A2x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ba-oHZcqmVFjbfLV3QhkXZj5eDfaik\"",
		"mtime": "2026-12-21T06:13:47.777Z",
		"size": 1210,
		"path": "../public/assets/preview-DXhz5A2x.js"
	},
	"/assets/Projects-C0WDvvLY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"73e8-Z/DvZ8Lj2xyC2qSk40SjJbuUzsw\"",
		"mtime": "2026-12-21T06:13:47.766Z",
		"size": 29672,
		"path": "../public/assets/Projects-C0WDvvLY.js"
	},
	"/assets/react-DcbZhysA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ebf-7/2bYgpJQUJ3NNPDn8yYYH7KaRs\"",
		"mtime": "2026-12-21T06:13:47.778Z",
		"size": 7871,
		"path": "../public/assets/react-DcbZhysA.js"
	},
	"/assets/index-BvPYCG5S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"649d4-UN6TCaqwSdVr8J1oMrXECQvwqeQ\"",
		"mtime": "2026-12-21T06:13:47.760Z",
		"size": 412116,
		"path": "../public/assets/index-BvPYCG5S.js"
	},
	"/assets/routes-sgEACTuz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32e9-8DHpXvBGdpt9HCosBAkT47Ndfy4\"",
		"mtime": "2026-12-21T06:13:47.782Z",
		"size": 13033,
		"path": "../public/assets/routes-sgEACTuz.js"
	},
	"/assets/services-W9ZbnweA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25c4-DCBq6MSYL5a0P7h8d1FNOkeFDY4\"",
		"mtime": "2026-12-21T06:13:47.783Z",
		"size": 9668,
		"path": "../public/assets/services-W9ZbnweA.js"
	},
	"/assets/star-B8DEwnD4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f6-SURHat2UgtK9VtXEb+HbCX1Zs3w\"",
		"mtime": "2026-12-21T06:13:47.783Z",
		"size": 502,
		"path": "../public/assets/star-B8DEwnD4.js"
	},
	"/assets/ToolkitCarousel-BSXjrVgE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11ad-PCjgzbnfBoCsZ9IoW3Y59G0ce1s\"",
		"mtime": "2026-12-21T06:13:47.766Z",
		"size": 4525,
		"path": "../public/assets/ToolkitCarousel-BSXjrVgE.js"
	},
	"/assets/UI-CtkER34p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2458-axZa2f64I86URuAloNBSk4EHTOM\"",
		"mtime": "2026-12-21T06:13:47.767Z",
		"size": 9304,
		"path": "../public/assets/UI-CtkER34p.js"
	},
	"/assets/useMatch-BYthzk_z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"439-QqiQKOcWzHC8M0NsUEgqZbnhGcg\"",
		"mtime": "2026-12-21T06:13:47.783Z",
		"size": 1081,
		"path": "../public/assets/useMatch-BYthzk_z.js"
	},
	"/assets/useSelector-BHx5_-7u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a9-ZhN8Z5DYQUn2eNLPZXUJMC9GssM\"",
		"mtime": "2026-12-21T06:13:47.784Z",
		"size": 2217,
		"path": "../public/assets/useSelector-BHx5_-7u.js"
	},
	"/assets/styles-DFBADbnh.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d06c-h6R/pgfv6ZZOYM9K3Mq2IHVsr/Y\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 118892,
		"path": "../public/assets/styles-DFBADbnh.css"
	},
	"/assets/work-CV8dOrNc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-L5AOl7k/X/CyYocWQOm672q2FcY\"",
		"mtime": "2026-12-21T06:13:47.784Z",
		"size": 154,
		"path": "../public/assets/work-CV8dOrNc.js"
	},
	"/assets/work-brandz-apparel-BBCSt5aF.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b531-CyQZcobQyNQ/0zUxi538cN9n4aI\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 111921,
		"path": "../public/assets/work-brandz-apparel-BBCSt5aF.jpg"
	},
	"/assets/work-drink-DMGjuO_D.jpg": {
		"type": "image/jpeg",
		"etag": "\"2a39c-Wm9LXYI24VJuqyZzZBYEjT9It1Y\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 172956,
		"path": "../public/assets/work-drink-DMGjuO_D.jpg"
	},
	"/assets/work-fragrance-DXUfJkwq.jpg": {
		"type": "image/jpeg",
		"etag": "\"13950-cXvO8+vnFrUmoo7QR9Las1LPqRk\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 80208,
		"path": "../public/assets/work-fragrance-DXUfJkwq.jpg"
	},
	"/assets/work-motion-B6NxhJAc.jpg": {
		"type": "image/jpeg",
		"etag": "\"127bd-YraEMYqIh9q7/KNYnnGnqfO78UA\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 75709,
		"path": "../public/assets/work-motion-B6NxhJAc.jpg"
	},
	"/assets/work-headphones-CZWKRWox.jpg": {
		"type": "image/jpeg",
		"etag": "\"e256-L+9rTI+/sPcsXbo3zKODgaQof8Q\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 57942,
		"path": "../public/assets/work-headphones-CZWKRWox.jpg"
	},
	"/assets/work-nosea-ai-DT2skWjp.jpg": {
		"type": "image/jpeg",
		"etag": "\"14856-QwqWRuuyN8OpKsHAUhUblisgnXM\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 84054,
		"path": "../public/assets/work-nosea-ai-DT2skWjp.jpg"
	},
	"/assets/work.index--XYx8EGX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c49-9Ywunb1E4phddoDTZoL2o/Apf9k\"",
		"mtime": "2026-12-21T06:13:47.786Z",
		"size": 7241,
		"path": "../public/assets/work.index--XYx8EGX.js"
	},
	"/assets/work-ryze-coffee-B8i_KlUi.jpg": {
		"type": "image/jpeg",
		"etag": "\"20ed8-vMACkibUmJTUO+gCMImwPKOWx/4\"",
		"mtime": "2026-12-21T06:13:47.791Z",
		"size": 134872,
		"path": "../public/assets/work-ryze-coffee-B8i_KlUi.jpg"
	},
	"/assets/work-resilia-gut-BanRXhCl.jpg": {
		"type": "image/jpeg",
		"etag": "\"2b95b-5CJRmxdAHzaMdae3g3/zPlZm8eA\"",
		"mtime": "2026-12-21T06:13:47.791Z",
		"size": 178523,
		"path": "../public/assets/work-resilia-gut-BanRXhCl.jpg"
	},
	"/assets/work-serum-B5Uzv2WC.jpg": {
		"type": "image/jpeg",
		"etag": "\"15169-wA66M41C0PIlqRI7Mt9MAIERJ4Q\"",
		"mtime": "2026-12-21T06:13:47.791Z",
		"size": 86377,
		"path": "../public/assets/work-serum-B5Uzv2WC.jpg"
	},
	"/assets/work._slug-BAgGfC2o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2110-T/stN+gu2W7e+PIC+zbhu9lsKPI\"",
		"mtime": "2026-12-21T06:13:47.785Z",
		"size": 8464,
		"path": "../public/assets/work._slug-BAgGfC2o.js"
	},
	"/assets/work._slug-DeNZOsPz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fb-6dF1lU+Xi+bkK+zlYOHHNmLP9FY\"",
		"mtime": "2026-12-21T06:13:47.785Z",
		"size": 1019,
		"path": "../public/assets/work._slug-DeNZOsPz.js"
	},
	"/assets/work-sneaker-D3a5n47M.jpg": {
		"type": "image/jpeg",
		"etag": "\"26671-816IjQFXqWAuY2jAAhQUsJsewaw\"",
		"mtime": "2026-12-21T06:13:47.791Z",
		"size": 157297,
		"path": "../public/assets/work-sneaker-D3a5n47M.jpg"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_LKIpt6 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_LKIpt6
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
