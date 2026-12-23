import { AnalyticsConsent } from "./AnalyticsConsent";
import { useWebsite } from "@/lib/public/useWebsite";
import { Link } from "@tanstack/react-router";
import { useReducedMotion } from "motion/react";
import { LineReveal } from "@/components/motion/Reveal";
import { ArrowDiagonal } from "@/components/ui/brand-button";
import { siteConfig } from "@/data/site";
export function Footer() {
  const { site, home } = useWebsite();
  const { email, links } = site;
  const brand = site.brand || site.name || "Portfolio";
  const reduced = useReducedMotion();
  return (
    <footer className="border-t border-border bg-background-2">
      <div className="site-container pb-7 pt-12">
        <div className="grid gap-9 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="text-display text-2xl">
              {site.fullName || site.name}
            </p>
            <p className="mt-3 text-foreground-2">{site.title}</p>
            {home.available && (
              <p className="mt-4 flex items-center gap-2 text-sm">
                <span className="size-2 rounded-full bg-accent" />
                {home.label || site.availability}
              </p>
            )}
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start gap-2">
            {siteConfig.footerNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="after:block after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col items-start gap-3 md:justify-self-end">
            {(email || links.length > 0) && (
              <p className="text-eyebrow">Connect</p>
            )}
            {email && (
              <a
                className="flex items-center gap-2 hover:text-accent-text"
                href={"mailto:" + email}
              >
                Email <ArrowDiagonal />
              </a>
            )}
            {links.map(({ label, href }) => (
              <a
                key={label}
                className="flex items-center gap-2 hover:text-accent-text"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label} <ArrowDiagonal />
              </a>
            ))}
            <button
              className="group flex items-center gap-3 py-2 hover:text-accent-text"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: reduced ? "instant" : "smooth",
                })
              }
            >
              Back to Top{" "}
              <svg
                aria-hidden
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="transition-transform group-hover:-translate-y-1"
              >
                <path d="M9 17V2M2 9l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div aria-hidden className="my-8 [container-type:inline-size]">
          <div
            style={{ fontSize: Math.min(22, 133 / brand.length) + "cqw" }}
            className="text-center font-display text-[22cqw] font-bold leading-none tracking-[-.065em] text-foreground/45"
          >
            <LineReveal
              trigger="view"
              lines={[
                <span key="mark">
                  {brand}
                  <span className="text-accent-text">.</span>
                </span>,
              ]}
            />
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-sm text-foreground-2">
          <Link to="/privacy" className="hover:text-accent-text">
            Privacy
          </Link>
          <AnalyticsConsent />
          <p>
            &copy; {new Date().getFullYear()} {site.fullName || brand}. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
