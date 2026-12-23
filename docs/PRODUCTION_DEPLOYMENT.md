# Production deployment guide

**No deployment has been performed.** The preferred first candidate is Cloudflare Workers with static assets and the generated Nitro Worker. A static-only upload omits SSR, server functions, protected files and API routes.

## Local build and preview

Use a clean checkout with Node 24, npm 11 and isolated test services. From PowerShell at the repository root run the following. Use npm ci only in a fresh checkout with the committed npm lockfile.

```powershell
npm.cmd ci
node_modules\.bin\tsc.cmd --noEmit
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

Visit http://127.0.0.1:8787/ while preview is running. Ctrl+C stops it. For development use npm.cmd run dev -- --port 8080 --strictPort and http://localhost:8080/. Do not start a duplicate server. Preview runs the pinned Wrangler CLI via npx, which may download the tool. Local emulation still allows outgoing requests to configured services. Use test credentials only. The old vite preview looks for dist/server/server.js and returned 500 here.

Inspect .output/nitro.json and .output/server/wrangler.json after every build. Confirm cloudflare-module, index.mjs, no_bundle, ES modules, nodejs_compat, the generated compatibility date, and ASSETS pointing to .output/public. Keep the generated directory structure. Do not commit generated output. The generated name depends on the checkout directory, so verify the target account and Worker name before any future release.

[Node compatibility](https://developers.cloudflare.com/workers/runtime-apis/nodejs/process/) supplies process.env with nodejs_compat and dates from 2025-04-01. This build emitted 2026-12-22. Use a supported runtime date. Local emulation verified startup, routing and response headers. It did not prove live bindings, CPU budgets, real AWS SDK streaming, Turnstile or mail delivery. See [limits](https://developers.cloudflare.com/workers/platform/limits/) and [local CLI options](https://developers.cloudflare.com/workers/wrangler/commands/workers/).

## Future release, only with owner approval

1. Back up the release, database, private objects and settings. Prepare separate staging. Check the migration ledger against 001–009. Do not replay already applied SQL. Disable public signup in Supabase Auth, confirm one intended active administrator and verify a non-admin is rejected. Set Authentication URL Configuration to the exact HTTPS site and allow only required callback URLs. Remove unrelated development redirects from production.
2. Register the chosen domain separately. Add the zone to Cloudflare, reconcile existing DNS including MX and TXT, then use the assigned nameservers at the registrar. Wait for activation. Choose the apex as canonical. Configure [Worker Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) under Domains & Routes. Resolve conflicting records first. Cover www with a proxied host and active certificate. Redirect www permanently to the apex preserving path and query. Require HTTPS after checking certificates. Avoid redirect loops. Keep previews private and disable unused public alternate hosts.
3. Set [build inputs and runtime secrets](ENVIRONMENT_CONFIGURATION.md). Configure the real Turnstile widget for the exact production hostname. Keep the R2 bucket private, disable public development access, and restrict CORS to the actual browser origin. Example for the bucket's CORS settings follows.

```json
[{"AllowedOrigins":["https://example.org"],"AllowedMethods":["PUT"],"AllowedHeaders":["Content-Type"],"ExposeHeaders":["ETag"],"MaxAgeSeconds":3600}]
```

4. Under [Resend Domains](https://resend.com/docs/dashboard/domains/introduction) add the sending domain. Copy its actual SPF, DKIM and any requested MX records exactly. Avoid duplicate SPF records for the same name. Do not proxy mail records. Verify alignment and review DMARC reports before tightening policy. Set the verified sender. Leave confirmations off until the owner explicitly enables them.
5. After a separate release approval, configure a Worker build from the reviewed revision. Use npm ci and npm run build. The future publish command is `npx wrangler@4.176.2 deploy --config .output/server/wrangler.json --name YOUR_APPROVED_WORKER`. Never run it as a test. Stage first with separate resources and indexing off. Do not enable automatic production deployment on push without approval. Keep the prior Worker version available.
6. Test on HTTPS using the [launch checklist](LAUNCH_CHECKLIST.md). Rebuild with indexing enabled only for the canonical release. Inspect response headers, rendered source, robots and sitemap. Submit the sitemap in Search Console after validation.

## Runtime and troubleshooting

- Cache fingerprinted /assets/ files only. Avoid Cache Everything. Bypass shared caches for HTML, authenticated responses, /api/, /_serverFn/ and /files/. Preserve Set-Cookie, Range, Content-Range, content types and streaming. Large uploads use signed browser PUTs directly to R2. Do not proxy full uploads through the Worker. Measure CPU, memory and subrequests on representative reports, uploads and playback. Check for incomplete multipart uploads.
- SSR unavailable or contact rejected — verify build endpoint, publishable key, exact origins, paired widget keys, gateway provisioning and RPC grants. A page can render an unavailable state with HTTP 200. Monitor actual content as well as status. If a server function ID becomes stale, refresh, purge stale HTML and confirm client and server belong to one build.
- Login loops — check cookie security, origin, active admin profile and Supabase Auth status. Never put a service-role key in the client. Missing previews — check publication, verification, CORS, ETag exposure, object existence and range responses.
- The application enforces frame, object and base restrictions, nosniff, permissions and referrer controls. The wider HTML CSP is report-only. No reporting endpoint is provisioned. Review it with browser tooling in staging before enforcement, especially inline hydration, fonts, signed PUTs, embeds and Turnstile. Avoid global COEP that blocks cross-origin media. Add short-lived HSTS at the HTTPS edge only after all redirects and certificates are stable. No preload or includeSubDomains. Apply compatible static asset headers at the edge, since assets can bypass SSR.
- If real runtime limits block a launch, measure the failure before choosing a plan. A separate Nitro Node build on a managed Node service is a fallback requiring retesting of secrets, trusted proxy IPs, cookies and streaming. No hosting migration was made.
