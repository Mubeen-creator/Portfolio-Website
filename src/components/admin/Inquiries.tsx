import { useLocation, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Heading, Field, Panel, Badge, Modal, Tabs } from "./UI";
import { Loading, Pages } from "./Portfolio";
import {
  inbox,
  useInbox,
  useSummary,
  type Detail,
  type Entry,
} from "@/lib/inquiries/inbox";

const recipient = z.string().trim().email().max(254);
const singleLine = z
  .string()
  .regex(/^[^\p{Cc}\p{Cs}\u2028\u2029]+$/u)
  .trim()
  .min(1);

function replyLinks(
  id: string,
  email: string,
  name: string,
  projectType: string | null,
) {
  const address = recipient.safeParse(email);
  if (!address.success) return null;

  const project = singleLine.max(120).safeParse(projectType);
  const first = singleLine.max(100).safeParse(name).data?.split(/\s+/)[0];
  const greeting = first && /\p{L}/u.test(first) ? first : "there";
  const subject = encodeURIComponent(
    project.success
      ? `Re: ${project.data} — Project Inquiry`
      : "Re: Project Inquiry",
  );
  const body = encodeURIComponent(`Hi ${greeting},\r\n\r\n`);
  const to = encodeURIComponent(address.data);
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`,
    search:
      "https://mail.google.com/mail/#search/" +
      encodeURIComponent(
        `{subject:"INQ-${id.slice(0, 8).toUpperCase()}" "${id}"}`,
      ),
  };
}

const filters = {
  folder: "all",
  search: "",
  type: "",
  budget: "",
  sort: "newest",
  day: "",
  page: 1,
};
const message = (e: unknown) =>
  e instanceof Error ? e.message : "Please try again.";
export function Inquiries() {
  const [f, set] = useState(filters),
    [selected, open] = useState("");
  const summary = useSummary(),
    q = useInbox<{
      items: Entry[];
      total: number;
      types: string[];
      budgets: string[];
    }>({ op: "list", ...f });
  const hash = useLocation({ select: (l) => l.hash }),
    navigate = useNavigate();
  useEffect(() => {
    if (hash) open(hash.replace(/^#/, ""));
  }, [hash]);
  function update(change: Partial<typeof filters>) {
    set({ ...f, page: 1, ...change });
  }
  return (
    <div className="stack">
      <Heading
        title="Inquiries"
        sub={
          summary.data
            ? summary.data.total + " total / " + summary.data.unread + " unread"
            : "Client messages"
        }
      >
        <button
          className="act"
          onClick={() => {
            void q.refetch();
            void summary.refetch();
          }}
        >
          Refresh
        </button>
      </Heading>
      <Panel title="Inbox">
        <Tabs
          value={
            f.folder === "all"
              ? "All Inquiries"
              : f.folder[0]!.toUpperCase() + f.folder.slice(1)
          }
          on={(v) => update({ folder: v.toLowerCase().split(" ")[0]! })}
          options={[
            "All Inquiries",
            "Unread",
            "Read",
            "Starred",
            "Replied",
            "Archived",
          ]}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <Field
            label="Search inquiries"
            placeholder="Name, email, company or details"
            value={f.search}
            on={(search) => update({ search })}
          />
          <Field
            label="Project type"
            options={["All types", ...(q.data?.types ?? [])]}
            value={f.type || "All types"}
            on={(v) => update({ type: v === "All types" ? "" : v })}
          />
          <Field
            label="Budget"
            options={["All budgets", ...(q.data?.budgets ?? [])]}
            value={f.budget || "All budgets"}
            on={(v) => update({ budget: v === "All budgets" ? "" : v })}
          />
          <Field
            label="Submitted on (Karachi)"
            type="date"
            value={f.day}
            on={(day) => update({ day })}
          />
          <Field
            label="Sort"
            options={["newest", "oldest"]}
            value={f.sort}
            on={(sort) => update({ sort })}
          />
          <button className="act self-end" onClick={() => set(filters)}>
            Clear filters
          </button>
        </div>
        {!q.data ? (
          <Loading query={q} />
        ) : (
          <>
            <small>{q.data.total} matching inquiries</small>
            {q.data.items.map((m) => (
              <button
                key={m.id}
                className="spread divider w-full text-left"
                onClick={() => open(m.id)}
              >
                <span className="min-w-0 break-words">
                  <strong>
                    {m.starred ? "★ " : ""}
                    {m.name}
                  </strong>
                  <small className="block break-all">{m.email}</small>
                  {m.company} {m.project_type}
                </span>
                <span>
                  <Badge on={m.status === "unread"}>{m.status}</Badge>
                  <small className="block">
                    {new Date(m.submitted_at).toLocaleString()}
                  </small>
                </span>
              </button>
            ))}
            {!q.data.items.length && <p>No inquiries match this view.</p>}
            <Pages
              page={f.page}
              total={q.data.total}
              size={10}
              on={(page) => update({ page })}
            />
          </>
        )}
      </Panel>
      {selected && (
        <Inquiry
          key={selected}
          id={selected}
          close={() => {
            open("");
            if (hash)
              void navigate({
                to: "/admin/inquiries",
                hash: "",
                replace: true,
              });
          }}
        />
      )}
    </div>
  );
}
function Inquiry({ id, close }: { id: string; close: () => void }) {
  const q = useInbox<Detail>({ op: "detail", id }),
    m = q.data,
    cache = useQueryClient();
  const [notes, edit] = useState<string>(),
    [busy, wait] = useState(false),
    [feedback, set] = useState("");
  const links = m && replyLinks(m.id, m.email, m.name, m.project_type);
  async function act(op: string, channel?: string) {
    if (!m || busy) return;
    if (
      op === "delete" &&
      !confirm("Permanently delete this inquiry, its notes and email history?")
    )
      return;
    wait(true);
    set("");
    try {
      await inbox(
        op === "retry"
          ? { op, id, channel }
          : {
              op,
              id,
              expected: m.updated_at,
              ...(op === "delete"
                ? { confirmed: true }
                : op === "notes"
                  ? { notes }
                  : {}),
            },
      );
      if (op === "delete") close();
      else {
        if (op === "notes") edit(undefined);
        set(op === "retry" ? "Accepted by email provider." : "Saved.");
      }
    } catch (e) {
      set(message(e));
    } finally {
      await cache.invalidateQueries({ queryKey: ["inquiries"] });
      wait(false);
    }
  }
  return (
    <Modal title="Inquiry details" close={close} drawer>
      {!m ? (
        <Loading query={q} />
      ) : (
        <div className="stack break-words">
          <h2>{m.name}</h2>
          <p className="break-all">{m.email}</p>
          <p>
            {m.company || "No company provided"} /{" "}
            {m.project_type || "Project type open"} /{" "}
            {m.budget || "Budget open"}
          </p>
          <p>
            {new Date(m.submitted_at).toLocaleString()} / {m.status}
          </p>
          <p className="whitespace-pre-wrap">{m.project_details}</p>
          <div className="row">
            {links ? (
              <>
                <a
                  className="act primary"
                  href={links.search}
                  title="Search Gmail for the original inquiry notification"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Gmail
                </a>
                <a
                  className="act"
                  href={links.gmail}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Compose Email
                </a>
              </>
            ) : (
              <span>Check the email address before replying.</span>
            )}
            <button
              className="act"
              onClick={() =>
                navigator.clipboard.writeText(m.email).then(
                  () => set("Email copied."),
                  () => set("Clipboard unavailable."),
                )
              }
            >
              Copy Email
            </button>
          </div>
          <fieldset disabled={busy} className="stack min-w-0">
            <div className="row">
              {(m.status === "archived"
                ? ["restore", "star"]
                : ["read", "unread", "replied", "star", "archived"]
              )
                .filter((v) => v !== m.status)
                .map((v) => (
                  <button className="act" key={v} onClick={() => void act(v)}>
                    {v === "star"
                      ? m.starred
                        ? "Unstar"
                        : "Star"
                      : v === "restore"
                        ? "Restore"
                        : v === "archived"
                          ? "Archive"
                          : "Mark as " + v}
                  </button>
                ))}
            </div>
            <Field
              label="Private notes"
              type="area"
              value={notes ?? m.internal_notes}
              on={edit}
            />
            <button
              className="act"
              disabled={notes === undefined}
              onClick={() => void act("notes")}
            >
              Save notes
            </button>
            <h3>Email activity</h3>
            {!m.mail.length && <p>No email history.</p>}
            {m.mail.map((job) => (
              <div key={job.channel}>
                <strong>
                  {job.channel === "admin"
                    ? "Administrator notification"
                    : "Client confirmation"}
                </strong>
                <p>
                  {job.state === "accepted"
                    ? "Accepted by provider"
                    : job.state}{" "}
                  {job.reason}
                </p>
                {["failed", "pending"].includes(job.state) &&
                  (job.attempts >= 6 ||
                  (job.started &&
                    Date.parse(job.started) < Date.now() - 23 * 3600000) ? (
                    <p>
                      Retry window closed. Check Resend before following up.
                    </p>
                  ) : (
                    <button
                      className="act"
                      onClick={() => void act("retry", job.channel)}
                    >
                      Retry {job.channel} email
                    </button>
                  ))}
              </div>
            ))}
            <button className="act danger" onClick={() => void act("delete")}>
              Delete inquiry
            </button>
          </fieldset>
          <p role="status">{feedback}</p>
        </div>
      )}
    </Modal>
  );
}
type Settings = {
  ready: boolean;
  database: boolean;
  connected: boolean;
  turnstile: boolean;
  resend: boolean;
  admin: boolean;
  client: boolean;
  testing: boolean;
  problem: string;
};
export function Notifications() {
  const q = useInbox<Settings>({ op: "settings" }),
    s = q.data;
  const [feedback, set] = useState(""),
    [busy, wait] = useState(false);
  async function test() {
    if (!confirm("Send one test email to the configured administrator?"))
      return;
    wait(true);
    try {
      await inbox({ op: "test" });
      set("Test accepted by Resend. Check your inbox.");
    } catch (e) {
      set(message(e));
    } finally {
      wait(false);
    }
  }
  if (!s) return <Loading query={q} />;
  return (
    <div className="stack">
      <strong>Contact form {s.ready ? "configured" : "unavailable"}</strong>
      {!s.database ? (
        <p>Check migration 008 and database access.</p>
      ) : (
        !s.connected && <p>Check INQUIRY_SERVER_KEY.</p>
      )}
      <p>
        Turnstile {s.turnstile ? "configured" : "missing or unsafe"} /{" "}
        {s.testing ? "Test keys detected" : "Standard mode"}
      </p>
      <p>
        Resend {s.resend ? "key present" : "key missing"} / Sender verification
        unknown
      </p>
      <p>Administrator notifications {s.admin ? "enabled" : "disabled"}</p>
      <p>Client confirmations {s.client ? "enabled" : "disabled"}</p>
      {s.problem && <p>{s.problem}</p>}
      <button className="act" disabled={busy} onClick={() => void test()}>
        Test Notification Email
      </button>
      <p role="status">{feedback}</p>
    </div>
  );
}
