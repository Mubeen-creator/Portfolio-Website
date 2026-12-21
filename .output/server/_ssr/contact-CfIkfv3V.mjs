import { s as personalInfo } from "./Reveal-D1GjQB-r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CfIkfv3V.js
var address = personalInfo.email.trim();
var email = /^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(address) && address.toLowerCase() !== "hello@mubeen.studio" ? address : "";
var linkedIn = personalInfo.socialLinks.find((link) => /^https:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?$/i.test(link.href))?.href;
var inquiryEndpoint = personalInfo.inquiryEndpoint.trim();
function validateInquiry(data) {
	const errors = {};
	const name = data.name.trim(), details = data.details.trim();
	if (!name || !/\p{L}/u.test(name)) errors.name = "Enter your name.";
	else if (name.length > 100) errors.name = "Use up to 100 characters.";
	if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(data.email.trim()) || data.email.length > 254) errors.email = "Enter a valid email address.";
	if (data.company.length > 150) errors.company = "Use up to 150 characters.";
	if (details.length < 20 || (details.match(/[\p{L}\p{N}]/gu)?.length ?? 0) < 10 || new Set(details.toLowerCase()).size < 5) errors.details = "Describe your project in at least 20 characters.";
	else if (details.length > 4e3) errors.details = "Keep project details under 4,000 characters.";
	return errors;
}
function inquiryMailto(data) {
	if (!email) return void 0;
	const body = [
		data.details,
		"",
		data.name,
		data.email,
		data.company && "Company: " + data.company,
		data.projectType && "Project type: " + data.projectType,
		data.budget && "Budget: " + data.budget
	].join("\r\n").trim();
	return "mailto:" + email + "?subject=" + encodeURIComponent(data.projectType || "Project inquiry") + "&body=" + encodeURIComponent(body);
}
async function submitInquiry(data) {
	if (!inquiryEndpoint || Object.keys(validateInquiry(data)).length) throw new Error("Inquiry unavailable");
	const response = await fetch(inquiryEndpoint, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
		signal: AbortSignal.timeout(2e4)
	});
	if (!response.ok || (await response.json())?.success !== true) throw new Error("Delivery unconfirmed");
}
//#endregion
export { submitInquiry as a, linkedIn as i, inquiryEndpoint as n, validateInquiry as o, inquiryMailto as r, email as t };
