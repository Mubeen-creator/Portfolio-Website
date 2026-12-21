-- Phase 5. Existing media and references stay intact.
begin;
create table studio_private.uploads (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null default auth.uid(),
 created_at timestamptz not null default now(),
 expires_at timestamptz not null default now()+interval '24 hours',
 state text not null default 'open' check(state in ('open','ready','cancelled','retired','removed')),
 spec jsonb not null,
 finalizing_until timestamptz,
 multipart_id text,
 media_id uuid,
 object_key text unique,
 etag text,
 verified_at timestamptz
);
alter table studio_private.uploads enable row level security;
revoke all on studio_private.uploads from public,anon,authenticated;
create index uploads_owner_idx on studio_private.uploads(owner_id,created_at);
create index uploads_media_idx on studio_private.uploads(media_id,state);
-- R2 metadata is served exclusively through the filtered projections below.
create policy r2_metadata_private on public.media as restrictive for select to anon using(storage_provider<>'r2');

create policy r2_metadata_admin on public.media as restrictive for select to authenticated
 using(storage_provider<>'r2' or (select studio_private.is_administrator()));

create view studio_private.media_usage as
 select p.thumbnail_id asset,'Project thumbnail / '||p.title label,p.status='published' live from public.projects p
 union all select main_video_id,'Main video / '||title,status='published' from public.projects
 union all select preview_video_id,'Hover clip / '||title,status='published' from public.projects
 union all select pm.media_id,'Gallery / '||p.title,p.status='published' from public.projects p join public.project_media pm on pm.project_id=p.id
 union all select hero_media_id,'Homepage / Hero',status='published' from public.homepage_settings
 union all select showreel_id,'Homepage / Showreel',status='published' from public.homepage_settings
 union all select image_id,'Service / '||title,status='published' from public.services
 union all select logo_id,'Tool / '||name,visible from public.tools
 union all select profile_photo_id,'About / Profile',true from public.site_settings
 union all select logo_id,'Brand / Logo',true from public.site_settings
 union all select favicon_id,'Brand / Favicon',true from public.site_settings
 union all select share_image_id,'SEO / Share image',true from public.site_settings;
revoke all on studio_private.media_usage from public,anon,authenticated;

create function studio_private.eligible(asset_id uuid) returns boolean
language sql stable security invoker set search_path='' as $$
 select exists(select from studio_private.media_usage u where u.asset=asset_id and u.live)
 or exists(select from public.media v join studio_private.media_usage u on u.asset=v.id
   where v.thumbnail_id=asset_id and v.is_public and v.file_type in ('video','preview') and u.live)
$$;
revoke all on function studio_private.eligible(uuid) from public,anon,authenticated;

create or replace function studio_private.public_asset(asset uuid,kinds text[])
returns text language sql stable security invoker set search_path='' as $$
 select case when m.storage_provider='external' and m.storage_path ~ '^https://[^/@[:space:]]+(/[^[:space:]]*)?$' then m.storage_path
  when m.storage_provider='r2' and u.verified_at is not null and studio_private.eligible(m.id)
  then '/files/'||u.id||'.'||split_part(u.object_key,'.',2) end
 from public.media m left join studio_private.uploads u on u.media_id=m.id and u.state='ready' and u.object_key=m.storage_path
 where m.id=asset and m.is_public and m.file_type=any(kinds)
$$;

-- Return no original names, upload sessions or relationship data to public visitors.
create function public.website_file(token uuid) returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('key',u.object_key,'mime',u.spec->>'mime','bytes',(u.spec->>'bytes')::bigint,'etag',u.etag)
 from studio_private.uploads u join public.media m on m.id=u.media_id and m.storage_path=u.object_key
 where u.id=token and u.state='ready' and u.verified_at is not null and m.storage_provider='r2'
 and m.is_public and studio_private.eligible(m.id)
$$;
revoke all on function public.website_file(uuid) from public;
grant execute on function public.website_file(uuid) to anon,authenticated;

create function public.studio_media(input jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 op text:=input->>'op';
 target uuid:=(input->>'id')::uuid;
 item public.media%rowtype;
 session studio_private.uploads%rowtype;
 details jsonb:=input->'spec';
 result jsonb;
begin
 if not studio_private.is_administrator() then raise insufficient_privilege; end if;
 if op in ('list','stats') then
   with uses as (
     select asset,array_agg(label order by label) labels from (
       select asset,label from studio_private.media_usage where asset is not null
       union all select thumbnail_id,'Video poster / '||file_name from public.media where thumbnail_id is not null
     ) x group by asset
   ), files as materialized (
     select m.id,m.file_name,m.original_file_name,m.file_type,m.file_size,m.width,m.height,m.duration_seconds,
       m.mime_type,m.thumbnail_id,m.is_public,m.alt_text,m.created_at,m.updated_at,
       coalesce(uses.labels,'{}') as usages,
       u.verified_at is not null as tracked,
       case when m.storage_provider='external' and m.storage_path like 'https://%' then m.storage_path end as external,
       case when m.is_public and studio_private.eligible(m.id) then studio_private.public_asset(m.id,array[m.file_type]) end as url
     from public.media m left join uses on uses.asset=m.id
     left join studio_private.uploads u on u.media_id=m.id and u.state='ready' and u.object_key=m.storage_path
   ), filtered as (
     select * from files where (target is null or id=target)
      and (coalesce(input->>'kind','')='' or file_type=input->>'kind'
        or (input->>'kind'='unused' and cardinality(usages)=0)
        or (input->>'kind'='cover' and file_type in ('image','thumbnail'))
        or (input->>'kind'='visual' and file_type in ('image','logo','thumbnail'))
        or (input->>'kind'='motion' and file_type in ('video','preview')))
      and (coalesce(input->>'visibility','')='' or is_public::text=input->>'visibility')
      and position(lower(coalesce(input->>'search','')) in lower(file_name||' '||original_file_name))>0
   ), page as (
     select * from filtered order by
       case when input->>'sort'='largest' then file_size end desc,
       case when input->>'sort'='name' then lower(file_name) end,
       case when input->>'sort'='oldest' then created_at end,
       created_at desc,id limit 12 offset (greatest(1,(input->>'page')::int)-1)*12
   )
   select case when op='list' then jsonb_build_object('items',coalesce((select jsonb_agg(page) from page),'[]'),'total',(select count(*) from filtered))
   else (select jsonb_build_object('count',count(*),'videos',count(*) filter(where mime_type like 'video/%'),
    'images',count(*) filter(where mime_type like 'image/%'),'unused',count(*) filter(where cardinality(usages)=0),
    'bytes',coalesce(sum(file_size) filter(where tracked),0),
    'thumbnails',coalesce(sum(file_size) filter(where tracked and file_type='thumbnail'),0),
    'previews',coalesce(sum(file_size) filter(where tracked and file_type='preview'),0),
    'largest',array(select file_name||' / '||file_size from files where tracked order by file_size desc limit 3),
    'recent',array(select file_name from files where tracked order by created_at desc limit 3)
   ) from files) end into result;
   return result;
 end if;
 if op='begin' then
   perform pg_advisory_xact_lock(hashtext(auth.uid()::text));
   if (select count(*) from studio_private.uploads where owner_id=auth.uid() and created_at>now()-interval '1 minute')>=60
    or (select count(*) from studio_private.uploads where owner_id=auth.uid() and state='open' and expires_at>now())>=40 then raise exception 'limit_reached';end if;
   if details->>'replace' is not null then
     select * into item from public.media where id=(details->>'replace')::uuid;
     if not found or item.file_type<>details->>'kind' or details->>'expected' is null or item.updated_at<>(details->>'expected')::timestamptz then raise exception 'stale_record';end if;
   end if;
   insert into studio_private.uploads(spec) values(details) returning * into session;
   return to_jsonb(session);
 end if;
 if op in ('read','update','delete') then
   select * into item from public.media where id=target for update;
   if not found then raise exception 'missing_record';end if;
   if op='read' then
     select * into session from studio_private.uploads where media_id=target and state='ready' and object_key=item.storage_path;
     return jsonb_build_object('key',session.object_key,'mime',session.spec->>'mime','bytes',item.file_size,'etag',session.etag,
       'external',case when item.storage_provider='external' then item.storage_path end);
   end if;
   if item.updated_at is distinct from (input->>'expected')::timestamptz then raise exception 'stale_record';end if;
   if op='update' then
     update public.media set file_name=input->>'name',alt_text=input->>'alt',is_public=(input->>'visible')::boolean where id=target;
   else
     if input->>'confirmed' is distinct from 'true' or exists(select from studio_private.media_usage where asset=target)
       or exists(select from public.media where thumbnail_id=target) then raise exception 'in_use';end if;
     update studio_private.uploads set state='retired' where media_id=target and state='ready';
     delete from public.media where id=target;
   end if;
   return to_jsonb(target);
 end if;
 if op='pending' then
   return coalesce((select jsonb_agg(id) from (select id from studio_private.uploads where owner_id=auth.uid()
     and (state in ('retired','cancelled') or (state='open' and expires_at<now())) order by created_at limit 20) q),'[]');
 end if;
 select * into session from studio_private.uploads where id=target and owner_id=auth.uid() for update;
 if not found then raise exception 'missing_record';end if;
 if op='session' then return to_jsonb(session);end if;
 if op='removed' and (session.state in ('retired','cancelled') or (session.state='open' and session.expires_at<now())) then
   update studio_private.uploads set state='removed' where id=target;return 'true';
 end if;
 if op='release' and session.state='open' then
   update studio_private.uploads set finalizing_until=null where id=target;return 'true';
 end if;
 if op in ('claim','cancel') and session.finalizing_until>now() then raise exception 'busy';end if;
 if op='cancel' and session.state='open' then
   update studio_private.uploads set state='cancelled' where id=target;return 'true';
 end if;
 if session.state='ready' and op='finish' then return to_jsonb(session.media_id);end if;
 if session.state<>'open' or session.expires_at<=now() then raise exception 'expired';end if;
 if op='multipart' and session.multipart_id is null then
   update studio_private.uploads set multipart_id=input->>'upload' where id=target;
   return 'true';
 end if;
 if op='claim' then
   update studio_private.uploads set finalizing_until=now()+interval '10 minutes' where id=target;return 'true';
 end if;
 if op='finish' then
   details:=session.spec;
   if session.finalizing_until is null or session.finalizing_until<=now() or input->>'key' is null or input->>'key' is distinct from
    ((case details->>'kind' when 'image' then 'projects/gallery' when 'thumbnail' then 'projects/thumbnails' when 'logo' then 'branding' when 'video' then 'projects/videos' when 'preview' then 'projects/previews' end)
    ||'/'||target::text||'.'||(case details->>'mime' when 'image/jpeg' then 'jpg' when 'image/png' then 'png' when 'image/webp' then 'webp' when 'image/avif' then 'avif' when 'video/mp4' then 'mp4' when 'video/webm' then 'webm' when 'video/quicktime' then 'mov' end))
    or (input->>'poster' is not null and (details->>'kind' not in ('video','preview') or not exists(select from public.media where id=(input->>'poster')::uuid and file_type in ('image','thumbnail'))))
    or input->>'etag' is null then raise exception 'invalid_upload'; end if;
   if details->>'replace' is null then
     insert into public.media(file_name,original_file_name,storage_path,file_type,mime_type,file_size,width,height,duration_seconds,is_public,thumbnail_id)
       values(details->>'name',details->>'name',input->>'key',details->>'kind',details->>'mime',(details->>'bytes')::bigint,
       (details->>'width')::int,(details->>'height')::int,(details->>'duration')::numeric,(details->>'visible')::boolean,(input->>'poster')::uuid) returning id into item.id;
   else
     select * into item from public.media where id=(details->>'replace')::uuid for update;
     if not found or item.updated_at is distinct from (details->>'expected')::timestamptz then raise exception 'stale_record';end if;
     update studio_private.uploads set state='retired' where media_id=item.id and state='ready';
     update public.media set original_file_name=details->>'name',storage_provider='r2',storage_path=input->>'key',
       mime_type=details->>'mime',file_size=(details->>'bytes')::bigint,width=(details->>'width')::int,height=(details->>'height')::int,
       duration_seconds=(details->>'duration')::numeric,thumbnail_id=coalesce((input->>'poster')::uuid,item.thumbnail_id)
       where id=item.id;
   end if;
   update studio_private.uploads set state='ready',media_id=item.id,object_key=input->>'key',etag=input->>'etag',verified_at=now() where id=target;
   return to_jsonb(item.id);
 end if;
 raise exception 'invalid_operation';
end $$;
revoke all on function public.studio_media(jsonb) from public,anon;
grant execute on function public.studio_media(jsonb) to authenticated;

create function public.studio_project_gallery_save(input jsonb) returns uuid language plpgsql security invoker set search_path='' as $$
declare target uuid;
begin
 if not studio_private.is_administrator() or input->>'op' is distinct from 'save' then raise insufficient_privilege;end if;
 target:=public.studio_project_write(input);
 update public.project_media pm set display_order=a.pos::integer
 from jsonb_array_elements_text(input->'support') with ordinality a(value,pos)
 where project_id=target and pm.media_id=a.value::uuid;
 return target;
end $$;
revoke all on function public.studio_project_gallery_save(jsonb) from public,anon;
grant execute on function public.studio_project_gallery_save(jsonb) to authenticated;
create or replace function public.website_page(page text, project_slug text default null)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare
  images text[]:=array['image','thumbnail','logo'];
  videos text[]:=array['video','preview'];
  result jsonb:='{}';
  items jsonb;
begin
  if page is null or page not in ('home','work','project','services','about','contact') then
    raise exception 'unknown page';
  end if;
  select result || jsonb_build_object('site',coalesce((select jsonb_build_object(
    'name',s.website_name,'brand',s.brand_name,'fullName',s.full_name,'title',s.professional_title,
    'availability',s.availability,'email',s.professional_email,
    'links',(select jsonb_object_agg(k,v) from jsonb_each_text(s.social_links) l(k,v)
      where v ~ '^https://[^/@[:space:]]+(/[^[:space:]]*)?$' and length(k) between 1 and 80),
    'logo',studio_private.public_asset(s.logo_id,images),
    'favicon',studio_private.public_asset(s.favicon_id,images),
    'share',studio_private.public_asset(s.share_image_id,images),
    'theme',s.theme,'accent',s.accent,
    'seo',(select jsonb_object_agg(k,jsonb_build_object(
       'title',v->>'title','description',v->>'description','socialTitle',v->>'socialTitle',
       'socialDescription',v->>'socialDescription','socialType',v->>'socialType','card',v->>'card'))
       from jsonb_each(s.seo) l(k,v) where k in ('website',page) and k<>'project')
    ) || case when page='about' then jsonb_build_object(
      'bio',s.biography,'years',s.years_experience,'workflow',s.workflow,
      'portrait',studio_private.public_asset(s.profile_photo_id,images)) else '{}'::jsonb end
    from public.site_settings s where singleton),'{}'::jsonb)) into result;

  select result || jsonb_build_object('home',(select jsonb_build_object(
    'available',h.show_availability,'label',case when h.show_availability then h.availability_label end,
    'primary',h.primary_cta,'secondary',h.secondary_cta
  ) || case when page='home' then jsonb_build_object(
    'headline',h.headline,'title',h.professional_title,'phrases',h.phrases,
    'description',h.supporting_text,'marquee',h.marquee,'closing',h.closing_cta,
    'poster',coalesce(studio_private.public_asset(h.hero_media_id,images), (select studio_private.public_asset(v.thumbnail_id,images) from public.media v where v.id=coalesce(h.showreel_id,h.hero_media_id) and studio_private.public_asset(v.id,videos) is not null)),
    'video',coalesce(studio_private.public_asset(h.showreel_id,videos),studio_private.public_asset(h.hero_media_id,videos))
  ) else '{}'::jsonb end from public.homepage_settings h where singleton and status='published')) into result;

  if page in ('work','project','services','about') then
    select jsonb_agg(jsonb_build_object('key',slug,'label',name) order by display_order,name,id)
      into items from public.categories where visible;
    result:=result||jsonb_build_object('categories',coalesce(items,'[]'));
  end if;
  if page in ('work','project','home','services') then
    -- Restrict detail payloads to neighbors and up to three related cards.
    with ordered as (
      select id,slug,row_number() over (order by display_order,created_at desc,id) as pos
      from public.projects where status='published' and (page in ('work','project') or featured)
    ), focus as (
      select id,pos from ordered where page='project' and slug=project_slug
    ), memberships as (
      select p.id,c.id as category from public.projects p
      join public.categories c on c.id=p.primary_category_id
      where page='project' and p.status='published' and c.visible
      union
      select pc.project_id,c.id from public.project_categories pc
      join public.categories c on c.id=pc.category_id
      join public.projects p on p.id=pc.project_id
      where page='project' and p.status='published' and c.visible
    ), related as (
      select o.id from ordered o cross join focus f
      where o.id<>f.id and exists(
        select from memberships a join memberships b using(category)
        where a.id=o.id and b.id=f.id
      ) order by o.pos limit 3
    ), selected as (
      select o.id from ordered o where
        (page='work' or (page='home' and o.pos<=6) or (page='services' and o.pos<=3))
        or exists(select from focus f where abs(o.pos-f.pos)<=1)
        or o.id in (select id from related)
    )
    select jsonb_agg(jsonb_build_object(
      'slug',p.slug,'title',p.title,'brand',p.brand,'featured',p.featured,
      'thumbnail',coalesce(studio_private.public_asset(p.thumbnail_id,images), (select studio_private.public_asset(v.thumbnail_id,images) from public.media v where v.id=p.main_video_id and studio_private.public_asset(v.id,videos) is not null)),'position',p.thumbnail_position,
      'video',studio_private.public_asset(p.main_video_id,videos),'external',p.external_video_url,
      'preview',studio_private.public_asset(p.preview_video_id,videos),
      'year',p.project_year,'duration',p.duration_seconds,'aspect',p.aspect_ratio,
      'tags',p.tags,'description',p.description,
      'categories',array(select c.name from public.categories c where c.visible and
       (c.id=p.primary_category_id or exists(select from public.project_categories pc
          where pc.project_id=p.id and pc.category_id=c.id))
       order by (c.id=p.primary_category_id) desc,c.display_order,c.name,c.id)
    ) || case when page='project' and p.slug=project_slug then jsonb_build_object(
      'overview',p.overview,'approach',p.creative_approach,'role',p.professional_role,
      'platform',p.target_platform,'format',p.creative_format,
      'tools',array(select t.name from public.project_tools pt join public.tools t on t.id=pt.tool_id
         where pt.project_id=p.id and t.visible order by pt.display_order,t.name),
      'media',(select jsonb_agg(jsonb_build_object('url',studio_private.public_asset(m.id,images||videos),
        'poster',studio_private.public_asset(m.thumbnail_id,images),
        'aspect',case when m.width=m.height then '1/1'
          when m.width::bigint*5=m.height::bigint*4 then '4/5'
          when m.width<m.height then '9/16' else '16/9' end,
        'type',m.file_type,'alt',m.alt_text,'caption',pm.caption) order by pm.display_order,pm.id)
        from public.project_media pm join public.media m on m.id=pm.media_id
        where pm.project_id=p.id and m.is_public and studio_private.public_asset(m.id,images||videos) is not null)
    ) else '{}'::jsonb end order by p.display_order,p.created_at desc,p.id)
    into items from public.projects p join selected on selected.id=p.id where p.status='published';
    result:=result||jsonb_build_object('projects',coalesce(items,'[]'));
  end if;
  if page='services' then
    select jsonb_agg(jsonb_build_object('title',s.title,'description',s.description,'line',s.tagline,
      'points',s.capabilities,'deliverables',s.deliverables,'media',studio_private.public_asset(s.image_id,images),
      'filters',array(select c.slug from public.service_categories sc join public.categories c on c.id=sc.category_id
        where sc.service_id=s.id and c.visible order by c.display_order,c.name,c.id))
      order by s.display_order,s.id) into items from public.services s where s.status='published';
    result:=result||jsonb_build_object('services',coalesce(items,'[]'));
  end if;
  if page='about' then
    select jsonb_agg(jsonb_build_object('company',company,'role',role_title,'description',description,
      'start',start_date,'end',end_date,'current',is_current) order by display_order,id)
      into items from public.experience where status='published';
    result:=result||jsonb_build_object('experience',coalesce(items,'[]'));
  end if;
  if page in ('about','services') then
    select jsonb_agg(jsonb_build_object('name',name,'group',tool_group,'logo',studio_private.public_asset(logo_id,images))
      order by display_order,name,id) into items from public.tools where visible;
    result:=result||jsonb_build_object('tools',coalesce(items,'[]'));
  end if;
  return jsonb_strip_nulls(result);
end $$;
commit;
