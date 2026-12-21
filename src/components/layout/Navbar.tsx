import { useWebsite } from "@/lib/public/useWebsite";
import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ButtonLink, ArrowIcon } from "@/components/ui/brand-button";
import { siteConfig } from "@/data/site";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

const navLinks = siteConfig.mainNav;

function isRouteActive(pathname: string, to: string): boolean {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Navbar() {
  const { site, home } = useWebsite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock background scroll, handle Escape key, manage focus
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const triggerEl = toggleBtnRef.current;

    const raf = requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerEl?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function handleClose() {
    setOpen(false);
    toggleBtnRef.current?.focus();
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--nav-height)] transition-[background-color,border-color,backdrop-filter] duration-200",
          scrolled || open
            ? "border-b border-border bg-background/92 backdrop-blur-md"
            : "border-b border-transparent bg-background/70 backdrop-blur-sm",
        )}
      >
        <nav
          aria-label="Main navigation"
          className="site-container flex h-full items-center justify-between gap-4"
        >
          {/* Brand Logo */}
          <Link
            to="/"
            data-cursor="default"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 shrink-0 items-center font-display text-[20px] font-bold tracking-[-0.03em] text-foreground transition-opacity duration-200 hover:opacity-85 md:text-[22px]"
          >
            {site.logo && (
              <img
                className="mr-2 size-8 object-contain"
                src={site.logo}
                alt=""
                onError={(e) => (e.currentTarget.hidden = true)}
              />
            )}
            <span className="max-w-[40vw] truncate">
              {site.brand || site.name || "Portfolio"}
            </span>
            <span className="text-accent-text">.</span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-8 md:flex lg:gap-10">
            {navLinks.map((link) => {
              const active = isRouteActive(pathname, link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    data-cursor="default"
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex min-h-11 items-center text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 lg:text-[16px]",
                      active
                        ? "font-semibold text-foreground"
                        : "text-foreground-2 hover:text-foreground",
                    )}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 bottom-2 h-[2px] origin-left rounded-full bg-accent transition-transform duration-200 ease-[var(--ease-out-expo)]",
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
            <ThemeToggle />
            <div className="hidden md:block">
              <ButtonLink to="/contact" size="md">
                {home.secondary || "Contact"} <ArrowIcon />
              </ButtonLink>
            </div>
            <button
              ref={toggleBtnRef}
              type="button"
              data-cursor="default"
              aria-label={
                open ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              onClick={() => (open ? handleClose() : setOpen(true))}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-0 bg-foreground/8 text-foreground transition-colors duration-200 hover:bg-foreground/14 md:hidden"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="fixed inset-x-0 bottom-0 top-[var(--nav-height)] z-40 flex flex-col justify-between overflow-y-auto bg-background px-5 pb-8 pt-6 md:hidden"
          >
            <ul className="flex flex-col border-t border-border">
              {navLinks.map((link, index) => {
                const active = isRouteActive(pathname, link.to);
                return (
                  <li key={link.to} className="border-b border-border">
                    <Link
                      ref={index === 0 ? firstMobileLinkRef : undefined}
                      to={link.to}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-16 items-center justify-between py-4 transition-colors duration-200",
                        active
                          ? "text-accent-text"
                          : "text-foreground hover:text-accent-text",
                      )}
                    >
                      <span className="font-display text-[clamp(2rem,9vw,2.75rem)] font-semibold leading-none tracking-[-0.025em] uppercase">
                        {link.label}
                      </span>
                      <span className="flex items-center gap-3 font-mono text-[13px] text-foreground-2">
                        {active && (
                          <span
                            aria-hidden
                            className="h-2 w-2 rounded-full bg-accent"
                          />
                        )}
                        0{index + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6">
              {home.available && (
                <div className="flex items-center gap-2.5 text-[15px] text-foreground-2">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
                    <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span>{home.label || site.availability}</span>
                </div>
              )}
              <ButtonLink
                to="/contact"
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                {home.secondary || "Contact"} <ArrowIcon />
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
