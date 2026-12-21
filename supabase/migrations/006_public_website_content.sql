-- Public projection only. No direct grants on site_settings or private helpers.
begin;
create function studio_private.public_asset(asset uuid, kinds text[])
returns text language sql stable security invoker set search_path='' as $$
  select storage_path from public.media where id=asset and is_public
    and file_type=any(kinds) and storage_provider='external'
    and storage_path ~ '^https://[^/@[:space:]]+(/[^[:space:]]*)?$'
$$;
revoke all on function studio_private.public_asset(uuid,text[]) from public,anon,authenticated;

-- Explicit publication predicates are required even for the owner of this function.
create function public.website_page(page text, project_slug text default null)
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
    'poster',studio_private.public_asset(h.hero_media_id,images),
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
      'thumbnail',studio_private.public_asset(p.thumbnail_id,images),'position',p.thumbnail_position,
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
revoke all on function public.website_page(text,text) from public,anon,authenticated;
grant execute on function public.website_page(text,text) to anon,authenticated;
commit;
