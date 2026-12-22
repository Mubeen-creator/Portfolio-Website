import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Badge, Check, Field, Heading, Modal, Panel, Tabs } from "./UI";
import { Loading, Pages } from "./Portfolio";
import { fileURL, size } from "@/lib/media/model";
import {
  type Config,
  type Period,
  type Row,
  type Report,
  display,
  measure,
  n,
  title,
  label,
  exportRows,
  trend,
  ratio,
  total,
  periods,
  previous,
  range,
  useAnalytics,
  request,
} from "@/lib/analytics/reports";

const tabs = [
  "Overview",
  "Traffic",
  "Pages",
  "Projects",
  "Videos",
  "Conversions",
  "Audience",
  "Management",
];
const overview =
  "views visitors sessions average plays completion inquiries rate";
const acquisition =
  "sessions visitors average engagement clicks conversions rate";
const projects =
  "impressions opens details readers plays meanwatch completion average clicks conversions";
const videos =
  "duration plays viewers watch meanwatch percent completion replays previews errors";
const page = "views visitors average entrances exits clicks conversions";
const conversions =
  "contacts forms conversions formRate rate clicks ctr inquiries";
function Metrics({
  r,
  keys,
  prior,
}: {
  r: Row;
  keys: string;
  prior?: Row | undefined;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {keys.split(" ").map((k) => {
        const now = measure(r, k),
          before = prior && measure(prior, k);
        const change =
          before === undefined || now === undefined
            ? "N/A"
            : !before
              ? now
                ? "New"
                : "N/A"
              : (now > before ? "+" : "") +
                Math.round(((now - before) * 100) / before) +
                "%";
        return (
          <div
            className="panel flex min-h-32 min-w-0 flex-col justify-between"
            key={k}
          >
            <span>{title(k)}</span>
            <strong className="font-display break-words text-xl sm:text-2xl">
              {display(r, k)}
            </strong>
            {prior && <small>{change} vs previous</small>}
          </div>
        );
      })}
    </div>
  );
}
function Chart({
  data,
  period,
  metric,
}: {
  data: Report;
  period: Period;
  metric: string;
}) {
  const rows = trend(data, period);
  return (
    <Panel title={title(metric) + " by " + data.step}>
      {rows.length ? (
        <>
          <div className="h-64 min-w-0 overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rows} margin={{ right: 12 }}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="label" fontSize={11} minTickGap={25} />
                <YAxis width={38} allowDecimals={false} fontSize={11} />
                <Tooltip
                  contentStyle={{ background: "var(--base)", borderRadius: 12 }}
                />
                <Area
                  type="linear"
                  dataKey={metric}
                  stroke="var(--accent)"
                  fill="var(--accent)"
                  fillOpacity={0.12}
                  animationDuration={350}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <details>
            <summary>Trend values</summary>
            <div className="max-h-56 overflow-auto">
              {rows.map((r) => (
                <div key={r.label} className="spread">
                  <span>{r.label}</span>
                  <strong>{display(r, metric)}</strong>
                </div>
              ))}
            </div>
          </details>
          <button
            className="act"
            onClick={() =>
              exportRows(
                "trend",
                rows,
                ["visitors", "sessions", "views", "plays", "conversions"],
                period,
              )
            }
          >
            Export trend CSV
          </button>
        </>
      ) : (
        <p>Outside retained history.</p>
      )}
    </Panel>
  );
}
function Bars({ names, values }: { names: string[]; values: number[] }) {
  const [active, set] = useState(0);
  return (
    <div className="stack">
      {names.map((name, i) => {
        const count = values[i] ?? 0,
          p = ratio(count, values[0] ?? 0);
        return (
          <button
            key={name}
            className="text-left"
            aria-pressed={active === i}
            onClick={() => set(i)}
          >
            <span className="spread">
              <strong className={active === i ? "green" : ""}>{name}</strong>
              <span>
                {count} · {p === undefined ? "—" : p + "%"}
              </span>
            </span>
            <span className="mt-2 block h-2 rounded-full bg-current/10">
              <span
                className="block h-full rounded-full bg-accent"
                style={{ width: (p ?? 0) + "%" }}
              />
            </span>
          </button>
        );
      })}
      <small>
        {active + 1 < values.length
          ? "To next step " +
            (ratio(values[active + 1]!, values[active]!) ?? "N/A") +
            (values[active] ? "%" : "") +
            " · Drop-off " +
            (values[active]! - values[active + 1]!)
          : "End of journey"}{" "}
        · Overall {values[0] ? ratio(values.at(-1)!, values[0]) + "%" : "N/A"}
      </small>
    </div>
  );
}
function Details({ r, close }: { r: Row; close: () => void }) {
  const video = r.dim === "video";
  return (
    <Modal title={label(r)} close={close} drawer>
      <div className="stack">
        {r.thumbnail && (
          <img
            className="max-h-44 w-full object-contain"
            src={fileURL(r.thumbnail)}
            alt=""
          />
        )}
        <p>
          {[r.brand, r.category, r.kind, r.state].filter(Boolean).join(" · ")}
        </p>
        <Metrics
          r={r}
          keys={
            video
              ? videos + " pauses resumes ended fullscreen repeated measured"
              : projects + " watch completed previews"
          }
        />
        {video &&
          (n(r, "measured") ? (
            <>
              <h3>Unique coverage milestones</h3>
              <Bars
                names={[
                  "Started",
                  "25% watched",
                  "50% watched",
                  "75% watched",
                  "Completed (95%)",
                ]}
                values={["plays", "q1", "q2", "q3", "completed"].map((k) =>
                  n(r, k),
                )}
              />
              <small>
                Milestones count viewing attempts. Unknown durations are
                excluded from the completion rate.
              </small>
            </>
          ) : (
            <p>Insufficient measurable playback for retention.</p>
          ))}
      </div>
    </Modal>
  );
}
function Table({
  name,
  rows,
  fields,
  period,
  initial = "",
  compare,
}: {
  name: string;
  rows: Row[];
  fields: string;
  period: Period;
  initial?: string;
  compare?: Report | undefined;
}) {
  const keys = fields.split(" ");
  const [sort, order] = useState(keys[0]!),
    [search, find] = useState(""),
    [category, filter] = useState(""),
    [project, pick] = useState(initial),
    [kind, type] = useState(""),
    [pageNo, go] = useState(1),
    [detail, open] = useState<Row>(),
    [asc, reverse] = useState(false);
  const media = rows.some((r) => r.dim === "project" || r.dim === "video");
  const video = rows.some((r) => r.dim === "video");
  const options = (key: string) =>
    Array.from(
      new Set(rows.map((r) => String(r[key] || "")).filter(Boolean)),
    ).sort();
  const visible = rows
    .filter(
      (r) =>
        (!category || r.category === category) &&
        (!project || r.project === project) &&
        (!kind || r.kind === kind) &&
        [label(r), r.brand, r.category]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase()),
    )
    .sort(
      (a, b) =>
        (asc ? -1 : 1) *
        (sort === "created"
          ? String(b.created).localeCompare(String(a.created))
          : (measure(b, sort) ?? -1) - (measure(a, sort) ?? -1)),
    );
  const index = Math.min(pageNo, Math.max(1, Math.ceil(visible.length / 8)));
  const prior = new Map(
    compare?.rows
      .filter((r) => r.dim === rows[0]?.dim)
      .map((r) => [r.label, r]),
  );
  const choices = [...keys, ...(media ? ["created"] : [])];
  const sortName = (k: string) =>
    k === "created" ? "Newest projects" : title(k);
  return (
    <Panel
      title={name}
      action={
        <button
          disabled={!visible.length || visible.length > 5000}
          className="act"
          onClick={() =>
            exportRows(name.replaceAll(" ", "-"), visible, keys, period)
          }
        >
          Export CSV
        </button>
      }
    >
      {rows.length ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <Field
              label="Search"
              value={search}
              on={(v) => {
                find(v);
                go(1);
              }}
            />
            <Field
              label="Sort by"
              value={sortName(sort)}
              options={choices.map(sortName)}
              on={(v) => {
                order(choices.find((k) => sortName(k) === v)!);
                go(1);
              }}
            />
            <button
              className="act self-end"
              onClick={() => {
                reverse(!asc);
                go(1);
              }}
            >
              {asc ? "Ascending" : "Descending"}
            </button>
            {media && (
              <Field
                label="Category"
                value={category || "All categories"}
                options={["All categories", ...options("category")]}
                on={(v) => {
                  filter(v === "All categories" ? "" : v);
                  go(1);
                }}
              />
            )}
            {video && (
              <Field
                label="Video type"
                value={kind || "All types"}
                options={["All types", ...options("kind")]}
                on={(v) => {
                  type(v === "All types" ? "" : v);
                  go(1);
                }}
              />
            )}
            {media && (
              <label className="field">
                Project
                <select
                  value={project}
                  onChange={(e) => {
                    pick(e.target.value);
                    go(1);
                  }}
                >
                  <option value="">All projects</option>
                  {options("project").map((id) => (
                    <option value={id} key={id}>
                      {label(rows.find((r) => r.project === id)!)}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          {!visible.length && <p>No results for these filters.</p>}
          {visible.length > 5000 && (
            <small>Narrow results to 5,000 rows for export.</small>
          )}
          <div className="max-w-full overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  <th className="p-2">{name}</th>
                  {keys.map((k) => (
                    <th className="whitespace-nowrap p-3" key={k}>
                      {title(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.slice((index - 1) * 8, index * 8).map((r) => (
                  <tr className="divider" key={r.label}>
                    <th className="min-w-44 max-w-64 whitespace-normal break-words p-2">
                      {media ? (
                        <button
                          className="text-left green"
                          onClick={() => open(r)}
                        >
                          {r.thumbnail && (
                            <img
                              src={fileURL(r.thumbnail)}
                              loading="lazy"
                              className="mb-2 h-16 w-24 rounded-lg object-cover"
                              alt=""
                            />
                          )}
                          {label(r)}
                          <small className="block">
                            {[r.brand, r.category, r.kind, r.state]
                              .filter(Boolean)
                              .join(" · ")}
                          </small>
                        </button>
                      ) : (
                        label(r)
                      )}
                    </th>
                    {keys.map((k) => (
                      <td key={k} className="whitespace-nowrap p-3">
                        {display(r, k)}
                        {prior.has(r.label) && (
                          <small className="block">
                            Prev {display(prior.get(r.label)!, k)}
                          </small>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pages page={index} total={visible.length} size={8} on={go} />
          {detail && <Details r={detail} close={() => open(undefined)} />}
        </>
      ) : (
        <p>No recorded activity for this report.</p>
      )}
    </Panel>
  );
}
function Management({ config, env }: { config: Config; env: string }) {
  const cache = useQueryClient();
  const q = useAnalytics<{
    events: number;
    bytes: number;
    cutoff: string;
    history: {
      day: string;
      views: number;
      plays: number;
      conversions: number;
      seconds: number;
    }[];
  }>({ op: "manage", env });
  const [message, set] = useState(""),
    [busy, wait] = useState(false);
  async function cleanup(op: string) {
    if (
      !confirm(
        op === "clear"
          ? "Permanently remove all development analytics, including archived totals?"
          : "Summarize and remove expired " +
              env +
              " events and remove summaries over 24 months old?",
      )
    )
      return;
    wait(true);
    try {
      await request({ op, confirm: op, env });
      set("Maintenance complete.");
      await cache.invalidateQueries({ queryKey: ["analytics"] });
    } catch {
      set("Maintenance failed. Check database permissions.");
    } finally {
      wait(false);
    }
  }
  if (!q.data) return <Loading query={q} />;
  return (
    <Panel title="Storage and retention">
      <p>
        {q.data.events.toLocaleString()} events in {env}. Analytics tables and
        indexes across environments use approximately {size(q.data.bytes)}.
      </p>
      <p>
        Raw retention {config.retention} days · cutoff {q.data.cutoff}. Set
        ANALYTICS_RETENTION_DAYS on the server. Collection environment is{" "}
        {config.env}.
      </p>
      <div className="row">
        <button
          className="act"
          disabled={busy}
          onClick={() => void cleanup("prune")}
        >
          Run retention cleanup
        </button>
        {env === "development" && (
          <button
            className="act danger"
            disabled={busy}
            onClick={() => void cleanup("clear")}
          >
            Clear development analytics
          </button>
        )}
      </div>
      <p role="status">{message}</p>
      <h3>Archived daily totals</h3>
      <p>
        Unique visitors and session rates cannot be reconstructed from these
        totals.
      </p>
      {q.data.history.length ? (
        <div className="max-h-96 overflow-y-auto">
          {q.data.history.map((d) => (
            <p key={d.day}>
              {d.day} · {d.views} views · {d.plays} plays · {d.conversions}{" "}
              conversions · {Math.round(d.seconds)} engaged seconds
            </p>
          ))}
        </div>
      ) : (
        <small>No archived days yet.</small>
      )}
    </Panel>
  );
}
function Reports({ config }: { config: Config }) {
  const hash = useLocation({ select: (l) => l.hash });
  const [tab, choose] = useState(hash ? "Projects" : "Overview"),
    [env, select] = useState(config.env),
    [preset, pick] = useState("Last 30 days"),
    [custom, edit] = useState({ from: config.today, to: config.today }),
    [compare, toggle] = useState(false);
  const period = range(config.today, preset, custom);
  const valid =
    !!period.from &&
    !!period.to &&
    period.from <= period.to &&
    period.to <= config.today &&
    Date.parse(period.to) - Date.parse(period.from) <= 365 * 86400000;
  const prior = valid ? previous(period) : period;
  const q = useAnalytics<Report>(
    { op: "report", env, ...period, scope: tab.toLowerCase() },
    valid && tab !== "Management",
  );
  const earlier = useAnalytics<Report>(
    { op: "report", env, ...prior, scope: tab.toLowerCase() },
    valid && compare && tab !== "Management",
  );
  const active = useAnalytics<number>(
    { op: "active", env },
    tab === "Overview",
  );
  const data = q.data;
  const complete =
    compare &&
    data &&
    period.from >= data.available &&
    earlier.data &&
    prior.from >= earlier.data.available
      ? earlier.data
      : undefined;
  const [metric, set] = useState("visitors");
  function rows(dim: string) {
    return data?.rows.filter((r) => r.dim === dim) ?? [];
  }
  function table(dim: string, name: string, fields: string) {
    return (
      <Table
        key={env + dim}
        name={name}
        rows={rows(dim)}
        period={period}
        fields={fields}
        initial={dim === "project" ? hash.replace(/^#/, "") : ""}
        compare={complete}
      />
    );
  }
  const r = data && total(data);
  return (
    <div className="stack min-w-0">
      <Heading title="Analytics" sub={"Reporting in " + config.zone}>
        <Badge on={env === "development"}>
          {env === "development" ? "Development data" : "Production data"}
        </Badge>
        <button
          className="act"
          onClick={() => {
            void q.refetch();
            void active.refetch();
            if (compare) void earlier.refetch();
          }}
          disabled={!valid || tab === "Management"}
        >
          Refresh
        </button>
      </Heading>
      {(!config.enabled || !config.connected) && (
        <p role="status">
          Collection disabled or unavailable. Check migration 009, environment
          and server key.
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <Field
          label="Environment"
          options={["development", "production"]}
          value={env}
          on={select}
        />
        <Field label="Period" value={preset} options={periods} on={pick} />
        <Check label="Compare previous period" value={compare} on={toggle} />
        {preset === "Custom" &&
          (["from", "to"] as const).map((k) => (
            <Field
              key={k}
              label={title(k)}
              type="date"
              value={custom[k]}
              on={(v) => edit({ ...custom, [k]: v })}
            />
          ))}
      </div>
      <Tabs options={tabs} value={tab} on={choose} />
      {tab === "Management" ? (
        <Management config={config} env={env} />
      ) : !valid ? (
        <p>Select up to 366 days ending no later than today.</p>
      ) : !data || !r ? (
        <Loading query={q} />
      ) : (
        <>
          <small>
            {period.from} — {period.to}{" "}
            {compare && " / Previous " + prior.from + " — " + prior.to}{" "}
            {compare && !complete && " · Comparison unavailable or incomplete"}
          </small>
          {period.from < data.available && (
            <p>
              Partial history. Detailed tracking available from {data.available}
              . Earlier daily totals appear under Management.
            </p>
          )}
          <small>
            Operational inquiries include all saved inquiries across
            environments, regardless of consent. Other metrics use only tracked
            events in the selected environment.
          </small>
          {!data.rows.length && (
            <Panel title="No tracked visits in this period">
              <p>
                Enable collection, use a signed-out browser, allow analytics and
                visit the public pages. Refresh this report after events arrive.
              </p>
              <p>{data.inquiries} operational inquiries</p>
            </Panel>
          )}
          {tab === "Overview" && (
            <>
              <strong>
                {active.data ?? "—"} estimated active sessions in the last five
                minutes
              </strong>
              <Metrics
                r={r}
                keys={overview}
                prior={complete && total(complete)}
              />
              <Metrics r={r} keys="depth engagement engaged conversions" />
            </>
          )}
          {["Overview", "Traffic", "Conversions"].includes(tab) && (
            <>
              {tab !== "Conversions" && (
                <Field
                  label="Trend metric"
                  options={[
                    "visitors",
                    "sessions",
                    "views",
                    "plays",
                    "conversions",
                  ]}
                  value={metric}
                  on={set}
                />
              )}
              <Chart
                data={data}
                period={period}
                metric={tab === "Conversions" ? "conversions" : metric}
              />
            </>
          )}
          {tab === "Overview" && (
            <div className="grid gap-4 xl:grid-cols-2">
              {[
                ["project", "Popular projects", "details"],
                ["source", "Acquisition", "sessions"],
                ["device", "Devices", "sessions"],
                ["video", "Video engagement", "watch"],
              ].map(([dim, name, k]) => (
                <Panel key={dim} title={name!}>
                  {rows(dim!)
                    .sort((a, b) => n(b, k!) - n(a, k!))
                    .slice(0, 5)
                    .map((row) => (
                      <div key={row.label} className="spread divider">
                        <span>{label(row)}</span>
                        <strong>
                          {display(row, k!)} {title(k!)}
                        </strong>
                      </div>
                    ))}
                  {!rows(dim!).length && <p>No activity yet.</p>}
                </Panel>
              ))}
            </div>
          )}
          {tab === "Traffic" && (
            <>
              {table("source", "Sources", acquisition)}
              {table("referrer", "Referring domains", acquisition)}
              {table("campaign", "Campaigns", acquisition)}
              {table(
                "audience",
                "Visitor history",
                "visitors sessions conversions",
              )}
            </>
          )}
          {tab === "Pages" && table("page", "Pages", page)}
          {tab === "Projects" && (
            <>
              {table("project", "Projects", projects)}
              {table(
                "category",
                "Creative categories",
                "selections impressions details plays seconds conversions",
              )}
              <small>
                Project activity uses the first visible primary or associated
                category. Filter selections measure explicit choices.
              </small>
            </>
          )}
          {tab === "Videos" && (
            <>
              <Metrics
                r={r}
                keys="plays watch meanwatch completion replays previews errors viewers"
              />
              <p>
                Select a video for its coverage milestones. Hover previews do
                not count as starts.
              </p>
              {table("video", "Videos", videos)}
              {table("error", "Playback errors", "errors")}
            </>
          )}
          {tab === "Audience" &&
            [
              "country",
              "device",
              "browser",
              "os",
              "audience",
              "weekday",
              "hour",
            ].map((key) =>
              table(key, title(key), "visitors sessions views average"),
            )}
          {tab === "Conversions" && (
            <>
              <Metrics
                r={r}
                keys={conversions}
                prior={complete && total(complete)}
              />
              <div className="row">
                <Link className="act primary" to="/admin/inquiries">
                  Open inbox
                </Link>
                <button
                  className="act"
                  onClick={() =>
                    exportRows(
                      "Conversions",
                      [r],
                      conversions.split(" "),
                      period,
                    )
                  }
                >
                  Export conversions CSV
                </button>
              </div>
              <p>
                Selected journeys count ordered steps in a session. Other paths
                remain in totals. Last project interaction indicates
                association, not causation.
              </p>
              <div className="grid gap-4 lg:grid-cols-2">
                <Panel title="Portfolio journey">
                  <Bars
                    names={[
                      "Visit",
                      "Work",
                      "Project",
                      "Play",
                      "Contact",
                      "Inquiry",
                    ]}
                    values={data.funnels.work}
                  />
                </Panel>
                <Panel title="Direct contact journey">
                  <Bars
                    names={["Contact", "Form started", "Inquiry"]}
                    values={data.funnels.direct}
                  />
                </Panel>
              </div>
              {table("source", "Acquisition", acquisition)}
              {table("action", "CTA interactions", "clicks sessions")}
              {table(
                "project",
                "Project attribution",
                "conversions details clicks",
              )}
              {table(
                "category",
                "Category attribution",
                "conversions selections",
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
export function Analytics() {
  const q = useAnalytics<Config>({ op: "config" });
  return q.data ? <Reports config={q.data} /> : <Loading query={q} />;
}
