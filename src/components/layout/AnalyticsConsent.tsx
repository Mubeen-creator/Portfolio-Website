import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  choice,
  choose,
  install,
  navigate,
  privacy,
} from "@/lib/analytics/client";

export function AnalyticsConsent() {
  const page = useRouterState({
    select: (s) => s.resolvedLocation?.pathname ?? s.location.pathname,
  });
  const [available, set] = useState(false),
    [value, update] = useState<string | null>(null),
    [open, show] = useState(false);
  useEffect(() => {
    if (privacy() || navigator.webdriver) return;
    let live = true;
    const read = () => update(choice());
    read();
    fetch("/api/analytics", { referrerPolicy: "origin" })
      .then((r) => r.json())
      .then((v) => {
        if (live) set(v.enabled === true);
      })
      .catch(() => {});
    window.addEventListener("storage", read);
    return () => {
      live = false;
      window.removeEventListener("storage", read);
    };
  }, []);
  useEffect(() => {
    if (!available || value !== "yes") return;
    return install(location.pathname);
  }, [available, value]);
  useEffect(() => navigate(page), [page]);
  if (!available) return null;
  function save(v: "yes" | "no") {
    choose(v);
    update(choice());
    show(false);
  }
  return (
    <>
      <button className="hover:text-accent-text" onClick={() => show(true)}>
        Analytics preferences
      </button>
      {(!value || open) && (
        <section
          role="region"
          aria-label="Optional analytics"
          className="fixed inset-x-4 bottom-4 z-[95] mx-auto max-w-xl rounded-2xl bg-background-2 p-5 text-sm text-foreground shadow-xl"
        >
          <strong>Optional analytics</strong>
          <p className="my-3">
            Allow anonymous browser IDs to measure visits, traffic sources,
            video viewing and inquiry conversions? No form contents are tracked.
            You can change this in the footer.
          </p>
          <div className="flex flex-wrap gap-3">
            {(["yes", "no"] as const).map((v) => (
              <button
                key={v}
                className="rounded-full bg-accent px-5 py-2 text-black"
                onClick={() => save(v)}
              >
                {v === "yes" ? "Allow analytics" : "Decline"}
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
