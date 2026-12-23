# Launch decision

## Must complete before launch

- [ ] Approve genuine project ownership, client permissions, music, logos, likenesses, AI material, disclosures and confidentiality. Distinguish concept work clearly. Do not publish demonstrations as paid work.
- [ ] Review the one featured project seen in the current local public feed. Confirm thumbnail, full playback, client credit, role, project SEO, description and category. Confirm whether one project is sufficient. No additional projects were invented.
- [ ] Resolve or approve missing assets. Public data showed no site logo, custom favicon, share image, portrait, homepage reel or reel poster. The About page uses fallback imagery. Confirm the fallback mark and social card or provide approved replacements.
- [ ] Approve the privacy draft in src/routes/privacy.tsx. Supply retention periods for inquiries, mail, analytics and backups. Confirm operational deletion procedures, privacy contact, consent wording and rights notice. Remove the owner-review sentence after approval.
- [ ] Complete [configuration](ENVIRONMENT_CONFIGURATION.md), [backups and an isolated restore](BACKUP_AND_RECOVERY.md), and [staging](PRODUCTION_DEPLOYMENT.md). Check no real secrets in source, bundles, logs or browser requests. Confirm secure cookies, sign-in/out, session expiry, ordinary user denial, disabled signups, reset access, RLS and protected admin functions.
- [ ] In Cloudflare Turnstile create a managed widget, add only approved hostnames, install its site and secret keys and test actual server verification. Confirm invalid tokens cannot save an inquiry. No dummy keys on production.
- [ ] Verify bucket privacy, PUT preflight, ETag, multipart retry, temporary cleanup, final verification and publishing. Scope [lifecycle](https://developers.cloudflare.com/r2/buckets/object-lifecycles/) to **temporary/** only. Expire temporary objects and abort incomplete multipart uploads after two days. Confirm permanent prefixes are unaffected. With approved test assets check HEAD, 206 seeking, invalid range, hiding and restored access. Never expose raw bucket credentials.
- [ ] Verify sender DNS, Gmail recipient and Reply-To. With permission test only controlled inboxes. Review desktop and mobile email, inbox placement, saved inquiry after provider failure, manual retry and duplicate prevention. Keep client confirmations off unless explicitly enabled after domain verification. Check Gmail compose and mail app manually without sending to clients. Confirm opening a composer leaves status unchanged.
- [ ] Verify real HTTPS staging on desktop and mobile, cookies after refresh, same-origin writes, upload limits, Worker logs, CPU and provider quotas. Verify private headers and staging noindex. Decide on hosting tier after measuring.
- [ ] Confirm analytics off or test opt-in, decline, preference reversal, GPC, signed-in exclusion, development separation, actual video retention, consent withdrawal and cleanup permissions with isolated data. Never seed production traffic.

## Recommended before launch

- [ ] Add approved hover preview, project overview, approach, format and platform where useful. Review toolkit logos, biography, professional experience, services, contact email, LinkedIn, other socials and every CTA. Test external links manually. Review empty sections and mobile cropping.
- [ ] Check iOS Safari, Android Chrome, Firefox and desktop Chromium on slow networks. Inspect all rotating phrases, menu, focus visibility, keyboard dialogs, 200% zoom, reduced motion, dark/light contrast, screen readers, image descriptions and captions against actual media. No automated score establishes accessibility.
- [ ] Run repeat Lighthouse tests with real fonts and representative media. Target 90+ performance and 95+ accessibility, SEO and best practices. Check LCP, interaction latency, CLS, cache headers and video waterfall. Resolve remaining historical lint separately.

## At approved launch and afterwards

- [ ] Check apex and www redirects, certificate, production origins and indexing flag. Inspect source on each public page. Confirm one title and canonical, OG/Twitter image accessible publicly, JSON-LD parses, 404 for unknown or unpublished projects, and noindex on admin.
- [ ] Open /robots.txt and /sitemap.xml on the canonical origin. Compare every listed project with Work. Validate XML and structured data, share previews and submit sitemap to Search Console. Verify publication changes using staging.
- [ ] Monitor 5xx and unavailable states, email failures, upload orphans and usage alerts. Review retention weekly and run approved cleanup on schedule. Rehearse recovery quarterly. Review CSP before tightening and assess HSTS after HTTPS is stable.
