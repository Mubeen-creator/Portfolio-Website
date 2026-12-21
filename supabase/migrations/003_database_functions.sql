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

