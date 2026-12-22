import { record } from "@/lib/analytics/client";
import { useWebsite } from "@/lib/public/useWebsite";
import { InquiryForm } from "./InquiryForm";
import { useEffect, useState, useRef } from "react";
import { Check, Copy } from "lucide-react";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { ArrowDiagonal } from "@/components/ui/brand-button";
function CopyEmail({ email }: { email: string }) {
  const [status, set] = useState("");
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      record({ type: "cta", action: "copy" });
      set("Email copied");
    } catch {
      set("Select the address to copy it manually.");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(""), 2200);
  }
  return (
    <button
      onClick={copy}
      className="mt-3 flex items-center gap-2 rounded-full bg-foreground/7 px-4 py-3 text-sm hover:text-accent-text"
    >
      <span className="relative size-4">
        <Copy
          className={
            status === "Email copied"
              ? "size-4 scale-0 transition"
              : "size-4 transition"
          }
        />
        <Check
          className={
            "absolute inset-0 size-4 text-accent-text transition " +
            (status === "Email copied" ? "" : "scale-0")
          }
        />
      </span>
      <span aria-live="polite">{status || "Copy Email"}</span>
    </button>
  );
}

export function ContactPage() {
  const { site, home } = useWebsite();
  const { email, links } = site;
  return (
    <main id="main-content" className="accent-wash pt-[var(--nav-height)]">
      <div className="site-container grid gap-12 py-12 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
        <div className="min-w-0 [container-type:inline-size]">
          <p className="text-eyebrow flex items-center gap-3">
            <span className="size-2 rounded-full bg-accent" />
            {home.available ? "Contact / Availability" : "Contact"}
          </p>
          <div className="mt-6 grid gap-6">
            <h1 className="text-display text-[min(14cqw,5.25rem)]">
              <LineReveal
                lines={[
                  "Let's create",
                  "something",
                  <span key="sell" className="text-accent-text">
                    that sells.
                  </span>,
                ]}
              />
            </h1>
            <Reveal
              as="p"
              trigger="mount"
              delay={0.32}
              className="max-w-md pb-2 text-lg leading-relaxed text-foreground-2"
            >
              Have a creative brief, a new campaign or an ongoing collaboration
              in mind? Tell me about your project and let's explore what we can
              create together.
            </Reveal>
          </div>
          <p className="mt-5 max-w-sm text-base text-foreground-2">
            {home.available && (site.availability || home.label)}
          </p>
          {email && (
            <Reveal className="mt-12">
              <p className="text-eyebrow">Professional Email</p>
              <a
                className="group mt-2 flex w-fit max-w-full items-center gap-3 font-display text-[clamp(1.25rem,7cqw,2.5rem)] font-semibold tracking-tight transition-colors hover:text-accent-text"
                href={"mailto:" + email}
              >
                <span className="[overflow-wrap:anywhere]">{email}</span>
                <ArrowDiagonal className="size-[.7em] shrink-0 transition-transform group-hover:-translate-y-1" />
              </a>
              <CopyEmail email={email} />
            </Reveal>
          )}
          {links.map(({ href, label }) => (
            <Reveal key={label} delay={0.12} className="mt-10">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-display text-3xl transition-colors hover:text-accent-text"
              >
                {label}{" "}
                <ArrowDiagonal className="transition-transform group-hover:-translate-y-1" />
              </a>
              <p className="mt-2 text-foreground-2">
                Connect with me professionally.
              </p>
            </Reveal>
          ))}
        </div>
        <InquiryForm />
      </div>
    </main>
  );
}
