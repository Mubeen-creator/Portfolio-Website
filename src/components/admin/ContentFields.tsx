import { move } from "@/data/admin/preview";
import { statuses, type Section } from "@/lib/admin/content";
import type { useDraft } from "@/lib/admin/useContent";
import { Feedback } from "./Portfolio";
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
export { MediaField } from "./Media";
