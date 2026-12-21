import { Link } from "@tanstack/react-router";
import { useReducedMotion } from "motion/react";
import { LineReveal } from "@/components/motion/Reveal";
import { ArrowDiagonal } from "@/components/ui/brand-button";
import { email, linkedIn } from "@/lib/contact";
import { personalInfo, siteConfig } from "@/data/site";
export function Footer() {
  const reduced = useReducedMotion();
  return (
    <footer className="border-t border-border bg-background-2">
      <div className="site-container pb-7 pt-12">
        <div className="grid gap-9 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="text-display text-2xl">{personalInfo.fullName}</p>
            <p className="mt-3 text-foreground-2">
              AI Creative Specialist
              <br />
              &amp; DTC Video Editor
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm">
              <span className="size-2 rounded-full bg-accent" />
              {personalInfo.availabilityLabel}
            </p>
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
            {(email || linkedIn) && <p className="text-eyebrow">Connect</p>}
            {email && (
              <a
                className="flex items-center gap-2 hover:text-accent-text"
                href={"mailto:" + email}
              >
                Email <ArrowDiagonal />
              </a>
            )}
            {linkedIn && (
              <a
                className="flex items-center gap-2 hover:text-accent-text"
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowDiagonal />
              </a>
            )}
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
          <div className="text-center font-display text-[22cqw] font-bold leading-none tracking-[-.065em] text-foreground/45">
            <LineReveal
              trigger="view"
              lines={[
                <span key="mark">
                  MUBEEN<span className="text-accent-text">.</span>
                </span>,
              ]}
            />
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-sm text-foreground-2">
          <p>
            &copy; {new Date().getFullYear()} Muhammad Mubeen. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
