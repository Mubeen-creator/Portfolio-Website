# Environment configuration

Use the tracked [.env.example](../.env.example) as a name checklist. Never copy over an existing .env.local. Local Vite reads that ignored file at startup. Restart after changing it. Use a separate Supabase project, bucket, site keys and sender for staging. Keep secrets in a password manager. Never paste them into tickets, source, build logs or VITE_ names.

## Public build inputs

Set in the build environment **before** npm run build. A dashboard runtime change alone cannot update the browser bundle. All are visible to visitors.

| Name | Value to supply |
| --- | --- |
| VITE_SUPABASE_URL | Project HTTPS endpoint from Supabase Connect |
| VITE_SUPABASE_PUBLISHABLE_KEY | Matching sb_publishable_ key from API Keys. Never a secret or service role |
| VITE_TURNSTILE_SITE_KEY | Public key from the production Turnstile widget |
| VITE_SITE_URL | Canonical HTTPS origin without a path, query or port |
| VITE_ALLOW_INDEXING | false until launch. Set true only on the production build |

## Worker runtime

Under Workers & Pages select the Worker, Settings, Variables and Secrets. Use Secret for the following. Do not rely on a local env file being included in the Worker.

- R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY from a bucket-scoped object read/write token. Store both privately.
- RESEND_API_KEY with sending permission for the verified sender.
- TURNSTILE_SECRET_KEY paired with the build's site key.
- INQUIRY_SERVER_KEY and ANALYTICS_SERVER_KEY are separate server gateway values provisioned with migrations 008 and 009. Retrieve the original saved values. Avoid re-running migrations to retrieve keys. For a new isolated installation follow [Phase 6](../supabase/PHASE_6.md) and [Phase 7](../supabase/PHASE_7.md). Analytics needs its key when enabled.
- CONTACT_NOTIFICATION_EMAIL is private configuration. Your Gmail inbox can remain the recipient. Keep it outside the public bundle.

Example non-secret settings for a future production release. Replace example.org and the identifiers. These are illustrative values only.

```dotenv
SITE_URL=https://example.org
R2_ACCOUNT_ID=<account identifier>
R2_BUCKET_NAME=<private bucket>
R2_ENDPOINT=https://<account identifier>.r2.cloudflarestorage.com
CONTACT_FROM_EMAIL=hello@example.org
CONTACT_ADMIN_NOTIFICATIONS_ENABLED=true
CONTACT_AUTOREPLY_ENABLED=false
ANALYTICS_ENABLED=false
ANALYTICS_ENVIRONMENT=production
ANALYTICS_RETENTION_DAYS=90
ANALYTICS_TIMEZONE=Asia/Karachi
```

Set VITE_SITE_URL to the same origin as SITE_URL. SITE_URL validates contact origin and is used in emails. R2_ENDPOINT is optional for the standard account endpoint. Use the actual regional endpoint when required. Explicitly set the bucket name. Optional R2 limits in MiB are R2_IMAGE_MB=20, R2_THUMBNAIL_MB=10, R2_VIDEO_MB=2048, R2_PREVIEW_MB=100, R2_MULTIPART_MB=100 and R2_PART_MB=16. Confirm part sizes and browser upload limits with representative media.

Use a valid IANA time zone and retention of 7–730 days. Confirm notices, consent, the correct gateway key and the production environment before enabling analytics. Cleanup is manual under Analytics management. Review the environment and cutoff first. No scheduler was installed. Switching off ingestion does not delete records.

## Local and preview only

Use SITE_URL=http://localhost:8080 and ANALYTICS_ENVIRONMENT=development for Vite. Leave indexing off. Dummy Turnstile pairs are for local development only. The resend.dev test sender is restricted and unsuitable for customer confirmations. The local file currently selects a test sender with confirmations disabled. For local Wrangler use only isolated test bindings, via an ignored .dev.vars beside the generated config if needed. Never place production secrets in build artifacts. Do not copy a test bindings file to a deployment. See [Cloudflare environment variables](https://developers.cloudflare.com/workers/configuration/environment-variables/).
