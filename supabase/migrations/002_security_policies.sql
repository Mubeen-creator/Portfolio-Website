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


