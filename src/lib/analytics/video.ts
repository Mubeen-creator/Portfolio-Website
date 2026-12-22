import { monitor, playback, record, visible } from "./client";
import type { Stats, Video } from "./model";

export class Coverage {
  ranges: [number, number][] = [];
  total = 0;
  unique = 0;
  add(a: number, b: number) {
    if (!Number.isFinite(a + b) || b <= a || a < 0) return;
    this.total += b - a;
    const next: [number, number][] = [];
    for (const [start, end] of this.ranges) {
      if (end < a || start > b) next.push([start, end]);
      else {
        a = Math.min(a, start);
        b = Math.max(b, end);
      }
    }
    next.push([a, b]);
    this.ranges = next;
    this.unique = next.reduce((n, [s, e]) => n + e - s, 0);
  }
}
export function trackVideo(v: HTMLVideoElement, media: Video) {
  let id = "",
    coverage = new Coverage(),
    position = 0,
    clock = 0,
    playing = false,
    paused = false,
    dirty = false;
  let stats: Stats = {
    watch: 0,
    repeat: 0,
    pauses: 0,
    resumes: 0,
    fullscreen: 0,
    ended: 0,
    replay: 0,
    revision: 0,
  };
  function mark() {
    position = v.currentTime;
    clock = performance.now();
  }
  function running(on: boolean) {
    if (on !== playing) {
      playing = on;
      playback(on ? 1 : -1);
    }
  }
  function sample() {
    const elapsed = (performance.now() - clock) / 1000;
    const delta = v.currentTime - position;
    if (
      id &&
      playing &&
      visible() &&
      !v.seeking &&
      delta > 0 &&
      delta <= elapsed * v.playbackRate + 0.25 &&
      elapsed < 4
    ) {
      coverage.add(position, v.currentTime);
      dirty = true;
    }
    mark();
  }
  function save() {
    if (!id || !dirty) return;
    dirty = false;
    const d = v.duration;
    stats = {
      ...stats,
      revision: stats.revision + 1,
      watch: coverage.total,
      repeat: Math.max(0, coverage.total - coverage.unique),
      ...(Number.isFinite(d) && d > 0 && d <= 86400
        ? { duration: d, coverage: Math.min(100, (100 * coverage.unique) / d) }
        : {}),
    };
    record({ ...media, type: "video_play", stats }, id);
  }
  function play() {
    if (!visible()) return;
    if (!id || stats.ended) {
      const replay = id ? 1 : 0;
      id = crypto.randomUUID();
      coverage = new Coverage();
      stats = {
        watch: 0,
        repeat: 0,
        pauses: 0,
        resumes: 0,
        fullscreen: 0,
        ended: 0,
        replay,
        revision: 0,
      };
    } else if (paused) stats.resumes++;
    paused = false;
    dirty = true;
    running(true);
    mark();
    save();
  }
  function pause() {
    sample();
    running(false);
    if (id && !paused && !v.ended) {
      stats.pauses++;
      paused = true;
      dirty = true;
    }
    save();
  }
  function ended() {
    sample();
    running(false);
    stats.ended = 1;
    dirty = true;
    save();
  }
  function visibility() {
    if (visible() && !v.paused && !v.ended && id) {
      mark();
      running(true);
    } else {
      running(false);
      save();
    }
  }
  function fullscreen() {
    if (
      id &&
      (document.fullscreenElement?.contains(v) ||
        document.fullscreenElement === v)
    ) {
      stats.fullscreen++;
      dirty = true;
    }
  }
  function error() {
    const code = v.error?.code;
    record({
      ...media,
      type: "error",
      action:
        code === 2
          ? "network"
          : code === 3
            ? "decode"
            : code === 4
              ? "unsupported"
              : "unknown",
    });
  }
  const handlers = {
    playing: play,
    timeupdate: sample,
    seeking: mark,
    seeked: mark,
    pause,
    ended,
    error,
    waiting: () => {
      sample();
      running(false);
    },
  };
  for (const [key, fn] of Object.entries(handlers)) v.addEventListener(key, fn);
  document.addEventListener("fullscreenchange", fullscreen);
  document.addEventListener("visibilitychange", visibility);
  window.addEventListener("blur", visibility);
  window.addEventListener("focus", visibility);
  const off = monitor(save);
  if (!v.paused && v.readyState >= 3) play();
  return () => {
    sample();
    save();
    running(false);
    off();
    for (const [key, fn] of Object.entries(handlers))
      v.removeEventListener(key, fn);
    document.removeEventListener("fullscreenchange", fullscreen);
    document.removeEventListener("visibilitychange", visibility);
    window.removeEventListener("blur", visibility);
    window.removeEventListener("focus", visibility);
  };
}
