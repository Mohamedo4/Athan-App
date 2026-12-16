begin;
create table if not exists public.hifz_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 progress jsonb not null check(jsonb_typeof(progress)='object' and octet_length(progress::text)<2000000)
);
alter table public.hifz_progress enable row level security;
revoke all on public.hifz_progress from public,anon,authenticated;
grant select,insert,update,delete on public.hifz_progress to authenticated;
drop policy if exists own_progress on public.hifz_progress;
create policy own_progress on public.hifz_progress for all to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
commit;
