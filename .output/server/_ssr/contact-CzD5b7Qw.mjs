import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { F as Check, P as ChevronDown, j as Copy } from "../_libs/lucide-react.mjs";
import { i as Button, t as ArrowDiagonal } from "./brand-button-BH9ZSyTE.mjs";
import { i as LineReveal, o as Reveal, s as personalInfo } from "./Reveal-D1GjQB-r.mjs";
import { a as submitInquiry, i as linkedIn, n as inquiryEndpoint, o as validateInquiry, r as inquiryMailto, t as email } from "./contact-CfIkfv3V.mjs";
import { a as SelectItemIndicator, c as SelectTrigger, i as SelectItem, l as SelectValue, n as SelectContent, o as SelectItemText, r as SelectIcon, s as SelectPortal, t as Select, u as SelectViewport } from "../_libs/@radix-ui/react-select+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CzD5b7Qw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var services = [
	"DTC & Direct Response Ads",
	"AI UGC & Avatar Ads",
	"AI Storytelling & Commercials",
	"AI Animation",
	"AI Song Ads",
	"AI VSLs & Faceless Ads",
	"Creative Testing & Variations",
	"Long-Term Collaboration",
	"Other"
];
var budgets = [
	"Under $500",
	"$500–$1,000",
	"$1,000–$2,500",
	"$2,500–$5,000",
	"$5,000+",
	"Monthly Retainer",
	"Let's Discuss"
];
var empty = {
	name: "",
	email: "",
	company: "",
	projectType: "",
	budget: "",
	details: ""
};
function Choice({ id, value, placeholder, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		value,
		onValueChange: (v) => onChange(v === "clear" ? "" : v),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger, {
			id,
			"aria-labelledby": id + "-label",
			className: "inquiry-control group flex items-center justify-between gap-2 text-left data-[placeholder]:text-foreground-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
			position: "popper",
			sideOffset: 6,
			collisionPadding: 14,
			className: "z-[100] max-h-[min(22rem,var(--radix-select-content-available-height))] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg bg-card text-foreground data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-1",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
				className: "p-1.5",
				children: (value ? ["clear", ...options] : options).map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
					value: option,
					className: "relative flex min-h-11 items-center rounded-md py-2 pl-3 pr-9 text-[15px] outline-none data-[highlighted]:bg-foreground/10 data-[state=checked]:text-accent-text",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children: option === "clear" ? "Clear selection" : option }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, {
						className: "absolute right-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 })
					})]
				}, option))
			})
		}) })]
	});
}
function InquiryForm() {
	const [data, setData] = (0, import_react.useState)(empty);
	const [touched, setTouched] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)("idle");
	const errors = validateInquiry(data);
	const sending = status === "sending";
	function update(key, value) {
		setData((prev) => ({
			...prev,
			[key]: value
		}));
		setStatus("idle");
	}
	function props(key) {
		const invalid = !!(touched[key] && errors[key]);
		return {
			id: key,
			name: key,
			value: data[key],
			className: "inquiry-control",
			"aria-invalid": invalid,
			"aria-describedby": invalid ? key + "-error" : void 0,
			onBlur: () => setTouched((prev) => ({
				...prev,
				[key]: true
			})),
			onChange: (event) => update(key, event.currentTarget.value)
		};
	}
	function field(key, label, control) {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 " + (key === "budget" || key === "details" ? "sm:col-span-2" : ""),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					id: key + "-label",
					htmlFor: key,
					className: "block text-[15px] font-medium",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inquiry-line",
					children: control
				}),
				touched[key] && errors[key] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					id: key + "-error",
					role: "alert",
					className: "mt-2 text-sm text-accent-text",
					children: errors[key]
				})
			]
		});
	}
	async function send(event) {
		event.preventDefault();
		if (sending) return;
		setTouched({
			name: true,
			email: true,
			company: true,
			details: true
		});
		const first = Object.keys(errors)[0];
		if (first) {
			event.currentTarget.querySelector("#" + first)?.focus();
			return;
		}
		if (!inquiryEndpoint) return;
		setStatus("sending");
		try {
			await submitInquiry(data);
			setStatus("sent");
		} catch {
			setStatus("failed");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		noValidate: true,
		method: "post",
		"aria-label": "Project inquiry",
		onSubmit: send,
		className: "min-w-0",
		children: [
			!inquiryEndpoint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				id: "delivery-note",
				className: "mb-8 text-[15px] leading-relaxed text-foreground-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "font-medium text-foreground",
						children: "Online submission is unavailable."
					}),
					" ",
					email ? "Use the email option below to open a draft with your project details." : "This form cannot send messages right now. Please check back later."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				disabled: sending,
				className: "grid min-w-0 gap-x-8 gap-y-8 sm:grid-cols-2 md:gap-y-9",
				children: [
					field("name", "Your Name *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						...props("name"),
						autoComplete: "name",
						required: true,
						type: "text",
						placeholder: "John Smith"
					})),
					field("email", "Email Address *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						...props("email"),
						autoComplete: "email",
						required: true,
						type: "email",
						placeholder: "john@company.com"
					})),
					field("company", "Brand or Company", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						...props("company"),
						autoComplete: "organization",
						placeholder: "Your brand name"
					})),
					field("projectType", "Project Type", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						id: "projectType",
						value: data.projectType,
						options: services,
						placeholder: "Select a service",
						onChange: (v) => update("projectType", v)
					})),
					field("budget", "Project Budget", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
						id: "budget",
						value: data.budget,
						options: budgets,
						placeholder: "Select a budget range",
						onChange: (v) => update("budget", v)
					})),
					field("details", "Project Details *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						...props("details"),
						required: true,
						rows: 4,
						placeholder: "Tell me about your product, creative direction, deliverables and timeline.",
						onInput: (event) => {
							const el = event.currentTarget;
							el.style.height = "auto";
							el.style.height = el.scrollHeight + "px";
						}
					}))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-9 flex flex-wrap items-center gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					size: "lg",
					loading: sending,
					disabled: !inquiryEndpoint || status === "sent",
					"aria-describedby": !inquiryEndpoint ? "delivery-note" : void 0,
					className: "h-14 rounded-full px-8 disabled:opacity-75",
					children: [
						sending ? "Sending…" : status === "sent" ? "Message Sent" : "Send Message",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})
					]
				}), email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "inline-flex items-center gap-2 hover:text-accent-text",
					href: inquiryMailto(data),
					children: ["Open in email app ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, {})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "mt-4 text-sm",
				children: status === "failed" ? "Delivery could not be confirmed. Your details are still here. Please try again." : status === "sent" ? "Thank you. Your message was sent." : ""
			})
		]
	});
}
function CopyEmail() {
	const [status, set] = (0, import_react.useState)("");
	const timer = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => () => window.clearTimeout(timer.current), []);
	async function copy() {
		try {
			await navigator.clipboard.writeText(email);
			set("Email copied");
		} catch {
			set("Select the address to copy it manually.");
		}
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => set(""), 2200);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick: copy,
		className: "mt-3 flex items-center gap-2 rounded-full bg-foreground/7 px-4 py-3 text-sm hover:text-accent-text",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "relative size-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: status === "Email copied" ? "size-4 scale-0 transition" : "size-4 transition" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "absolute inset-0 size-4 text-accent-text transition " + (status === "Email copied" ? "" : "scale-0") })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-live": "polite",
			children: status || "Copy Email"
		})]
	});
}
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "main-content",
		className: "accent-wash pt-[var(--nav-height)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-container grid gap-12 py-12 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 [container-type:inline-size]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-eyebrow flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-accent" }), "Contact / Availability"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-display text-[min(14cqw,5.25rem)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineReveal, { lines: [
								"Let's create",
								"something",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-accent-text",
									children: "that sells."
								}, "sell")
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							as: "p",
							trigger: "mount",
							delay: .32,
							className: "max-w-md pb-2 text-lg leading-relaxed text-foreground-2",
							children: "Have a creative brief, a new campaign or an ongoing collaboration in mind? Tell me about your project and let's explore what we can create together."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-sm text-base text-foreground-2",
						children: personalInfo.availabilityDetail
					}),
					email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "mt-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-eyebrow",
								children: "Professional Email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "group mt-2 flex w-fit max-w-full items-center gap-3 font-display text-[clamp(1.25rem,7cqw,2.5rem)] font-semibold tracking-tight transition-colors hover:text-accent-text",
								href: "mailto:" + email,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "[overflow-wrap:anywhere]",
									children: email
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, { className: "size-[.7em] shrink-0 transition-transform group-hover:-translate-y-1" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyEmail, {})
						]
					}),
					linkedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .12,
						className: "mt-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: linkedIn,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "group inline-flex items-center gap-2 font-display text-3xl transition-colors hover:text-accent-text",
							children: [
								"LinkedIn",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDiagonal, { className: "transition-transform group-hover:-translate-y-1" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-foreground-2",
							children: "Connect with me professionally."
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InquiryForm, {})]
		})
	});
}
var SplitComponent = ContactPage;
//#endregion
export { SplitComponent as component };
