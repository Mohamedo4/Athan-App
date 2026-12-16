-- Replace the UUID below with your own Supabase Auth user ID before running.
begin;
create schema if not exists icl_private;
revoke all on schema icl_private from public,anon,authenticated;
create table if not exists icl_private.views(day date primary key, total bigint not null);
create table if not exists icl_private.owner(singleton boolean primary key check(singleton), uid uuid not null references auth.users(id) on delete cascade);
revoke all on all tables in schema icl_private from public,anon,authenticated;
insert into icl_private.owner values(true,'REPLACE_WITH_OWNER_UUID'::uuid)
on conflict (singleton) do update set uid=excluded.uid;
create or replace function public.icl_view() returns void language sql security definer set search_path='' as $$
 insert into icl_private.views as v values ((now() at time zone 'America/New_York')::date,1)
 on conflict(day) do update set total=v.total+1;
$$;
create or replace function public.icl_report() returns table(day date,total bigint)
language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from icl_private.owner o where o.uid=auth.uid()) then
  raise exception 'Access denied' using errcode='42501';
 end if;
 return query select v.day,v.total from icl_private.views v
 where v.day>=(now() at time zone 'America/New_York')::date-29 order by v.day desc;
end;
$$;
revoke all on function public.icl_report(),public.icl_view() from public,anon,authenticated;
grant execute on function public.icl_view() to anon;
grant execute on function public.icl_report() to authenticated;
commit;
