import { createFileRoute, Link } from "@tanstack/react-router";
import { loadPage, pageHead } from "@/lib/public/content";
import { useWebsite } from "@/lib/public/useWebsite";

export const Route = createFileRoute("/privacy")({
  loader: () => loadPage("contact"),
  headers: () => ({ "Cache-Control": "no-store" }),
  head: ({ loaderData }) => pageHead(loaderData, "privacy"),
  component: Privacy,
});

const sections = [
  [
    "Project inquiries",
    "When you contact me, I use your name, email, project details, budget and any information you include to evaluate your request and respond. Please leave out sensitive information. Supabase stores inquiries, their status and my follow-up notes. Resend processes email notifications and confirmations when enabled. An inquiry can be saved even if a notification fails.",
  ],
  [
    "Site delivery and security",
    "Cloudflare serves portfolio media from R2 and Turnstile checks contact submissions for abuse. These services can process IP addresses and browser signals. The site uses security checks to limit repeated submissions. Your browser may also contact Google Fonts and external media providers to load content.",
  ],
  [
    "Optional analytics",
    "If enabled and you agree, first-party analytics stored in Supabase measure page visits, referral sources, device categories, project views, video engagement and contact actions. Analytics do not store your message or raw IP address. Your browser stores your choice and, with permission, session information and a random visitor identifier valid for up to 90 days.",
  ],
  [
    "Your choices",
    "You can decline without losing access. Use Analytics preferences in the footer when available to withdraw consent and clear local analytics identifiers. This stops future collection. It does not remove earlier measurements. Global Privacy Control blocks optional analytics. Clearing site data also resets saved preferences, including your theme.",
  ],
  [
    "Retention",
    "I keep inquiries for correspondence and project follow-up. Analytics records remain until cleanup runs. Owner review required before launch: confirm inquiry, email, analytics and backup retention periods and the schedule for deletion.",
  ],
  [
    "Portfolio credits",
    "Client trademarks, footage, music and other third-party materials belong to their respective rights holders. Please contact me about attribution or removal.",
  ],
];
function Privacy() {
  const { site } = useWebsite();
  return (
    <main id="main-content" className="site-container py-40">
      <article className="max-w-2xl space-y-9 leading-relaxed text-foreground-2">
        <h1 className="text-display text-5xl text-foreground">Privacy</h1>
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2 className="mb-3 text-2xl font-semibold text-foreground">
              {title}
            </h2>
            <p>{body}</p>
          </section>
        ))}
        <p>
          For privacy questions, corrections or deletion requests,{" "}
          <Link to="/contact" className="text-accent-text underline">
            contact me
          </Link>
          {site.email && (
            <>
              {" "}
              or email{" "}
              <a className="break-all underline" href={"mailto:" + site.email}>
                {site.email}
              </a>
            </>
          )}
          .
        </p>
      </article>
    </main>
  );
}
