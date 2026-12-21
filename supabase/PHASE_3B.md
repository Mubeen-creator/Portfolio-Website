# Website content administration

In Supabase SQL Editor, run the entire file `migrations/005_website_content_operations.sql` once on the existing Phase 3A project. Then optionally run `seeds/002_website_content.sql` before saving blank configurations. Do not repeat the installation or earlier migrations.

The import skips existing singletons, matching names and stable seed IDs, including renamed seed rows. It only attaches categories to newly inserted services, matching the static site's related filter by slug. If a category slug was customized, review assignments in Services. Existing tools created by project editing retain their group and visibility. Deleted seed rows can be recreated by running the import again.

## Stored formats

- Each homepage phrase is one text array item with a single LF separating the two display lines. Preserve trailing hyphens and case. Workflow steps use the first line for the title and the remaining text for the description.
- `experience.is_current` defaults to false. Current roles have no end date. Unknown dates can both be null.
- `social_links` is an object mapping profile names to HTTPS URLs. Use the lowercase key `linkedin` for LinkedIn. Missing links are omitted.
- `seo` is an object with optional keys `website`, `home`, `work`, `services`, `about` and `contact`. Each value is an object with optional string fields `title`, `description`, `socialTitle`, `socialDescription`, `socialType` and `card`. The website entry holds defaults. See the server validators in `src/lib/admin/content.ts`.
- About and Settings share the identity fields and the same row version. Saving either checks the original timestamp and only writes that section's columns. If an edit conflicts, copy the draft, reload, and reconcile it with the newer record.
- Reordering records takes effect immediately. Reordering items inside an editor takes effect on Save Changes. Local media previews never change the stored UUID.

## Verification

1. Edit a phrase on Homepage, move it, save and reload. Confirm the two lines and order.
2. Set a website SEO title. Edit the biography in About and confirm the SEO title remains. In two open tabs, attempt to save different edits based on the same version and check that the second save reports a conflict.
3. Assign a category to a test service. Verify its service count in Categories. Confirm that assigned tools cannot be deleted.
4. Sign out and back in, then reopen the editors and compare the saved values with Table Editor.

The public site still uses static data. Existing publication policies remain active in Supabase. Only use published status for content intended to be public. Keep private configuration out of published fields. A future public integration should explicitly select approved public fields and keep the administrator endpoints private.
