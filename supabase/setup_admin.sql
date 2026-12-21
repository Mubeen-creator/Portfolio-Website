-- Run separately in the Supabase SQL Editor AFTER creating your confirmed Auth user.
-- Replace only the placeholder below with your own Authentication > Users UUID.
do $$
declare
  selected_user uuid := 'e718fdea-20dd-48dd-8689-e89e1b0932a9';
begin
  if not exists (select 1 from auth.users where id=selected_user and email_confirmed_at is not null) then
    raise exception 'A confirmed Auth user with that UUID is required.';
  end if;
  if exists (select 1 from public.admin_profiles where active and user_id<>selected_user) then
    raise exception 'An administrator already exists. No changes made.';
  end if;
  insert into public.admin_profiles(user_id,role,active)
    values(selected_user,'admin',true) on conflict (user_id) do nothing;
  if not exists (select 1 from public.admin_profiles where user_id=selected_user and active) then
    raise exception 'This user is inactive. Review the existing record manually.';
  end if;
end $$;

