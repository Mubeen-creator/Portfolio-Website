import {
  useAnalytics,
  type Config,
  type Report,
  range,
  total,
  display,
  n,
  label,
} from "@/lib/analytics/reports";
import { useSummary } from "@/lib/inquiries/inbox";
import { Storage } from "./Media";
import { Loading } from "./Portfolio";
import { usePortfolio } from "@/lib/admin/usePortfolio";
import { Link } from "@tanstack/react-router";
import {
  FolderOpen,
  Globe,
  FilePenLine,
  Mail,
  Plus,
  Upload,
  PanelsTopLeft,
  Inbox,
  ArrowUpRight,
} from "lucide-react";

import { ProjectTable } from "./Projects";
import { Panel, Badge, Heading, Field } from "./UI";

function Stats({ counts }: { counts: number[] }) {
  const labels = [
    "Total Projects",
    "Published Projects",
    "Draft Projects",
    "Hidden Projects",
    "Archived Projects",
    "Featured Projects",
    "Total Categories",
    "Unread Inquiries",
  ];
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5">
      {[
        FolderOpen,
        Globe,
        FilePenLine,
        Mail,
        FolderOpen,
        Globe,
        FolderOpen,
        Mail,
      ]
        .slice(0, counts.length)
        .map((Icon, i) => (
          <div
            className="panel flex min-h-36 flex-col justify-between gap-2"
            key={i}
          >
            <div className="spread">
              <span className="font-medium">{labels[i]}</span>
              <Icon className={i === 3 ? "green" : "muted"} size={18} />
            </div>
            <strong className="font-display text-[34px] tracking-tight">
              {counts[i]?.toLocaleString("en-US")}
            </strong>
            <small>
              {
                [
                  "All portfolio records",
                  "Published records",
                  "Work in progress",
                  "Hidden records",
                  "Archived records",
                  "Marked featured",
                  "All categories",
                  "Awaiting review",
                ][i]
              }
            </small>
          </div>
        ))}
    </div>
  );
}
export function Dashboard() {
  const summary = useSummary(),
    info = summary.data;
  const query = usePortfolio({ mode: "dashboard" }),
    stats = query.data?.stats;
  return (
    <>
      <Heading
        title="Welcome back, Mubeen."
        sub="Here's what's happening with your portfolio."
      />
      {stats && !query.error ? (
        <Stats
          counts={[
            stats.total,
            stats.published,
            stats.draft,
            stats.hidden,
            stats.archived,
            stats.featured,
            stats.categories,
            ...(info ? [info.unread] : []),
          ]}
        />
      ) : (
        <Loading query={query} />
      )}
      <div className="row">
        {(
          [
            ["Add New Project", "/admin/projects/new", Plus],
            ["Upload Media", "/admin/media", Upload],
            ["Manage Homepage", "/admin/homepage", PanelsTopLeft],
            ["View Inquiries", "/admin/inquiries", Inbox],
          ] as const
        ).map(([name, to, Icon], i) => (
          <Link key={to} to={to} className={i ? "act" : "act primary"}>
            <Icon size={16} />
            {name}
          </Link>
        ))}
      </div>
      <Panel
        title="Recent projects"
        action={
          <Link className="row green" to="/admin/projects">
            All projects <ArrowUpRight size={15} />
          </Link>
        }
      >
        {query.data && !query.error && (
          <ProjectTable compact items={query.data.items} />
        )}
      </Panel>
      <Snapshot />
      <div className="split">
        <Panel
          title="Recent inquiries"
          action={
            <Link to="/admin/inquiries" className="green">
              View inbox
            </Link>
          }
        >
          {!info ? (
            <Loading query={summary} />
          ) : (
            <>
              <p>
                {info.total} total / {info.unread} unread / {info.today} today /{" "}
                {info.month} this month / {info.replied} replied
              </p>
              {info.recent.map((m) => (
                <Link
                  key={m.id}
                  hash={m.id}
                  to="/admin/inquiries"
                  className="spread divider"
                >
                  <div className="break-words">
                    <strong>{m.name}</strong>
                    <p>
                      {m.company} {m.project_type}
                    </p>
                  </div>
                  <small>{new Date(m.submitted_at).toLocaleDateString()}</small>
                  <Badge on={m.status === "unread"}>{m.status}</Badge>
                </Link>
              ))}
              {!info.recent.length && <p>No inquiries yet.</p>}
            </>
          )}
        </Panel>
        <Storage />
      </div>
    </>
  );
}

function Snapshot() {
  const c = useAnalytics<Config>({ op: "config" }).data;
  const q = useAnalytics<Report>(
    {
      op: "report",
      env: c?.env ?? "development",
      scope: "summary",
      ...(c ? range(c.today, "Last 7 days", { from: "", to: "" }) : {}),
    },
    !!c,
  );
  const r = q.data && total(q.data);
  return (
    <Panel
      title="Last seven days"
      action={
        <Link to="/admin/analytics" className="green">
          Analytics
        </Link>
      }
    >
      {c && r && q.data ? (
        <>
          <small>
            {c.env} / Operational inquiries include all environments
          </small>
          <p>
            {display(r, "visitors")} estimated visitors / {r["views"] ?? 0}{" "}
            views / {r["details"] ?? 0} project views / {r["plays"] ?? 0} plays
            / {q.data.inquiries} inquiries / {display(r, "rate")} session
            conversion
          </p>
          {q.data.rows
            .filter((v) => v.dim === "project")
            .sort((a, b) => n(b, "details") - n(a, "details"))
            .slice(0, 3)
            .map((v) => (
              <div key={v.label} className="spread">
                <span>{label(v)}</span>
                <strong>{display(v, "details")} detail views</strong>
              </div>
            ))}
        </>
      ) : (
        <p>Analytics unavailable or loading.</p>
      )}
    </Panel>
  );
}
