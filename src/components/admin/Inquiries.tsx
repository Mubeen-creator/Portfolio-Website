import { useState } from "react";
import { Star } from "lucide-react";
import { useStudio, type Message, unread } from "@/data/admin/preview";
import { Heading, Field, Panel, Badge, Confirm } from "./UI";
export function Inquiries() {
  const { data, set, notify } = useStudio();
  const [folder, choose] = useState("All Inquiries"),
    [selected, select] = useState(""),
    [remove, ask] = useState(false),
    [reply, open] = useState(false);
  const folders: Record<string, (m: Message) => boolean> = {
    "All Inquiries": (m) => !m.archived,
    Unread: unread,
    Starred: (m) => m.star && !m.archived,
    Replied: (m) => m.replied && !m.archived,
    Archived: (m) => m.archived,
  };
  const items = data.messages.filter(folders[folder]!);
  const m = items.find((x) => x.id === selected) ?? items[0];
  function patch(values: Partial<Message>) {
    set((d) => ({
      ...d,
      messages: d.messages.map((x) =>
        x.id === m?.id ? { ...x, ...values } : x,
      ),
    }));
  }
  return (
    <>
      <Heading
        title="Inquiries"
        sub="Sample inbox · No messages are sent or received."
      />
      <div className="grid items-start gap-4 xl:grid-cols-[165px_minmax(265px,1fr)_minmax(340px,1.35fr)]">
        <nav className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-1">
          {Object.entries(folders).map(([name, fn]) => (
            <button
              className={"navitem " + (folder === name ? "active" : "")}
              key={name}
              onClick={() => {
                choose(name);
                select("");
                open(false);
              }}
            >
              {name}
              <small className="ml-auto">
                {data.messages.filter(fn).length}
              </small>
            </button>
          ))}
        </nav>
        <div className="stack">
          {items.length === 0 && <Panel>This folder is empty.</Panel>}
          {items.map((x) => (
            <button
              key={x.id}
              className="panel text-left"
              style={x.id === m?.id ? { background: "var(--tint)" } : {}}
              onClick={() => {
                select(x.id);
                open(false);
              }}
            >
              <div className="spread">
                <strong>{x.name}</strong>
                <Badge on={!x.read}>
                  {x.replied ? "Replied" : x.read ? "Read" : "Unread"}
                </Badge>
              </div>
              <p>
                {x.email} · {x.company}
              </p>
              <div className="row my-2">
                {x.star && <Star size={14} className="green" />}
                {x.projectType} · {x.budget}
              </div>
              <p className="line-clamp-2">{x.details}</p>
              <small>{x.date}</small>
            </button>
          ))}
        </div>
        {m && (
          <Panel
            title={m.projectType}
            action={
              <button
                aria-label={m.star ? "Unstar" : "Star"}
                className="ico"
                onClick={() => patch({ star: !m.star })}
              >
                <Star size={19} fill={m.star ? "var(--highlight)" : "none"} />
              </button>
            }
          >
            <div>
              <strong>
                {m.name} · {m.company}
              </strong>
              <p>{m.email}</p>
              <small>
                {m.date} · {m.budget}
              </small>
            </div>
            <div className="divider">{m.details}</div>
            <div className="row">
              <button className="act" onClick={() => patch({ read: !m.read })}>
                {m.read ? "Mark unread" : "Mark as Read"}
              </button>
              <button className="act primary" onClick={() => open(!reply)}>
                Reply
              </button>
              <button
                className="act"
                onClick={() => patch({ archived: !m.archived })}
              >
                {m.archived ? "Restore" : "Archive"}
              </button>
              <button className="act danger" onClick={() => ask(true)}>
                Delete
              </button>
            </div>
            {reply && (
              <>
                <Field
                  type="area"
                  label="Reply draft · Local only"
                  value={m.reply}
                  on={(reply) => patch({ reply })}
                />
                <button
                  className="act"
                  onClick={() => {
                    patch({ replied: true, read: true });
                    open(false);
                    notify("Marked replied in preview. No email sent.");
                  }}
                >
                  Mark replied without sending
                </button>
              </>
            )}
            <Field
              label="Internal notes"
              value={m.notes}
              type="area"
              on={(notes) => patch({ notes })}
            />
            <small>Changes stay in memory until the preview resets.</small>
            {remove && (
              <Confirm
                label="Delete this sample inquiry"
                close={() => ask(false)}
                run={() =>
                  set((d) => ({
                    ...d,
                    messages: d.messages.filter((x) => x.id !== m.id),
                  }))
                }
              />
            )}
          </Panel>
        )}
      </div>
    </>
  );
}
