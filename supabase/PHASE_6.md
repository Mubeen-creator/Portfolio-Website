# Phase 6 | Contact form and inquiry inbox

## Activate the database connection

1. Open the intended Supabase project, confirm migrations 001–007 are already applied and take a backup. Use an isolated staging project first for test submissions.
2. In **SQL Editor → New query**, paste the complete [008_inquiry_management.sql](migrations/008_inquiry_management.sql) file including its final provisioning query. Run once. No earlier migration or seed needs rerunning.
3. The result contains one private value named `inquiry_server_key`. Copy it directly into your password manager and the server-only `INQUIRY_SERVER_KEY` variable in the project root's ignored `.env.local`. Do not share the result, include it in a screenshot or commit it. Only its digest is retained in the application database.
4. If the schema succeeded but the final query was skipped, run just the final block starting at `with generated` once. If the key was lost, rotate it with the query below using the SQL Editor. Replace the runtime secret everywhere and restart. Requests using the previous key will fail.

```sql
with generated as materialized (
  select replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '') as secret
), saved as (
  update studio_private.inquiry_auth
  set digest = sha256(convert_to(generated.secret, 'UTF8'))
  from generated where singleton returning singleton
)
select secret as inquiry_server_key from generated, saved;
```

The standard Supabase publishable key is public. An insert policy or submission RPC protected by that key alone would let callers skip Turnstile. This additional capability authorizes only the contact gateway, including queue claims. Keep it confidential like any database credential. The app needs no Supabase service-role key. Admin reads and mutations require both the existing administrator session and the database administrator check.

## Configure local development

Keep existing Supabase and R2 lines. Add missing lines only. The values below are placeholders and defaults. Never replace a populated secret with a blank line.

```dotenv
INQUIRY_SERVER_KEY=
RESEND_API_KEY=
CONTACT_NOTIFICATION_EMAIL=
CONTACT_FROM_EMAIL=onboarding@resend.dev
CONTACT_ADMIN_NOTIFICATIONS_ENABLED=true
CONTACT_AUTOREPLY_ENABLED=false
VITE_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
SITE_URL=http://localhost:8080
```

Only the Turnstile site key is browser-facing. The development origin defaults to http://localhost:8080. Administrator notifications default on and client replies default off. Only the string true, ignoring case, enables a supplied flag. Use false for both during storage-only testing. Keep SITE_URL separate from the existing VITE_SITE_URL for SEO.

Stop Vite with Ctrl+C and run `npm.cmd run dev -- --port 8080 --strictPort` from the repository root. Open [Admin Settings](http://localhost:8080/admin/settings) and choose **Contact and Notifications**. Check the database, contact connection, Turnstile and sender warnings. Presence checks do not verify provider accounts or delivery.

### Resend

1. Sign up or sign in at [Resend](https://resend.com/). Verify the account email. In **API Keys → Create API Key**, choose sending access and restrict the domain where available. Store the key as RESEND_API_KEY. See [API key permissions](https://resend.com/docs/dashboard/api-keys/introduction).
2. Set CONTACT_NOTIFICATION_EMAIL to the exact address registered with the Resend account. Use a bare email address without a display name. The [development sender restriction](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain) permits test sends only to your own account email. Keep client replies disabled. No purchased domain is needed for this setup.
3. When you intend to send one real message, select **Test Notification Email** and confirm. This uses only the configured administrator recipient. It can be used even when automatic notifications are disabled. Check Resend activity and the receiving inbox. Provider acceptance is distinct from delivery.
4. For client confirmations, add an owned domain or sending subdomain under **Domains**, publish the exact DNS records Resend supplies for SPF and DKIM, and wait for **Verified**. Follow the [domain verification guide](https://resend.com/docs/dashboard/domains/introduction). Set CONTACT_FROM_EMAIL to a mailbox on that domain, check the API key's scope, and test. Only then enable CONTACT_AUTOREPLY_ENABLED. The app suppresses client sends from resend.dev. Resend enforces custom-domain verification at send time. A sending-only key does not independently verify domain status in Settings.
5. Administrator mail uses the validated visitor address as Reply-To. The sender remains the configured mailbox. Client replies contain a greeting and next steps, with no dashboard URL or visitor message. Local dashboard links work only on the computer running the app.

### Cloudflare Turnstile

In Cloudflare Dashboard open **Turnstile → Add widget**, choose **Managed** and enter just the allowed hostname, without protocol, path or port. For local development use a separate widget allowing localhost or an official [testing pair](https://developers.cloudflare.com/turnstile/troubleshooting/testing/). Put the site key in VITE_TURNSTILE_SITE_KEY and its matching private key in TURNSTILE_SECRET_KEY. Restart after changes.

Publicly documented test fixtures for isolated local development only

| Behaviour | Site key | Test secret |
| --- | --- | --- |
| Success | `1x00000000000000000000AA` | `1x0000000000000000000000000000000AA` |
| Server rejection | `1x00000000000000000000AA` | `2x0000000000000000000000000000000AA` |
| Already spent | `1x00000000000000000000AA` | `3x0000000000000000000000000000000AA` |

Dummy credentials still permit real database writes and email attempts if connected to real services. Use isolated data and disable both email flags. Production rejects dummy keys, missing credentials and local origins. Configure the actual production hostname, set the public key before building and keep the paired secret in the runtime. The server checks [Siteverify](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) on every submission and checks the hostname and inquiry action with real keys. Tokens are short-lived and single-use. Retry verification if the challenge expires.

## Inbox and operations

Open [Inquiries](http://localhost:8080/admin/inquiries). Select a folder and search by name, email, company or description. Filter by type, budget and date. Dates for filtering and dashboard periods use Asia/Karachi. Lists use ten records per page. All Inquiries includes archived records. Open a message to see the full brief, copy the address or launch your email app. Mark read and replied explicitly. Opening the reply link does not change status. Save private notes before closing. Restore returns the previous status. Permanent deletion removes the inquiry and its mail history after confirmation.

The dashboard shows recent messages and total, unread, today, month and replied counts. Changes refresh the inbox and badges. Summary checks run while the dashboard is open at 90-second intervals. Use Refresh to fetch immediately.

### Delivery and retry

- The server validates the origin, JSON body, field allowlist, honeypot, lengths and challenge before saving. PostgreSQL stores the inquiry and independent mail jobs atomically. Requests reuse a UUID for unchanged retries. Identical normalized submissions within 15 minutes are acknowledged once.
- Rate limits include 12 challenge attempts per address per 10 minutes, 100 per Cloudflare network identifier or 500 across the fallback bucket, six saved messages per address per hour and one eligible confirmation per address per 24 hours. Network identifiers use a rotating keyed digest. Expired buckets are purged on subsequent attempts. Trust CF-Connecting-IP only behind a proxy that replaces it. No raw visitor IP is written to the inquiry tables.
- Delivery runs after commit and is awaited. A temporary provider failure gets one immediate retry with the same [Resend idempotency key](https://resend.com/docs/dashboard/emails/idempotency-keys). Accepted means the provider returned a message ID. No delivery webhook or background scheduler is installed.
- Open **Email activity** in an inquiry to retry a pending or failed job after fixing configuration. Interrupted claims unlock after 60 seconds. A channel allows up to six claims within 23 hours of its first attempt, inside Resend's 24-hour deduplication period. New submissions do not replay older jobs. Check provider activity manually before following up outside that window or changing a previously attempted payload. Disabled jobs remain disabled.

## Manual verification and troubleshooting

- [ ] Verify the migration and runtime key in Settings. If migration 008 is missing, run it once. For a connection warning, check the matching project, provisioning result and restart.
- [ ] On [Contact](http://localhost:8080/contact), try invalid fields, a valid brief and an expired challenge. Verify the form preserves entered data after failure. If verification is unavailable, check the allowed hostname, site/secret pair, ad blockers and challenges.cloudflare.com access.
- [ ] Verify one stored record after refresh and sign-in. Test search, pagination, notes, badges, archive and restore. Confirm private data is inaccessible signed out.
- [ ] With consent for real email, test the administrator recipient, HTML and text, Reply-To and dashboard link. For a 403 check the development recipient and verified domain. For a 401 check key scope and expiry. If storage succeeded, retry from the inbox instead of submitting again.
- [ ] Test a controlled client address after sender verification. Confirm automatic replies stay off when disabled. Verify spam limits and manual retry on staging.
- [ ] Before launch set SITE_URL to the exact HTTPS application origin, supply real Turnstile keys, configure server secrets through the hosting environment and ensure the runtime supports server environment variables. Preserve Origin and bypass caching for /api/inquiries. Keep request bodies, tokens and email content out of logs. Review personal-data retention, access and backups. Repeat on a physical phone and production-like staging.

## Implementation report

No new dependencies were installed. Resend uses its [HTTP API](https://resend.com/docs/api-reference/emails/send-email), Turnstile uses the official browser script and Siteverify, and the app reuses Supabase, React Query and Zod.

Checks used a temporary external test harness with PGlite, a fixture production build, Chrome at 390 and 1366 pixels, simulated authentication, mocked Turnstile, mocked Resend and simulated R2. TypeScript, modified-source lint, production build, migrations 001–008, form validation, durable duplicate and spam controls, inbox operations, dashboard statistics, email formatting, sender failure, retries, configuration flags, dummy-key safeguards, public content, login/logout and media regressions passed. No hosted migration, real inquiry or real email was used. Provider delivery, DNS, live challenges and hosted permissions still need manual verification before Phase 7 depends on them.

Suggested commit message — `feat: persist contact inquiries with Turnstile, admin inbox and Resend notifications`


### Created files

- `src/components/contact/Challenge.tsx`
- `src/lib/inquiries/inbox.ts`
- `src/lib/inquiries/mail.server.ts`
- `src/lib/inquiries/server.server.ts`
- `src/routes/api.inquiries.ts`
- `supabase/PHASE_6.md`
- `supabase/migrations/008_inquiry_management.sql`

### Modified files

- `.env.example`
- `src/components/admin/Content.tsx`
- `src/components/admin/Dashboard.tsx`
- `src/components/admin/Inquiries.tsx`
- `src/components/admin/Layout.tsx`
- `src/components/contact/InquiryForm.tsx`
- `src/data/admin/preview.ts`
- `src/data/site.ts`
- `src/lib/contact.ts`
- `src/lib/supabase/database.types.ts`
- `src/routeTree.gen.ts`
- `vite.config.ts`
