import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { A as Download, M as CloudUpload, S as ImagePlus } from "../_libs/lucide-react.mjs";
import { d as uses, o as time, r as ratio, u as useStudio } from "./preview-BYPBXcZF.mjs";
import { a as Heading, c as Panel, i as Field, o as Modal, r as Confirm, u as Views } from "./UI-COHYbb37.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Media-CkRMk6-W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function size(n) {
	return n === void 0 ? "" : n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.ceil(n / 1024) + " KB";
}
function info(a) {
	return [
		a.kind,
		size(a.size),
		a.width && a.height && a.width + " × " + a.height + " · " + ratio(a.width, a.height),
		a.duration != null && time(a.duration)
	].filter(Boolean).join(" · ");
}
function isVideo(a) {
	return a.kind === "Video" || a.kind === "Preview clip";
}
function metadata(a) {
	return new Promise((resolve) => {
		if (isVideo(a)) {
			const el = document.createElement("video");
			el.preload = "metadata";
			el.onloadedmetadata = () => resolve({
				...a,
				width: el.videoWidth,
				height: el.videoHeight,
				...Number.isFinite(el.duration) ? { duration: el.duration } : {}
			});
			el.onerror = () => resolve(a);
			el.src = a.url;
		} else {
			const el = new Image();
			el.onload = () => resolve({
				...a,
				width: el.naturalWidth,
				height: el.naturalHeight
			});
			el.onerror = () => resolve(a);
			el.src = a.url;
		}
	});
}
function replace(data, old, next) {
	const url = next?.url ?? "";
	const swap = (v) => v === old ? url : v;
	return {
		...data,
		assets: data.assets.filter((a) => a.url !== old),
		projects: data.projects.map((p) => ({
			...p,
			thumbnail: swap(p.thumbnail),
			video: swap(p.video),
			clip: swap(p.clip),
			support: p.support.map(swap).filter(Boolean),
			...p.video === old ? {
				duration: next?.duration ? time(next.duration) : "",
				aspect: next?.width && next.height ? ratio(next.width, next.height) : ""
			} : {}
		})),
		fields: Object.fromEntries(Object.entries(data.fields).map(([k, v]) => [k, swap(v)])),
		services: data.services.map((s) => ({
			...s,
			image: swap(s.image)
		}))
	};
}
function Drop({ label, kind, value = "", on, capture, multiple = false, library = true }) {
	const { data, set, localURL } = useStudio();
	const ref = (0, import_react.useRef)(null), input = (0, import_react.useRef)(null);
	const [over, hover] = (0, import_react.useState)(false), [error, fail] = (0, import_react.useState)(""), [busy, wait] = (0, import_react.useState)(false);
	const current = data.assets.find((a) => a.url === value);
	const accept = kind ? kind === "Image" || kind === "Thumbnail" ? "image/*" : "video/*" : "video/*,image/*";
	const available = library && !multiple ? data.assets.filter((a) => a.url !== value && accept.includes(isVideo(a) ? "video" : "image")) : [];
	async function choose(files, frame = false) {
		if (!files.length) return;
		fail("");
		wait(true);
		try {
			const assets = await Promise.all(files.slice(0, multiple ? files.length : 1).map((file) => {
				const video = file.type.startsWith("video/");
				if (!frame && (!video && !file.type.startsWith("image/") || !accept.includes(video ? "video" : "image"))) throw Error("Select a compatible image or video.");
				return metadata({
					url: localURL(file),
					kind: frame ? "Thumbnail" : kind ?? (video ? "Video" : "Image"),
					name: file.name,
					size: file.size
				});
			}));
			if (assets.some((a) => !a.width)) throw Error("This browser could not preview the file. Choose another format.");
			set((d) => ({
				...d,
				assets: [...assets, ...d.assets]
			}));
			if (frame) capture?.(assets[0]);
			else assets.forEach((a) => on?.(a));
		} catch (e) {
			fail(e instanceof Error ? e.message : "Unable to preview file.");
		} finally {
			wait(false);
		}
	}
	function grab() {
		const video = ref.current;
		if (!video || video.readyState < 2) {
			fail("Play or seek the video first.");
			return;
		}
		const canvas = document.createElement("canvas");
		canvas.width = video.videoWidth;
		canvas.height = video.videoHeight;
		canvas.getContext("2d")?.drawImage(video, 0, 0);
		canvas.toBlob((blob) => {
			if (blob) choose([new File([blob], "frame.jpg", { type: "image/jpeg" })], true);
		}, "image/jpeg", .93);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "drop " + (over ? "over" : ""),
		onDragOver: (e) => {
			e.preventDefault();
			hover(true);
		},
		onDragLeave: () => hover(false),
		onDrop: (e) => {
			e.preventDefault();
			hover(false);
			choose(Array.from(e.dataTransfer.files));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: label }),
			current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [isVideo(current) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref,
				src: value,
				controls: true,
				playsInline: true,
				className: "max-h-56 w-full"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: value,
				alt: current.name,
				className: "max-h-40 rounded-lg"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
				current.name,
				" · ",
				info(current)
			] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
				className: "muted",
				size: 24
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Drop files here · Local preview only" })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: input,
				hidden: true,
				type: "file",
				"aria-label": label,
				multiple,
				accept,
				onChange: (e) => {
					choose(Array.from(e.target.files ?? []));
					e.target.value = "";
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row justify-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "act",
						disabled: busy,
						onClick: () => input.current?.click(),
						children: busy ? "Reading…" : current ? "Replace file" : "Browse Files"
					}),
					current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "act",
						onClick: () => on?.(null),
						children: "Remove"
					}),
					current && capture && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "act",
						onClick: grab,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { size: 15 }), "Capture frame"]
					})
				]
			}),
			available.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				"aria-label": "Choose " + label + " from library",
				value: "",
				onChange: (e) => {
					const a = available.find((item) => item.url === e.target.value);
					if (a) on?.(a);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					disabled: true,
					value: "",
					children: "Choose from library"
				}), available.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: a.url,
					children: a.name
				}, a.url))]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				children: error
			})
		]
	});
}
function usage(d, url) {
	return [
		...d.projects.filter((p) => uses(p, url)).map((p) => p.title),
		...d.services.filter((s) => s.image === url).map((s) => s.title),
		...Object.keys(d.fields).filter((k) => d.fields[k] === url)
	];
}
function Media() {
	const { data, set } = useStudio();
	const [q, query] = (0, import_react.useState)(""), [filter, filterBy] = (0, import_react.useState)("All Files"), [grid, view] = (0, import_react.useState)(true), [selected, select] = (0, import_react.useState)(""), [upload, show] = (0, import_react.useState)(false), [remove, confirm] = (0, import_react.useState)(false);
	const a = data.assets.find((a) => a.url === selected);
	const initialAssets = (0, import_react.useRef)(data.assets);
	(0, import_react.useEffect)(() => {
		for (const image of initialAssets.current.filter((a) => !a.url.startsWith("blob:") && !a.size)) Promise.all([metadata(image), fetch(image.url).then((r) => r.blob())]).then(([asset, blob]) => set((d) => ({
			...d,
			assets: d.assets.map((item) => item.url === asset.url ? {
				...asset,
				size: blob.size
			} : item)
		}))).catch(() => {});
	}, [set]);
	const list = data.assets.filter((item) => item.name.toLowerCase().includes(q.toLowerCase()) && (filter === "All Files" || filter === "Videos" && isVideo(item) || filter === "Images" && !isVideo(item) || filter === "Thumbnails" && item.kind === "Thumbnail" || filter === "Preview Clips" && item.kind === "Preview clip" || filter === "Unused Media" && !usage(data, item.url).length));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
			title: "Media Library",
			sub: "Browser previews only. Nothing is uploaded.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "act primary",
				onClick: () => show(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { size: 17 }), "Upload Media"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "spread",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					type: "search",
					label: "Search files",
					placeholder: "File name",
					value: q,
					on: query
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Media type",
					value: filter,
					on: filterBy,
					options: [
						"All Files",
						"Videos",
						"Images",
						"Thumbnails",
						"Preview Clips",
						"Unused Media"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Views, {
				grid,
				on: view
			})]
		}),
		!list.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: "No files match this search." }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: grid ? "tiles" : "stack",
			children: list.map((item) => {
				const used = usage(data, item.url);
				const css = grid ? "aspect-video w-full rounded-lg object-cover" : "size-16 rounded-lg object-cover";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "panel text-left " + (grid ? "stack" : "row"),
					onClick: () => select(item.url),
					children: [isVideo(item) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						src: item.url,
						muted: true,
						className: css
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: item.url,
						alt: "",
						className: css
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs",
								children: info(item)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: used.length ? used.length + " references" : "Unused" })
						]
					})]
				}, item.url);
			})
		}),
		upload && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			title: "Upload Media",
			close: () => show(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
				label: "Images and videos",
				multiple: true,
				on: () => show(false)
			})
		}),
		a && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			drawer: true,
			title: "Media details",
			close: () => select(""),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stack",
				children: [
					isVideo(a) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						controls: true,
						src: a.url,
						className: "max-h-80"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "max-h-80 object-contain",
						src: a.url,
						alt: a.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: a.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: info(a) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Used by" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: usage(data, a.url).join(", ") || "Unused" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drop, {
						library: false,
						label: "Replace media in all preview references",
						kind: a.kind,
						on: (next) => {
							if (next) {
								set((d) => replace(d, a.url, next));
								select(next.url);
							}
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "act",
							href: a.url,
							download: a.name,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }), "Download"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "act danger",
							onClick: () => confirm(true),
							children: "Remove"
						})]
					})
				]
			})
		}),
		remove && a && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confirm, {
			label: "Remove media from the library and all preview references",
			close: () => confirm(false),
			run: () => {
				set((d) => replace(d, a.url, null));
				select("");
			}
		})
	] });
}
//#endregion
export { Media as n, Drop as t };
