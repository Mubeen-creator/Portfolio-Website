import { record } from "@/lib/analytics/client";
import { useMotionPreference } from "@/lib/motion";
import { hasVideo, validVideoUrl } from "@/types/project";
import { useWebsite, fallbackImage } from "@/lib/public/useWebsite";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import type { Project, WorkFilterKey } from "@/types/project";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ArchiveProjectCardProps {
  project: Project;
  index: number;
  className?: string;
  priority?: boolean;
  activeFilter?: WorkFilterKey | undefined;
  onQuickPreview?: (project: Project) => void;
}

/**
 * Clean, high-readability portfolio card with progressive scroll reveal,
 * zero button borders, and scoped custom cursor states (`view` / `play`).
 */
export function ArchiveProjectCard({
  project,
  index,
  className,
  priority = false,
  activeFilter,
  onQuickPreview,
}: ArchiveProjectCardProps) {
  const reduced = useMotionPreference();
  const [hoveringVideo, setHoveringVideo] = useState(false);
  const hoverTimerRef = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const canHoverPreview = validVideoUrl(project.previewVideoUrl);
  const isVideo = hasVideo(project);

  useEffect(() => {
    if (!canHoverPreview) return;
    const onVisibility = () => {
      if (document.hidden) handlePointerLeave();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, [canHoverPreview]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hoveringVideo || typeof IntersectionObserver === "undefined")
      return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) {
        video.pause();
        setHoveringVideo(false);
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [hoveringVideo]);

  function handlePointerEnter() {
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (!canHoverPreview || reduced || document.hidden || connection?.saveData)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    hoverTimerRef.current = window.setTimeout(() => {
      if (document.hidden) return;
      document
        .querySelectorAll<HTMLVideoElement>("video[data-hover-preview='true']")
        .forEach((v) => {
          if (v !== videoRef.current && !v.paused) v.pause();
        });
      setHoveringVideo(true);
    }, 180);
  }

  function handlePointerLeave() {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setHoveringVideo(false);
  }

  const resolvedMediaClass = "aspect-[4/5] w-full shrink-0";
  const category =
    useWebsite().categories.find((c) => c.key === activeFilter)?.label ??
    project.category;
  const searchParams =
    activeFilter && activeFilter !== "ALL" ? { category: activeFilter } : {};
  // Short row-local stagger so cards never suffer long global delays
  const staggerDelay = (index % 3) * 0.06;

  return (
    <motion.article
      data-impression={project.slug}
      layout="position"
      initial={priority || reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, y: 12, transition: { duration: 0.2 } }
      }
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: reduced ? 0.2 : 0.62,
        delay: priority ? 0 : staggerDelay,
        ease: EASE_PREMIUM,
      }}
      className={cn("group flex h-full min-w-0 flex-col", className)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Thumbnail container */}
      <div
        className={cn(
          "relative overflow-hidden rounded-lg bg-background-2",
          resolvedMediaClass,
        )}
      >
        <Link
          to="/work/$slug"
          params={{ slug: project.slug }}
          search={searchParams}
          preload="intent"
          data-cursor="view"
          aria-description={project.description || undefined}
          aria-label={`View ${project.brand ?? project.client}: ${project.title}`}
          className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <img
            onError={fallbackImage}
            style={{ objectPosition: project.thumbnailPosition }}
            src={project.thumbnail}
            alt={`${project.brand ?? project.client} — ${project.title}`}
            loading={priority ? "eager" : "lazy"}
            width={project.aspect === "9/16" ? 720 : 1280}
            height={project.aspect === "9/16" ? 1280 : 720}
            className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
          />

          {canHoverPreview && hoveringVideo && (
            <video
              ref={videoRef}
              aria-hidden="true"
              data-hover-preview="true"
              onPlaying={() =>
                record(
                  { type: "hover", kind: "hover", project: project.slug },
                  undefined,
                  "hover:" + project.slug,
                )
              }
              onError={() => setHoveringVideo(false)}
              style={{ objectPosition: project.thumbnailPosition }}
              src={project.previewVideoUrl}
              poster={project.thumbnail}
              muted
              loop
              playsInline
              autoPlay
              preload="none"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent opacity-80 transition-opacity duration-250 group-hover:opacity-100" />
        </Link>

        {/* Bottom-left duration badge */}
        {project.duration && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[12px] font-medium tabular-nums text-white backdrop-blur-sm">
            {project.duration}
          </span>
        )}

        {/* Borderless play / quick preview button */}
        {onQuickPreview && isVideo ? (
          <button
            type="button"
            data-cursor="play"
            onClick={(e) => {
              e.stopPropagation();
              record({ type: "open", project: project.slug });
              onQuickPreview(project);
            }}
            aria-label={`Quick preview ${project.brand ?? project.client}: ${project.title}`}
            className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border-0 bg-black/65 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden />
          </button>
        ) : (
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </div>

      {/* Always-readable metadata below thumbnail */}
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        search={searchParams}
        preload="intent"
        data-cursor="default"
        className="mt-3.5 flex flex-1 flex-col gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="truncate font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-foreground-2">
            {project.brand ?? project.client}
          </p>
          <p className="shrink-0 font-mono text-[13px] tabular-nums text-foreground-2">
            {project.year}
          </p>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              "font-display font-semibold leading-[1.2] tracking-[-0.015em] text-foreground transition-colors duration-200 group-hover:text-accent-text",
              "line-clamp-2 h-[2.4em] text-[21px] md:text-[23px]",
            )}
          >
            {project.title}
          </h3>
          <ArrowUpRight
            aria-hidden
            className="mt-1 h-4 w-4 shrink-0 text-foreground-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text"
          />
        </div>

        <p className="truncate text-[14px] text-foreground-2 md:text-[15px]">
          {category}
          {project.subcategory && project.subcategory !== category
            ? ` · ${project.subcategory}`
            : ""}
        </p>

        <div className="mt-1 flex h-6 gap-2">
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="truncate rounded-full bg-foreground/6 px-2.5 py-0.5 text-[12px] font-medium text-foreground-2 md:text-[13px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </motion.article>
  );
}
