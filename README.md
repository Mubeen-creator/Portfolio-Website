# Mubeen Portfolio — AI Creative & DTC Video Editor

A private, self-managed portfolio for Muhammad Mubeen. Visitors can explore published creative work, play videos and send project inquiries. The administrator dashboard manages content, categories, project media, SEO, inquiries and consent-based analytics.

## Architecture

- React and TypeScript with TanStack Start, file-based Router and React Query. Routes live in src/routes. The router generates src/routeTree.gen.ts.
- Vite 8 uses the official Tailwind CSS, TanStack Start, Nitro and React plugins. vite.config.ts selects src/server.ts for SSR, native TypeScript aliases and the Cloudflare Worker build. React Fast Refresh runs during development.
- Supabase provides PostgreSQL, Auth, RLS and restricted database functions. Public reads use a published-content projection. Authenticated server operations verify the active administrator profile.
- Private Cloudflare R2 stores media. The application signs direct uploads and controls published access and video ranges. Turnstile protects inquiries. Resend sends configured notifications. Analytics use first-party endpoints.

## Start locally

Use Node.js 24 and npm 11.19 or later in the 11.x line. The project .npmrc applies a one-day release age to new dependency resolution. The npm lockfile is authoritative. Run these PowerShell commands from the project root.

```powershell
npm.cmd ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Fill the ignored local file using [environment configuration](docs/ENVIRONMENT_CONFIGURATION.md). Never commit keys. VITE_ values are public build inputs. Only server-side development code loads private settings. In production supply those separately through Worker runtime bindings.

1. Use a separate Supabase development project. Follow [database setup](supabase/README.md), then the phase guides for migrations through 009. Check the migration ledger first. Do not replay the installer on an existing project. Disable public signup and provision the authorized administrator using supabase/setup_admin.sql.
2. Follow [private media setup](supabase/PHASE_5.md) for the bucket, scoped credentials, CORS and temporary object cleanup.
3. Configure [inquiries](supabase/PHASE_6.md) with the server gateway key and matching Turnstile keys. Keep client confirmations off. Use an isolated sender and recipient for authorized tests only.
4. Follow [analytics setup](supabase/PHASE_7.md) for the separate gateway key. Use the development environment and leave collection disabled until configured.

```powershell
npm.cmd run dev -- --port 8080 --strictPort
```

Open http://localhost:8080/ or http://localhost:8080/admin. Restart Vite after changing local environment variables. Use the dashboard to edit published settings, preview projects and manage notifications. Verify permissions before publishing new work.

## Validate and preview

```powershell
node --test tests/analytics.test.mjs
node_modules\.bin\tsc.cmd --noEmit
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

Preview uses pinned Wrangler through npx at http://127.0.0.1:8787/. Use isolated credentials because emulator requests can reach configured integrations. Keep generated .output and .wrangler directories out of Git. Use the generated Worker configuration with its matching static assets. The public sitemap requires a production origin and explicit indexing approval.

See [deployment](docs/PRODUCTION_DEPLOYMENT.md), [launch checks](docs/LAUNCH_CHECKLIST.md), [backup and recovery](docs/BACKUP_AND_RECOVERY.md) and [audit](docs/PHASE_8_AUDIT.md). Publishing and provider account changes require separate approval.
