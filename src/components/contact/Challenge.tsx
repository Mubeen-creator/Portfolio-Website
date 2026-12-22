import { sitekey } from "@/lib/contact";
import { useEffect, useRef, useState } from "react";
type Widget = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Widget;
  }
}

export function Challenge({
  on,
  retry,
}: {
  on: (v: string) => void;
  retry: () => void;
}) {
  const box = useRef<HTMLDivElement>(null),
    [failed, set] = useState(false);
  useEffect(() => {
    if (!sitekey) return;
    let widget: string | undefined;
    const problem = () => {
      set(true);
      on("");
    };
    function mount() {
      if (!box.current || !window.turnstile || widget !== undefined) return;
      try {
        widget = window.turnstile.render(box.current, {
          sitekey,
          theme: "dark",
          size: box.current.clientWidth < 300 ? "compact" : "flexible",
          action: "inquiry",
          callback: (v: string) => {
            set(false);
            on(v);
          },
          "expired-callback": problem,
          "error-callback": problem,
          "timeout-callback": problem,
        });
      } catch {
        problem();
      }
    }
    const script =
      document.querySelector<HTMLScriptElement>("#contact-security") ??
      document.createElement("script");
    script.addEventListener("load", mount);
    script.addEventListener("error", problem);
    if (!script.id) {
      script.id = "contact-security";
      script.async = true;
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      document.head.append(script);
    } else mount();
    const t = setTimeout(() => {
      if (!widget) problem();
    }, 15000);
    return () => {
      clearTimeout(t);
      script.removeEventListener("load", mount);
      script.removeEventListener("error", problem);
      if (widget !== undefined) window.turnstile?.remove(widget);
    };
  }, [on]);
  return (
    <div className="mt-7 min-w-0">
      <div ref={box} />
      {failed && (
        <button
          className="text-accent-text"
          type="button"
          onClick={() => {
            if (!window.turnstile)
              document.getElementById("contact-security")?.remove();
            retry();
          }}
        >
          Verification expired or unavailable. Retry verification
        </button>
      )}
    </div>
  );
}
