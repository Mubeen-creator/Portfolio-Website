# Studio database and administrator setup

Use the same Supabase project as the two variables in `.env.local`. Keep the publishable key and URL in those variables. Never add a database password, secret key or service role key to Vite. The dashboard has no anonymous preview fallback.

## First installation

1. Open **SQL Editor → New query** in the Supabase dashboard. Paste the complete contents of [install.sql](install.sql) and run once. It wraps all three migrations in a transaction. If a target relation already exists, stop and reconcile it with the migration history. Do not drop any tables. If you use the CLI instead, apply the numbered migrations in order and skip install.sql.
2. In **Authentication → Providers** enable email and password sign-in. Disable public signups under the project's sign-up settings. The site has no registration UI.
3. Go to **Authentication → Users → Add user → Create new user**. Enter your own professional email and choose a unique password there. Use Auto Confirm for your own verified address or confirm the email before continuing.
4. Open that user and copy the **User UID**. In a new SQL Editor query paste [setup_admin.sql](setup_admin.sql). Replace only `REPLACE_WITH_AUTH_USER_UUID` inside the quotes with that UID. Run the query. Do not put the edited query in Git. This script will not replace another administrator.
5. Open [Studio Administration](http://localhost:8080/admin/login) and sign in. The server checks the Auth user and the active administrator row before issuing HTTP-only cookies. Remember me keeps the session between browser restarts, subject to Auth session expiry. Without it the browser gets session cookies.
6. Refresh [Projects](http://localhost:8080/admin/projects). In a separate private window visit the same URL and check that it redirects to login. Sign out in the original window and verify that refreshing a dashboard URL redirects. An additional confirmed user without an admin profile must never get a dashboard session.

## Recovery

In Supabase Authentication email templates, include `{{ .Token }}` in **Reset password** so the email contains the numeric recovery code. From Authentication → Users choose the administrator and send a password recovery email. While signed out, open **Forgot Password?** on the local login page, enter the email, new password and code, then sign in again. Request a fresh code if a previous attempt consumed it. No email is sent from the website.

## Data boundary

The public portfolio still uses its static records. Dashboard edits remain temporary. No content is seeded or uploaded. Phase 3 should regenerate database types, map records and relationships, and call `requireAdministrator()` inside each private server operation. The browser client has a separate cookie namespace and cannot read the administrator session. Keep `studio_private` outside the exposed API schemas.

RLS uses the verified user ID and Auth session ID. Only the database owner provisions administrators. Public reads are limited to published content, visible categories and tools, and explicitly public media linked to published content. Site settings, inquiries, logs and analytics have no public access. Visitor submissions need a validated server endpoint in a later phase.

See the [Supabase TanStack Start guide](https://supabase.com/docs/guides/getting-started/quickstarts/tanstack), [RLS guide](https://supabase.com/docs/guides/database/postgres/row-level-security) and [email templates](https://supabase.com/docs/guides/auth/auth-email-templates).

