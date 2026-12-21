-- Run once instead of the individual migrations. Does not create an administrator.
begin;

-- 001_initial_schema
-- New installations only. Never merge unknown existing objects.
do $$
declare target text;
begin
  foreach target in array array['admin_profiles', 'media', 'categories', 'projects', 'project_categories', 'project_media', 'services', 'service_categories', 'experience', 'tools', 'project_tools', 'homepage_settings', 'site_settings', 'inquiries', 'activity_logs', 'analytics_events'] loop
    if to_regclass('public.' || target) is not null then
      raise exception 'Existing relation public.%. Inspect existing schema and data before applying this migration.',target;
    end if;
  end loop;
end $$;

create type public.publication_status as enum ('draft','published','hidden','archived');

create table public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role = 'admin'),
  active boolean not null default true,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.admin_profiles enable row level security;
revoke all on public.admin_profiles from public, anon, authenticated;

create table public.media (
  id uuid primary key default gen_random_uuid(),
  file_name text not null check (btrim(file_name) <> ''),
  original_file_name text not null check (btrim(original_file_name) <> ''),
  storage_provider text not null default 'r2' check (storage_provider in ('r2','local','supabase','external')),
  storage_path text not null check (btrim(storage_path) <> ''),
  file_type text not null check (file_type in ('image','video','thumbnail','preview','logo')),
  mime_type text not null check (mime_type ~ '^(image|video)/.+'),
  file_size bigint not null check (file_size >= 0),
  width integer check (width > 0),
  height integer check (height > 0),
  duration_seconds numeric(12,3) check (duration_seconds >= 0),
  thumbnail_id uuid references public.media(id) on delete set null check (thumbnail_id <> id),
  alt_text text,
  is_public boolean not null default false,
  unique(storage_provider, storage_path),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.media enable row level security;
revoke all on public.media from public, anon, authenticated;
create index media_thumbnail_id_idx on public.media (thumbnail_id);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (btrim(name) <> ''),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and slug <> 'all-work'),
  visible boolean not null default false,
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.categories enable row level security;
revoke all on public.categories from public, anon, authenticated;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (btrim(title) <> ''),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  brand text not null default '',
  description text not null default '',
  overview text not null default '',
  primary_category_id uuid references public.categories(id) on delete restrict,
  tags text[] not null default '{}',
  thumbnail_id uuid references public.media(id) on delete restrict,
  main_video_id uuid references public.media(id) on delete restrict,
  preview_video_id uuid references public.media(id) on delete set null,
  thumbnail_position text not null default 'center',
  external_video_url text check (external_video_url ~ '^https://'),
  duration_seconds numeric(12,3) check (duration_seconds >= 0),
  aspect_ratio text check (aspect_ratio ~ '^[1-9][0-9]*:[1-9][0-9]*$'),
  project_year integer check (project_year between 1900 and 9999),
  creative_approach text,
  professional_role text,
  target_platform text,
  creative_format text,
  featured boolean not null default false,
  status public.publication_status not null default 'draft',
  check (status <> 'published' or primary_category_id is not null),
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.projects enable row level security;
revoke all on public.projects from public, anon, authenticated;
create index projects_primary_category_id_idx on public.projects (primary_category_id);
create index projects_thumbnail_id_idx on public.projects (thumbnail_id);
create index projects_main_video_id_idx on public.projects (main_video_id);
create index projects_preview_video_id_idx on public.projects (preview_video_id);

create table public.project_categories (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  unique(project_id, category_id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.project_categories enable row level security;
revoke all on public.project_categories from public, anon, authenticated;
create index project_categories_category_id_idx on public.project_categories (category_id);

create table public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  media_id uuid not null references public.media(id) on delete restrict,
  caption text,
  unique(project_id, media_id),
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.project_media enable row level security;
revoke all on public.project_media from public, anon, authenticated;
create index project_media_media_id_idx on public.project_media (media_id);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null check (btrim(title) <> ''),
  description text not null default '',
  tagline text,
  capabilities text[] not null default '{}',
  deliverables text[] not null default '{}',
  image_id uuid references public.media(id) on delete set null,
  status public.publication_status not null default 'draft',
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.services enable row level security;
revoke all on public.services from public, anon, authenticated;
create index services_image_id_idx on public.services (image_id);

create table public.service_categories (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  unique(service_id,category_id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.service_categories enable row level security;
revoke all on public.service_categories from public, anon, authenticated;
create index service_categories_category_id_idx on public.service_categories (category_id);

create table public.experience (
  id uuid primary key default gen_random_uuid(),
  company text not null check (btrim(company) <> ''),
  role_title text,
  description text,
  start_date date,
  end_date date check (end_date >= start_date),
  status public.publication_status not null default 'draft',
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.experience enable row level security;
revoke all on public.experience from public, anon, authenticated;

create table public.tools (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (btrim(name) <> ''),
  tool_group text,
  logo_id uuid references public.media(id) on delete set null,
  visible boolean not null default false,
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.tools enable row level security;
revoke all on public.tools from public, anon, authenticated;
create index tools_logo_id_idx on public.tools (logo_id);

create table public.project_tools (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  tool_id uuid not null references public.tools(id) on delete restrict,
  unique(project_id,tool_id),
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.project_tools enable row level security;
revoke all on public.project_tools from public, anon, authenticated;
create index project_tools_tool_id_idx on public.project_tools (tool_id);

create table public.homepage_settings (
  id uuid primary key default gen_random_uuid(),
  singleton boolean not null default true unique check (singleton),
  professional_title text,
  headline text,
  phrases text[] not null default '{}',
  supporting_text text,
  primary_cta text,
  secondary_cta text,
  hero_media_id uuid references public.media(id) on delete set null,
  showreel_id uuid references public.media(id) on delete set null,
  marquee text[] not null default '{}',
  closing_cta text,
  availability_label text,
  show_availability boolean not null default false,
  status public.publication_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.homepage_settings enable row level security;
revoke all on public.homepage_settings from public, anon, authenticated;
create index homepage_settings_hero_media_id_idx on public.homepage_settings (hero_media_id);
create index homepage_settings_showreel_id_idx on public.homepage_settings (showreel_id);

create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  singleton boolean not null default true unique check (singleton),
  website_name text,
  brand_name text,
  full_name text,
  professional_title text,
  biography text,
  years_experience integer check (years_experience >= 0),
  workflow text[] not null default '{}',
  availability text,
  professional_email text,
  social_links jsonb not null default '{}' check (jsonb_typeof(social_links)='object'),
  seo jsonb not null default '{}' check (jsonb_typeof(seo)='object'),
  logo_id uuid references public.media(id) on delete set null,
  favicon_id uuid references public.media(id) on delete set null,
  profile_photo_id uuid references public.media(id) on delete set null,
  share_image_id uuid references public.media(id) on delete set null,
  theme text check (theme in ('dark','light','system')),
  accent text check (accent ~ '^#[a-fA-F0-9]{6}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
revoke all on public.site_settings from public, anon, authenticated;
create index site_settings_logo_id_idx on public.site_settings (logo_id);
create index site_settings_favicon_id_idx on public.site_settings (favicon_id);
create index site_settings_profile_photo_id_idx on public.site_settings (profile_photo_id);
create index site_settings_share_image_id_idx on public.site_settings (share_image_id);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 100),
  email text not null check (length(email)<=254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
  company text check (length(company)<=150),
  project_type text,
  budget text,
  project_details text not null check (length(btrim(project_details)) between 20 and 4000),
  status text not null default 'unread' check (status in ('unread','read','replied','archived')),
  starred boolean not null default false,
  internal_notes text not null default '',
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.inquiries enable row level security;
revoke all on public.inquiries from public, anon, authenticated;

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null check (btrim(action) <> ''),
  entity_type text,
  entity_id uuid,
  details jsonb not null default '{}' check (jsonb_typeof(details)='object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.activity_logs enable row level security;
revoke all on public.activity_logs from public, anon, authenticated;
create index activity_logs_actor_id_idx on public.activity_logs (actor_id);

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('visit','project_view','video_play','contact_submission')),
  project_id uuid references public.projects(id) on delete set null,
  page_path text,
  traffic_source text,
  device text,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.analytics_events enable row level security;
revoke all on public.analytics_events from public, anon, authenticated;
create index analytics_events_project_id_idx on public.analytics_events (project_id);

create unique index one_active_administrator on public.admin_profiles ((true)) where active;
create index projects_feed on public.projects(status,featured,display_order);
create index projects_updated on public.projects(updated_at desc);
create index projects_tags on public.projects using gin(tags);
create index media_library on public.media(file_type,created_at desc);
create index inquiries_folder on public.inquiries(status,submitted_at desc);
create index inquiries_stars on public.inquiries(submitted_at desc) where starred;
create index events_time on public.analytics_events(occurred_at desc,event_type);
create index logs_time on public.activity_logs(created_at desc);


-- 002_security_policies
-- Keep the definer helper out of the exposed public schema.
create schema if not exists studio_private;
revoke all on schema studio_private from public,anon,authenticated;
grant usage on schema studio_private to authenticated;

create function studio_private.is_administrator()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.admin_profiles p
    join auth.sessions s on s.user_id=p.user_id
    where p.user_id=auth.uid() and p.role='admin' and p.active
      and s.id::text=auth.jwt()->>'session_id'
      and (s.not_after is null or s.not_after > now())
  )
$$;
revoke all on function studio_private.is_administrator() from public,anon,authenticated;
grant execute on function studio_private.is_administrator() to authenticated;

-- Profile provisioning is SQL-owner only, even for the administrator.
grant select on public.admin_profiles to authenticated;
create policy own_active_profile on public.admin_profiles for select to authenticated
  using (user_id=(select auth.uid()) and (select studio_private.is_administrator()));

-- Explicitly enumerate the managed tables, never grant schema-wide privileges.
do $$
declare target text;
begin
  foreach target in array array['media', 'categories', 'projects', 'project_categories', 'project_media', 'services', 'service_categories', 'experience', 'tools', 'project_tools', 'homepage_settings', 'site_settings', 'inquiries', 'analytics_events'] loop
    execute format('grant select, insert, update, delete on public.%I to authenticated',target);
    execute format('create policy administrator_access on public.%I for all to authenticated
      using ((select studio_private.is_administrator()))
      with check ((select studio_private.is_administrator()))',target);
  end loop;
end $$;

grant select,insert on public.activity_logs to authenticated;
create policy admin_log_read on public.activity_logs for select to authenticated
  using ((select studio_private.is_administrator()));
create policy admin_log_append on public.activity_logs for insert to authenticated
  with check (actor_id=(select auth.uid()) and (select studio_private.is_administrator()));

-- No direct visitor inserts, including inquiries and analytics.
-- Public reads require explicit publication. Parent checks also apply to join rows.
-- Break the media / project_media RLS cycle without exposing private records.
create function studio_private.published_attachment(asset uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists(select 1 from public.project_media pm
    join public.projects p on p.id=pm.project_id
    join public.media m on m.id=pm.media_id
    where pm.media_id=asset and p.status='published' and m.is_public)
$$;
revoke all on function studio_private.published_attachment(uuid) from public;
grant execute on function studio_private.published_attachment(uuid) to anon, authenticated;

grant select on public.projects to anon, authenticated;
create policy published_content on public.projects for select to anon, authenticated
  using (status='published');

grant select on public.categories to anon, authenticated;
create policy published_content on public.categories for select to anon, authenticated
  using (visible);

grant select on public.services to anon, authenticated;
create policy published_content on public.services for select to anon, authenticated
  using (status='published');

grant select on public.experience to anon, authenticated;
create policy published_content on public.experience for select to anon, authenticated
  using (status='published');

grant select on public.tools to anon, authenticated;
create policy published_content on public.tools for select to anon, authenticated
  using (visible);

grant select on public.homepage_settings to anon, authenticated;
create policy published_content on public.homepage_settings for select to anon, authenticated
  using (status='published');

grant select on public.project_categories to anon, authenticated;
create policy published_content on public.project_categories for select to anon, authenticated
  using (exists(select 1 from public.projects p where p.id=project_id and p.status='published')
    and exists(select 1 from public.categories c where c.id=category_id and c.visible));

grant select on public.service_categories to anon, authenticated;
create policy published_content on public.service_categories for select to anon, authenticated
  using (exists(select 1 from public.services s where s.id=service_id and s.status='published')
    and exists(select 1 from public.categories c where c.id=category_id and c.visible));

grant select on public.project_tools to anon, authenticated;
create policy published_content on public.project_tools for select to anon, authenticated
  using (exists(select 1 from public.projects p where p.id=project_id and p.status='published')
    and exists(select 1 from public.tools t where t.id=tool_id and t.visible));

grant select on public.media to anon, authenticated;
create policy published_content on public.media for select to anon, authenticated
  using (is_public and (
      exists(select 1 from public.projects p where p.status='published' and media.id in (p.thumbnail_id,p.main_video_id,p.preview_video_id))
      or exists(select 1 from public.services s where s.status='published' and s.image_id=media.id)
      or exists(select 1 from public.tools t where t.visible and t.logo_id=media.id)
      or exists(select 1 from public.homepage_settings h where h.status='published' and media.id in (h.hero_media_id,h.showreel_id))
      or (select studio_private.published_attachment(media.id))
    ));

grant select on public.project_media to anon, authenticated;
create policy published_content on public.project_media for select to anon, authenticated
  using (exists(select 1 from public.projects p where p.id=project_id and p.status='published')
    and exists(select 1 from public.media m where m.id=media_id and m.is_public));



-- 003_database_functions
create function studio_private.touch_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.created_at=old.created_at;
  new.updated_at=clock_timestamp();
  return new;
end $$;
revoke all on function studio_private.touch_updated_at() from public, anon, authenticated;

do $$
declare target text;
begin
  foreach target in array array['admin_profiles', 'media', 'categories', 'projects', 'project_categories', 'project_media', 'services', 'service_categories', 'experience', 'tools', 'project_tools', 'homepage_settings', 'site_settings', 'inquiries', 'activity_logs', 'analytics_events'] loop
    execute format('create trigger set_updated_at before update on public.%I
      for each row execute function studio_private.touch_updated_at()',target);
  end loop;
end $$;

commit;

