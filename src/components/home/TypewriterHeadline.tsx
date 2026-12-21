import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { LineReveal } from "@/components/motion/Reveal";
import { useMotionPreference } from "@/lib/motion";

// Explicit breaks keep partially typed words on their final line.
const defaults = [
  ["ADS THAT", "SELL."],
  ["AI UGC", "ADS."],
  ["AI MINI-", "MOVIES."],
  ["CINEMATIC", "AI ADS."],
  ["PIXAR-STYLE", "ADS."],
  ["AI SONG", "ADS."],
  ["SCROLL-", "STOPPING ADS."],
  ["AI", "DRAMAS."],
  ["FACELESS", "ADS."],
  ["AI PODCAST", "ADS."],
  ["CLAYMATION", "ADS."],
  ["AI", "VSLs."],
  ["AI-POWERED", "STORIES."],
  ["3D ANIMATED", "ADS."],
  ["DIRECT", "RESPONSE ADS."],
  ["CINEMATIC", "MINI-DRAMAS."],
  ["MUSICAL", "COMMERCIALS."],
  ["HIGH-IMPACT", "UGC."],
] as const;

export function TypewriterHeadline({
  phrases = defaults,
  headline = "I CREATE",
  preview = false,
}: {
  phrases?: readonly (readonly [string, string])[];
  headline?: string;
  preview?: boolean;
} = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [{ index, count, deleting }, setFrame] = useState({
    index: 0,
    count: 0,
    deleting: false,
  });
  const [first, second] = phrases[reduced ? 0 : index]!;
  const length = first.length + second.length;
  const running = visible && !paused && !reduced;
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      sync();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  useEffect(() => {
    if (!running) return;
    const full = count >= length;
    const delay = deleting
      ? 32
      : full
        ? 2450
        : count === 0
          ? index === 0
            ? 500
            : 300
          : 65;
    const timer = window.setTimeout(() => {
      if ((deleting && count <= 1) || (full && length <= 1))
        setFrame({
          index: (index + 1) % phrases.length,
          count: 0,
          deleting: false,
        });
      else if (full && !deleting)
        setFrame({ index, count: count - 1, deleting: true });
      else setFrame({ index, count: count + (deleting ? -1 : 1), deleting });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [running, index, count, deleting, length, phrases.length]);
  const shown = reduced ? length : count;
  const caret = running
    ? "typing-caret " + (shown === length || !shown ? "waiting" : "")
    : "";
  return (
    <div ref={ref} className="relative [container-type:inline-size]">
      <h1
        style={
          preview
            ? {
                fontSize:
                  "min(12.4cqw," +
                  88 /
                    Math.max(1, headline.length, first.length, second.length) +
                  "cqw)",
              }
            : undefined
        }
        className="text-display text-[min(12.4cqw,6.25rem)]"
      >
        <span className="sr-only">
          {preview
            ? [headline, first, second].join(" ")
            : "I create ads that sell."}
        </span>
        <span aria-hidden="true" className="block">
          <LineReveal delay={0.1} lines={[headline]} />
          <span className="block h-[2em] whitespace-nowrap text-accent-text leading-none normal-case">
            <span
              className={
                "block h-[1em] " + (shown <= first.length ? caret : "")
              }
            >
              {first.slice(0, shown)}
            </span>
            <span
              className={"block h-[1em] " + (shown > first.length ? caret : "")}
            >
              {second.slice(0, Math.max(0, shown - first.length))}
            </span>
          </span>
        </span>
      </h1>
      {!reduced && (
        <button
          type="button"
          aria-label={paused ? "Resume headline" : "Pause headline"}
          onClick={() => setPaused((p) => !p)}
          className="absolute right-0 top-0 grid size-11 place-items-center rounded-full text-foreground-2 transition-colors hover:text-accent-text motion-reduce:hidden"
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </div>
  );
}
