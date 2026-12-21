import { useState } from "react";
import { move } from "@/data/admin/preview";
import { usePortfolio } from "@/lib/admin/usePortfolio";
import { statuses, type Section } from "@/lib/admin/content";
import type { useDraft } from "@/lib/admin/useContent";
import { Feedback, Loading, Pages } from "./Portfolio";
import { Drop } from "./Media";
import { Field, Order } from "./UI";

export function Controls<K extends Section>({
  form,
  close,
}: {
  form: Omit<ReturnType<typeof useDraft<K>>, "fields" | "patch">;
  close?: () => void;
}) {
  return (
    <div className="stack divider">
      <Feedback error={form.error} />
      <div className="row">
        <button
          className="act primary"
          disabled={form.busy}
          onClick={async () => {
            if (await form.submit()) close?.();
          }}
        >
          {form.busy ? "Saving…" : "Save Changes"}
        </button>
        <button
          className="act"
          disabled={form.busy}
          onClick={() => {
            if (form.discard()) form.reset();
          }}
        >
          Reset
        </button>
        <button
          className="act"
          disabled={form.busy}
          onClick={() => {
            if (form.discard()) {
              form.reset();
              close?.();
            }
          }}
        >
          Cancel
        </button>
        {form.dirty && <small>Unsaved changes</small>}
      </div>
    </div>
  );
}
export function Publication({
  value,
  on,
}: {
  value: (typeof statuses)[number];
  on: (s: (typeof statuses)[number]) => void;
}) {
  return (
    <Field
      label="Publication status"
      value={value}
      options={statuses}
      on={(s) => on(s as typeof value)}
    />
  );
}
export function Entries({
  title,
  items,
  on,
  pair,
}: {
  title: string;
  items: string[];
  on: (v: string[]) => void;
  pair?: string;
}) {
  return (
    <div className="stack">
      <div className="spread">
        <h3>{title}</h3>
        <button
          className="act"
          onClick={() => on([...items, pair ? "\n" : ""])}
        >
          Add {title.toLowerCase()}
        </button>
      </div>
      {!items.length && <small>No entries yet.</small>}
      {items.map((v, i) => {
        const [a, ...rest] = v.split(/\r?\n/),
          b = rest.join(" ");
        const update = (value: string) =>
          on(items.map((x, j) => (j === i ? value : x)));
        return (
          <div className="flex items-center gap-2" key={i}>
            <div className="grid min-w-0 flex-1 gap-2">
              <Field
                label={title + " " + (i + 1) + (pair ? " · Line 1" : "")}
                value={a ?? ""}
                on={(x) => update(pair ? x + "\n" + b : x)}
              />
              {pair && (
                <Field
                  label={pair + " " + (i + 1)}
                  value={b}
                  on={(x) => update(a + "\n" + x)}
                />
              )}
            </div>
            <Order
              index={i}
              total={items.length}
              move={(d) => on(move(items, i, d))}
              remove={() => on(items.filter((_, j) => i !== j))}
            />
          </div>
        );
      })}
    </div>
  );
}
export function MediaField({
  label,
  value,
  on,
  kind = "Image",
  fallback = "",
  preview,
}: {
  label: string;
  value: string | null;
  on: (id: string | null) => void;
  kind?: "Image" | "Video" | "Both";
  fallback?: string;
  preview?: (url: string, video: boolean) => void;
}) {
  const [url, set] = useState(""),
    [page, go] = useState(1),
    [search, find] = useState("");
  const q = usePortfolio({ mode: "media", page, search });
  const files =
    q.data?.media.filter(
      (a) =>
        kind === "Both" ||
        (kind === "Video") === ["video", "preview"].includes(a.file_type),
    ) ?? [];
  return (
    <div className="stack divider">
      <label className="field">
        {label} · saved reference
        <select
          value={value ?? ""}
          onChange={(e) => on(e.target.value || null)}
        >
          <option value="">None</option>
          {value && !files.some((a) => a.id === value) && (
            <option value={value}>Current · {value}</option>
          )}
          {files.map((a) => (
            <option key={a.id} value={a.id}>
              {a.file_name}
            </option>
          ))}
        </select>
      </label>
      {!q.data || q.error ? <Loading query={q} /> : null}
      {(search || page > 1 || (q.data?.total ?? 0) > 30) && (
        <>
          <Field
            label={"Find " + label}
            value={search}
            on={(v) => {
              find(v);
              go(1);
            }}
          />
          <Pages page={page} total={q.data?.total ?? 0} size={30} on={go} />
        </>
      )}
      <Drop
        label={label + " · local preview"}
        {...(kind === "Both" ? {} : { kind })}
        value={url}
        on={(a) => {
          set(a?.url ?? "");
          preview?.(
            a?.url ?? "",
            a?.kind === "Video" || a?.kind === "Preview clip",
          );
        }}
      />
      {url && (
        <small role="status">
          Temporary preview only. This file will not be uploaded or saved.
        </small>
      )}
      {fallback && !value && !url && (
        <img
          className="max-h-36 rounded-lg object-contain"
          alt="Static website fallback"
          src={fallback}
        />
      )}
    </div>
  );
}
