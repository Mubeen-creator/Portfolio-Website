import { Featured } from "./Categories";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useStudio, move, uid, type Studio } from "@/data/admin/preview";
import { Drop } from "./Media";
import { Storage } from "./Dashboard";
import { Field, Check, Badge, Heading, Panel, Modal, Order, Tabs } from "./UI";

export { Categories } from "./Categories";
function Fields({ names }: { names: string[] }) {
  const { data, set } = useStudio();
  return (
    <>
      {names.map((name) => {
        const value = data.fields[name] ?? "";
        const on = (v: string) =>
          set((d) => ({ ...d, fields: { ...d.fields, [name]: v } }));
        if (
          [
            "Hero media",
            "Showreel",
            "Profile photograph",
            "Profile image",
            "Social sharing image",
            "Logo",
            "Favicon",
          ].includes(name)
        )
          return (
            <Drop
              key={name}
              label={name}
              value={value}
              kind={name === "Showreel" ? "Video" : "Image"}
              on={(a) => on(a?.url ?? "")}
            />
          );
        if (name === "Theme preference")
          return (
            <Field
              key={name}
              label={name}
              value={value}
              options={["Dark", "Light", "System"]}
              on={on}
            />
          );
        const type =
          name === "Accent color"
            ? "color"
            : name === "Years of experience"
              ? "number"
              : /biography|metadata|description|social links|workflow|paragraph|marquee/i.test(
                    name,
                  )
                ? "area"
                : "text";
        return (
          <Field key={name} label={name} value={value} type={type} on={on} />
        );
      })}
    </>
  );
}
function Entries({
  field,
  title,
}: {
  field: "phrases" | "tools" | "experience";
  title: string;
}) {
  const { data, set } = useStudio();
  const list = data[field];
  const update = (items: string[]) => set((d) => ({ ...d, [field]: items }));
  return (
    <Panel
      title={title}
      action={
        <button className="act" onClick={() => update([...list, ""])}>
          <Plus size={16} />
          Add
        </button>
      }
    >
      {list.map((value, i) => (
        <div key={i} className="flex min-w-0 flex-wrap items-center gap-2">
          <div className="min-w-[120px] flex-1">
            <input
              aria-label={title + " " + (i + 1)}
              value={value}
              onChange={(e) =>
                update(list.map((x, j) => (j === i ? e.target.value : x)))
              }
            />
          </div>
          <Order
            index={i}
            total={list.length}
            move={(delta) => update(move(list, i, delta))}
            remove={() => update(list.filter((_, j) => i !== j))}
          />
        </div>
      ))}
    </Panel>
  );
}
function ContentHeading({ title }: { title: string }) {
  return (
    <Heading
      title={title}
      sub="Edits apply immediately to this temporary preview. The public site stays unchanged."
    />
  );
}
export function Homepage() {
  const { data, set } = useStudio();
  const [index, select] = useState(0);
  const f = data.fields;
  return (
    <>
      <Heading
        title="Homepage"
        sub="Featured projects save to Supabase. Other edits apply only to this temporary preview."
      />
      <div className="split">
        <div className="stack">
          <Panel title="Hero">
            <Fields
              names={[
                "Professional title",
                "Main headline",
                "Supporting paragraph",
                "Primary CTA",
                "Secondary CTA",
                "Hero media",
                "Showreel",
              ]}
            />
          </Panel>
          <Entries title="Typewriter phrases" field="phrases" />
          <Panel title="Page content">
            <Fields
              names={[
                "Specialization marquee",
                "Closing CTA",
                "Availability status",
              ]}
            />
            <Check
              label="Show availability indicator"
              value={data.availability}
              on={(availability) => set({ ...data, availability })}
            />
          </Panel>
          <Featured />
        </div>
        <div className="xl:sticky xl:top-20">
          <Panel title="Homepage preview">
            {data.availability && (
              <div className="green">● {f["Availability status"]}</div>
            )}
            <small>{f["Professional title"]}</small>
            <div className="break-words font-display text-3xl font-bold leading-tight">
              {f["Main headline"]}
              <div className="green">
                {data.phrases[index] ?? data.phrases[0]}
              </div>
            </div>
            {data.phrases.length > 1 && (
              <button
                className="act"
                onClick={() => select((index + 1) % data.phrases.length)}
              >
                Next phrase
              </button>
            )}
            <p>{f["Supporting paragraph"]}</p>
            <div className="row">
              <Badge on>{f["Primary CTA"]}</Badge>
              <Badge>{f["Secondary CTA"]}</Badge>
            </div>
            {f["Showreel"] ? (
              <video className="max-h-52" src={f["Showreel"]} controls />
            ) : (
              f["Hero media"] && (
                <img
                  src={f["Hero media"]}
                  alt="Hero preview"
                  className="h-40 rounded-lg object-cover"
                />
              )
            )}
            <small>
              <Featured countOnly />
            </small>
            <strong>{f["Closing CTA"]}</strong>
          </Panel>
        </div>
      </div>
    </>
  );
}

type Service = Studio["services"][number];
export function Services() {
  const { data, set } = useStudio();
  const [s, edit] = useState<Service | null>(null);
  return (
    <>
      <ContentHeading title="Services" />
      <div>
        <button
          className="act primary"
          onClick={() =>
            edit({
              id: "",
              title: "",
              capabilities: "",
              description: "",
              image: "",
              visible: true,
              order: data.services.length + 1,
              categories: [],
            })
          }
        >
          Add service
        </button>
      </div>
      {[...data.services]
        .sort((a, b) => a.order - b.order)
        .map((item) => (
          <Panel key={item.id}>
            <div className="spread">
              <div className="flex min-w-0 basis-full items-center gap-4 sm:flex-1">
                {item.image && (
                  <img
                    alt=""
                    className="size-16 shrink-0 rounded-lg object-cover"
                    src={item.image}
                  />
                )}
                <div>
                  <h2>
                    {item.order}. {item.title}
                  </h2>
                  <p className="line-clamp-2">{item.description}</p>
                </div>
              </div>
              <Badge on={item.visible}>
                {item.visible ? "Visible" : "Hidden"}
              </Badge>
              <button className="act" onClick={() => edit(item)}>
                Edit
              </button>
            </div>
          </Panel>
        ))}
      {s && (
        <Modal
          title={s.id ? "Edit service" : "Add service"}
          close={() => edit(null)}
        >
          <div className="stack">
            <Field
              label="Title"
              value={s.title}
              on={(title) => edit({ ...s, title })}
            />
            <Field
              label="Description"
              type="area"
              value={s.description}
              on={(description) => edit({ ...s, description })}
            />
            <Field
              label="Capabilities · one per line"
              type="area"
              value={s.capabilities}
              on={(capabilities) => edit({ ...s, capabilities })}
            />
            <Drop
              label="Supporting image"
              kind="Image"
              value={s.image}
              on={(a) => edit({ ...s, image: a?.url ?? "" })}
            />
            <h3>Portfolio categories</h3>
            <div className="row">
              {data.demoCategories.map((c) => (
                <Check
                  key={c.id}
                  label={c.name}
                  value={s.categories.includes(c.id)}
                  on={(v) =>
                    edit({
                      ...s,
                      categories: v
                        ? [...s.categories, c.id]
                        : s.categories.filter((x) => x !== c.id),
                    })
                  }
                />
              ))}
            </div>
            <Field
              type="number"
              label="Display order"
              value={s.order}
              on={(order) => edit({ ...s, order: Number(order) })}
            />
            <Check
              label="Visible"
              value={s.visible}
              on={(visible) => edit({ ...s, visible })}
            />
            <button
              disabled={!s.title.trim()}
              className="act primary"
              onClick={() => {
                set({
                  ...data,
                  services: s.id
                    ? data.services.map((x) => (x.id === s.id ? s : x))
                    : [...data.services, { ...s, id: uid() }],
                });
                edit(null);
              }}
            >
              Save service
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
export function About() {
  const { data, set } = useStudio();
  return (
    <>
      <ContentHeading title="About Me" />
      <div className="split">
        <div className="stack">
          <Panel title="Profile">
            <Fields
              names={[
                "Full name",
                "Professional title",
                "Profile photograph",
                "Personal biography",
                "Years of experience",
                "Companies",
                "Creative workflow",
                "Availability status",
              ]}
            />
          </Panel>
          <Entries title="Professional experience" field="experience" />
        </div>
        <div className="stack">
          <Entries title="AI toolkit" field="tools" />
          <Panel title="Software logos">
            <Drop
              multiple
              kind="Image"
              label="Software logos"
              on={(a) => {
                if (a)
                  set((d) => ({
                    ...d,
                    fields: { ...d.fields, ["Software logo " + a.name]: a.url },
                  }));
              }}
            />
            {Object.entries(data.fields)
              .filter(([k, v]) => k.startsWith("Software logo ") && v)
              .map(([k, v]) => (
                <div key={k} className="row">
                  <img alt={k} src={v} className="size-10 object-contain" />
                  <small>{k.slice(14)}</small>
                  <button
                    className="act"
                    onClick={() =>
                      set({ ...data, fields: { ...data.fields, [k]: "" } })
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}
          </Panel>
        </div>
      </div>
    </>
  );
}
const tabs: Record<string, string[]> = {
  General: [
    "Website name",
    "Brand name",
    "Professional title",
    "Availability status",
  ],
  Contact: ["Professional email", "LinkedIn URL", "Other social links"],
  Appearance: ["Logo", "Favicon", "Accent color", "Theme preference"],
  SEO: [
    "Website title",
    "Meta description",
    "Social sharing image",
    ...["Home", "Work", "About", "Services", "Contact"].map(
      (page) => page + " metadata",
    ),
  ],
  Account: ["Admin display name", "Profile image"],
  Storage: [],
};
export function Settings() {
  const [tab, choose] = useState("General");
  return (
    <>
      <ContentHeading title="Settings" />
      <Tabs options={Object.keys(tabs)} value={tab} on={choose} />
      <div className="stack max-w-3xl">
        <Panel title={tab}>
          <Fields names={tabs[tab] ?? []} />
          {tab === "Account" && (
            <p>
              Use the login screen for administrator password recovery.
              Two-factor authentication is not connected.
            </p>
          )}
          {tab === "Storage" && (
            <p>
              Storage provider configuration will be available with backend
              storage.
            </p>
          )}
        </Panel>
        {tab === "Storage" && <Storage />}
      </div>
    </>
  );
}
