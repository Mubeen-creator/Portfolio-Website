import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { hasVideo, type Project } from "@/types/project";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface VideoModalProps {
  project:
    | (Pick<Project, "title" | "thumbnail" | "duration" | "aspect"> &
        Partial<Project>)
    | null;
  onClose: () => void;
}

/**
 * Accessible cinematic video modal.
 * Preserves vertical (9:16, 4:5), square (1:1), and landscape (16:9) orientations,
 * locks background scrolling, pauses other videos, handles Escape, and restores focus.
 */
export function VideoModal({ project: source, onClose }: VideoModalProps) {
  const project = source && hasVideo(source) ? source : null;
  const label = project?.client
    ? (project.brand ?? project.client) + " - " + project.title
    : (project?.title ?? "");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Pause any other playing video elements
    document.querySelectorAll("video").forEach((v) => {
      if (!v.paused) v.pause();
    });

    const raf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const isVertical = project?.aspect === "9/16" || project?.aspect === "4/5";

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="relative flex w-full max-w-5xl flex-col gap-4"
            style={{
              maxWidth:
                "min(64rem, calc((100dvh - 10rem) * " + project.aspect + "))",
            }}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="font-mono text-[13px] uppercase tracking-[0.06em] text-white/75">
                  {project.category &&
                    [
                      project.brand ?? project.client,
                      project.category,
                      "",
                    ].join(" / ")}{" "}
                  {project.duration}
                </p>
                <h2 className="truncate font-display text-xl font-semibold text-white md:text-2xl">
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                data-cursor="default"
                onClick={onClose}
                aria-label="Close video preview"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-0 bg-white/12 text-white transition-colors duration-200 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            {/* Aspect-aware player wrapper */}
            <div
              className={
                isVertical
                  ? "mx-auto w-full max-w-[380px] sm:max-w-[420px]"
                  : "w-full"
              }
            >
              <VideoPlayer
                projectSlug={project.slug}
                title={label}
                poster={project.thumbnail}
                posterAlt={label}
                aspect={project.aspect}
                duration={project.duration}
                youtubeId={project.youtubeId}
                videoUrl={project.videoUrl}
                autoStart
                constrainVertical={false}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
