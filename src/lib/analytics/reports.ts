import { useQuery } from "@tanstack/react-query";

export type Config = {
  env: string;
  today: string;
  enabled: boolean;
  connected: boolean;
  zone: string;
  retention: number;
};
export type Period = { from: string; to: string };
export type Row = {
  dim: string;
  label: string;
  title?: string;
  thumbnail?: string;
  category?: string;
  brand?: string;
  state?: string;
  kind?: string;
  project?: string;
  created?: string;
  [key: string]: number | string | undefined;
};
export type Report = {
  rows: Row[];
  step: string;
  available: string;
  inquiries: number;
  funnels: {
    work: number[];
    direct: number[];
    starters: number;
    submitted: number;
  };
};
export const periods = [
  "Today",
  "Yesterday",
  "Last 7 days",
  "Last 30 days",
  "Last 90 days",
  "This month",
  "Previous month",
  "This year",
  "Custom",
];
export function shift(day: string, n: number) {
  return new Date(Date.parse(day) + n * 86400000).toISOString().slice(0, 10);
}
export function range(today: string, preset: string, custom: Period): Period {
  const month = today.slice(0, 8) + "01";
  const last = shift(month, -1);
  switch (preset) {
    case "Custom":
      return custom;
    case "Yesterday":
      return { from: shift(today, -1), to: shift(today, -1) };
    case "This month":
      return { from: month, to: today };
    case "Previous month":
      return { from: last.slice(0, 8) + "01", to: last };
    case "This year":
      return { from: today.slice(0, 4) + "-01-01", to: today };
    default:
      return {
        from: shift(today, 1 - Number(preset.match(/\d+/)?.[0] || 1)),
        to: today,
      };
  }
}
export function previous({ from, to }: Period) {
  return {
    from: shift(from, (Date.parse(from) - Date.parse(to)) / 86400000 - 1),
    to: shift(from, -1),
  };
}
export async function request<T>(input: object): Promise<T> {
  const r = await fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!r.ok)
    throw Error(
      "Analytics unavailable. Check migration 009 and your administrator session.",
    );
  return r.json();
}
export function useAnalytics<T>(
  input: {
    op: string;
    env?: string;
    scope?: string;
    from?: string;
    to?: string;
  },
  enabled = true,
) {
  return useQuery({
    queryKey: ["analytics", input],
    queryFn: () => request<T>(input),
    enabled: enabled && typeof window !== "undefined",
    retry: false,
    gcTime: 60000,
    staleTime: 45000,
    refetchInterval: input.op === "active" ? 60000 : false,
    refetchIntervalInBackground: false,
  });
}
export const n = (row: Row, key: string) => Number(row[key] ?? 0);
export const ratio = (a: number, b: number, factor = 100) =>
  b ? Math.round((a * factor * 100) / b) / 100 : undefined;
export function measure(r: Row, key: string) {
  switch (key) {
    case "completion":
      return ratio(n(r, "completed"), n(r, "measured"));
    case "rate":
      return ratio(n(r, "converted"), n(r, "sessions"));
    case "engagement":
      return ratio(n(r, "engaged"), n(r, "sessions"));
    case "average":
      return ratio(n(r, "seconds"), n(r, "sessions"), 1);
    case "depth":
      return ratio(n(r, "views"), n(r, "sessions"), 1);
    case "ctr":
      return ratio(n(r, "clickers"), n(r, "sessions"));
    default:
      return r[key] === undefined &&
        ["duration", "percent", "meanwatch", "formRate"].includes(key)
        ? undefined
        : n(r, key);
  }
}
export function display(r: Row, key: string) {
  const value = measure(r, key);
  if (value === undefined) return "—";
  return (
    value.toLocaleString("en-US", { maximumFractionDigits: 2 }) +
    ([
      "rate",
      "completion",
      "ctr",
      "engagement",
      "percent",
      "formRate",
    ].includes(key)
      ? "%"
      : [
            "average",
            "seconds",
            "watch",
            "duration",
            "meanwatch",
            "repeated",
          ].includes(key)
        ? " s"
        : "")
  );
}
export function total(data: Report): Row {
  return {
    dim: "total",
    label: "Summary",
    ...data.rows.find((r) => r.dim === "total"),
    inquiries: data.inquiries,
    formRate: ratio(data.funnels.submitted, data.funnels.starters),
  };
}
export function trend(data: Report, period: Period) {
  const points = new Map(
    data.rows.filter((r) => r.dim === "trend").map((r) => [r.label, r]),
  );
  const rows: Row[] = [];
  for (let day = period.from; day <= period.to; day = shift(day, 1)) {
    if (day < data.available) continue;
    for (let i = 0; i < (data.step === "hour" ? 24 : 1); i++) {
      const key =
        (data.step === "month" ? day.slice(0, 8) + "01" : day) +
        " " +
        String(i).padStart(2, "0") +
        ":00";
      if (rows.at(-1)?.["bucket"] === key) continue;
      rows.push({
        dim: "trend",
        views: 0,
        visitors: 0,
        plays: 0,
        conversions: 0,
        sessions: 0,
        ...points.get(key),
        bucket: key,
        label:
          data.step === "hour"
            ? key.slice(11)
            : data.step === "month"
              ? key.slice(0, 7)
              : day,
      });
    }
  }
  return rows;
}
export const headings: Record<string, string> = {
  views: "Page views",
  visitors: "Est. visitors",
  sessions: "Sessions",
  engaged: "Engaged sessions",
  depth: "Pages/session",
  engagement: "Engagement rate",
  average: "Active time/session",
  seconds: "Active time",
  plays: "Video starts",
  watch: "Watch time",
  meanwatch: "Avg. watch",
  completion: "Completion rate",
  percent: "Avg. coverage",
  inquiries: "Operational inquiries",
  conversions: "Tracked inquiries",
  rate: "Session conversion",
  ctr: "CTA session rate",
  formRate: "Form completion",
  forms: "Form starts",
  contacts: "Contact visits",
  clicks: "CTA clicks",
  details: "Detail views",
  readers: "Unique readers",
  q1: "25%",
  q2: "50%",
  q3: "75%",
  repeated: "Rewatched time",
  viewers: "Unique viewers",
  previews: "Hover previews",
  selections: "Filter selections",
};
export const title = (k: string) =>
  headings[k] ?? k.charAt(0).toUpperCase() + k.slice(1);
export function label(r: Row) {
  if (r.dim === "category") return r.category || "Removed category";
  if (r.dim === "project" || r.dim === "video")
    return (
      (r.title ||
        (r.kind === "showreel" ? "Homepage showreel" : "Removed project")) +
      (r.dim === "video"
        ? " / " + r.kind + " " + r.label.split(":").at(-1)?.slice(0, 8)
        : "")
    );
  if (r.dim === "page")
    return (
      (r.title ||
        (
          {
            "/": "Home",
            "/about": "About",
            "/work": "Work",
            "/services": "Services",
            "/contact": "Contact",
          } as Record<string, string>
        )[r.label] ||
        "Project") +
      " · " +
      r.label
    );
  return r.label;
}
export function cell(v: unknown) {
  const text = String(v ?? "");
  return (
    '"' +
    (/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(text) ? "'" : "") +
    text.replaceAll('"', '""') +
    '"'
  );
}
export function exportRows(
  name: string,
  rows: Row[],
  keys: string[],
  period: Period,
) {
  if (!rows.length || rows.length > 5000) return;
  const csv = [
    ["Report", "Brand", "Category", "Video type", ...keys.map(title)],
    ...rows.map((r) => [
      label(r),
      r.brand,
      r.category,
      r.kind,
      ...keys.map((k) => measure(r, k)),
    ]),
  ]
    .map((row) => row.map(cell).join(","))
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );
  a.download = [name, period.from, period.to].join("-") + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
