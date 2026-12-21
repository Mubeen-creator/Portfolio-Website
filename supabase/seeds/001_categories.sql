-- Optional. Only insert missing names and slugs. Preserve custom order and visibility.
insert into public.categories(name,slug,display_order,visible)
select s.name,s.slug,s.position,true from (values
  ('DTC Ads','dtc-ads',1),
  ('AI UGC','ai-ugc',2),
  ('AI Storytelling','ai-storytelling',3),
  ('AI Commercials','ai-commercials',4),
  ('AI Animation','ai-animation',5),
  ('AI Song Ads','ai-song-ads',6),
  ('AI VSLs','ai-vsls',7)
) s(name,slug,position)
where not exists(select from public.categories c where lower(btrim(c.name))=lower(s.name) or c.slug=s.slug)
on conflict do nothing;
