import { sessionHeader } from "./analytics/client";
import { z } from "zod";
export const sitekey = import.meta.env["VITE_TURNSTILE_SITE_KEY"]?.trim();
export const services = [
  "DTC & Direct Response Ads",
  "AI UGC & Avatar Ads",
  "AI Storytelling & Commercials",
  "AI Mini-Movies and Drama",
  "AI Animation",
  "AI Song Ads",
  "AI VSLs & Faceless Ads",
  "Creative Testing & Variations",
  "Long-Term Collaboration",
  "Other",
];
export const budgets = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000+",
  "Monthly Retainer",
  "Let's Discuss",
];
export const inquiryEndpoint = "/api/inquiries";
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
  if (data.projectType && !services.includes(data.projectType))
    errors.projectType = "Choose a listed service.";
  if (data.budget && !budgets.includes(data.budget))
    errors.budget = "Choose a listed budget.";
  if (!z.string().email().safeParse(data.email.trim()).success)
    errors.email = "Enter a valid email address.";
  for (const k of ["name", "email", "company"] as const)
    if (/\p{Cc}/u.test(data[k])) errors[k] = "Use a single line.";
  return errors;
}

export function inquiryMailto(data: Inquiry, email: string) {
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
export async function submitInquiry(
  data: Inquiry,
  request: string,
  token: string,
  website: string,
): Promise<void> {
  if (Object.keys(validateInquiry(data)).length)
    throw new Error("Inquiry unavailable");
  const response = await fetch(inquiryEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...sessionHeader() },
    body: JSON.stringify({ op: "submit", ...data, request, token, website }),
    signal: AbortSignal.timeout(50000),
  });
  if (!response.ok || (await response.json())?.success !== true)
    throw new Error("Delivery unconfirmed");
}
