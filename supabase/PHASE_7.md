# Phase 7 | First-party portfolio analytics

## Activate on a test project

1. Back up the intended Supabase project. Confirm migrations 001–008 are already installed. In **SQL Editor → New query** paste all of [009_analytics_management.sql](migrations/009_analytics_management.sql) and run once. No seeds, previous migrations or new extensions are needed.
2. Save the single `analytics_server_key` result directly into a password manager and the server-only `ANALYTICS_SERVER_KEY` variable. Do not paste it into chat, source, logs, screenshots or a VITE variable. The schema changes commit before the final provisioning statement. If that statement alone was skipped, run the final block beginning with `with generated` once. PostgreSQL retains a digest. Use a separate key per Supabase project. Never reuse the inquiry or storage credentials.
3. Append these settings to the ignored project-root `.env.local`. Replace the empty key locally. Keep all previous settings intact. The example file defaults collection off.

```dotenv
ANALYTICS_ENABLED=true
ANALYTICS_ENVIRONMENT=development
ANALYTICS_RETENTION_DAYS=90
ANALYTICS_TIMEZONE=Asia/Karachi
ANALYTICS_SERVER_KEY=
```

4. Stop Vite with Ctrl+C and restart with `npm.cmd run dev -- --port 8080 --strictPort`. Open [Admin Analytics](http://localhost:8080/admin/analytics). Select Development, Today. A connection warning means collection is off or the migration, environment values or key need checking.
5. Test on isolated data with a separate **signed-out browser profile**, preferably a normal browser without automation. A new tab in the administrator profile shares its cookies. Do not disable a visitor's privacy controls. A profile with Global Privacy Control or Do Not Track will not participate.
6. To stop collection set ANALYTICS_ENABLED=false and restart. Reports remain available to administrators. If a provisioned key is lost, run the following rotation in SQL Editor and update every relevant server secret immediately.

```sql
with generated as materialized (
 select replace(gen_random_uuid()::text||gen_random_uuid()::text,'-','') as secret
), saved as (
 update studio_private.analytics_config set digest=sha256(convert_to(generated.secret,'UTF8'))
 from generated where singleton returning singleton
)
select secret as analytics_server_key from generated,saved;
```

## Architecture and privacy

The public footer makes an asynchronous eligibility check. Consent gates storage of analytics IDs and event collection. TanStack Router's resolved pathname, UI actions, intersection visibility and HTML video events feed a bounded in-memory queue. A normal batch flushes on navigation, page hide, form start, 20 events or a 15-second checkpoint. Keepalive requests get at most one delayed retry after a network or server failure. The API validates same origin, JSON, up to 24,000 bytes and 25 typed events. It rejects obvious crawlers, prefetches and studio session cookies, including cookie chunks. Browser automation also opts out on the client. Signed-out owners cannot reliably be identified. Bot filtering is best effort, not proof of human intent.

The existing analytics_events table retains previous rows with no assigned environment. New columns hold environment, session reference, historical project/category/media keys, video kind, action, engaged seconds, typed playback summaries and database ordering. The existing event UUID deduplicates retries. Project references use current published slugs resolved in PostgreSQL. Live project joins give current names and brands. Deleted projects retain their historical key and an anonymous placeholder. Gallery positions resolve against the published gallery ordering. A concurrent reorder or replacement can affect attribution.

Private tables store session acquisition, a dedicated gateway digest, short-lived rate counters and daily archives. RLS and explicit grants restrict access. Only the app server can call analytics_ingest successfully with its dedicated capability. studio_analytics checks administrator authorization again after the server's requireAdministrator check. Reports return grouped rows, never raw visitor histories. PostgreSQL groups the requested dimensions. React Query caches reports and the UI searches, sorts and pages aggregate rows locally. Recharts loads with the analytics route. The five-minute activity estimate refreshes at one-minute intervals on Overview while the dashboard is visible. Use Refresh for current report totals.

The session limit is 350 events per five minutes. A second budget allows 600 batches per five minutes per trusted edge network digest, shared across traffic when edge context is unavailable. A keyed daily digest avoids storing raw IPs. Expired counters are purged on subsequent batches or maintenance. Untrusted country headers are ignored. Country comes only from server-provided request.cf metadata when present. Unknown is expected locally and where the adapter does not preserve this metadata. R2 storage does not establish location. Small known country segments with fewer than three visitors are combined. User agents are reduced to broad browser, device and OS families.

### Suggested privacy disclosure

> With your permission, this site stores random first-party browser and session identifiers to estimate visits, engagement, traffic sources, portfolio interest, video viewing and inquiry conversions. We use public page paths, sanitized campaign tags, referring domains, broad device information and country when available. No contact form answers, email contents, clipboard contents, raw IP addresses or recordings are stored in analytics. The browser ID lasts up to 90 days and the session expires after 30 minutes of inactivity. Our default raw analytics reporting window is 90 days. We retain daily totals for up to 24 months through scheduled operator maintenance. You can decline or change your choice in Analytics preferences in the footer. Contact processing and security work independently.

Adjust the disclosure to the actual retention schedule and jurisdiction before publishing. A stored choice persists until changed or browser storage is cleared. Declining removes local analytics IDs and stops new measurement. Previously recorded data ages out through maintenance. Browser storage expiry is evaluated on subsequent use. Security cookies and Turnstile are independent. No fingerprinting, advertising trackers, screen capture, typed text or third-party analytics are used. An activity listener only updates idle time and reads no key values. Avoid putting personal data or tokens into campaign tags or public slugs. Sanitization cannot recognize every arbitrary identifier.

## Measurement rules

- **Visit / project_view** counts a resolved public page, including a refresh or history change. Work category search changes are not extra views. Detail visits count once in page views. Only the six supported public route families qualify. Query strings and fragments are discarded. First session acquisition uses the initial external hostname and five allowlisted UTM values, limited to 48 characters each. Email, social platforms, Google, other recognized search, campaigns and referral traffic have distinct classifications. Direct / Unknown covers missing evidence. Internal navigation retains the original source.
- **Visitors** are distinct consenting browser UUIDs across the selected interval. Daily unique values are never summed for a period total. Returning means an earlier retained session predates the period. New means no such retained session. Browser clearing, private mode, multiple devices, blockers, opt-outs, ID rotation, simultaneous first tabs and retention limit accuracy. IDs are estimates, not identified people.
- **Session** uses a shared browser session ID with 30 minutes of inactivity. Pages per session divide page visits by tracked sessions. Entrances and exits are the first and last observed views per session inside the window. Current exits can change. Sessions crossing date boundaries can occur in both periods.
- **Engagement** accrues in a focused visible tab within 45 seconds of activity or during playing video. Large clock gaps are discarded. Increments are capped at 35 seconds with an additional rolling session guard. Average time divides active seconds by distinct sessions for the row. Engaged sessions have at least ten seconds, two page views or a conversion. Engagement rate divides engaged by tracked sessions.
- **Impression** requires 50% visibility for one second, once per project per displayed page. **Open** measures project links and intentional quick previews. **Filter** counts deliberate Work filter choices. Project metrics credit the visible primary category, falling back to one visible associated category. The filter itself receives its own selection count. A multi-category project never multiplies global totals.
- **Video play** begins on actual HTML playback, excluding metadata and hover autoplay. An attempt has one UUID. Newer cumulative revisions replace its summary. Pause, resume, fullscreen, natural ended and safe error classifications are distinct. A new play after natural end is a replay. A seek back within an attempt adds watch time. Overlapping intervals merge for unique coverage. Skipped time and hidden playback receive no coverage. Rewatched time equals total played media seconds minus unique seconds within each attempt.
- **Retention** shows attempts reaching 25%, 50%, 75% and at least 95% unique coverage. Completion rate is completed attempts divided by known-duration attempts. Average watch time includes replay attempts. Percent watched averages known-duration coverage. Milestones describe coverage, not continuous second-by-second retention. The player does not make extra downloads. Hover starts are separate, deduplicated per project per page. External iframes have no internal viewing metrics. Network loss, background throttling, very short playback, picture-in-picture and native mobile fullscreen can reduce observed activity.
- **CTA** classifies destination or action, independent of editable labels. Email and social interactions never include the address or link. Form start is the first field change per page. CTA session rate is sessions with a CTA divided by tracked sessions. Form completion is sessions with a start followed by a confirmed submission divided by sessions starting. Session conversion is distinct converting sessions divided by all tracked sessions. Zero denominators display a dash.
- **Conversion** is issued by the inquiry endpoint only for a new committed inquiry with an eligible active session. Phase 6 deduplication runs before measurement. No inquiry ID or private content goes to analytics. The optional server write runs alongside notifications, times out quickly and fails independently. It can be missed if consent is absent, the session has not arrived or analytics is down. Operational inquiry totals count saved records across environments, including untracked inquiries and excluding deleted records. Use separate staging and production databases to isolate operational figures.
- **Attribution** credits the latest recorded project detail, open, intentional play or project CTA in the same session. Association does not establish causation. Both funnels require ordered steps within a session and reporting window. A Work landing can satisfy both Visit and Work. Other journeys still contribute to overall conversions. Each stage displays share of entrants, progression and drop-off. Event arrival order, lost batches and fast navigation can affect attribution.

## Using the dashboard

The main dashboard shows seven-day highlights. The analytics page offers Overview, Traffic, Pages, Projects, Videos, Conversions, Audience and Management. Open a project or video row for details, or choose View Analytics in the administrator project menu. The project shortcut filters by stable ID. The newest-project sort uses record creation time because the schema does not provide a first publication timestamp. Reports use UTC instants with inclusive local calendar dates in the configured timezone. The default is Asia/Karachi. Keep this setting consistent between runtimes and maintenance runs.

Select Today, Yesterday, Last 7/30/90 days, current/previous month, this year or a custom range of at most 366 days. Compare uses the immediately preceding equal number of calendar days. The current day is partial. Comparison is withheld if the earlier window exceeds available detail. Zero baseline changes display New or N/A. Trend buckets are hourly for one day, daily through 92 days, otherwise monthly. Unavailable history is flagged. Zero-filled dates represent the retained window only. Metrics for distinct visitors and sessions must be recalculated per range, never summed across rows.

Search, sort and filter the grouped tables. Export CSV uses all matching groups across the current table's pages, up to 5,000 rows. The trend and conversion summaries have separate export actions. CSV fields are quoted and formula prefixes neutralized. Exports omit session and visitor IDs, personal inquiry fields, administrator notes, credentials and IPs. Protect exported files like any internal report.

## Maintenance and performance

**Manual cleanup is required.** No scheduler was installed. Review Management weekly and after traffic bursts. Confirm the selected environment, storage estimate, event count and cutoff before clicking Run retention cleanup. For a strict 90-day policy perform cleanup daily or arrange appropriate managed scheduling separately. Physical data remains until maintenance runs. Changing the setting alone changes reporting coverage. Allowed raw window is 7–730 days. Expired events become daily page views, intentional starts, conversion counts and engaged seconds. Older daily totals appear under Management only. No historical visitor or session estimate is reconstructed. Cleanup removes daily rows beyond 24 months and unreferenced expired sessions. Historical records predating 009 have no environment and are intentionally untouched.

Clear development analytics requires confirmation, affects only development events, session records and development archives, and leaves operational inquiry data intact. Use a fresh signed-out browser profile afterwards. No button deletes production history indiscriminately. Storage estimates include indexes and both environments. PostgreSQL can reuse space after cleanup without immediately shrinking the underlying files.

Illustrative planning assumptions per consenting visitor per month are 1.3 sessions, 12 persisted events and seven batched writes per session, about 0.7 kB per event including indexes and 1 kB per session. Each batch invokes one ingestion RPC and can update several rows. These figures exclude reporting reads, revisions, retries, conversions, temporary rate counters, WAL, backups and maintenance.

| Monthly consenting visitors | New events | Approximate batch RPCs | Estimated monthly growth |
| ---: | ---: | ---: | ---: |
| 1,000 | 15,600 | 9,100 | 12 MB |
| 10,000 | 156,000 | 91,000 | 122 MB |
| 50,000 | 780,000 | 455,000 | 611 MB |

These are planning estimates, not capacity tests or price guarantees. Long sessions, large galleries, many campaigns or repeated playback can increase work. Use narrow ranges first. Review query plans and request latency before high-volume use. Database grouping is scoped to the selected tab. PostgreSQL still scans retained events within the selected range. A long range at high traffic may require further rollups or partitioning. No additional billing, geolocation APIs or analytics accounts are required by this implementation.

## Verification checklist

- [ ] Open the development dashboard and a signed-out profile. Visit [a tagged page](http://localhost:8080/?utm_source=linkedin&utm_medium=profile). First decline, navigate and confirm there are no new analytics events. Then use Analytics preferences in the footer to allow collection.
- [ ] Navigate through Work, filters and a published project. Scroll a card at least halfway into view for a second. Check history navigation, refresh and a second tab. The first source should persist for the session. Test again after 30 idle minutes.
- [ ] Try a hover preview, then intentionally play a project, gallery clip and showreel. Pause, resume, rewind, skip to the end, play through, use fullscreen and close a modal. Verify coverage, natural ends and replay counts separately.
- [ ] Follow a project CTA and start a form. In an isolated test setup with mock delivery or both automatic email flags off, submit an authorized test inquiry. Verify one operational record and, with consent, one conversion. Repeat without tracking permission. Confirm that invalid submissions and notification retries create no conversions.
- [ ] Refresh development reports. Check filters, comparison, empty states, CSV fields, session counts, both ordered funnels and thumbnails. Repeat with a signed-in administrator and check the count stays unchanged. Production reports must stay separate.
- [ ] Review retention and optionally clear development data before launch. Confirm this does not remove projects, inquiries, categories, assets or administrator accounts.

### Production checklist

Use a separate staging database if possible. Install migration 009 in the intended production database once. Configure the five variables in the hosting runtime secret store and set ANALYTICS_ENVIRONMENT=production there. Never publish the gateway key in a VITE variable. The server blocks production collection on localhost and Vite development builds. Ensure HTTPS, preserved Origin headers, secure cookies and no shared caching on /api/analytics. Use trusted hosting metadata for country if supported. Verify the analytics preference UI and current disclosure before enabling collection. Confirm timezone, environment and retention procedures. Test with a controlled signed-out profile and inspect reports before relying on production numbers.

### Troubleshooting

- **No prompt** — check the server enable flag and key format, cookies, consent choice, tracking protections and whether this is an automated browser. Restart after configuration changes.
- **No records** — check that the key matches this project's provisioned digest and the selected dashboard environment. Check the network response for /api/analytics without copying payloads or credentials. A 403 can indicate an excluded session or bad origin. A 429 can indicate rate limiting or a stale session. A 503 can indicate missing SQL or a key mismatch.
- **Unknown country** — expected without trusted edge metadata. Never substitute an arbitrary client header.
- **Lower analytics counts than inquiries** — privacy choices, blocking, lost batches and direct contact journeys can explain differences. The inbox is authoritative for operational submissions.
- **No retention or missing plays** — use supported HTML5 videos with known duration and keep the tab visible. An embedded YouTube iframe, hover or byte-range request does not establish a deliberate measured viewing.
- **No prior period** — check migration date, retention cutoff and daily archives. Avoid interpreting unobserved historical traffic as zero.

## Implementation report

No dependencies were added. The implementation uses existing TanStack Start and Router, React Query, Supabase, Zod, Recharts and browser APIs. Run the repository calculation and validation checks with Node 24 using `node --test tests/analytics.test.mjs`. TypeScript, modified-source lint and an isolated production build were run with fixture configuration. Additional local tests used in-memory PostgreSQL via PGlite, Chrome with simulated authentication and mocked Turnstile, Resend and R2. No external testing service is required for the source tests.

Suggested commit message — `feat: add consent-based portfolio analytics, video retention and conversion reports`


### Local verification results

- Passed TypeScript no-emit, modified-file ESLint, Git whitespace, production build and four repository tests. The browser assets scan found no private analytics key variable or server RPC implementation.
- Migrations 001-009 passed in isolated PGlite. Verified anonymous denial, invalid gateway key, duplicate IDs, multi-category project counting, consented session totals, conversion attribution, playback revision deduplication, archived project rename, Karachi midnight, environment separation, rate limits, manual retention and development clearing. Production clearing was rejected.
- Simulated playback tested pauses, resumes, forward skips, backwards rewatch, repeated playback, coverage and ended events. Chrome exercised opt-in, decline, tagged acquisition, navigation, refresh, back/forward, filter clicks, impressions, multiple tabs, 30-minute timeout, signed-in exclusion and a recorded WebM start. Dashboard tabs were checked at 390 and 1366 pixels. Pages CSV downloaded and excluded contact data. The final browser run had no unexpected console or hydration errors. One upload failure was intentionally injected to exercise retry.
- Regression checks included public rendering and motion, admin sign-in/out, project saves and gallery order, category and About screens, homepage editing, toolkit, simulated R2 upload and ranges, media picker, contact validation and inbox, mocked email retry and challenge rejection, Gmail search URL and intercepted compose. These are targeted checks. Exhaustive editor CRUD, every filter permutation, every player/format, physical mobile devices and production load were not independently verified.
- The browser and database harnesses are temporary and external to the repository. No real provider calls for test email, media uploads, analytics writes or hosted migrations were performed. Live edge metadata, production runtime settings, storage growth and scale remain to be verified. Complete staging acceptance before Phase 8 depends on measured results.

### Created files

- `src/components/admin/Analytics.tsx`
- `src/components/layout/AnalyticsConsent.tsx`
- `src/lib/analytics/api.server.ts`
- `src/lib/analytics/client.ts`
- `src/lib/analytics/model.ts`
- `src/lib/analytics/reports.ts`
- `src/lib/analytics/video.ts`
- `src/routes/api.analytics.ts`
- `supabase/PHASE_7.md`
- `supabase/migrations/009_analytics_management.sql`
- `tests/analytics.test.mjs`

### Modified files

- `.env.example`
- `src/components/admin/Dashboard.tsx`
- `src/components/admin/Layout.tsx`
- `src/components/admin/Projects.tsx`
- `src/components/contact/ContactPage.tsx`
- `src/components/contact/InquiryForm.tsx`
- `src/components/home/Hero.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/video/VideoModal.tsx`
- `src/components/video/VideoPlayer.tsx`
- `src/components/work/ArchiveProjectCard.tsx`
- `src/components/work/ProjectDetail.tsx`
- `src/components/work/WorkArchive.tsx`
- `src/data/admin/preview.ts`
- `src/lib/contact.ts`
- `src/lib/inquiries/server.server.ts`
- `src/lib/public/content.ts`
- `src/lib/supabase/database.types.ts`
- `src/routeTree.gen.ts`
- `src/routes/admin.analytics.tsx`
- `vite.config.ts`
