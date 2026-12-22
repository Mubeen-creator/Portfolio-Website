import { TypewriterHeadline } from "./TypewriterHeadline";
import { useMotionPreference } from "@/lib/motion";
import { useState, useRef, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { ButtonLink, ArrowDiagonal } from "@/components/ui/brand-button";
import { Reveal, MediaReveal } from "@/components/motion/Reveal";
import { VideoModal } from "@/components/video/VideoModal";
import { useWebsite, fallbackImage } from "@/lib/public/useWebsite";
import { videoSource, frame } from "@/lib/public/content";
import { hasVideo } from "@/types/project";

export function Hero() {
  const { home, projects, site } = useWebsite();
  const [main, tall, wide] = projects;
  const reduced = useMotionPreference();
  const heroRef = useRef<HTMLElement>(null);

  // Subtle mouse-responsive depth ONLY on the media composition (8–14px max)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 24, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 120, damping: 24, mass: 0.5 });

  const mainX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const mainY = useTransform(sy, [-0.5, 0.5], [-8, 8]);
  const wideX = useTransform(sx, [-0.5, 0.5], [13, -13]);
  const wideY = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const tallX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const tallY = useTransform(sy, [-0.5, 0.5], [14, -14]);

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduced || !heroRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = heroRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  const showreel = {
    title: "Showreel",
    poster: home.poster || main?.thumbnail || frame,
    aspect: "16/9" as const,
    duration: "",
    ...videoSource(home.video),
  };
  const [open, setOpen] = useState(false);
  const hasRealShowreel = hasVideo(showreel);

  return (
    <section
      ref={heroRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      aria-label="Introduction"
      className="accent-wash relative overflow-hidden pb-12 pt-[calc(var(--nav-height)+2rem)] md:pb-16 md:pt-[calc(var(--nav-height)+2.75rem)] lg:pt-[calc(var(--nav-height)+3rem)]"
    >
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column — stays rock-steady while media reacts subtly to pointer */}
          <div className="flex flex-col lg:col-span-7">
            <Reveal
              trigger="mount"
              delay={0.12}
              y={12}
              duration={0.55}
              className="text-eyebrow mb-5 flex items-center gap-2.5"
            >
              {home.available && (
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
              )}
              <span>{home.title || site.title}</span>
            </Reveal>

            {home.phrases.length ? (
              <TypewriterHeadline
                key={JSON.stringify(home.phrases)}
                headline={home.headline}
                phrases={home.phrases}
              />
            ) : (
              <h1 className="text-display break-words text-[min(10vw,6rem)]">
                {home.headline || site.name || "Portfolio"}
              </h1>
            )}
            <Reveal
              trigger="mount"
              delay={0.56}
              y={18}
              duration={0.65}
              as="p"
              className="mt-6 max-w-xl text-[17px] leading-[1.6] text-foreground-2 md:text-[19px]"
            >
              {home.description}
            </Reveal>

            <Reveal
              trigger="mount"
              delay={0.72}
              y={16}
              duration={0.6}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              {home.primary && (
                <ButtonLink to="/work" size="lg">
                  {home.primary} <ArrowDiagonal />
                </ButtonLink>
              )}
              {home.secondary && (
                <ButtonLink to="/contact" variant="outline" size="lg">
                  {home.secondary} <ArrowDiagonal />
                </ButtonLink>
              )}
            </Reveal>
          </div>

          {/* Media Composition / Future Showreel Slot */}
          <div className="lg:col-span-5">
            {hasRealShowreel ? (
              <MediaReveal trigger="mount" delay={0.45}>
                <button
                  data-cursor="play"
                  onClick={() => setOpen(true)}
                  aria-label="Play showreel"
                  className="group relative grid w-full place-items-center overflow-hidden rounded-lg"
                >
                  <img
                    onError={fallbackImage}
                    className="aspect-video w-full object-cover"
                    src={showreel.poster}
                    alt=""
                  />
                  <span className="absolute rounded-full bg-accent p-5 text-accent-foreground transition-transform group-hover:scale-105">
                    <Play className="fill-current" />
                  </span>
                </button>
              </MediaReveal>
            ) : home.poster || !main ? (
              <MediaReveal trigger="mount" delay={0.45}>
                <img
                  onError={fallbackImage}
                  className="mx-auto aspect-[4/5] w-full max-w-[420px] rounded-lg object-cover shadow-frame"
                  src={home.poster || frame}
                  alt=""
                />
              </MediaReveal>
            ) : (
              <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none xl:-ml-[6%] xl:w-[112%]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-6 -z-10 rounded-full blur-3xl [box-shadow:var(--shadow-glow)]"
                />
                <div className="grid grid-cols-12 items-end gap-3.5 sm:gap-4">
                  {/* Primary portrait reel frame */}
                  <motion.div
                    style={reduced ? {} : { x: mainX, y: mainY }}
                    className={tall ? "col-span-7" : "col-span-10 col-start-2"}
                  >
                    <MediaReveal trigger="mount" delay={0.46} duration={0.82}>
                      <Link
                        to="/work/$slug"
                        data-impression={main.slug}
                        params={{ slug: main.slug }}
                        data-cursor="view"
                        aria-label={`View featured project: ${main.brand ?? main.client} — ${main.title}`}
                        className="group block overflow-hidden rounded-lg bg-background-2 shadow-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden">
                          <img
                            onError={fallbackImage}
                            src={main.thumbnail}
                            alt={`${main.brand ?? main.client} — ${main.title}`}
                            width={720}
                            height={900}
                            fetchPriority="high"
                            className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                          <span className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground">
                            <ArrowUpRight className="size-4" aria-hidden />
                          </span>
                          <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-white/80">
                              {[main.brand, main.duration]
                                .filter(Boolean)
                                .join(" / ")}
                            </p>
                            <p className="mt-0.5 line-clamp-2 break-words font-display text-[17px] font-semibold leading-tight">
                              {main.title}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </MediaReveal>
                  </motion.div>

                  {/* Secondary stacked frames */}
                  <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
                    {wide && (
                      <motion.div style={reduced ? {} : { x: wideX, y: wideY }}>
                        <MediaReveal
                          trigger="mount"
                          delay={0.62}
                          duration={0.78}
                        >
                          <Link
                            to="/work/$slug"
                            data-impression={wide.slug}
                            params={{ slug: wide.slug }}
                            data-cursor="view"
                            aria-label={`View featured project: ${wide.brand ?? wide.client} — ${wide.title}`}
                            className="group block overflow-hidden rounded-lg bg-background-2 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden">
                              <img
                                onError={fallbackImage}
                                src={wide.thumbnail}
                                alt={`${wide.brand ?? wide.client} — ${wide.title}`}
                                width={640}
                                height={400}
                                className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
                              />
                            </div>
                          </Link>
                        </MediaReveal>
                      </motion.div>
                    )}
                    {tall && (
                      <motion.div style={reduced ? {} : { x: tallX, y: tallY }}>
                        <MediaReveal
                          trigger="mount"
                          delay={0.76}
                          duration={0.78}
                        >
                          <Link
                            to="/work/$slug"
                            data-impression={tall.slug}
                            params={{ slug: tall.slug }}
                            data-cursor="view"
                            aria-label={`View featured project: ${tall.brand ?? tall.client} — ${tall.title}`}
                            className="group block overflow-hidden rounded-lg bg-background-2 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <div className="relative aspect-[4/5] w-full overflow-hidden">
                              <img
                                onError={fallbackImage}
                                src={tall.thumbnail}
                                alt={`${tall.brand ?? tall.client} — ${tall.title}`}
                                width={600}
                                height={750}
                                className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                              <p className="absolute bottom-2.5 left-3 right-3 truncate font-mono text-[12px] text-white/90">
                                {[tall.brand, tall.duration]
                                  .filter(Boolean)
                                  .join(" / ")}
                              </p>
                            </div>
                          </Link>
                        </MediaReveal>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Specializations />
      <VideoModal
        project={open ? { ...showreel, thumbnail: showreel.poster } : null}
        onClose={() => setOpen(false)}
      />
    </section>
  );
}

function Specializations() {
  const [paused, setPaused] = useState(false);
  const topics = useWebsite().home.marquee;
  if (!topics.length) return null;
  return (
    <div className="site-container mt-12 flex items-center gap-3">
      <div className="min-w-0 flex-1 overflow-hidden motion-safe:[mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <div
          className="specializations flex w-max motion-reduce:w-auto"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[0, 1].map((i) => (
            <ul
              key={i}
              aria-hidden={i === 1}
              className="flex min-w-[1520px] justify-around text-sm font-medium uppercase tracking-wider text-foreground-2 motion-reduce:min-w-0 motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:last:hidden"
            >
              {topics.map((topic, j) => (
                <li key={j} className="flex items-center gap-6 px-3">
                  <span className="size-1 rounded-full bg-accent" />
                  {topic}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        className="p-3 motion-reduce:hidden"
        aria-label={paused ? "Resume specializations" : "Pause specializations"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
