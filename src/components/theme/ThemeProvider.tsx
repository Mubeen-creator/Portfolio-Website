import { ThemeContext, type Theme, STORAGE_KEY } from "./useTheme";
import { useCallback, useEffect, useState, type ReactNode } from "react";

/**
 * Inline script injected in <head> so the correct theme class is applied before paint.
 * Respects stored preference first; defaults to dark (primary brand experience).
 */
export const themeInitScript = `(function(){try{var k="${STORAGE_KEY}";var s=localStorage.getItem(k);var t=s==="light"||s==="dark"?s:"dark";document.documentElement.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.classList.add("dark");}})();`;

export function ThemeProvider({
  children,
  preferred,
  accent,
}: {
  children: ReactNode;
  preferred?: string | undefined;
  accent?: string | undefined;
}) {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const root = document.documentElement;
    let chosen =
      preferred === "system"
        ? window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"
        : preferred;
    try {
      chosen = localStorage.getItem(STORAGE_KEY) || chosen;
    } catch {
      /* use page preference */
    }
    root.classList.toggle("dark", chosen !== "light");
    setThemeState(chosen === "light" ? "light" : "dark");
    if (accent && /^#[a-f0-9]{6}$/i.test(accent))
      root.style.setProperty("--accent", accent);
    return () => {
      root.style.removeProperty("--accent");
    };
  }, [preferred, accent]);
  const apply = useCallback((t: Theme, persist = true) => {
    document.documentElement.classList.toggle("dark", t === "dark");
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, t);
      } catch {
        // Ignore storage errors in restricted browsing modes.
      }
    }
    setThemeState(t);
  }, []);

  const setTheme = useCallback((t: Theme) => apply(t), [apply]);
  const toggle = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
