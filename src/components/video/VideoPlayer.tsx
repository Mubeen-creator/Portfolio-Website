import { trackVideo } from "@/lib/analytics/video";
import { fallbackImage } from "@/lib/public/useWebsite";
import { useEffect, useRef, useState } from "react";
import {
  Loader2,
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  validVideoUrl,
  isPlaceholderVideoId,
  youtubeEmbedUrl,
  type MediaAspect,
} from "@/types/project";
import { cn } from "@/lib/utils";

export interface VideoPlayerProps {
  projectSlug?: string | undefined;
  gallerySlot?: number;
  title: string;
  poster: string;
  posterAlt?: string;
  aspect: MediaAspect;
  duration?: string;
  youtubeId?: string | undefined;
  videoUrl?: string | undefined;
  autoStart?: boolean;
  className?: string;
  /** Constrains portrait/vertical players cleanly inside the viewport. */
  constrainVertical?: boolean;
}

const aspectClassMap: Record<MediaAspect, string> = {
  "16/9": "aspect-video",
  "9/16": "aspect-[9/16]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/**
 * Reusable media-agnostic video player supporting:
 * 1) Native HTML5 MP4/WebM with full accessible custom controls
 * 2) YouTube privacy-enhanced embeds (lazy-loaded on click)
 * 3) Graceful unavailable fallback when only placeholder media exists
 */
export function VideoPlayer({
  projectSlug,
  gallerySlot,
  title,
  poster,
  posterAlt,
  aspect,
  youtubeId,
  videoUrl,
  autoStart = false,
  className,
  constrainVertical = true,
}: VideoPlayerProps) {
  const hasDirectVideo = validVideoUrl(videoUrl);
  const hasYouTube = !isPlaceholderVideoId(youtubeId);
  const isAvailable = hasDirectVideo || hasYouTube;

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [started, setStarted] = useState(autoStart && isAvailable);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errored, setErrored] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (started && video && !errored)
      return trackVideo(
        video,
        projectSlug
          ? gallerySlot !== undefined
            ? { kind: "gallery", project: projectSlug, slot: gallerySlot }
            : { kind: "main", project: projectSlug }
          : { kind: "showreel" },
      );
    return undefined;
  }, [started, errored, videoUrl, projectSlug, gallerySlot]);
  const isVertical = aspect === "9/16" || aspect === "4/5";

  useEffect(() => {
    const onFsChange = () => {
      setFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Pause other playing <video> elements when this one starts
  function pauseOtherVideos() {
    document.querySelectorAll("video").forEach((el) => {
      if (el !== videoRef.current && !el.paused) {
        el.pause();
      }
    });
  }

  function handleStart() {
    if (!isAvailable) return;
    setStarted(true);
    setErrored(false);
    if (hasDirectVideo) {
      pauseOtherVideos();
      requestAnimationFrame(() => {
        videoRef.current?.play().catch(() => {
          setPlaying(false);
        });
      });
    }
  }

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      pauseOtherVideos();
      v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && v.volume === 0) {
      v.volume = 0.7;
      setVolume(0.7);
    }
  }

  function handleVolumeChange(next: number) {
    const v = videoRef.current;
    if (!v) return;
    v.volume = next;
    v.muted = next === 0;
    setVolume(next);
    setMuted(next === 0);
  }

  function handleSeek(next: number) {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration)) return;
    v.currentTime = next;
    setCurrentTime(next);
  }

  function toggleFullscreen() {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement === el) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (
      videoRef.current &&
      "webkitEnterFullscreen" in videoRef.current
    ) {
      (
        videoRef.current as HTMLVideoElement & {
          webkitEnterFullscreen: () => void;
        }
      ).webkitEnterFullscreen();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!hasDirectVideo || !started) return;
    if (e.key === " " || e.key.toLowerCase() === "k") {
      e.preventDefault();
      togglePlay();
    } else if (e.key.toLowerCase() === "m") {
      e.preventDefault();
      toggleMute();
    } else if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleSeek(Math.min(totalDuration, currentTime + 5));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleSeek(Math.max(0, currentTime - 5));
    }
  }

  return (
    <div
      ref={containerRef}
      tabIndex={hasDirectVideo && started ? 0 : -1}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative mx-auto w-full overflow-hidden rounded-lg border border-border bg-black shadow-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        aspectClassMap[aspect],
        constrainVertical && isVertical && "max-w-[440px]",
        constrainVertical && aspect === "1/1" && "max-w-[640px]",
        className,
      )}
    >
      {/* YouTube Mode */}
      {started && hasYouTube && !hasDirectVideo && youtubeId ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={youtubeEmbedUrl(youtubeId, { autoplay: true })}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : null}

      {/* Direct HTML5 Video Mode */}
      {started && hasDirectVideo && !errored ? (
        <>
          <video
            ref={videoRef}
            src={videoUrl}
            poster={poster}
            playsInline
            preload="metadata"
            autoPlay={autoStart}
            onClick={togglePlay}
            onPlay={() => {
              setPlaying(true);
              setLoading(false);
            }}
            onPause={() => setPlaying(false)}
            onWaiting={() => setLoading(true)}
            onCanPlay={() => setLoading(false)}
            onLoadedMetadata={(e) =>
              setTotalDuration(e.currentTarget.duration || 0)
            }
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onError={() => {
              setErrored(true);
              setLoading(false);
            }}
            className="h-full w-full cursor-pointer object-contain bg-black"
          />

          {loading && (
            <div
              aria-live="polite"
              className="pointer-events-none absolute inset-0 grid place-items-center bg-black/35"
            >
              <Loader2
                className="h-8 w-8 animate-spin text-accent"
                aria-label="Loading video"
              />
            </div>
          )}

          {/* Custom Video Controls */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pb-3 pt-10 text-white">
            {/* Seek bar */}
            <input
              type="range"
              aria-label="Seek video"
              min={0}
              max={totalDuration || 1}
              step={0.1}
              value={Math.min(currentTime, totalDuration || 1)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-[var(--accent)]"
            />
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause video" : "Play video"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {playing ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {muted || volume === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  aria-label="Volume"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="hidden h-1 w-20 cursor-pointer appearance-none rounded-full bg-white/30 accent-[var(--accent)] sm:block"
                />
                <span className="ml-1 font-mono text-[13px] tabular-nums text-white/90">
                  {formatTime(currentTime)} / {formatTime(totalDuration)}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {fullscreen ? (
                  <Minimize className="h-4 w-4" />
                ) : (
                  <Maximize className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </>
      ) : null}

      {/* Poster / Unavailable Fallback State */}
      {(!started || errored) && (
        <div className="relative h-full w-full bg-background-2">
          <img
            onError={fallbackImage}
            src={poster}
            alt={posterAlt ?? title}
            className="h-full w-full object-contain"
          />
          {isAvailable && <div className="absolute inset-0 bg-black/30" />}

          {isAvailable && !errored ? (
            <button
              type="button"
              data-cursor="play"
              onClick={handleStart}
              aria-label={`Play ${title}`}
              className="group absolute inset-0 flex items-center justify-center border-0 bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-frame transition-transform duration-200 group-hover:scale-105 md:h-20 md:w-20">
                <Play
                  className="ml-0.5 h-6 w-6 fill-current md:h-7 md:w-7"
                  aria-hidden
                />
              </span>
            </button>
          ) : (
            errored && (
              <p role="status" className="absolute bottom-4 left-4 text-white">
                Video playback unavailable
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}
