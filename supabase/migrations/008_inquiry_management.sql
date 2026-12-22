-- Apply once after 007. Save the single result privately in INQUIRY_SERVER_KEY.
begin;
alter table public.inquiries add column request_id uuid unique,
 add column archived_from text check(archived_from in ('read','unread','replied'));
create index inquiry_date_idx on public.inquiries(submitted_at desc,id);
create index inquiry_email_date_idx on public.inquiries(lower(email),submitted_at desc);

create table studio_private.inquiry_auth(singleton boolean primary key default true check(singleton),digest bytea not null);
create table studio_private.inquiry_limits(bucket text primary key,expires timestamptz not null,hits integer not null);
create index inquiry_limits_expiry on studio_private.inquiry_limits(expires);
create table studio_private.inquiry_mail(
 inquiry_id uuid references public.inquiries on delete cascade,
 channel text check(channel in ('admin','client')),
 state text not null check(state in ('pending','accepted','failed','disabled')),
 attempts integer not null default 0, lease_until timestamptz, started timestamptz,
 provider_id text, reason text, primary key(inquiry_id,channel)
);
alter table studio_private.inquiry_auth enable row level security;
alter table studio_private.inquiry_limits enable row level security;
alter table studio_private.inquiry_mail enable row level security;
revoke all on studio_private.inquiry_auth,studio_private.inquiry_limits,studio_private.inquiry_mail from public,anon,authenticated;

-- Only the server can authorize these operations. No table access for visitors.
create function public.inquiry_gateway(input jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 op text:=input->>'op'; target uuid; job studio_private.inquiry_mail%rowtype;
 recipient text:=lower(input->>'email'); n integer; allowed boolean;
begin
 if not exists(select from studio_private.inquiry_auth where digest=sha256(convert_to(input->>'key','UTF8'))) then raise insufficient_privilege;end if;
 if op='check' then return 'true';end if;
 if op='limit' then
   delete from studio_private.inquiry_limits where expires<=now();
   insert into studio_private.inquiry_limits as l values(input->>'bucket',now()+interval '10 minutes',1)
   on conflict(bucket) do update set hits=l.hits+1 returning hits into n;
   return to_jsonb(n);
 end if;
 if op='submit' then
   perform pg_advisory_xact_lock(hashtext(recipient));
   -- A network retry may reuse a UUID. Never acknowledge changed input as saved.
   if exists(select from public.inquiries where lower(email)=recipient and project_details=input->>'details'
        and name=input->>'name' and coalesce(company,'')=input->>'company'
        and coalesce(project_type,'')=input->>'projectType' and coalesce(budget,'')=input->>'budget'
        and (request_id=(input->>'request')::uuid or submitted_at>now()-interval '15 minutes')) then return '"duplicate"';end if;
   if (select count(*) from public.inquiries where lower(email)=recipient and submitted_at>now()-interval '1 hour')>=6 then return 'false';end if;
   allowed:=(input->>'client')::boolean and not exists(
    select from public.inquiries i join studio_private.inquiry_mail m on m.inquiry_id=i.id
    where lower(i.email)=recipient and m.channel='client' and m.state<>'disabled' and i.submitted_at>now()-interval '24 hours');
   insert into public.inquiries(request_id,name,email,company,project_type,budget,project_details)
   values((input->>'request')::uuid,input->>'name',recipient,nullif(input->>'company',''),nullif(input->>'projectType',''),nullif(input->>'budget',''),input->>'details')
   on conflict(request_id) do nothing returning id into target;
   if target is null then return 'false';end if;
   insert into studio_private.inquiry_mail(inquiry_id,channel,state) values
    (target,'admin',case when (input->>'admin')::boolean then 'pending' else 'disabled' end),
    (target,'client',case when allowed then 'pending' else 'disabled' end);
   return to_jsonb(target);
 end if;
 target:=(input->>'id')::uuid;
 if op='claim' then
   update studio_private.inquiry_mail set attempts=attempts+1,lease_until=now()+interval '60 seconds',
     started=coalesce(started,now()),state='pending',reason=null
   where inquiry_id=target and channel=input->>'channel' and state in ('failed','pending')
    and (lease_until is null or lease_until<=now()) and attempts<6
    and (started is null or started>now()-interval '23 hours')
   returning * into job;
   if not found then return 'null';end if;
   return (select jsonb_build_object('attempt',job.attempts,'name',name,'email',email,'company',company,
    'project_type',project_type,'budget',budget,'project_details',project_details,'submitted_at',submitted_at)
    from public.inquiries where id=target);
 elsif op='finish' then
   update studio_private.inquiry_mail set state=case when input->>'provider' is null then 'failed' else 'accepted' end,
    provider_id=input->>'provider',reason=input->>'reason',lease_until=null
   where inquiry_id=target and channel=input->>'channel' and attempts=(input->>'attempt')::int and state='pending';
   return to_jsonb(found);
 end if;
 raise exception 'invalid_operation';
end $$;
revoke all on function public.inquiry_gateway(jsonb) from public,authenticated;
grant execute on function public.inquiry_gateway(jsonb) to anon;

create function public.studio_inquiries(input jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 op text:=input->>'op'; target uuid:=(input->>'id')::uuid; result jsonb; item public.inquiries%rowtype;
 folder text:=input->>'folder'; local_day date:=(now() at time zone 'Asia/Karachi')::date;
begin
 if not studio_private.is_administrator() then raise insufficient_privilege;end if;
 if op='summary' then
  select jsonb_build_object('total',count(*),'unread',count(*) filter(where status='unread'),
   'replied',count(*) filter(where status='replied'),
   'today',count(*) filter(where submitted_at >= (local_day::timestamp at time zone 'Asia/Karachi')),
   'month',count(*) filter(where submitted_at >= (date_trunc('month',local_day::timestamp) at time zone 'Asia/Karachi')),
   'recent',coalesce((select jsonb_agg(t) from (select id,name,company,project_type,status,submitted_at from public.inquiries order by submitted_at desc limit 4)t),'[]'),
   'fresh',coalesce((select jsonb_agg(t) from (select id,name,project_type from public.inquiries where status='unread' order by submitted_at desc limit 5)t),'[]'))
   into result from public.inquiries;
  return result;
 elsif op='list' then
  with filtered as (
   select id,name,email,company,project_type,status,starred,submitted_at from public.inquiries
   where (folder='all' or status=folder or (folder='starred' and starred))
    and (coalesce(input->>'type','')='' or project_type=input->>'type')
    and (coalesce(input->>'budget','')='' or budget=input->>'budget')
    and (nullif(input->>'day','') is null or (submitted_at at time zone 'Asia/Karachi')::date=nullif(input->>'day','')::date)
    and position(lower(coalesce(input->>'search','')) in lower(concat_ws(' ',name,email,company,project_details)))>0
  ), page as (select * from filtered order by case when input->>'sort'='oldest' then submitted_at end asc,submitted_at desc,id
    limit 10 offset (greatest(1,(input->>'page')::int)-1)*10)
  select jsonb_build_object('items',coalesce((select jsonb_agg(page) from page),'[]'),'total',(select count(*) from filtered),
    'types',array(select distinct project_type from public.inquiries where project_type is not null order by 1),
    'budgets',array(select distinct budget from public.inquiries where budget is not null order by 1)) into result;
  return result;
 end if;
 select * into item from public.inquiries where id=target for update;
 if not found then raise exception 'missing';end if;
 if op='detail' then
  return (to_jsonb(item)-'request_id')||jsonb_build_object('mail',coalesce((select jsonb_agg(to_jsonb(m)) from studio_private.inquiry_mail m where inquiry_id=target),'[]'));
 end if;
 if item.updated_at is distinct from (input->>'expected')::timestamptz then raise exception 'stale';end if;
 if op='delete' and input->>'confirmed'='true' then delete from public.inquiries where id=target;
 elsif op='star' then update public.inquiries set starred=not starred where id=target;
 elsif op='notes' and length(input->>'notes')<=8000 then update public.inquiries set internal_notes=input->>'notes' where id=target;
 elsif op='restore' and item.status='archived' then update public.inquiries set status=coalesce(archived_from,'read'),archived_from=null where id=target;
 elsif op in ('read','unread','replied','archived') and item.status<>'archived' then
  update public.inquiries set archived_from=case when op='archived' then status end,status=op where id=target;
 else raise exception 'invalid_action';end if;
 return 'true';
end $$;
revoke all on function public.studio_inquiries(jsonb) from public,anon;
grant execute on function public.studio_inquiries(jsonb) to authenticated;
commit;

-- One-time provisioning. Only the digest remains in PostgreSQL.
with generated as materialized (select replace(gen_random_uuid()::text||gen_random_uuid()::text,'-','') as secret),
saved as (insert into studio_private.inquiry_auth(digest) select sha256(convert_to(secret,'UTF8')) from generated returning singleton)
select secret as inquiry_server_key from generated,saved;

