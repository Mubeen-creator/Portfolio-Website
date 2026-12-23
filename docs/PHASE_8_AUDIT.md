# Phase 8 audit • 22 December 2026

**Decision: hold public launch.** Local checks support a controlled staging rehearsal after approval. No live deployment, DNS edits, paid services, hosted migrations, account changes, media mutations, emails, commits or pushes. The development site returned 200 at http://localhost:8080/. Production preview used a separate test directory and port 8787, then stopped. The root .output has been preserved and may be stale. Rebuild before preview.

Read [environment settings](ENVIRONMENT_CONFIGURATION.md), [deployment](PRODUCTION_DEPLOYMENT.md), [recovery](BACKUP_AND_RECOVERY.md) and the [launch checklist](LAUNCH_CHECKLIST.md).

## Findings by priority

- **Critical** — no confirmed secret disclosure or access-control bypass in the reviewed code and isolated tests. This is a scoped defensive review. It cannot attest to provider configuration or all historical commits.
- **High** — original npm preview returned 500 looking for dist/server/server.js despite successful Nitro output. Switched to the tested local Worker CLI. Generated releases were tracked. Removed 153 .output entries and .wrangler/deploy/config.json from the index only, confirmed local copies and existing source configuration, retained history and extended ignore rules. Only those removals are staged. Current build inputs lack a production origin, production sender and indexing opt-in. Hosted authentication, email DNS, widget, live media delivery, restore and permissions need verification.
- **Medium** — replaced static allow-all robots with an origin-gated response, added dynamic sitemap, structured data, privacy and fallback artwork. Added response hardening and restricted raw error reporting. Shrunk About artwork and prevented hover previews in background tabs and data saver. No shared caching of revocable media. Approved animation and layout retained. Outage HTML can still have status 200 with noindex and retry UI. Monitor content, not only HTTP status.
- **Low** — migrated deprecated inputValidator to validator, initially retained the shared build preset (subsequently replaced by direct upstream plugins) while using Vite 8 native tsconfigPaths. Nitro still warns that inlineDynamicImports is ignored when splitting is configured. No invalid server function ID or hydration error reproduced. One sign-in page request was canceled during navigation and a deliberate failed part produced a console error before retry. Neither produced an uncaught exception. No global error suppression or lint-rule relaxation.

## Architecture and security review

TanStack Start SSR and file routes use the existing React Query, Motion, Supabase and Nitro stack. The anonymous website_page projection handles public reads without attaching a logged-in session. Public rendering shares loader data. The work list also drives the sitemap. This adds one public read per sitemap request. No modification timestamps are exposed, so lastmod is omitted. No new index or migration was justified from isolated data. Profile production query times and table growth before changing SQL. Large work lists and detailed analytics reports remain scaling risks.

Reviewed 001 schema, 002 policies, 003 functions, 004 project operations, 005 content, 006 public projection, 007 media, 008 inquiries and 009 analytics. Check deployed grants, function search paths and RLS against these files. Public table reads depend on publication predicates. R2 metadata is restricted separately. website_file gates verified public objects. Admin activity requires a verified Supabase user plus active admin profile, beyond the route redirect. Cookies are HTTP-only, SameSite Lax and secure in production. Server functions retain CSRF middleware. Browser write APIs check origin. Private and cookie-bearing responses use no-store. The response wrapper streams bodies and adds frame denial, nosniff, referrer, permissions and CSP controls.

The inquiry and analytics RPCs deliberately allow gateway calls using an additional server-held credential. Never grant anonymous direct access to inquiries, notes, activity, analytics sessions or key digests. Contact validates input, rate limits using fingerprints and verifies Turnstile before persistence. Saved inquiries survive notification failure. Retry is manual. The development sender blocks client confirmations. No service role was added. Compared six local private credential values in memory against working source, prior tracked generated files and local build artifacts. No exact matches found. This does not cover transformed values or remote logs. The ignored .env.local was unchanged.

Analytics requires opt-in, filters admin cookies, GPC, DNT and automated traffic, and separates environments. Client session timeout is 30 minutes, with a 90-day visitor identifier. Server throttling uses a keyed daily digest instead of retaining raw IP in analytics. Ingestion is awaited. Confirm retention cleanup, export handling and log redaction on the actual account. Provider logs have their own policies.

## Testing evidence

| Layer | Result and limits |
| --- | --- |
| Local toolchain | Node 24.21, Vite 8.1.5, Nitro 3.0.260603-beta. TypeScript, changed-file ESLint and isolated production build passed. Repository lint failed with 1,280 existing Prettier errors and seven Fast Refresh warnings in untouched code. Generated test/build directories excluded. |
| Database | Loaded migrations 001–009 into isolated PGlite with synthetic roles and data. Exercised project saving, gallery ordering, category screens, publication, media, inquiries, anti-abuse and analytics permissions. No hosted SQL executed. |
| Mocks | Supabase Auth, provider calls, Turnstile, Resend and R2 used test doubles. Checked anonymous denials, login and sign-out, admin content and settings, inbox, failure persistence, retry, upload queue, multipart failure recovery, deletion controls and 206 body. Real credentials and delivery were not exercised. |
| Production browser | Chromium routed to generated Worker module with local fixtures. Direct visits, filters, nested links, empty states, API failure, consent, navigation, impressions, conversions, CSV, second tab and inactivity checked. No main video request before intentional playback on tested Work/detail pages. Mobile WebM produced one recorded start. Full regression ran before the final hover guard. Final build repeated database, SSR, sitemap and viewport checks. |
| Accessibility and layout | No document overflow observed across 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 CSS px on home, Work, detail, services, about, contact, privacy and admin login. One H1 at the final width on each. First Tab reached Skip to content. Enter opened mobile navigation, Escape restored focus, Space paused the headline. Reduced motion and empty states exercised. Eight internal paths returned 200. This does not guarantee every animation frame, device or assistive technology. |
| Wrangler | Local CLI 4.176.2 and local API started the generated configuration. Login, static asset, SSR shell, fallback, analytics-disabled and preview indexing responses worked. Fixture hostname was unavailable in this emulator. Full functional checks used the generated module with mocked integrations separately. |
| Live | No live provider transaction, email, hosted ACL test, social crawler, DNS change, remote benchmark or mobile hardware test. Read-only local development HTML checked for content completeness. Test harnesses in the local temp directory are outside the repository. |

## Search and sharing

SSR checked on home, work, public project, services, about and contact. Hidden, archived, draft and missing detail fixtures returned 404. Anonymous production fixture robots referenced the canonical sitemap. XML included the published detail and excluded tested private paths, with 503 on database failure. Preview returned disallow-all and sitemap 404. Admin login and unknown URLs had noindex headers. Verify the real host after DNS. Keep /assets/ and public /files/ reachable.

Page-specific and configured defaults retain precedence. Added theme color, fallback SVG mark and 1200 × 630 PNG. JSON-LD escapes markup and uses WebSite, Person when available, ProfilePage on About and CreativeWork with breadcrumbs on project pages. Parsed the project graph in Chrome. No invented upload dates or VideoObject. Test configured media and link cards on LinkedIn, Facebook, WhatsApp, X, Slack and Discord after HTTPS is available.

## Performance

Three navigations per viewport per production build. Medians in milliseconds except CLS. Same local Chromium session per build, mobile first, mocked remote fonts and media, no network or CPU throttling. First mobile LCP was 764 → 768 ms. The click sample measures a synthetic button click through two animation frames. Blocking is a long-task excess estimate over the observation window. Neither is field INP or Lighthouse TBT.

| Viewport | LCP | FCP | TTFB | CLS | Blocking | Click |
| --- | --- | --- | --- | --- | --- | --- |
| 390 × 850 | 228 → 228 | 128 → 128 | 23 → 22 | 0.000068 unchanged | 0 → 0 | 31 → 21 |
| 1440 × 850 | 140 → 144 | 140 → 144 | 27 → 29 | 0.000106 unchanged | 0 → 0 | 26 → 28 |

These small timing differences are inconclusive. No production speed claim or synthetic Lighthouse score. Homepage requests 25 → 26 including a new 199-byte icon. Initial requested script files 695,389 → 692,100 bytes, estimated gzip 223,076 → 221,555. No named admin or Analytics chunk requested. CSS 120,601 → 120,867 bytes. Fixture image body 482 bytes and zero initial video bytes in both. These are file/body counts, actual edge transfer depends on compression and real assets. Fingerprinted public asset directory 2,144,794 → 1,954,816 bytes. Six About thumbnails 611,910 → 39,220 bytes using 240 × 168 WebP copies. Other sections still use some full originals. No R2 image transformation or transcoding assumed.

Public schema parsing now lives in a server module. Analytics path and campaign helpers avoid importing the complete validation model into the browser. Preserve route splitting and existing intentional playback. Each uncached video range may require Worker, Supabase visibility check and R2 read. Supply appropriately sized dedicated posters and short muted previews. Profile repeated seeking before adding caching that could delay revocation.

## Monthly planning estimate in USD

Illustrative low traffic means 10,000 dynamic requests/month with well under 100,000/day, under 500 MB DB, 1 GB Supabase egress, 8 GB-month Standard media, 1,000 Class A and 20,000 Class B operations, one widget and 100 transactional emails/month spread across days. No taxes, independent backups, domain, optional subscriptions or overages included.

- [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) and [limits](https://developers.cloudflare.com/workers/platform/limits/) — Free may fit requests but its 10 ms CPU budget is unproven for this SSR stack. Paid starts at $5/month. Measure CPU separately from wall time.
- [Supabase](https://supabase.com/pricing) — Free at the assumed volume, subject to inactivity pauses and backup limitations. Pro starts at $25/month for a single small project under included usage.
- [R2 Standard](https://developers.cloudflare.com/r2/pricing/) — $0 under 10 GB-month, 1 million Class A and 10 million Class B included. Egress free. Check effective storage pricing before going above the allowance.
- [Turnstile](https://developers.cloudflare.com/turnstile/plans/) Free and [Resend](https://resend.com/blog/new-free-tier) Free fit this example, subject to the [current mail plan](https://resend.com/pricing) and 100/day, 3,000/month limits.
- Base estimate $0/month if Free fits, $5/month with paid Workers, or about $30/month with paid Workers and Supabase Pro. Nothing activated. Add the actual [domain renewal quote](https://developers.cloudflare.com/registrar/) divided by 12 and separate backup storage. No domain was selected.

## Change inventory

**Created** under docs/ — PHASE_8_AUDIT.md, PRODUCTION_DEPLOYMENT.md, ENVIRONMENT_CONFIGURATION.md, BACKUP_AND_RECOVERY.md and LAUNCH_CHECKLIST.md. Under public/ — mark.svg and share.png. Under src/assets/ — work-drink.webp, work-headphones.webp, work-motion.webp, work-nosea-ai.webp, work-ryze-coffee.webp and work-serum.webp. Under src/lib/ — analytics/shared.ts, public/origin.ts, public/schema.server.ts, public/video.ts and security.server.ts. Under src/routes/ — privacy.tsx, robots[.]txt.ts and sitemap[.]xml.ts.

**Modified** .env.example, .gitignore, eslint.config.js, package.json, vite.config.ts, src/routeTree.gen.ts, src/routes/__root.tsx, src/server.ts, src/start.ts, src/components/about/AboutPage.tsx, src/components/layout/Footer.tsx, src/components/work/ArchiveProjectCard.tsx, src/lib/admin/content.ts, src/lib/admin/portfolio.ts, src/lib/analytics/client.ts, src/lib/analytics/model.ts, src/lib/public/content.ts and src/lib/supabase/auth.ts. Removed public/robots.txt to avoid competing responses. Generated index cleanup detailed above.

No application package additions or removals, lockfile edits, database changes or new migration. Sharp and Wrangler were installed only under an ignored test directory. Preview uses a pinned npx tool. Legacy sample data, PagePlaceholder and error-capture helpers remain outside the active public rendering flow. Direct import checks alone cannot prove dependencies like date-fns or build plugins are safe to remove. No blanket dependency pruning or formatting sweep.

Suggested commit after review: `chore: harden portfolio SSR, optimize media and prepare production SEO and launch checks`.

