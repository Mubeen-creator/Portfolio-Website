import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { o as cn } from "./brand-button-BH9ZSyTE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Reveal-D1GjQB-r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var preference = "(prefers-reduced-motion: reduce)";
function subscribe(notify) {
	const query = window.matchMedia(preference);
	query.addEventListener("change", notify);
	return () => query.removeEventListener("change", notify);
}
function useMotionPreference() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => window.matchMedia(preference).matches, () => false);
}
/** Shared motion language — single source of truth for easing and durations. */
var EASE_PREMIUM = [
	.22,
	1,
	.36,
	1
];
var EASE_OUT_EXPO = EASE_PREMIUM;
var DUR = {
	micro: .2,
	button: .28,
	filter: .38,
	pageExit: .2,
	pageEnter: .52,
	fast: .32,
	base: .7,
	slow: .85
};
var VIEWPORT = {
	once: true,
	amount: .16
};
/**
* Centralized site & personal configuration.
* Update email, portrait, showreel, social links, navigation, and categories
* here — every page and reusable component reads from this single source.
*/
var personalInfo = {
	fullName: "Muhammad Mubeen",
	brandMark: "MUBEEN",
	title: "AI Creative Specialist & DTC Video Editor",
	shortBio: "AI Creative Specialist & DTC Video Editor — turning raw footage, UGC and AI production workflows into high-retention advertising creative.",
	introHeadline: "I'm Muhammad Mubeen, an AI Creative Specialist and DTC Video Editor with over three years of experience creating performance-driven advertisements through AI production, direct response editing and visual storytelling.",
	introBody: "My work ranges from realistic AI UGC and product demonstrations to cinematic mini-dramas, animated song ads and video sales letters. I use AI production workflows alongside traditional editing to turn creative briefs into finished advertisements for paid social platforms.",
	yearsExperience: 3,
	yearsLabel: "Years of experience",
	industryFocus: "Health & Wellness",
	industrySummary: "Most of my work has been with health, wellness and DTC ecommerce products.",
	portraitAlt: "Portrait of Muhammad Mubeen",
	email: "",
	inquiryEndpoint: "",
	availabilityLabel: "Available for select projects",
	availabilityDetail: "Available for select projects and long-term collaborations.",
	responseNote: "",
	socialLinks: []
};
var siteConfig = {
	brandName: "MUBEEN",
	tagline: "AI Advertising · DTC Video Editing · Creative Testing",
	mainNav: [
		{
			label: "Work",
			to: "/work"
		},
		{
			label: "Services",
			to: "/services"
		},
		{
			label: "About",
			to: "/about"
		},
		{
			label: "Contact",
			to: "/contact"
		}
	],
	footerNav: [
		{
			label: "Work",
			to: "/work"
		},
		{
			label: "Services",
			to: "/services"
		},
		{
			label: "About",
			to: "/about"
		},
		{
			label: "Contact",
			to: "/contact"
		}
	],
	categories: [
		{
			key: "ALL",
			label: "All Work",
			matches: []
		},
		{
			key: "DTC_ADS",
			label: "DTC Ads",
			matches: ["DTC Ads"]
		},
		{
			key: "AI_UGC",
			label: "AI UGC",
			matches: ["AI UGC"]
		},
		{
			key: "AI_STORYTELLING",
			label: "AI Storytelling",
			matches: ["AI Storytelling"]
		},
		{
			key: "AI_COMMERCIALS",
			label: "AI Commercials",
			matches: ["AI Commercials"]
		},
		{
			key: "AI_ANIMATION",
			label: "AI Animation",
			matches: ["AI Animation"]
		},
		{
			key: "AI_SONG_ADS",
			label: "AI Song Ads",
			matches: ["AI Song Ads"]
		},
		{
			key: "AI_VSLS",
			label: "AI VSLs",
			matches: ["AI VSLs"]
		}
	],
	showreel: {
		title: "Showreel",
		youtubeId: "PLACEHOLDER_SHOWREEL",
		aspect: "16/9",
		duration: "0:45"
	},
	defaultTheme: "dark"
};
/**
* Progressive scroll-triggered reveal (or mount reveal for above-the-fold hero content).
* Respects prefers-reduced-motion and stays visible once revealed.
*/
function Reveal({ children, className, delay = 0, duration = DUR.base, y = 32, trigger = "view", amount = VIEWPORT.amount, as = "div" }) {
	const reduced = useMotionPreference();
	const Comp = motion[as];
	const hidden = reduced ? { opacity: 0 } : {
		opacity: 0,
		y
	};
	const visible = {
		opacity: 1,
		y: 0
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, {
		...trigger === "view" ? {
			initial: hidden,
			whileInView: visible,
			viewport: {
				once: true,
				amount
			}
		} : {
			initial: hidden,
			animate: visible
		},
		transition: {
			duration: reduced ? .2 : duration,
			delay,
			ease: EASE_PREMIUM
		},
		className,
		children
	});
}
/** Line-by-line masked typography reveal using overflow-hidden wrappers. */
function LineReveal({ lines, className, lineClassName, delay = 0, stagger = .08, trigger = "mount" }) {
	const reduced = useMotionPreference();
	const container = {
		hidden: {},
		visible: { transition: {
			staggerChildren: stagger,
			delayChildren: delay
		} }
	};
	const line = {
		hidden: reduced ? { opacity: 0 } : {
			y: "108%",
			opacity: .01
		},
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: reduced ? .2 : DUR.slow,
				ease: EASE_PREMIUM
			}
		}
	};
	const props = trigger === "view" ? {
		initial: "hidden",
		whileInView: "visible",
		viewport: {
			once: true,
			amount: .2
		}
	} : {
		initial: "hidden",
		animate: "visible"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
		variants: container,
		...props,
		className: cn("block", className),
		children: lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "-mb-[0.06em] block overflow-hidden pb-[0.06em]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				variants: line,
				className: cn("block will-change-transform", lineClassName),
				children: l
			})
		}, i))
	});
}
/**
* Image clipping reveal — unveils media with an animated clip-path mask
* while smoothly scaling inner content from 1.06 down to 1.0.
*/
function MediaReveal({ children, className, delay = 0, trigger = "view", duration = .85 }) {
	const reduced = useMotionPreference();
	const outerHidden = reduced ? { opacity: 0 } : {
		clipPath: "inset(10% 0% 0% 0%)",
		opacity: 0
	};
	const outerVisible = {
		clipPath: "inset(0% 0% 0% 0%)",
		opacity: 1
	};
	const props = trigger === "view" ? {
		initial: outerHidden,
		whileInView: outerVisible,
		viewport: {
			once: true,
			amount: .16
		}
	} : {
		initial: outerHidden,
		animate: outerVisible
	};
	const innerProps = trigger === "view" ? {
		initial: reduced ? { scale: 1 } : { scale: 1.06 },
		whileInView: { scale: 1 },
		viewport: {
			once: true,
			amount: .16
		}
	} : {
		initial: reduced ? { scale: 1 } : { scale: 1.06 },
		animate: { scale: 1 }
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		...props,
		transition: {
			duration: reduced ? .2 : duration,
			delay,
			ease: EASE_PREMIUM
		},
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			...innerProps,
			transition: {
				duration: reduced ? .2 : duration + .15,
				delay,
				ease: EASE_PREMIUM
			},
			className: "h-full w-full",
			children
		})
	});
}
//#endregion
export { MediaReveal as a, siteConfig as c, LineReveal as i, useMotionPreference as l, EASE_OUT_EXPO as n, Reveal as o, EASE_PREMIUM as r, personalInfo as s, DUR as t };
