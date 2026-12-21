# Phase 4 public content

## Activation

In the existing Supabase project, open SQL Editor, create a new query, paste all of [006_public_website_content.sql](migrations/006_public_website_content.sql), and run it once. This is the only SQL required after Phase 3B. It creates a private media helper and a public read function in one transaction. It does not import data. Do not repeat installation, migrations 001–005 or the seeds.

Reload the [local homepage](http://localhost:8080/). Until migration 006 is available, the application shows a temporary content error with a retry button. An empty Work archive after a successful read is expected if no projects have been published.

## Data sources

| Surface | Database sources |
| --- | --- |
| Shared navigation, footer, contact, identity, appearance, metadata | site_settings, homepage_settings, media |
| Hero, animated headline, marquee and closing CTA | homepage_settings, media |
| Homepage selection and services work preview | published featured projects, categories, project_categories, media |
| Work archive and detail | projects, categories, project_categories, project_media, media, project_tools, tools |
| Services | services, service_categories, categories, tools, media |
| About | site_settings, experience, categories, tools, media |

The page loader calls one read-only RPC using the publishable key without an administrator session. The function uses a fixed empty search path, explicit field lists and publication checks on each parent and relationship. It exposes selected site identity, public contact and SEO values. No direct visitor grant is added to site_settings. Only use public profile URLs in social_links. The migration leaves existing table permissions and RLS policies in place.

The homepage shows up to six featured projects, Services up to three. Project details include adjacent records and up to three related projects sharing visible categories. Category changes on Work filter the loaded records locally. Fresh requests use no-store responses. No polling or live subscriptions run.

## Manual verification

1. Compare a published homepage headline, two-line phrase order, CTA labels and availability with the admin editor. Preview edits stay local until saved. Refresh the public page after a save.
2. In a test environment, assign a published project to two visible categories. Check that both filters find it and All Work counts it once. Hide one category and verify the project stays public. Verify its featured placement and order.
3. Check that an unpublished slug returns 404 in both a signed-in browser and a private window. Check the HTML title and network responses for private data.
4. Check a published service, its linked categories, experience dates and the visible toolkit order. Only roles explicitly marked current should show Present.
5. Check public email, valid profile links, logo and favicon. Check View Source for page-specific title, description and social metadata. Canonical links require an optional HTTPS production origin in VITE_SITE_URL. Leave it blank locally.
6. Check desktop and phone layouts, pause/resume the headline and carousel, and test reduced motion. Test media fallbacks with missing thumbnails. Confirm administrator login, editing and logout still work.

## Scope and compatibility

The existing schema has CTA labels but no destination fields. Work and Contact destinations remain fixed. Navigation structure, editorial copy without corresponding fields, decorative assets and service artwork fallbacks remain local. The original toolkit is text based. Public logo references are rendered when supplied. No demonstration projects were imported.

Public media uses HTTPS references on public external media rows, supported YouTube links and MP4/WebM video links. Other valid external project links can open separately. Storage uploads and signing are outside this phase. Contact delivery remains disabled.

## File inventory

Created

- public/portfolio-frame.svg
- src/lib/public/content.ts and useWebsite.ts
- src/components/theme/useTheme.ts
- supabase/migrations/006_public_website_content.sql
- supabase/PHASE_4.md

Modified

- .env.example
- src/routes/ — __root.tsx, index.tsx, work.index.tsx, work.$slug.tsx, services.tsx, about.tsx, contact.tsx
- src/components/home/ — Hero.tsx, SelectedWork.tsx, TypewriterHeadline.tsx
- src/components/work/ — WorkArchive.tsx, ArchiveProjectCard.tsx, ProjectDetail.tsx
- src/components/layout/ — Navbar.tsx, Footer.tsx
- src/components/contact/ — ContactPage.tsx, InquiryForm.tsx
- src/components/about/AboutPage.tsx, services/ServicesPage.tsx, shared/ToolkitCarousel.tsx, video/VideoPlayer.tsx
- src/components/theme/ — ThemeProvider.tsx, ThemeToggle.tsx
- src/components/admin/ — Categories.tsx, Collections.tsx, Projects.tsx (publication guidance)
- src/data/admin/preview.ts, src/lib/contact.ts, src/lib/supabase/database.types.ts, src/types/project.ts
