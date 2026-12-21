-- Optional after migration 005. Run before creating singleton content in the dashboard.
-- Stable seed IDs also protect renamed rows on repeat imports. Never update existing content.
-- Each phrase and workflow step separates its two lines with one LF (PostgreSQL escape syntax).
begin;
insert into public.homepage_settings(professional_title,headline,phrases,supporting_text,primary_cta,secondary_cta,marquee,closing_cta,availability_label,show_availability,status)
values('AI Creative Specialist & DTC Video Editor','I CREATE',array[E'ADS THAT\nSELL.',E'AI UGC\nADS.',E'AI MINI-\nMOVIES.',E'CINEMATIC\nAI ADS.',E'PIXAR-STYLE\nADS.',E'AI SONG\nADS.',E'SCROLL-\nSTOPPING ADS.',E'AI\nDRAMAS.',E'FACELESS\nADS.',E'AI PODCAST\nADS.',E'CLAYMATION\nADS.',E'AI\nVSLs.',E'AI-POWERED\nSTORIES.',E'3D ANIMATED\nADS.',E'DIRECT\nRESPONSE ADS.',E'CINEMATIC\nMINI-DRAMAS.',E'MUSICAL\nCOMMERCIALS.',E'HIGH-IMPACT\nUGC.'],'I turn creative briefs into performance-driven DTC ads through realistic AI UGC, cinematic storytelling and direct response editing.','View My Work','Let''s Work',
array['DTC Ads','AI UGC','AI Storytelling','AI Commercials','AI Animation','AI Song Ads','AI VSLs','Direct Response Advertising'],'Have a brief? Let''s talk.','Available for select projects',true,'published')
on conflict(singleton) do nothing;

insert into public.site_settings(website_name,brand_name,full_name,professional_title,biography,years_experience,workflow,availability,seo,theme,accent)
values('Muhammad Mubeen','MUBEEN','Muhammad Mubeen','AI Creative Specialist & DTC Video Editor',E'I''m Muhammad Mubeen, an AI Creative Specialist and DTC Video Editor with over three years of experience creating performance-driven advertisements through AI production, direct response editing and visual storytelling.\n\nMy work ranges from realistic AI UGC and product demonstrations to cinematic mini-dramas, animated song ads and video sales letters. I use AI production workflows alongside traditional editing to turn creative briefs into finished advertisements for paid social platforms.',3,array[E'Understand the Brief\nIdentify the audience, offer and goal.',E'Develop the Creative Concept\nMap the hook, script and shot list.',E'Generate AI Assets\nCreate the characters, scenes and voiceover.',E'Edit & Refine\nTighten the pacing, captions and sound mix.',E'Deliver Creative Variations\nExport alternate hooks and platform formats.'],'Available for select projects and long-term collaborations.',
'{
  "home": {
    "title": "Mubeen — AI Creative Specialist & DTC Video Editor",
    "description": "I turn creative briefs into performance-driven DTC ads through realistic AI UGC, cinematic storytelling and direct response editing.",
    "socialTitle": "Mubeen — AI Creative Specialist & DTC Video Editor",
    "socialDescription": "AI advertising, direct-response editing and UGC creative for DTC brands that want attention.",
    "socialType": "website"
  },
  "work": {
    "title": "Selected Work — Mubeen",
    "description": "DTC ads, AI creative, motion design and visual storytelling by Mubeen.",
    "socialTitle": "Selected Work — Mubeen",
    "socialDescription": "A visual archive of DTC ads, AI creative and motion design.",
    "socialType": "website"
  },
  "about": {
    "title": "About — Muhammad Mubeen",
    "description": "Muhammad Mubeen: AI Creative Specialist & DTC Video Editor with 3+ years focused on health & wellness performance creative.",
    "socialTitle": "About — Muhammad Mubeen",
    "socialDescription": "I make ads worth watching. AI advertising, DTC editing and UGC creative.",
    "socialType": "profile"
  },
  "services": {
    "title": "Services — Mubeen",
    "description": "DTC & direct response ads, AI UGC & avatar ads, AI storytelling & commercials, and AI VSLs & faceless ads.",
    "socialTitle": "Services — Mubeen",
    "socialDescription": "AI advertising and direct-response DTC video editing built to earn attention.",
    "socialType": "website"
  },
  "contact": {
    "title": "Contact — Mubeen",
    "description": "Start a project with Mubeen — AI Creative Specialist & DTC Video Editor crafting direct-response ads, AI UGC, commercials and VSLs.",
    "socialTitle": "Contact — Mubeen",
    "socialDescription": "Tell me about your brand and what you''re trying to make.",
    "socialType": "website"
  },
  "website": {
    "title": "Mubeen — AI Creative Specialist & DTC Video Editor",
    "description": "I turn creative briefs into performance-driven DTC ads through realistic AI UGC, cinematic storytelling and direct response editing.",
    "socialTitle": "Mubeen — AI Creative Specialist & DTC Video Editor",
    "socialDescription": "AI advertising, direct-response editing and UGC creative for DTC brands that want attention.",
    "socialType": "website",
    "card": "summary_large_image"
  }
}'::jsonb,'dark','#c5ff3d')
on conflict(singleton) do nothing;

with added as (
  insert into public.services(id,title,description,tagline,capabilities,deliverables,status,display_order)
  select '0a2d6402-d9be-5c60-9e6d-f6241b29bdf4','DTC & Direct Response Ads','I edit product footage and creator clips into direct response ads with alternate hooks and product demonstrations.','Performance-focused direct response editing built to hold attention and clarify the offer.',
    array['Direct response advertisements','Product demonstrations','Hook variations','Creative testing variations','Kinetic typography & callouts as support','Platform-native paid social cuts'],array['Direct Response Ads','Product Demo Cuts','Hook Variation Packs','Creative Testing Batches','Meta / TikTok / Reels Ratios'],'published',1
  where not exists(select from public.services where lower(btrim(title))=lower('DTC & Direct Response Ads'))
  on conflict do nothing returning id
)
insert into public.service_categories(service_id,category_id)
select added.id,c.id from added join public.categories c on c.slug='dtc-ads'
on conflict do nothing;

with added as (
  insert into public.services(id,title,description,tagline,capabilities,deliverables,status,display_order)
  select '2774b4fb-780c-5216-b6e7-288dbf6c7faa','AI UGC & Avatar Ads','I pair AI presenters with voiceovers and creator-style edits so you can compare scripts and spokespeople.','AI-generated UGC, avatar presenters and podcast-style ad formats finished with real editing.',
    array['AI-generated UGC','AI podcast ads','AI avatar spokesperson scripts','Hook & angle iterations','Natural captions & pattern interrupts','Hybrid AI + real product inserts'],array['AI UGC Ads','AI Podcast Ads','Avatar Hook Variations','Captioned Social Cuts'],'published',2
  where not exists(select from public.services where lower(btrim(title))=lower('AI UGC & Avatar Ads'))
  on conflict do nothing returning id
)
insert into public.service_categories(service_id,category_id)
select added.id,c.id from added join public.categories c on c.slug='ai-ugc'
on conflict do nothing;

with added as (
  insert into public.services(id,title,description,tagline,capabilities,deliverables,status,display_order)
  select '175d9e72-3885-5d8d-b446-4be67b56d92f','AI Storytelling & Commercials','I turn scripts into cinematic commercials, mini-dramas and animated song ads.','Cinematic AI commercials, mini-dramas, animated ads and AI song advertisements.',
    array['AI mini-dramas','Cinematic AI commercials','AI animated advertisements','AI song advertisements','Supporting motion & compositing','Original sound & music direction'],array['Cinematic AI Commercials','AI Mini-Dramas','AI Animated Ads','AI Song Ads'],'published',3
  where not exists(select from public.services where lower(btrim(title))=lower('AI Storytelling & Commercials'))
  on conflict do nothing returning id
)
insert into public.service_categories(service_id,category_id)
select added.id,c.id from added join public.categories c on c.slug='ai-commercials'
on conflict do nothing;

with added as (
  insert into public.services(id,title,description,tagline,capabilities,deliverables,status,display_order)
  select 'd336660a-0315-5d71-82d9-db5ed9a5cfc8','AI VSLs & Faceless Ads','I combine narration, generated scenes and product footage into video sales letters and faceless explainers.','Long-form video sales letters and faceless ad concepts structured to educate and convert.',
    array['Video sales letters','Faceless advertisements','Problem-agitation-solution pacing','Generated visual metaphors & B-roll','Supporting graphic emphasis','Multi-length cutdowns for testing'],array['AI Video Sales Letters','Faceless Ad Systems','Long-to-Short Cutdowns','Voice-Led Product Explainers'],'published',4
  where not exists(select from public.services where lower(btrim(title))=lower('AI VSLs & Faceless Ads'))
  on conflict do nothing returning id
)
insert into public.service_categories(service_id,category_id)
select added.id,c.id from added join public.categories c on c.slug='ai-vsls'
on conflict do nothing;

insert into public.experience(id,company,status,display_order)
select '685ca528-1467-5c8f-8f4a-cb79d92532ac','Reverse Tech','published',1
where not exists(select from public.experience where lower(btrim(company))=lower('Reverse Tech'))
on conflict do nothing;
insert into public.experience(id,company,status,display_order)
select '56c043cb-f460-5ebd-bb10-d1c034824090','Resilia','published',2
where not exists(select from public.experience where lower(btrim(company))=lower('Resilia'))
on conflict do nothing;

insert into public.tools(id,name,tool_group,visible,display_order)
select t.id::uuid,t.name,t.grp,true,t.pos from (values
  ('5f60c1d8-9103-5227-a041-4ac528420021','Higgsfield','AI Video Generation',1),
  ('63d0a9c6-ab5a-58ac-8734-c112e6238463','KIE.ai','AI Video Generation',2),
  ('75798459-8f99-532b-b6e3-4bf8b6110385','Flow AI','AI Video Generation',3),
  ('dba92598-770f-5bbf-ae00-0c004b719e01','Seedance','AI Video Generation',4),
  ('e6b6f2d0-2a7a-5a35-929b-356379d9c0b3','Kling AI','AI Video Generation',5),
  ('ee113d2b-2175-54b0-b4b7-7ba720be0e4c','Veo','AI Video Generation',6),
  ('80843b2c-19bd-50ed-89a8-162f2deb5904','HeyGen','AI Video Generation',7),
  ('362aeff0-7b7b-5915-b918-fb5b6c9f9c7a','Claude Code','AI Workflows',8),
  ('c019b38e-b42a-53d2-b874-8bed5071d105','ElevenLabs','Voice and Music',9),
  ('44a76394-516f-560d-96aa-2bd97511b4f7','Suno AI','Voice and Music',10),
  ('5d968d83-2897-5e24-bce7-e0174855d5ab','Adobe Premiere Pro','Post-Production',11),
  ('a8617332-2dff-54c2-a85a-241a7dfe2e02','Adobe After Effects','Post-Production',12),
  ('53b58d9c-977c-5bad-a3e2-b3732dcf41fe','CapCut','Post-Production',13)
) t(id,name,grp,pos)
where not exists(select from public.tools where lower(btrim(name))=lower(t.name))
on conflict do nothing;
commit;
