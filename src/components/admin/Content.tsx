import { Notifications } from "./Inquiries";
import { useState } from "react";
import { TypewriterHeadline } from "@/components/home/TypewriterHeadline";
import { pages, type Values } from "@/lib/admin/content";
import { useContent, useDraft } from "@/lib/admin/useContent";
import { Featured } from "./Categories";
import { Experience, Tools } from "./Collections";
import { Controls, Entries, MediaField, Publication } from "./ContentFields";
import { Loading } from "./Portfolio";
import { Storage } from "./Media";
import { Panel, Field, Heading, Check, Tabs, Badge } from "./UI";
export { Categories } from "./Categories";
export { Services } from "./Collections";

const identity = {
  full_name: null,
  professional_title: null,
  availability: null,
};
function Identity({
  f,
  on,
}: {
  f: IdentityValues;
  on: (v: Partial<IdentityValues>) => void;
}) {
  return (
    <>
      <Field
        label="Full name"
        value={f.full_name ?? ""}
        on={(full_name) => on({ full_name })}
      />
      <Field
        label="Professional title"
        value={f.professional_title ?? ""}
        on={(professional_title) => on({ professional_title })}
      />
      <Field
        label="Availability"
        value={f.availability ?? ""}
        on={(availability) => on({ availability })}
      />
    </>
  );
}
type IdentityValues = Pick<Values["about"], keyof typeof identity>;
function Empty() {
  return (
    <p>
      No configuration yet. Save this form to create one, or run the optional
      content import first.
    </p>
  );
}
export function Homepage() {
  const q = useContent("homepage");
  const form = useDraft("homepage", q.data?.[0], {
    professional_title: null,
    headline: null,
    phrases: [],
    supporting_text: null,
    primary_cta: null,
    secondary_cta: null,
    hero_media_id: null,
    showreel_id: null,
    marquee: [],
    closing_cta: null,
    availability_label: null,
    show_availability: false,
    status: "draft",
  });
  const { fields: f, patch: set } = form;
  const [hero, previewHero] = useState<{
      url: string;
      video: boolean;
      revision: number;
    }>(),
    [reel, previewReel] = useState<{
      url: string;
      video: boolean;
      revision: number;
    }>();
  const selected = [reel, hero].find(
    (x) => x?.url && x.revision === form.revision,
  );
  if (!q.data) return <Loading query={q} />;
  const phrases = f.phrases
    .map((v) => v.split(/\r?\n/) as [string, string])
    .filter(([a, b]) => a?.trim() && b?.trim());
  return (
    <>
      <Heading
        title="Homepage"
        sub="Save homepage content here. Featured project changes save separately."
      />
      {q.error ? <Loading query={q} /> : !q.data.length && <Empty />}
      <div className="split">
        <div className="stack">
          <fieldset
            className="stack min-w-0"
            disabled={form.busy}
            key={form.revision}
          >
            <Panel title="Hero">
              <Field
                label="Professional title"
                value={f.professional_title ?? ""}
                on={(professional_title) => set({ professional_title })}
              />
              <Field
                label="Main headline"
                value={f.headline ?? ""}
                on={(headline) => set({ headline })}
              />
              <Field
                type="area"
                label="Supporting paragraph"
                value={f.supporting_text ?? ""}
                on={(supporting_text) => set({ supporting_text })}
              />
              <Field
                label="Primary CTA"
                value={f.primary_cta ?? ""}
                on={(primary_cta) => set({ primary_cta })}
              />
              <Field
                label="Secondary CTA"
                value={f.secondary_cta ?? ""}
                on={(secondary_cta) => set({ secondary_cta })}
              />
              <MediaField
                label="Hero media"
                preview={(url, video) =>
                  previewHero({ url, video, revision: form.revision })
                }
                kind="Both"
                value={f.hero_media_id}
                on={(hero_media_id) => set({ hero_media_id })}
              />
              <MediaField
                label="Showreel"
                preview={(url, video) =>
                  previewReel({ url, video, revision: form.revision })
                }
                kind="Video"
                value={f.showreel_id}
                on={(showreel_id) => set({ showreel_id })}
              />
            </Panel>
            <Panel title="Typewriter phrases">
              <Entries
                title="Phrase"
                pair="Line 2 of phrase"
                items={f.phrases}
                on={(phrases) => set({ phrases })}
              />
            </Panel>
            <Panel title="Page content">
              <Entries
                title="Marquee item"
                items={f.marquee}
                on={(marquee) => set({ marquee })}
              />
              <Field
                label="Closing CTA"
                value={f.closing_cta ?? ""}
                on={(closing_cta) => set({ closing_cta })}
              />
              <Field
                label="Availability text"
                value={f.availability_label ?? ""}
                on={(availability_label) => set({ availability_label })}
              />
              <Check
                label="Show availability indicator"
                value={f.show_availability}
                on={(show_availability) => set({ show_availability })}
              />
              <Publication value={f.status} on={(status) => set({ status })} />
              <Controls form={form} />
            </Panel>
          </fieldset>
          <Featured />
        </div>
        <div className="xl:sticky xl:top-20 min-w-0">
          <Panel
            title="Homepage preview"
            action={
              <button
                className="act primary"
                disabled={form.busy}
                onClick={() => void form.submit()}
              >
                {form.busy ? "Saving..." : "Save homepage"}
              </button>
            }
          >
            {form.error && <p className="danger">{form.error}</p>}
            {f.show_availability && (
              <div className="green">{f.availability_label}</div>
            )}
            <small>{f.professional_title}</small>
            {phrases.length ? (
              <TypewriterHeadline
                key={JSON.stringify(phrases)}
                preview
                phrases={phrases}
                headline={f.headline ?? ""}
              />
            ) : (
              <strong>{f.headline}</strong>
            )}
            <p className="break-words">{f.supporting_text}</p>
            <div className="row">
              <Badge on>{f.primary_cta}</Badge>
              <Badge>{f.secondary_cta}</Badge>
            </div>
            <small>
              <Featured countOnly />
            </small>
            {selected && (
              <div>
                <small>Temporary media preview</small>
                {selected.video ? (
                  <video controls className="max-h-48" src={selected.url} />
                ) : (
                  <img
                    alt="Hero preview"
                    className="max-h-48"
                    src={selected.url}
                  />
                )}
              </div>
            )}
            <strong>{f.closing_cta}</strong>
          </Panel>
        </div>
      </div>
    </>
  );
}
export function About() {
  const q = useContent("about");
  const form = useDraft("about", q.data?.[0], {
    ...identity,
    biography: null,
    years_experience: null,
    workflow: [],
    profile_photo_id: null,
  });
  const { fields: f, patch: set } = form;
  return (
    <>
      <Heading
        title="About Me"
        sub="Profile, experience and toolkit changes save independently."
      />
      <div className="split">
        <div className="stack">
          {!q.data ? (
            <Loading query={q} />
          ) : (
            <fieldset
              key={form.revision}
              className="stack min-w-0"
              disabled={form.busy}
            >
              {q.error ? <Loading query={q} /> : !q.data.length && <Empty />}
              <Panel title="Profile">
                <Identity f={f} on={set} />
                <Field
                  label="Personal biography"
                  type="area"
                  value={f.biography ?? ""}
                  on={(biography) => set({ biography })}
                />
                <Field
                  label="Years of experience"
                  type="number"
                  value={f.years_experience ?? ""}
                  on={(v) => set({ years_experience: v ? Number(v) : null })}
                />
                <MediaField
                  label="Profile photo"
                  value={f.profile_photo_id}
                  on={(profile_photo_id) => set({ profile_photo_id })}
                />
                <Entries
                  title="Workflow step"
                  pair="Step description"
                  items={f.workflow}
                  on={(workflow) => set({ workflow })}
                />
                <Controls form={form} />
              </Panel>
            </fieldset>
          )}
          <Experience />
        </div>
        <Tools />
      </div>
    </>
  );
}

type SettingsFields = Values["settings"];
function Contact({
  f,
  on,
}: {
  f: SettingsFields;
  on: (v: Partial<SettingsFields>) => void;
}) {
  const [rows, edit] = useState(() =>
    Object.entries(f.social_links).filter(([key]) => key !== "linkedin"),
  );
  function update(
    list: [string, string][],
    linkedin = f.social_links["linkedin"] ?? "",
  ) {
    edit(list);
    const links: Record<string, string> = {};
    if (linkedin) links["linkedin"] = linkedin;
    for (const [name, url] of list) {
      const key = name?.trim() ?? "";
      if (
        !key ||
        ["__proto__", "prototype", "constructor", "linkedin"].includes(
          key.toLowerCase(),
        ) ||
        Object.hasOwn(links, key)
      )
        links[""] = "";
      else links[key] = url ?? "";
    }
    on({ social_links: links });
  }
  return (
    <>
      <Field
        label="Professional email"
        type="email"
        value={f.professional_email ?? ""}
        on={(v) => on({ professional_email: v || null })}
      />
      <Field
        label="LinkedIn URL"
        type="url"
        value={f.social_links["linkedin"] ?? ""}
        on={(v) => update(rows, v)}
      />
      <h3>Additional social links</h3>
      {rows.map(([name, url], i) => (
        <div key={i} className="stack divider">
          <Field
            label={"Profile name " + (i + 1)}
            value={name}
            on={(v) => update(rows.map((r, j) => (j === i ? [v, url] : r)))}
          />
          <Field
            label={"HTTPS URL " + (i + 1)}
            value={url}
            on={(v) => update(rows.map((r, j) => (j === i ? [name, v] : r)))}
          />
          <button
            className="act"
            onClick={() => update(rows.filter((_, j) => i !== j))}
          >
            Remove link
          </button>
        </div>
      ))}
      <button className="act" onClick={() => update([...rows, ["", ""]])}>
        Add social link
      </button>
    </>
  );
}
export function Settings() {
  const [tab, choose] = useState("General");
  const q = useContent("settings");
  const form = useDraft("settings", q.data?.[0], {
    ...identity,
    website_name: null,
    brand_name: null,
    professional_email: null,
    social_links: {},
    seo: {},
    theme: null,
    accent: null,
    logo_id: null,
    favicon_id: null,
    share_image_id: null,
  });
  if (!q.data) return <Loading query={q} />;
  const { fields: f, patch: set } = form;
  return (
    <>
      <Heading
        title="Settings"
        sub="Save changes across the General, Contact, Appearance and SEO tabs together."
      />
      <Tabs
        value={tab}
        on={choose}
        options={[
          "General",
          "Contact",
          "Appearance",
          "SEO",
          "Account",
          "Storage",
          "Contact and Notifications",
        ]}
      />
      {q.error ? <Loading query={q} /> : !q.data.length && <Empty />}
      <fieldset
        className="stack min-w-0 max-w-3xl"
        disabled={form.busy}
        key={form.revision}
      >
        <Panel title={tab}>
          {tab === "General" && (
            <>
              <Field
                label="Website name"
                value={f.website_name ?? ""}
                on={(website_name) => set({ website_name })}
              />
              <Field
                label="Brand name"
                value={f.brand_name ?? ""}
                on={(brand_name) => set({ brand_name })}
              />
              <Identity f={f} on={set} />
            </>
          )}
          <div hidden={tab !== "Contact"}>
            <div className="stack">
              <Contact key={form.revision} f={f} on={set} />
            </div>
          </div>
          {tab === "Appearance" && (
            <>
              <Field
                label="Theme preference"
                options={["", "dark", "light", "system"]}
                value={f.theme ?? ""}
                on={(v) =>
                  set({ theme: (v as SettingsFields["theme"]) || null })
                }
              />
              <Field
                label="Accent color"
                value={f.accent ?? ""}
                on={(v) => set({ accent: v || null })}
              />
              <MediaField
                label="Logo"
                value={f.logo_id}
                on={(logo_id) => set({ logo_id })}
              />
              <MediaField
                label="Favicon"
                value={f.favicon_id}
                on={(favicon_id) => set({ favicon_id })}
              />
            </>
          )}
          {tab === "SEO" && (
            <>
              {pages.map((page) => (
                <div className="stack divider" key={page}>
                  <h3 className="capitalize">{page}</h3>
                  {(
                    [
                      "title",
                      "description",
                      "socialTitle",
                      "socialDescription",
                      "socialType",
                      "card",
                    ] as const
                  ).map((key, i) => (
                    <Field
                      key={key}
                      label={
                        (page === "website"
                          ? [
                              "Website title",
                              "Meta description",
                              "Social title",
                              "Social description",
                              "Open Graph type",
                              "Twitter card",
                            ][i]
                          : page[0]?.toUpperCase() +
                            page.slice(1) +
                            " " +
                            ([
                              "title",
                              "description",
                              "social title",
                              "social description",
                              "Open Graph type",
                              "Twitter card",
                            ][i] ?? key)) ?? key
                      }
                      type={
                        key.toLowerCase().includes("description")
                          ? "area"
                          : "text"
                      }
                      value={f.seo[page]?.[key] ?? ""}
                      on={(v) =>
                        set({
                          seo: {
                            ...f.seo,
                            [page]: { ...f.seo[page], [key]: v },
                          },
                        })
                      }
                    />
                  ))}
                </div>
              ))}
              <MediaField
                label="Social sharing image"
                value={f.share_image_id}
                on={(share_image_id) => set({ share_image_id })}
              />
            </>
          )}
          {tab === "Contact and Notifications" && <Notifications />}
          {tab === "Storage" && (
            <p>Totals include verified files managed by this library.</p>
          )}
          {tab === "Account" && (
            <p>
              Use the login screen for administrator password recovery. Account
              credentials are separate from website settings.
            </p>
          )}
        </Panel>
        {(form.dirty ||
          !["Account", "Storage", "Contact and Notifications"].includes(
            tab,
          )) && <Controls form={form} />}
      </fieldset>
      {tab === "Storage" && <Storage />}
    </>
  );
}
