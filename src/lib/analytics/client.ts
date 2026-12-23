import { publicPath, safeTag, tags } from "./shared";
import { type Hit, type Interaction, type Session } from "./model";

const pref = "portfolio.analytics",
  store = "portfolio.session",
  visitorKey = "portfolio.visitor";
const timeout = 30 * 60000;
let enabled = false,
  current = "",
  started = 0,
  lastActive = 0,
  seconds = 0,
  players = 0;
let queue: Hit[] = [],
  session: Session | undefined;
const seen = new Set<string>(),
  summaries = new Set<() => void>();
export function privacy() {
  return (
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl || navigator.doNotTrack === "1"
  );
}
export function choice() {
  try {
    return privacy() ? "no" : localStorage.getItem(pref);
  } catch {
    return "no";
  }
}
export function choose(value: "yes" | "no") {
  try {
    localStorage.setItem(pref, value);
    if (value === "no") {
      stop();
      localStorage.removeItem(store);
      localStorage.removeItem(visitorKey);
    }
  } catch {
    stop();
  }
}
function stop() {
  enabled = false;
  session = undefined;
  queue = [];
  current = "";
  seconds = 0;
  seen.clear();
}
export function sessionHeader(): Record<string, string> {
  if (
    enabled &&
    session &&
    Date.now() - session.last < timeout &&
    choice() === "yes"
  )
    return { "X-Analytics-Session": session.sid };
  return {};
}
function active() {
  return document.visibilityState === "visible" && document.hasFocus();
}
function sync() {
  if (!enabled || !current || choice() !== "yes") return false;
  const now = Date.now();
  const old = JSON.parse(
    localStorage.getItem(store) || "null",
  ) as Session | null;
  if (
    !old ||
    now - old.last >= timeout ||
    old.last > now + 10000 ||
    old.sid !== session?.sid
  ) {
    if (queue.length) flush();
    const stored = JSON.parse(localStorage.getItem(visitorKey) || "null") as {
      id: string;
      expires: number;
    } | null;
    const visitor =
      stored && stored.expires > now ? stored.id : crypto.randomUUID();
    if (visitor !== stored?.id)
      localStorage.setItem(
        visitorKey,
        JSON.stringify({ id: visitor, expires: now + 90 * 86400000 }),
      );
    const ref = document.referrer ? new URL(document.referrer).hostname : "";
    const params = new URLSearchParams(location.search);
    session =
      old && now - old.last < timeout && old.last <= now + 10000
        ? old
        : {
            visitor,
            sid: crypto.randomUUID(),
            last: now,
            referring:
              ref === location.hostname ||
              ref.length > 100 ||
              !/^([a-z0-9-]+\.)+[a-z]{2,20}$/.test(ref)
                ? ""
                : ref,
            campaign: tags.map((k) => safeTag(params.get(k))),
          };
    seen.clear();
    seconds = 0;
    queue.push({ id: crypto.randomUUID(), type: "visit", page: current });
  }
  if (!session) return false;
  session.last = now;
  localStorage.setItem(store, JSON.stringify(session));
  return true;
}
export function flush() {
  if (!queue.length || !session || choice() !== "yes") return;
  const { sid, visitor, referring, campaign } = session;
  const body = JSON.stringify({
    sid,
    visitor,
    referring,
    campaign,
    events: queue.splice(0, 25),
  });
  async function send(retry: boolean) {
    try {
      if (!enabled || choice() !== "yes") return;
      const res = await fetch("/api/analytics", {
        method: "POST",
        body,
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        referrerPolicy: "origin",
        signal: AbortSignal.timeout(7000),
      });
      if (res.status >= 500) throw Error();
    } catch {
      if (retry) setTimeout(() => void send(false), 1800);
    }
  }
  void send(true);
}
export function record(data: Interaction, key?: string, once?: string) {
  try {
    if (!sync() || (once && seen.has(once))) return;
    if (once) seen.add(once);
    const id = key || crypto.randomUUID();
    const event = { ...data, id, page: current };
    const index = key ? queue.findIndex((e) => e.id === id) : -1;
    if (index >= 0) queue[index] = event;
    else queue.push(event);
    if (queue.length >= 20 || data.type === "form") flush();
  } catch {
    stop();
  }
}
export function visible() {
  return enabled && active() && choice() === "yes";
}
export function playback(delta: number) {
  players = Math.max(0, players + delta);
}
export function monitor(save: () => void) {
  summaries.add(save);
  return () => {
    summaries.delete(save);
  };
}
function checkpoint() {
  for (const save of summaries) save();
  if (seconds >= 0.1) {
    record({
      type: "engagement",
      seconds: Math.min(35, Math.round(seconds * 10) / 10),
    });
    seconds = 0;
  }
  flush();
}
function tick() {
  const now = Date.now();
  if (
    active() &&
    (players || now - lastActive < 45000) &&
    started &&
    now - started < 5000
  )
    seconds += Math.max(0, (now - started) / 1000);
  started = now;
}
export function navigate(page: string) {
  try {
    if (!enabled || page === current) return;
    tick();
    checkpoint();
    seen.clear();
    current = page.length <= 166 && publicPath.test(page) ? page : "";
    lastActive = started = Date.now();
    const before = session?.sid;
    if (sync()) {
      if (before === session?.sid) record({ type: "visit" });
      flush();
    }
  } catch {
    stop();
  }
}
export function install(page: string) {
  enabled = true;
  navigate(page);
  const activity = () => {
    tick();
    lastActive = Date.now();
  };
  const change = () => {
    started = Date.now();
    if (active()) activity();
    else checkpoint();
  };
  const click = (event: MouseEvent) => {
    const link =
      event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || !link.href) return;
    const u = new URL(link.href);
    if (u.protocol === "mailto:") record({ type: "cta", action: "email" });
    else if (u.origin === location.origin) {
      if (u.pathname.startsWith("/work/"))
        record({ type: "open", project: u.pathname.slice(6) });
      else if (u.pathname === "/contact" || u.pathname === "/work")
        record({
          type: "cta",
          action: u.pathname.slice(1) as "work" | "contact",
        });
    } else if (u.protocol === "https:")
      record({
        type: "cta",
        action: /(^|\.)linkedin\.com$/.test(u.hostname) ? "linkedin" : "social",
      });
  };
  let ticks = 0;
  const interval = window.setInterval(() => {
    tick();
    if (++ticks % 5 === 0) checkpoint();
  }, 3000);
  const events = ["pointerdown", "keydown", "scroll", "focus"];
  for (const name of events)
    window.addEventListener(name, activity, { passive: true });
  window.addEventListener("blur", change);
  document.addEventListener("visibilitychange", change);
  window.addEventListener("pagehide", checkpoint);
  document.addEventListener("click", click, true);
  const timers = new Map<Element, number>();
  const observer =
    typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const el = entry.target;
              window.clearTimeout(timers.get(el));
              timers.delete(el);
              if (entry.intersectionRatio >= 0.5)
                timers.set(
                  el,
                  window.setTimeout(() => {
                    timers.delete(el);
                    const project = el.getAttribute("data-impression");
                    if (project && el.isConnected && visible())
                      record(
                        { type: "impression", project },
                        undefined,
                        "card:" + project,
                      );
                  }, 1000),
                );
            }
          },
          { threshold: [0.5] },
        );
  const scan = () =>
    document
      .querySelectorAll("[data-impression]")
      .forEach((el) => observer?.observe(el));
  scan();
  const changes = new MutationObserver((records) => {
    for (const item of records)
      for (const node of Array.from(item.addedNodes)) {
        if (!(node instanceof Element)) continue;
        if (node.matches("[data-impression]")) observer?.observe(node);
        node
          .querySelectorAll("[data-impression]")
          .forEach((el) => observer?.observe(el));
      }
  });
  changes.observe(document.body, { subtree: true, childList: true });
  return () => {
    checkpoint();
    stop();
    for (const name of events) window.removeEventListener(name, activity);
    window.removeEventListener("blur", change);
    document.removeEventListener("visibilitychange", change);
    window.removeEventListener("pagehide", checkpoint);
    document.removeEventListener("click", click, true);
    changes.disconnect();
    observer?.disconnect();
    timers.forEach((t) => clearTimeout(t));
    clearInterval(interval);
  };
}
