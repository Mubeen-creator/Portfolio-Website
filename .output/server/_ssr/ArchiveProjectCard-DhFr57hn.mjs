import { i as __toESM } from "../_runtime.mjs";
import { c as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { l as require_react_dom, u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { I as ArrowUpRight, _ as LoaderCircle, h as Maximize, l as Play, n as VolumeX, p as Minimize, r as Volume2, t as X, u as Pause } from "../_libs/lucide-react.mjs";
import { o as cn } from "./brand-button-BH9ZSyTE.mjs";
import { c as siteConfig, l as useMotionPreference, n as EASE_OUT_EXPO, r as EASE_PREMIUM } from "./Reveal-D1GjQB-r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ArchiveProjectCard-DhFr57hn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom());
function isPlaceholderVideoId(id) {
	return !id || !/^[\w-]{11}$/.test(id) || /placeholder/i.test(id);
}
function youtubeEmbedUrl(id, options) {
	return `https://www.youtube-nocookie.com/embed/${id}?autoplay=${options?.autoplay ? "1" : "0"}&mute=${options?.muted ? "1" : "0"}&rel=0&modestbranding=1&playsinline=1`;
}
function validVideoUrl(url) {
	if (!url || /placeholder/i.test(url)) return false;
	try {
		const parsed = new URL(url, "https://local.invalid");
		return ["https:", "http:"].includes(parsed.protocol) && /\.(mp4|webm)$/i.test(parsed.pathname);
	} catch {
		return false;
	}
}
function hasVideo(media) {
	return media.videoType !== "image" && (validVideoUrl(media.videoUrl) || !isPlaceholderVideoId(media.youtubeId));
}
var aspectClassMap = {
	"16/9": "aspect-video",
	"9/16": "aspect-[9/16]",
	"4/5": "aspect-[4/5]",
	"1/1": "aspect-square"
};
function formatTime(seconds) {
	if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
	const mins = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	return `${mins}:${String(secs).padStart(2, "0")}`;
}
/**
* Reusable media-agnostic video player supporting:
* 1) Native HTML5 MP4/WebM with full accessible custom controls
* 2) YouTube privacy-enhanced embeds (lazy-loaded on click)
* 3) Graceful unavailable fallback when only placeholder media exists
*/
function VideoPlayer({ title, poster, posterAlt, aspect, youtubeId, videoUrl, autoStart = false, className, constrainVertical = true }) {
	const hasDirectVideo = validVideoUrl(videoUrl);
	const hasYouTube = !isPlaceholderVideoId(youtubeId);
	const isAvailable = hasDirectVideo || hasYouTube;
	const containerRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const [started, setStarted] = (0, import_react.useState)(autoStart && isAvailable);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [volume, setVolume] = (0, import_react.useState)(1);
	const [currentTime, setCurrentTime] = (0, import_react.useState)(0);
	const [totalDuration, setTotalDuration] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errored, setErrored] = (0, import_react.useState)(false);
	const [fullscreen, setFullscreen] = (0, import_react.useState)(false);
	const isVertical = aspect === "9/16" || aspect === "4/5";
	(0, import_react.useEffect)(() => {
		const onFsChange = () => {
			setFullscreen(document.fullscreenElement === containerRef.current);
		};
		document.addEventListener("fullscreenchange", onFsChange);
		return () => document.removeEventListener("fullscreenchange", onFsChange);
	}, []);
	function pauseOtherVideos() {
		document.querySelectorAll("video").forEach((el) => {
			if (el !== videoRef.current && !el.paused) el.pause();
		});
	}
	function handleStart() {
		if (!isAvailable) return;
		setStarted(true);
		setErrored(false);
		if (hasDirectVideo) {
			pauseOtherVideos();
			requestAnimationFrame(() => {
				videoRef.current?.play().catch(() => {
					setPlaying(false);
				});
			});
		}
	}
	function togglePlay() {
		const v = videoRef.current;
		if (!v) return;
		if (v.paused) {
			pauseOtherVideos();
			v.play().catch(() => setPlaying(false));
		} else v.pause();
	}
	function toggleMute() {
		const v = videoRef.current;
		if (!v) return;
		const nextMuted = !v.muted;
		v.muted = nextMuted;
		setMuted(nextMuted);
		if (!nextMuted && v.volume === 0) {
			v.volume = .7;
			setVolume(.7);
		}
	}
	function handleVolumeChange(next) {
		const v = videoRef.current;
		if (!v) return;
		v.volume = next;
		v.muted = next === 0;
		setVolume(next);
		setMuted(next === 0);
	}
	function handleSeek(next) {
		const v = videoRef.current;
		if (!v || !Number.isFinite(v.duration)) return;
		v.currentTime = next;
		setCurrentTime(next);
	}
	function toggleFullscreen() {
		const el = containerRef.current;
		if (!el) return;
		if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {});
		else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
		else if (videoRef.current && "webkitEnterFullscreen" in videoRef.current) videoRef.current.webkitEnterFullscreen();
	}
	function handleKeyDown(e) {
		if (!hasDirectVideo || !started) return;
		if (e.key === " " || e.key.toLowerCase() === "k") {
			e.preventDefault();
			togglePlay();
		} else if (e.key.toLowerCase() === "m") {
			e.preventDefault();
			toggleMute();
		} else if (e.key.toLowerCase() === "f") {
			e.preventDefault();
			toggleFullscreen();
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			handleSeek(Math.min(totalDuration, currentTime + 5));
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			handleSeek(Math.max(0, currentTime - 5));
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		tabIndex: hasDirectVideo && started ? 0 : -1,
		onKeyDown: handleKeyDown,
		className: cn("relative mx-auto w-full overflow-hidden rounded-lg border border-border bg-black shadow-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", aspectClassMap[aspect], constrainVertical && isVertical && "max-w-[440px]", constrainVertical && aspect === "1/1" && "max-w-[640px]", className),
		children: [
			started && hasYouTube && !hasDirectVideo && youtubeId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				className: "absolute inset-0 h-full w-full",
				src: youtubeEmbedUrl(youtubeId, { autoplay: true }),
				title,
				allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen",
				allowFullScreen: true
			}) : null,
			started && hasDirectVideo && !errored ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					ref: videoRef,
					src: videoUrl,
					poster,
					playsInline: true,
					preload: "metadata",
					autoPlay: autoStart,
					onClick: togglePlay,
					onPlay: () => {
						setPlaying(true);
						setLoading(false);
					},
					onPause: () => setPlaying(false),
					onWaiting: () => setLoading(true),
					onCanPlay: () => setLoading(false),
					onLoadedMetadata: (e) => setTotalDuration(e.currentTarget.duration || 0),
					onTimeUpdate: (e) => setCurrentTime(e.currentTarget.currentTime),
					onError: () => {
						setErrored(true);
						setLoading(false);
					},
					className: "h-full w-full cursor-pointer object-contain bg-black"
				}),
				loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-live": "polite",
					className: "pointer-events-none absolute inset-0 grid place-items-center bg-black/35",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-8 w-8 animate-spin text-accent",
						"aria-label": "Loading video"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pb-3 pt-10 text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						"aria-label": "Seek video",
						min: 0,
						max: totalDuration || 1,
						step: .1,
						value: Math.min(currentTime, totalDuration || 1),
						onChange: (e) => handleSeek(Number(e.target.value)),
						className: "h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-[var(--accent)]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: togglePlay,
									"aria-label": playing ? "Pause video" : "Play video",
									className: "inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
									children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: toggleMute,
									"aria-label": muted ? "Unmute video" : "Mute video",
									className: "inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
									children: muted || volume === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									"aria-label": "Volume",
									min: 0,
									max: 1,
									step: .05,
									value: muted ? 0 : volume,
									onChange: (e) => handleVolumeChange(Number(e.target.value)),
									className: "hidden h-1 w-20 cursor-pointer appearance-none rounded-full bg-white/30 accent-[var(--accent)] sm:block"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-1 font-mono text-[13px] tabular-nums text-white/90",
									children: [
										formatTime(currentTime),
										" / ",
										formatTime(totalDuration)
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: toggleFullscreen,
							"aria-label": fullscreen ? "Exit fullscreen" : "Enter fullscreen",
							className: "inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
							children: fullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize, { className: "h-4 w-4" })
						})]
					})]
				})
			] }) : null,
			(!started || errored) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-full w-full bg-background-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: poster,
						alt: posterAlt ?? title,
						className: "h-full w-full object-contain"
					}),
					isAvailable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/30" }),
					isAvailable && !errored ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"data-cursor": "play",
						onClick: handleStart,
						"aria-label": `Play ${title}`,
						className: "group absolute inset-0 flex items-center justify-center border-0 bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-frame transition-transform duration-200 group-hover:scale-105 md:h-20 md:w-20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "ml-0.5 h-6 w-6 fill-current md:h-7 md:w-7",
								"aria-hidden": true
							})
						})
					}) : errored && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "absolute bottom-4 left-4 text-white",
						children: "Video playback unavailable"
					})
				]
			})
		]
	});
}
/**
* Accessible cinematic video modal.
* Preserves vertical (9:16, 4:5), square (1:1), and landscape (16:9) orientations,
* locks background scrolling, pauses other videos, handles Escape, and restores focus.
*/
function VideoModal({ project: source, onClose }) {
	const project = source && hasVideo(source) ? source : null;
	const label = project?.client ? (project.brand ?? project.client) + " - " + project.title : project?.title ?? "";
	const closeBtnRef = (0, import_react.useRef)(null);
	const previousFocusRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!project) return;
		previousFocusRef.current = document.activeElement;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		document.querySelectorAll("video").forEach((v) => {
			if (!v.paused) v.pause();
		});
		const raf = requestAnimationFrame(() => {
			closeBtnRef.current?.focus();
		});
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			cancelAnimationFrame(raf);
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKeyDown);
			previousFocusRef.current?.focus();
		};
	}, [project, onClose]);
	const isVertical = project?.aspect === "9/16" || project?.aspect === "4/5";
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: project && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": label,
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .2 },
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		className: "fixed inset-0 z-[90] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md md:p-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .97,
				y: 12
			},
			animate: {
				opacity: 1,
				scale: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				scale: .97,
				y: 12
			},
			transition: {
				duration: .25,
				ease: EASE_OUT_EXPO
			},
			className: "relative flex w-full max-w-5xl flex-col gap-4",
			style: { maxWidth: "min(64rem, calc((100dvh - 10rem) * " + project.aspect + "))" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-4 text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-[13px] uppercase tracking-[0.06em] text-white/75",
						children: [
							project.category && [
								project.brand ?? project.client,
								project.category,
								""
							].join(" / "),
							" ",
							project.duration
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "truncate font-display text-xl font-semibold text-white md:text-2xl",
						children: project.title
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: closeBtnRef,
					type: "button",
					"data-cursor": "default",
					onClick: onClose,
					"aria-label": "Close video preview",
					className: "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-0 bg-white/12 text-white transition-colors duration-200 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "h-5 w-5",
						"aria-hidden": true
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: isVertical ? "mx-auto w-full max-w-[380px] sm:max-w-[420px]" : "w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoPlayer, {
					title: label,
					poster: project.thumbnail,
					posterAlt: label,
					aspect: project.aspect,
					duration: project.duration,
					youtubeId: project.youtubeId,
					videoUrl: project.videoUrl,
					autoStart: true,
					constrainVertical: false
				})
			})]
		})
	}) }), document.body);
}
/**
* Clean, high-readability portfolio card with progressive scroll reveal,
* zero button borders, and scoped custom cursor states (`view` / `play`).
*/
function ArchiveProjectCard({ project, index, className, priority = false, activeFilter, onQuickPreview }) {
	const reduced = useMotionPreference();
	const [hoveringVideo, setHoveringVideo] = (0, import_react.useState)(false);
	const hoverTimerRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const canHoverPreview = hasVideo(project) && validVideoUrl(project.previewVideoUrl);
	const isVideo = hasVideo(project);
	(0, import_react.useEffect)(() => {
		return () => {
			if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
		};
	}, []);
	function handlePointerEnter() {
		if (!canHoverPreview) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		if (!window.matchMedia("(pointer: fine)").matches) return;
		hoverTimerRef.current = window.setTimeout(() => {
			document.querySelectorAll("video[data-hover-preview='true']").forEach((v) => {
				if (v !== videoRef.current && !v.paused) v.pause();
			});
			setHoveringVideo(true);
		}, 180);
	}
	function handlePointerLeave() {
		if (hoverTimerRef.current) {
			window.clearTimeout(hoverTimerRef.current);
			hoverTimerRef.current = null;
		}
		if (videoRef.current) {
			videoRef.current.pause();
			videoRef.current.currentTime = 0;
		}
		setHoveringVideo(false);
	}
	const resolvedMediaClass = "aspect-[4/5] w-full shrink-0";
	const category = siteConfig.categories.find((c) => c.key === activeFilter)?.matches.find((category) => category === project.category || project.categories?.includes(category)) ?? project.category;
	const searchParams = activeFilter && activeFilter !== "ALL" ? { category: activeFilter } : {};
	const staggerDelay = index % 3 * .06;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
		layout: "position",
		initial: priority || reduced ? false : {
			opacity: 0,
			y: 28
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		exit: reduced ? { opacity: 0 } : {
			opacity: 0,
			y: 12,
			transition: { duration: .2 }
		},
		viewport: {
			once: true,
			amount: .14
		},
		transition: {
			duration: reduced ? .2 : .62,
			delay: priority ? 0 : staggerDelay,
			ease: EASE_PREMIUM
		},
		className: cn("group flex h-full min-w-0 flex-col", className),
		onPointerEnter: handlePointerEnter,
		onPointerLeave: handlePointerLeave,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("relative overflow-hidden rounded-lg bg-background-2", resolvedMediaClass),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/work/$slug",
					params: { slug: project.slug },
					search: searchParams,
					preload: "intent",
					"data-cursor": "view",
					"aria-label": `View ${project.brand ?? project.client}: ${project.title}`,
					className: "block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							style: { objectPosition: project.thumbnailPosition },
							src: project.thumbnail,
							alt: `${project.brand ?? project.client} — ${project.title}`,
							loading: priority ? "eager" : "lazy",
							width: project.aspect === "9/16" ? 720 : 1280,
							height: project.aspect === "9/16" ? 1280 : 720,
							className: "h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
						}),
						canHoverPreview && hoveringVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: videoRef,
							"data-hover-preview": "true",
							style: { objectPosition: project.thumbnailPosition },
							src: project.previewVideoUrl,
							poster: project.thumbnail,
							muted: true,
							loop: true,
							playsInline: true,
							autoPlay: true,
							preload: "none",
							className: "absolute inset-0 h-full w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent opacity-80 transition-opacity duration-250 group-hover:opacity-100" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[12px] font-medium tabular-nums text-white backdrop-blur-sm",
					children: project.duration
				}),
				onQuickPreview && isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-cursor": "play",
					onClick: (e) => {
						e.stopPropagation();
						onQuickPreview(project);
					},
					"aria-label": `Quick preview ${project.brand ?? project.client}: ${project.title}`,
					className: "absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border-0 bg-black/65 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
						className: "ml-0.5 h-3.5 w-3.5 fill-current",
						"aria-hidden": true
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": true,
					className: "pointer-events-none absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/work/$slug",
			params: { slug: project.slug },
			search: searchParams,
			preload: "intent",
			"data-cursor": "default",
			className: "mt-3.5 flex flex-1 flex-col gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-foreground-2",
						children: project.brand ?? project.client
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "shrink-0 font-mono text-[13px] tabular-nums text-foreground-2",
						children: project.year
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: cn("font-display font-semibold leading-[1.2] tracking-[-0.015em] text-foreground transition-colors duration-200 group-hover:text-accent-text", "line-clamp-2 h-[2.4em] text-[21px] md:text-[23px]"),
						children: project.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						"aria-hidden": true,
						className: "mt-1 h-4 w-4 shrink-0 text-foreground-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "truncate text-[14px] text-foreground-2 md:text-[15px]",
					children: [category, project.subcategory && project.subcategory !== category ? ` · ${project.subcategory}` : ""]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 flex h-6 gap-2",
					children: project.tags.slice(0, 2).map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate rounded-full bg-foreground/6 px-2.5 py-0.5 text-[12px] font-medium text-foreground-2 md:text-[13px]",
						children: tag
					}, tag))
				})
			]
		})]
	});
}
//#endregion
export { hasVideo as i, VideoModal as n, VideoPlayer as r, ArchiveProjectCard as t };
