-- Phase 3A. Apply once after 001–003. Existing RLS policies stay in force.
-- projects.primary_category_id is canonical. project_categories holds additional links only.
begin;

-- Abort on pre-existing conflicts rather than modifying someone's categories.
create unique index categories_name_folded on public.categories (lower(btrim(name)));

-- Existing foreign keys cascade additional links. Block category deletion before that happens.
create function studio_private.guard_category_removal() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if exists(select from public.projects where primary_category_id=old.id)
    or exists(select from public.project_categories where category_id=old.id)
    or exists(select from public.service_categories where category_id=old.id) then
    raise exception 'category_assigned' using errcode='23503';
  end if;
  return old;
end $$;
revoke all on function studio_private.guard_category_removal() from public,anon;
create trigger protect_assigned_categories before delete on public.categories
for each row execute function studio_private.guard_category_removal();

create function public.studio_portfolio_read(options jsonb)
returns jsonb language plpgsql stable security invoker set search_path = '' as $$
declare
  mode text := options->>'mode';
  term text := lower(coalesce(options->>'search',''));
  sorting text := options->>'sort';
  category uuid := nullif(options->>'category','')::uuid;
  page_no int := greatest(1,least(1000000,coalesce((options->>'page')::int,1)));
  page_size int := case mode when 'dashboard' then 4 when 'media' then 30 else 8 end;
  result jsonb;
begin
  if not studio_private.is_administrator() then raise insufficient_privilege; end if;
  if mode='media' then
    with matches as (
      select id,file_name,file_type,width,height,duration_seconds,created_at
      from public.media where position(term in lower(file_name))>0
    )
    select jsonb_build_object('total',(select count(*) from matches),'items',
      coalesce((select jsonb_agg(m) from (select * from matches order by created_at desc,id
       limit page_size offset ((page_no-1)*page_size)) m),'[]'::jsonb)) into result;
    return result;
  end if;
  if mode not in ('list','dashboard','categories','editor','search') or mode is null then
    raise exception 'invalid_request';
  end if;
  result := jsonb_build_object('total',0,'items','[]'::jsonb);
  if mode in ('list','categories','editor') then
    with usage as (
      select id as project_id,primary_category_id as category_id from public.projects
      union select project_id,category_id from public.project_categories
    )
    select result || jsonb_build_object('categories',coalesce(jsonb_agg(
      to_jsonb(c) || jsonb_build_object('projects',coalesce(u.n,0),'services',coalesce(s.n,0))
      order by c.display_order,c.name,c.id),'[]'::jsonb))
    into result from public.categories c
    left join (select category_id,count(*) n from usage group by category_id) u on u.category_id=c.id
    left join (select category_id,count(*) n from public.service_categories group by category_id) s on s.category_id=c.id;
  end if;
  if mode='categories' then
    return result || jsonb_build_object('total',(select count(*) from public.projects));
  end if;
  if mode='list' then
    result := result || jsonb_build_object('brands',array(select distinct brand from public.projects where brand<>'' order by brand));
  end if;
  if mode='dashboard' then
    select result || jsonb_build_object('stats',jsonb_build_object(
      'total',count(*),'published',count(*) filter(where status='published'),
      'draft',count(*) filter(where status='draft'),'hidden',count(*) filter(where status='hidden'),
      'archived',count(*) filter(where status='archived'),'featured',count(*) filter(where featured),
      'categories',(select count(*) from public.categories))) into result from public.projects;
  end if;
  with matches as materialized (
    select p.id,p.title,p.created_at,p.updated_at,p.display_order
    from public.projects p
    where (mode<>'editor' or p.id=(options->>'id')::uuid)
      and (term='' or position(term in lower(p.title))>0 or position(term in lower(p.brand))>0
           or position(term in lower(array_to_string(p.tags,',')))>0)
      and (category is null or p.primary_category_id=category or exists(
        select from public.project_categories pc where pc.project_id=p.id and pc.category_id=category))
      and (coalesce(options->>'brand','')='' or p.brand=options->>'brand')
      and (coalesce(options->>'status','')='' or p.status::text=options->>'status')
  ), page as (
    select id, row_number() over (order by
      case when mode='dashboard' then updated_at end desc,
      case when sorting='oldest' then created_at end,
      case when sorting='title' then lower(title) end,
      case when sorting='order' then display_order end,
      created_at desc,id) as pos from matches
    order by pos limit page_size offset ((page_no-1)*page_size)
  )
  select result || jsonb_build_object('total',(select count(*) from matches),
    'items',coalesce(jsonb_agg(
      to_jsonb(p) || jsonb_build_object(
        'category_name',c.name,
        'extra',array(select pc.category_id from public.project_categories pc
          where pc.project_id=p.id and pc.category_id is distinct from p.primary_category_id order by pc.category_id),
        'tools',array(select t.name from public.project_tools pt join public.tools t on pt.tool_id=t.id
          where pt.project_id=p.id order by pt.display_order,t.name),
        'support',array(select pm.media_id from public.project_media pm where pm.project_id=p.id order by pm.display_order,pm.id),
        'assets',coalesce((select jsonb_agg(jsonb_build_object('id',m.id,'file_name',m.file_name,'file_type',m.file_type,
          'url',case when m.storage_provider='external' and m.storage_path like 'https://%' then m.storage_path end))
          from public.media m where m.id in (p.thumbnail_id,p.main_video_id,p.preview_video_id)
          or exists(select from public.project_media pm where pm.project_id=p.id and pm.media_id=m.id)),'[]'::jsonb)
      ) order by page.pos),'[]'::jsonb))
    into result from page join public.projects p on p.id=page.id
    left join public.categories c on c.id=p.primary_category_id;
  return result;
end $$;
revoke all on function public.studio_portfolio_read(jsonb) from public,anon;
grant execute on function public.studio_portfolio_read(jsonb) to authenticated;

create function public.studio_project_write(input jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  op text := input->>'op';
  target uuid := (input->>'id')::uuid;
  source public.projects%rowtype;
  item public.projects%rowtype;
  link_ids uuid[];
  tool_name text;
  tool_key uuid;
  tool_order integer := 0;
  suffix integer := 1;
begin
  if not studio_private.is_administrator() then raise insufficient_privilege; end if;
  if op='archive_many' then
    link_ids:=array(select value::uuid from jsonb_array_elements_text(input->'ids'));
    update public.projects set status='archived',featured=false where id=any(link_ids);
    if (select count(*) from public.projects where id=any(link_ids))<>cardinality(link_ids) then raise exception 'missing_record'; end if;
    return link_ids[1];
  end if;
  if target is not null then
    select * into source from public.projects where id=target for update;
    if not found then raise exception 'missing_record'; end if;
    if input ? 'expected' and source.updated_at<>(input->>'expected')::timestamptz then raise exception 'stale_record'; end if;
  elsif op is distinct from 'save' then raise exception 'missing_record';
  end if;
  if op='delete' then
    if input->>'confirmed' is distinct from 'true' then raise exception 'confirmation_required'; end if;
    delete from public.projects where id=target;
  elsif op='duplicate' then
    item:=source;
    item.id:=gen_random_uuid();
    item.slug:=source.slug||'-copy';
    while exists(select from public.projects where slug=item.slug) loop
      suffix:=suffix+1;
      item.slug:=source.slug||'-copy-'||suffix;
    end loop;
    item.title:=source.title||' Copy';
    item.status:='draft';
    item.featured:=false;
    item.created_at:=now();
    item.updated_at:=now();
    insert into public.projects select item.*;
    insert into public.project_categories(project_id,category_id)
      select item.id,category_id from public.project_categories where project_id=target and category_id is distinct from item.primary_category_id;
    insert into public.project_tools(project_id,tool_id,display_order)
      select item.id,tool_id,display_order from public.project_tools where project_id=target;
    insert into public.project_media(project_id,media_id,caption,display_order)
      select item.id,media_id,caption,display_order from public.project_media where project_id=target;
    return item.id;
  elsif op='feature' then
    update public.projects set featured=(input->>'featured')::boolean where id=target;
  elsif op='status' then
    item.status:=(input->>'status')::public.publication_status;
    if item.status='published' and source.primary_category_id is null then raise exception 'primary_required'; end if;
    update public.projects set status=item.status,featured=case when item.status='published' then featured else false end where id=target;
  elsif op='save' then
    item:=jsonb_populate_record(null::public.projects,input->'fields');
    if item.status='published' and item.primary_category_id is null then raise exception 'primary_required'; end if;
    if jsonb_typeof(input->'extra') is distinct from 'array' or jsonb_typeof(input->'tools') is distinct from 'array'
       or jsonb_typeof(input->'support') is distinct from 'array' then raise exception 'invalid_request'; end if;
    if (item.thumbnail_id is not null and not exists(select from public.media where id=item.thumbnail_id and file_type in ('image','thumbnail')))
      or (item.main_video_id is not null and not exists(select from public.media where id=item.main_video_id and file_type in ('video','preview')))
      or (item.preview_video_id is not null and not exists(select from public.media where id=item.preview_video_id and file_type in ('video','preview'))) then
      raise exception 'invalid_media';
    end if;
    if target is null then
      item.id:=gen_random_uuid();
      item.created_at:=now();
      item.updated_at:=now();
      insert into public.projects select item.* returning id into target;
    else
      update public.projects set title=item.title,slug=item.slug,brand=item.brand,description=item.description,
        overview=item.overview,primary_category_id=item.primary_category_id,tags=item.tags,
        thumbnail_id=item.thumbnail_id,main_video_id=item.main_video_id,preview_video_id=item.preview_video_id,
        thumbnail_position=item.thumbnail_position,external_video_url=item.external_video_url,
        duration_seconds=item.duration_seconds,aspect_ratio=item.aspect_ratio,project_year=item.project_year,
        creative_approach=item.creative_approach,professional_role=item.professional_role,
        target_platform=item.target_platform,creative_format=item.creative_format,featured=item.featured,
        status=item.status,display_order=item.display_order where id=target;
    end if;

    -- Additional categories only. Foreign key failures roll the entire save back.
    link_ids:=array(select distinct value::uuid from jsonb_array_elements_text(input->'extra')
      where value::uuid is distinct from item.primary_category_id);
    delete from public.project_categories where project_id=target and not(category_id=any(link_ids));
    insert into public.project_categories(project_id,category_id)
      select target,unnest(link_ids) on conflict do nothing;

    -- Reuse tools by name. Creating a tool does not publish it.
    link_ids:='{}';
    for tool_name in select btrim(value) from jsonb_array_elements_text(input->'tools') loop
      select id into tool_key from public.tools where lower(name)=lower(tool_name) order by (name=tool_name) desc,id limit 1;
      if not found then
        insert into public.tools(name,visible) values(tool_name,false) returning id into tool_key;
      end if;
      if not tool_key=any(link_ids) then
        link_ids:=array_append(link_ids,tool_key);
        insert into public.project_tools(project_id,tool_id,display_order) values(target,tool_key,tool_order)
          on conflict(project_id,tool_id) do update set display_order=excluded.display_order;
        tool_order:=tool_order+1;
      end if;
    end loop;
    delete from public.project_tools where project_id=target and not(tool_id=any(link_ids));

    -- Keep existing captions, ordering and IDs on retained supporting links.
    link_ids:=array(select value::uuid from jsonb_array_elements_text(input->'support'));
    delete from public.project_media where project_id=target and not(media_id=any(link_ids));
    insert into public.project_media(project_id,media_id,display_order)
      select target,v,coalesce((select max(display_order) from public.project_media where project_id=target),0)+n::integer
      from unnest(link_ids) with ordinality as a(v,n)
      where not exists(select from public.project_media where project_id=target and media_id=v)
      on conflict do nothing;
  else raise exception 'invalid_request';
  end if;
  return target;
end $$;
revoke all on function public.studio_project_write(jsonb) from public,anon;
grant execute on function public.studio_project_write(jsonb) to authenticated;

create function public.studio_category_write(input jsonb)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  op text:=input->>'op';
  target uuid:=(input->>'id')::uuid;
  ids uuid[];
  label text:=btrim(input->>'name');
begin
  if not studio_private.is_administrator() then raise insufficient_privilege; end if;
  if op='reorder' then
    ids:=array(select value::uuid from jsonb_array_elements_text(input->'ids'));
    perform id from public.categories order by id for update;
    if (select count(*) from public.categories)<>cardinality(ids) or
       (select count(*) from public.categories where id=any(ids))<>cardinality(ids) then raise exception 'stale_record'; end if;
    update public.categories c set display_order=a.n::integer from unnest(ids) with ordinality a(v,n) where c.id=a.v;
    return ids[1];
  end if;
  if target is not null then
    perform id from public.categories where id=target for update;
    if not found then raise exception 'missing_record'; end if;
    if input ? 'expected' and (select updated_at from public.categories where id=target)<>(input->>'expected')::timestamptz then raise exception 'stale_record'; end if;
  elsif op is distinct from 'category' then raise exception 'missing_record';
  end if;
  if op='category' then
    if lower(label) ~ '^all[[:space:]]+work$' or input->>'slug'='all-work' then raise exception 'reserved_category'; end if;
    if target is null then
      insert into public.categories(name,slug,visible,display_order)
      values(label,input->>'slug',(input->>'visible')::boolean,coalesce((select max(display_order) from public.categories),0)+1)
      returning id into target;
    else
      update public.categories set name=label,slug=input->>'slug',visible=(input->>'visible')::boolean where id=target;
    end if;
    -- Assignment controls only change explicitly selected additional links.
    ids:=array(select value::uuid from jsonb_array_elements_text(input->'remove'));
    if exists(select from public.projects where id=any(ids) and primary_category_id=target) then raise exception 'change_primary'; end if;
    delete from public.project_categories where category_id=target and project_id=any(ids);
    update public.projects set updated_at=now() where id=any(ids);
    if (select count(*) from public.projects where id=any(ids))<>cardinality(ids) then raise exception 'missing_record'; end if;
    ids:=array(select value::uuid from jsonb_array_elements_text(input->'add'));
    update public.projects set updated_at=now() where id=any(ids);
    if (select count(*) from public.projects where id=any(ids))<>cardinality(ids) then raise exception 'missing_record'; end if;
    insert into public.project_categories(category_id,project_id)
      select target,id from public.projects where id=any(ids) and primary_category_id is distinct from target
      on conflict do nothing;
  elsif op='visibility' then
    update public.categories set visible=(input->>'visible')::boolean where id=target;
  elsif op='delete_category' and input->>'confirmed'='true' then
    delete from public.categories where id=target;
  else raise exception 'invalid_request';
  end if;
  return target;
end $$;
revoke all on function public.studio_category_write(jsonb) from public,anon;
grant execute on function public.studio_category_write(jsonb) to authenticated;
commit;
