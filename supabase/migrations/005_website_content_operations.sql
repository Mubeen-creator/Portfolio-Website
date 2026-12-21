-- Apply once after Phase 3A. A missing end date alone does not imply current employment.
begin;
alter table public.experience add column is_current boolean not null default false
  check (not is_current or end_date is null);

create function public.studio_content_read(options jsonb)
returns jsonb language plpgsql stable security invoker set search_path='' as $$
declare result jsonb;
begin
  if not studio_private.is_administrator() then raise insufficient_privilege; end if;
  case options->>'section'
  when 'homepage' then
    select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb)
    into result from public.homepage_settings r;
  when 'about' then
    select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb)
    into result from public.site_settings r;
  when 'settings' then
    select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb)
    into result from public.site_settings r;
  when 'services' then
    select coalesce(jsonb_agg(to_jsonb(r) || jsonb_build_object('categories',array(select category_id from public.service_categories where service_id=r.id order by category_id)) order by r.display_order,r.id),'[]'::jsonb)
    into result from public.services r;
  when 'experience' then
    select coalesce(jsonb_agg(to_jsonb(r) order by r.display_order,r.id),'[]'::jsonb)
    into result from public.experience r;
  when 'tools' then
    select coalesce(jsonb_agg(to_jsonb(r) || jsonb_build_object('uses',(select count(*) from public.project_tools where tool_id=r.id)) order by r.display_order,r.id),'[]'::jsonb)
    into result from public.tools r;
  else raise exception 'invalid_section';
  end case;
  return result;
end $$;
revoke all on function public.studio_content_read(jsonb) from public,anon;
grant execute on function public.studio_content_read(jsonb) to authenticated;

-- Explicit column lists protect shared settings and prevent mass assignment.
create function public.studio_content_write(input jsonb)
returns boolean language plpgsql security invoker set search_path='' as $$
declare
  action text:=input->>'action';
  target uuid:=(input->>'id')::uuid;
  expected timestamptz:=(input->>'expected')::timestamptz;
  affected integer;
  links uuid[];
begin
  if not studio_private.is_administrator() then raise insufficient_privilege; end if;
  case input->>'section'
  when 'homepage' then
    declare v public.homepage_settings%rowtype;
    begin
      if action is distinct from 'save' then raise exception 'invalid_operation'; end if;
      v:=jsonb_populate_record(null::public.homepage_settings,input->'fields');
      if expected is not null then
        perform id from public.homepage_settings where id=target and updated_at=expected for update;
        if not found then raise exception 'stale_record'; end if;
      end if;
      insert into public.homepage_settings as existing (professional_title, headline, phrases, supporting_text, primary_cta, secondary_cta, hero_media_id, showreel_id, marquee, closing_cta, availability_label, show_availability, status)
      select v.professional_title, v.headline, v.phrases, v.supporting_text, v.primary_cta, v.secondary_cta, v.hero_media_id, v.showreel_id, v.marquee, v.closing_cta, v.availability_label, v.show_availability, v.status
      on conflict(singleton) do update set
        professional_title=excluded.professional_title,
        headline=excluded.headline,
        phrases=excluded.phrases,
        supporting_text=excluded.supporting_text,
        primary_cta=excluded.primary_cta,
        secondary_cta=excluded.secondary_cta,
        hero_media_id=excluded.hero_media_id,
        showreel_id=excluded.showreel_id,
        marquee=excluded.marquee,
        closing_cta=excluded.closing_cta,
        availability_label=excluded.availability_label,
        show_availability=excluded.show_availability,
        status=excluded.status
      where existing.updated_at=expected
      returning id into target;
      if target is null then raise exception 'stale_record'; end if;
    end;
  when 'about' then
    declare v public.site_settings%rowtype;
    begin
      if action is distinct from 'save' then raise exception 'invalid_operation'; end if;
      v:=jsonb_populate_record(null::public.site_settings,input->'fields');
      if expected is not null then
        perform id from public.site_settings where id=target and updated_at=expected for update;
        if not found then raise exception 'stale_record'; end if;
      end if;
      insert into public.site_settings as existing (full_name, professional_title, availability, biography, years_experience, workflow, profile_photo_id)
      select v.full_name, v.professional_title, v.availability, v.biography, v.years_experience, v.workflow, v.profile_photo_id
      on conflict(singleton) do update set
        full_name=excluded.full_name,
        professional_title=excluded.professional_title,
        availability=excluded.availability,
        biography=excluded.biography,
        years_experience=excluded.years_experience,
        workflow=excluded.workflow,
        profile_photo_id=excluded.profile_photo_id
      where existing.updated_at=expected
      returning id into target;
      if target is null then raise exception 'stale_record'; end if;
    end;
  when 'settings' then
    declare v public.site_settings%rowtype;
    begin
      if action is distinct from 'save' then raise exception 'invalid_operation'; end if;
      v:=jsonb_populate_record(null::public.site_settings,input->'fields');
      if expected is not null then
        perform id from public.site_settings where id=target and updated_at=expected for update;
        if not found then raise exception 'stale_record'; end if;
      end if;
      insert into public.site_settings as existing (website_name, brand_name, full_name, professional_title, availability, professional_email, social_links, seo, logo_id, favicon_id, share_image_id, theme, accent)
      select v.website_name, v.brand_name, v.full_name, v.professional_title, v.availability, v.professional_email, v.social_links, v.seo, v.logo_id, v.favicon_id, v.share_image_id, v.theme, v.accent
      on conflict(singleton) do update set
        website_name=excluded.website_name,
        brand_name=excluded.brand_name,
        full_name=excluded.full_name,
        professional_title=excluded.professional_title,
        availability=excluded.availability,
        professional_email=excluded.professional_email,
        social_links=excluded.social_links,
        seo=excluded.seo,
        logo_id=excluded.logo_id,
        favicon_id=excluded.favicon_id,
        share_image_id=excluded.share_image_id,
        theme=excluded.theme,
        accent=excluded.accent
      where existing.updated_at=expected
      returning id into target;
      if target is null then raise exception 'stale_record'; end if;
    end;
  when 'services' then
    declare v public.services%rowtype;
    begin
      if action='reorder' then
        perform id from public.services order by id for update;
        with requested as (
          select (x->>'id')::uuid id, (x->>'updated_at')::timestamptz stamp, n::integer pos
          from jsonb_array_elements(input->'order') with ordinality a(x,n)
        )
        update public.services t set display_order=r.pos from requested r
        where t.id=r.id and t.updated_at=r.stamp;
        get diagnostics affected=row_count;
        if affected<>jsonb_array_length(input->'order') or affected<>(select count(*) from public.services) then
          raise exception 'stale_record';
        end if;
        return true;
      end if;
      if target is not null then
        perform id from public.services where id=target and updated_at=expected for update;
        if not found then raise exception 'stale_record'; end if;
      end if;
      if action='delete' and input->>'confirmed'='true' and target is not null then
        delete from public.services where id=target;
        return true;
      end if;
      if action is distinct from 'save' then raise exception 'invalid_operation'; end if;
      v:=jsonb_populate_record(null::public.services,input->'fields');
      if target is null then
        insert into public.services (title, description, tagline, capabilities, deliverables, image_id, status,display_order)
        values (v.title, v.description, v.tagline, v.capabilities, v.deliverables, v.image_id, v.status,(select coalesce(max(display_order),0)+1 from public.services))
        returning id into target;
      else
        update public.services set
        title=v.title,
        description=v.description,
        tagline=v.tagline,
        capabilities=v.capabilities,
        deliverables=v.deliverables,
        image_id=v.image_id,
        status=v.status
        where id=target;
      end if;
      if jsonb_typeof(input->'fields'->'categories') is distinct from 'array' then raise exception 'missing_links'; end if;
      links:=array(select distinct value::uuid from jsonb_array_elements_text(input->'fields'->'categories'));
      delete from public.service_categories where service_id=target and not(category_id=any(links));
      insert into public.service_categories(service_id,category_id)
        select target,unnest(links) on conflict do nothing;
    end;
  when 'experience' then
    declare v public.experience%rowtype;
    begin
      if action='reorder' then
        perform id from public.experience order by id for update;
        with requested as (
          select (x->>'id')::uuid id, (x->>'updated_at')::timestamptz stamp, n::integer pos
          from jsonb_array_elements(input->'order') with ordinality a(x,n)
        )
        update public.experience t set display_order=r.pos from requested r
        where t.id=r.id and t.updated_at=r.stamp;
        get diagnostics affected=row_count;
        if affected<>jsonb_array_length(input->'order') or affected<>(select count(*) from public.experience) then
          raise exception 'stale_record';
        end if;
        return true;
      end if;
      if target is not null then
        perform id from public.experience where id=target and updated_at=expected for update;
        if not found then raise exception 'stale_record'; end if;
      end if;
      if action='delete' and input->>'confirmed'='true' and target is not null then
        delete from public.experience where id=target;
        return true;
      end if;
      if action is distinct from 'save' then raise exception 'invalid_operation'; end if;
      v:=jsonb_populate_record(null::public.experience,input->'fields');
      if target is null then
        insert into public.experience (company, role_title, description, start_date, end_date, is_current, status,display_order)
        values (v.company, v.role_title, v.description, v.start_date, v.end_date, v.is_current, v.status,(select coalesce(max(display_order),0)+1 from public.experience))
        returning id into target;
      else
        update public.experience set
        company=v.company,
        role_title=v.role_title,
        description=v.description,
        start_date=v.start_date,
        end_date=v.end_date,
        is_current=v.is_current,
        status=v.status
        where id=target;
      end if;
    end;
  when 'tools' then
    declare v public.tools%rowtype;
    begin
      if action='reorder' then
        perform id from public.tools order by id for update;
        with requested as (
          select (x->>'id')::uuid id, (x->>'updated_at')::timestamptz stamp, n::integer pos
          from jsonb_array_elements(input->'order') with ordinality a(x,n)
        )
        update public.tools t set display_order=r.pos from requested r
        where t.id=r.id and t.updated_at=r.stamp;
        get diagnostics affected=row_count;
        if affected<>jsonb_array_length(input->'order') or affected<>(select count(*) from public.tools) then
          raise exception 'stale_record';
        end if;
        return true;
      end if;
      if target is not null then
        perform id from public.tools where id=target and updated_at=expected for update;
        if not found then raise exception 'stale_record'; end if;
      end if;
      if action='delete' and input->>'confirmed'='true' and target is not null then
        if exists(select from public.project_tools where tool_id=target) then raise exception 'tool_assigned'; end if;
        delete from public.tools where id=target;
        return true;
      end if;
      if action is distinct from 'save' then raise exception 'invalid_operation'; end if;
      v:=jsonb_populate_record(null::public.tools,input->'fields');
      if target is null then
        insert into public.tools (name, tool_group, logo_id, visible,display_order)
        values (v.name, v.tool_group, v.logo_id, v.visible,(select coalesce(max(display_order),0)+1 from public.tools))
        returning id into target;
      else
        update public.tools set
        name=v.name,
        tool_group=v.tool_group,
        logo_id=v.logo_id,
        visible=v.visible
        where id=target;
      end if;
    end;
  else raise exception 'invalid_section';
  end case;
  return true;
end $$;
revoke all on function public.studio_content_write(jsonb) from public,anon;
grant execute on function public.studio_content_write(jsonb) to authenticated;
commit;
