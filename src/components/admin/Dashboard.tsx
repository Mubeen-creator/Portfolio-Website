import { Loading } from "./Portfolio";
import { usePortfolio } from "@/lib/admin/usePortfolio";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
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
  HardDrive,
} from "lucide-react";
import { useStudio, traffic, unread } from "@/data/admin/preview";
import { ProjectTable } from "./Projects";
import { Panel, Badge, Heading, Field } from "./UI";

export function Storage() {
  return (
    <Panel title="Storage overview" action={<HardDrive size={18} />}>
      <div className="spread">
        <strong>6.4 GB of 10 GB</strong>
        <Badge>Sample</Badge>
      </div>
      <div className="flex h-2 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="w-[52%] bg-[var(--highlight)]" />
        <div className="w-[12%] bg-[var(--sub)]" />
      </div>
      {[
        ["Videos", "5.2 GB"],
        ["Images", "1.2 GB"],
        ["Available", "3.6 GB"],
      ].map(([label, value]) => (
        <div className="spread" key={label}>
          <p>{label}</p>
          <strong>{value}</strong>
        </div>
      ))}
    </Panel>
  );
}

function Stats({
  counts,
  analytics = false,
}: {
  counts: number[];
  analytics?: boolean;
}) {
  const labels = analytics
    ? [
        "Website visitors",
        "Portfolio views",
        "Video plays",
        "Contact submissions",
      ]
    : [
        "Total Projects",
        "Published Projects",
        "Draft Projects",
        "Hidden Projects",
        "Archived Projects",
        "Featured Projects",
        "Total Categories",
        "New Inquiries (sample)",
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
              {analytics
                ? "Sample period total"
                : [
                    "All portfolio records",
                    "Published records",
                    "Work in progress",
                    "Hidden records",
                    "Archived records",
                    "Marked featured",
                    "All categories",
                    "Unread · Sample inbox",
                  ][i]}
            </small>
          </div>
        ))}
    </div>
  );
}
export function Dashboard() {
  const { data } = useStudio();
  const { messages } = data;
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
            messages.filter(unread).length,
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
      <div className="split">
        <Panel title="Recent inquiries" action={<Badge>Sample inbox</Badge>}>
          {messages
            .filter((m) => !m.archived)
            .slice(0, 3)
            .map((m) => (
              <Link key={m.id} to="/admin/inquiries" className="spread divider">
                <div>
                  <strong>{m.name}</strong>
                  <p>
                    {m.company} · {m.projectType}
                  </p>
                </div>
                <div className="row">
                  <small>{m.date}</small>
                  <Badge on={!m.read}>{m.read ? "Read" : "Unread"}</Badge>
                </div>
              </Link>
            ))}
          {!messages.some((m) => !m.archived) && <p>No active inquiries.</p>}
        </Panel>
        <Storage />
      </div>
    </>
  );
}

function Breakdown({
  title,
  items,
}: {
  title: string;
  items: [string, number][];
}) {
  return (
    <Panel title={title}>
      {items.map(([k, v]) => (
        <div key={k}>
          <div className="spread">
            <span>{k}</span>
            <small>{v}%</small>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-[var(--line)]">
            <div
              className="h-full rounded-full bg-[var(--highlight)]"
              style={{ width: v + "%" }}
            />
          </div>
        </div>
      ))}
    </Panel>
  );
}
export function Analytics() {
  const { data } = useStudio();
  const [range, choose] = useState("30 days");
  const rows = traffic.slice(-parseInt(range));
  const totals = (["visitors", "views", "plays", "submissions"] as const).map(
    (k) => rows.reduce((n, r) => n + r[k], 0),
  );
  return (
    <>
      <Heading
        title="Analytics"
        sub="Demonstration data only · No visitor tracking is active."
      >
        <Field
          label="Date range"
          value={range}
          on={choose}
          options={["7 days", "30 days", "90 days"]}
        />
      </Heading>
      <Stats analytics counts={totals} />
      <Panel title="Visitors by day" action={<Badge>Sample</Badge>}>
        <div className="h-64 min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={rows}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: "var(--sub)" }}
              />
              <YAxis width={35} tick={{ fontSize: 12, fill: "var(--sub)" }} />
              <Tooltip
                contentStyle={{ background: "var(--surface)", border: "none" }}
              />
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="var(--highlight)"
                fill="var(--highlight)"
                fillOpacity={0.09}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel title="Most viewed projects">
          {data.demoProjects.slice(0, 4).map((p, i) => (
            <div className="spread" key={p.id}>
              <span>{p.title}</span>
              <small>{Math.round(totals[1]! * (0.3 - i * 0.065))} views</small>
            </div>
          ))}
        </Panel>
        <Breakdown
          title="Traffic sources"
          items={[
            ["Direct", 46],
            ["Social", 32],
            ["Search", 22],
          ]}
        />
        <Breakdown
          title="Device breakdown"
          items={[
            ["Mobile", 54],
            ["Desktop", 42],
            ["Tablet", 4],
          ]}
        />
      </div>
    </>
  );
}
