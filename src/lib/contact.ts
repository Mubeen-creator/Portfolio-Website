import { personalInfo } from "@/data/site";
const address = personalInfo.email.trim();
export const email =
  /^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(address) &&
  address.toLowerCase() !== "hello@mubeen.studio"
    ? address
    : "";
export const linkedIn = personalInfo.socialLinks.find((link) =>
  /^https:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?$/i.test(link.href),
)?.href;

export const inquiryEndpoint = personalInfo.inquiryEndpoint.trim();
export interface Inquiry {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  details: string;
}
export function validateInquiry(data: Inquiry) {
  const errors: Partial<Record<keyof Inquiry, string>> = {};
  const name = data.name.trim(),
    details = data.details.trim();
  if (!name || !/\p{L}/u.test(name)) errors.name = "Enter your name.";
  else if (name.length > 100) errors.name = "Use up to 100 characters.";
  if (
    !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(data.email.trim()) ||
    data.email.length > 254
  )
    errors.email = "Enter a valid email address.";
  if (data.company.length > 150) errors.company = "Use up to 150 characters.";
  if (
    details.length < 20 ||
    (details.match(/[\p{L}\p{N}]/gu)?.length ?? 0) < 10 ||
    new Set(details.toLowerCase()).size < 5
  )
    errors.details = "Describe your project in at least 20 characters.";
  else if (details.length > 4000)
    errors.details = "Keep project details under 4,000 characters.";
  return errors;
}

export function inquiryMailto(data: Inquiry) {
  if (!email) return undefined;
  const body = [
    data.details,
    "",
    data.name,
    data.email,
    data.company && "Company: " + data.company,
    data.projectType && "Project type: " + data.projectType,
    data.budget && "Budget: " + data.budget,
  ]
    .join("\r\n")
    .trim();
  return (
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(data.projectType || "Project inquiry") +
    "&body=" +
    encodeURIComponent(body)
  );
}

// The delivery API must explicitly confirm acceptance before showing success.
export async function submitInquiry(data: Inquiry): Promise<void> {
  if (!inquiryEndpoint || Object.keys(validateInquiry(data)).length)
    throw new Error("Inquiry unavailable");
  const response = await fetch(inquiryEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok || (await response.json())?.success !== true)
    throw new Error("Delivery unconfirmed");
}
