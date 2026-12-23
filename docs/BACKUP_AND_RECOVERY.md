# Backup and recovery

This is a runbook. No new backup, account change, deletion or hosted restore was performed. Decide how much data and downtime are acceptable. A daily snapshot can lose a day of work. Back up again before releases and bulk edits.

## Keep independent copies

1. Supabase Dashboard → Database → Backups. Verify available restore points and retention for the actual plan. [Managed backups](https://supabase.com/docs/guides/platform/backups) depend on plan. Verify PITR separately if needed. For Free, plan independent exports. Store encrypted exports outside the checkout on a protected volume. Use matching Postgres client tools and secure password prompts. Example for the application schemas only, after confirming the correct database and creating a protected backup folder.

```powershell
pg_dump --host DB_HOST --port 5432 --username DB_USER --password --dbname postgres --format=custom --schema=public --schema=studio_private --file D:\Backups\portfolio.dump
pg_restore --list D:\Backups\portfolio.dump
```

Use unique dated filenames each time. Require TLS through the client configuration. Do not share the listing. This partial dump does not preserve managed Auth, all roles or external files. Record extensions, owner mappings, Auth settings, administrator identity and migration versions separately. Secure private inquiry data and expire backups according to the approved policy.
2. Keep originals on E:\ intact. Maintain another encrypted disk copy and an independent off-site copy. Export R2 permanent objects under their exact keys to separate storage using read-only credentials. Keep an inventory of sizes, MIME types, checksums and database media IDs for the same snapshot time. Example using a configured restricted AWS CLI profile and a new empty destination.

```powershell
aws s3 sync s3://BUCKET D:\Backups\media-DATE --endpoint-url https://ACCOUNT.r2.cloudflarestorage.com --profile portfolio-backup --exclude "temporary/*"
```

Never use a deleting mirror as your sole backup. Confirm read-back and sample playback. R2 lifecycle and multipart cleanup are not backups.
3. Keep 001–009, seeds, build lockfile and release identifier with every release. After a reviewed commit, use `git bundle create D:\Backups\studio-DATE.bundle --all` and `git bundle verify D:\Backups\studio-DATE.bundle`. A bundle excludes uncommitted changes. Treat history as private. Never force-push or rewrite published history.
4. Store runtime secrets, public build settings, DNS records, provider account recovery codes and prior Worker version IDs in an encrypted vault with recovery access. Test recovery access. For a lost admin password, use Supabase Auth recovery with an approved redirect or verified owner-controlled dashboard access. Recheck the same user ID and active admin profile. Never open signups to regain access.

## Restore rehearsal

Use an isolated development database matching the extensions, schemas and roles. Disable mail and analytics, use an empty test bucket, and prevent connections to production. Start with synthetic data. Inspect a schema dump before restoring into an empty compatible target. For a new application environment, an alternative is to apply migrations in order and restore compatible data only. Avoid restoring duplicate schema definitions.

```powershell
pg_restore --exit-on-error --single-transaction --host ISOLATED_HOST --username TEST_USER --password --dbname TEST_DATABASE D:\Backups\fixture.dump
```

Verify row counts, grants, restricted RPCs, active test admin, public visibility and private file denial. Restore sample objects and test byte seeking. Edit a test page and confirm a refresh shows the change. Record recovery duration, snapshot gap and failures. Repeat quarterly and before major schema changes.

## Incident decisions

- Bad application release — pause publishing, restore the previous Worker deployment and matching assets/settings, invalidate stale HTML, then retest login, pages, sitemap and files. A Worker rollback cannot undo database changes.
- Failed migration — stop writes, retain logs without secrets, check transaction state and ledger, restore a snapshot into isolation and rehearse a forward correction. Reconcile newer inquiries before an approved cutover. Never rerun the full installer on a live project.
- Lost content — compare the isolated snapshot, restore only approved fields through the CMS and keep recovered projects private until reviewed.
- Lost object — recover the original or backup to isolation, verify digest and ownership, then restore the approved object mapping or re-upload through Media and relink. Check poster, preview, range playback and draft exclusion. Without an independent copy recovery may be impossible.
