# Phase 5 | Private R2 media and the studio library

## Before using the new dashboard

Phase 5 needs migration 007 for project saves and library operations. The public site can still read Phase 4 content. No hosted changes are included in this setup. Use a test project and bucket first. Keep the existing Supabase settings and administrator account.

1. Open the [Cloudflare dashboard](https://dash.cloudflare.com/), create an account if necessary, verify your email and select the correct account.
2. Open **Storage & databases → R2 Object Storage → Overview**. Review the [R2 pricing and billing terms](https://developers.cloudflare.com/r2/pricing/) before accepting activation or entering billing details. Stop if you do not want to enable billing.
3. Select **Create bucket**. Name it **mubeen-portfolio-media**, use Automatic location, default jurisdiction and Standard storage. Leave the public development URL (r2.dev) disabled and connect no public custom domain. Leave the bucket private. No folders need creating.
4. In R2 Overview copy the account ID. Under the bucket's Settings find the S3 API endpoint. For the default jurisdiction use `https://<account-id>.r2.cloudflarestorage.com` without a bucket suffix. The SDK uses region `auto`.
5. In R2 Overview open **Manage API tokens**. Create a dedicated R2 account token, choose **Object Read & Write**, choose **Apply to specific buckets only** and select just this bucket. Save the **Access Key ID** and **Secret Access Key** in a password manager when shown. Use these S3 credentials, never the Cloudflare global API key. See [Cloudflare's token instructions](https://developers.cloudflare.com/r2/api/tokens/).
6. Open **bucket → Settings → CORS policy → Add**. Paste this JSON and save. The browser only uploads with PUT. The app server handles reads, multipart control and deletion. [R2 CORS reference](https://developers.cloudflare.com/r2/buckets/cors/)

```json
[
  {
    "AllowedOrigins": ["http://localhost:8080"],
    "AllowedMethods": ["PUT"],
    "AllowedHeaders": ["Content-Type"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

7. Under **Object lifecycle rules**, scope a rule to the exact prefix `temporary/` to delete temporary objects after two days and abort incomplete multipart uploads after two days. Leave permanent paths out of expiration rules. This covers browser crashes, late PUT retries and temporary cleanup failures.
8. In the repository root append the following to your existing ignored `.env.local`, filling in the blank credential fields locally. Preserve `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Never put R2 secrets in a VITE variable, screenshot, chat, tracked file or client code.

```dotenv
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=mubeen-portfolio-media
R2_ENDPOINT=
R2_IMAGE_MB=20
R2_THUMBNAIL_MB=10
R2_VIDEO_MB=2048
R2_PREVIEW_MB=100
R2_MULTIPART_MB=100
R2_PART_MB=16
```

A blank endpoint derives the default endpoint from the account ID. For a jurisdiction-specific bucket copy the corresponding S3 origin. Leave `R2_PUBLIC_BASE_URL` empty. This implementation uses the app origin for delivery. Size overrides use whole MiB, logos use the image limit, and part sizes must be 5–256 MiB. See [R2 upload limits](https://developers.cloudflare.com/r2/objects/upload-objects/).

9. Back up the intended Supabase project. In **SQL Editor → New query**, run [007_r2_media_management.sql](migrations/007_r2_media_management.sql) once, in full, after 001 through 006 have succeeded. For an existing Phase 4 installation run only 007. No seed or existing asset conversion is necessary. Confirm success before editing projects. The transaction adds an upload ledger, usage and access checks, gallery ordering and updates the public content projection.
10. Stop the local Vite process with Ctrl+C after environment changes. From the repository root run `npm.cmd run dev -- --port 8080 --strictPort`. Open [Media Library](http://localhost:8080/admin/media) as an administrator. **Test connection** checks bucket access. A real upload is still needed to verify PUT, CORS, copy and delete permissions.

## Upload, assign and publish

- Choose **Upload Media** and drop or select up to 12 files. Use JPEG, PNG, WebP, AVIF, MP4, WebM or browser-compatible MOV. Set each role and availability. Uploads start private. For video, review the generated poster, scrub and choose **Use current frame**, or supply a custom image. Use MP4 with H.264 and AAC for broad compatibility.
- Start the queue. Keep it open during transfer. Up to three parts transfer concurrently per file, with three attempts per failed part. Retry in the same open queue to reuse completed parts. Cancel before finalization to abort. Reopening the tab requires selecting the file again. Saved posters are separate library records and can remain unused after a failed or cancelled main upload.
- In Projects, choose existing files or upload into the main video, thumbnail, hover preview or gallery fields. Reorder with the arrows. Save Draft, review the preview, choose the primary category and publish when ready. A selected main video can populate duration, aspect and an empty thumbnail. Use Change media or Remove to edit just that assignment. Save the editor separately. The same picker handles homepage hero and showreel, profile, services, tools, branding, favicon and the social share image. Featured work uses the project media.
- Open a library item to preview, download, rename, edit alt text, inspect usage and change public eligibility. **Allow public delivery when published** must be enabled on both the video and its poster if both should be public. Global settings count as live assignments. Use Copy public URL only when offered.
- **Replace media** preserves the record ID, display name, visibility and all assignments after confirmation. It gives the stored file a new URL. Explicit project thumbnails remain separate assignments. Change them separately if necessary. Deletion requires zero uses and confirmation. Removing an assignment or deleting a project leaves the library file intact.
- **Clean up storage** permanently purges up to 20 expired, cancelled or retired sessions per run for the signed-in upload owner. Repeat as necessary. If an object removal fails, retry. Totals cover verified active objects. Counts also include library records such as external URLs. Compare against R2 for billed usage, temporary data, orphan objects and retired files. Cleanup does not scan or delete unrelated bucket contents.

## Access and storage

The server checks same-origin requests, the studio header and administrator session on the management route. Supabase checks the active administrator again. Uploads have a 24-hour session, a 40-open-session limit and a 60-starts-per-minute limit per administrator. Only short-lived [presigned PUT URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/) go to the uploading browser. They expire after 15 minutes and authorize a temporary object or part. The standard S3 signature includes the access key identifier and account endpoint. The secret stays server-side. Treat the complete URL as a temporary credential and redact query strings in diagnostics.

The server checks part sizes, object length, MIME and leading format bytes. It conditionally copies the verified temporary version into projects/videos, projects/gallery, projects/thumbnails, projects/previews or branding under a UUID filename. It checks the copy before committing the stable key and ETag to Supabase. Metadata and associations stay in PostgreSQL. Signature checks do not fully decode or scan files. Only trusted administrators should upload. Dimensions and duration come from browser decoding when available.

Public /files/<version>.<extension> requests check current verified status, public permission and live usage before streaming. Draft, archived and hidden assignments alone cannot grant access. Another live assignment can keep a shared asset public. Private /files/private-<media-id> reads require a current administrator session on each request. Responses use no-store. Revocation affects future requests and cannot recall bytes already downloaded. Existing external HTTPS assets remain subject to the external host's own permissions.

A single byte range returns 206 and enables seeking. The app streams from R2 without buffering whole videos. Playback uses the uploaded encode. Adaptive bitrate streaming would require separate renditions and a manifest. This implementation includes no transcoding. Use optimized posters, short muted hover clips and web-optimized source videos. Large originals still consume bandwidth and app requests for range reads.

## Live acceptance checklist

- [ ] Upload a small private image. Refresh, sign out, sign in and restart the server. Confirm the record and preview persist. Confirm a signed-out private request returns 404.
- [ ] Upload a compatible short video, set a frame, then try a video over 100 MiB. Interrupt a part and retry. Cancel a separate upload and check incomplete parts in R2.
- [ ] Assign both files to a draft, reorder the gallery and reload. Verify no anonymous access. Enable public delivery and publish. Check the homepage, Work and project detail in a private browser window.
- [ ] Play, pause and seek on a phone and desktop. Check a range request for 206, Content-Range and the expected MIME type. Confirm cards load posters before playback.
- [ ] Share one asset across two published projects, hide one and check the other. Hide the last public use and retry the old link. Verify used-file deletion is blocked. Replace a test file, verify the old URL fails and confirm cleanup on disposable data.
- [ ] Check homepage, tools, services, branding, share image, external assets and login/logout after configuration.

### Troubleshooting and future hosting

- **Configuration pending** — check the account ID, endpoint origin, bucket and server secrets, then restart Vite. If 007 is missing, apply it before using the library.
- **403 or signature error** — check the account and bucket pairing, credential scope, endpoint jurisdiction and system clock. Retry to sign again. Expired sessions need a new selection.
- **CORS or missing ETag** — use exactly http://localhost:8080 with no trailing slash in AllowedOrigins. Check the PUT preflight and ExposeHeaders. A different port or 127.0.0.1 is a different origin.
- **Verification failure** — select the original supported file with its correct extension, check its size and let every part complete. A MOV container alone does not guarantee browser playback.
- **404** — check upload completion, visibility, assignments, poster visibility and session status. Check that the URL is the current version.
- **Later hosting** — use a server runtime supporting TanStack Start, server environment secrets, streaming and range requests. Configure the R2 fields in its runtime secret store. Configure public Supabase values and VITE_SITE_URL using the final HTTPS app origin at build time. Add that exact HTTPS origin to AllowedOrigins, then remove development origins on a dedicated production bucket. Preserve Origin and Range through the proxy. Bypass shared caches for /files/* and /api/media. Keep direct bucket public access disabled. Repeat the live checklist against staging before launch.


## Implementation report

The runtime dependencies added are `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner`, both at `^3.1194.0`. The media routes run in the existing TanStack Start app. This change preserves the existing Supabase client, authentication and public layout.

### Created files

- `src/components/admin/UploadQueue.tsx`
- `src/lib/media/model.ts`
- `src/lib/media/r2.server.ts`
- `src/lib/media/upload.ts`
- `src/routes/api.media.ts`
- `src/routes/files.$name.ts`
- `supabase/PHASE_5.md`
- `supabase/migrations/007_r2_media_management.sql`

### Modified files

- `.env.example`
- `package-lock.json`
- `package.json`
- `src/components/admin/Content.tsx`
- `src/components/admin/ContentFields.tsx`
- `src/components/admin/Dashboard.tsx`
- `src/components/admin/Layout.tsx`
- `src/components/admin/Media.tsx`
- `src/components/admin/Portfolio.tsx`
- `src/components/admin/Projects.tsx`
- `src/components/work/ArchiveProjectCard.tsx`
- `src/components/work/ProjectDetail.tsx`
- `src/data/admin/preview.ts`
- `src/lib/admin/portfolio.ts`
- `src/lib/public/content.ts`
- `src/lib/supabase/database.types.ts`
- `src/routeTree.gen.ts`
- `src/types/project.ts`
- `vite.config.ts`

### Verification and handoff

- Passed TypeScript no-emit checks, ESLint on changed source files excluding the generated route tree, Git whitespace checks and a production build in an isolated directory using fixture Supabase configuration. The browser build scan found no R2 secret variable or AWS signing markers.
- Applied migrations 001 through 007 to an isolated PGlite database. Tested draft assignment, gallery reordering, access decisions, shared usage, protected deletion, replacement, retirement and cleanup. This did not touch hosted records.
- Tested management and delivery handlers with simulated administrator sessions and S3 responses. Covered missing and invalid configuration, unsigned access denial, unsupported and oversized inputs, invalid signatures, retry, multipart completion and cancellation, idempotent finalization, private denial and public range responses.
- Tested the production build in Chrome with fixture APIs at 390 and 1366 pixels. Checked public routes, filtering, login and logout, content changes, media picker, multi-file queue, frame selection, retry after an interrupted part, missing ETag handling and inline playback of a generated WebM clip. The Work listing and project page requested no WebM before play. This was a viewport simulation. The local test harness lives outside the repository.
- Live R2 permissions, CORS, durable storage after restart, large transfers, deployed runtime limits, real-device playback and production performance remain unverified. Complete the acceptance checklist before relying on Phase 5 for Phase 6 media work.

Suggested commit message: `feat: integrate private Cloudflare R2 media library and gated portfolio playback`
