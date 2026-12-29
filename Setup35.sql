-- Run as one complete query in the existing Supabase project after Backend 22.
begin;
create table if not exists icl_private.drafts35(
 actor uuid not null, slot text not null, contents jsonb not null, changed timestamptz not null default now(),
 primary key(actor,slot));
create table if not exists icl_private.revisions35(
 seq bigint generated always as identity primary key, item text not null, previous jsonb not null,
 changed timestamptz not null default now());
alter table icl_private.drafts35 enable row level security;
alter table icl_private.revisions35 enable row level security;
revoke all on icl_private.drafts35,icl_private.revisions35 from public,anon,authenticated;

create or replace function public.icl_owner35() returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from icl_private.owner o where o.uid=auth.uid())
$$;
revoke all on function public.icl_owner35() from public,anon;
grant execute on function public.icl_owner35() to authenticated;

create or replace function public.icl_work35(action35 text,slot35 text default '',payload35 jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid();
begin
 if not public.icl_owner35() then raise exception 'Owner only' using errcode='42501';end if;
 if action35='history' then
  return coalesce((select jsonb_agg(to_jsonb(v) order by seq desc) from
   (select * from icl_private.revisions35 order by seq desc limit 40)v),'[]'::jsonb);
 end if;
 if slot35 is null or slot35 not in ('editor','composer','site','tv','board16','prayer') then raise exception 'Unknown slot';end if;
 if action35='read' then return (select contents from icl_private.drafts35 where actor=me and slot=slot35);end if;
 if action35='drop' then delete from icl_private.drafts35 where actor=me and slot=slot35;
 elsif action35='save' and jsonb_typeof(payload35)='object' and length(payload35::text)<16000 then
  insert into icl_private.drafts35 values(me,slot35,payload35,now())
   on conflict(actor,slot) do update set contents=excluded.contents,changed=now();
 else raise exception 'Invalid draft';end if;
 return 'true'::jsonb;
end $$;
revoke all on function public.icl_work35(text,text,jsonb) from public,anon;
grant execute on function public.icl_work35(text,text,jsonb) to authenticated;

-- Only empty invalidation signals. No subscriber receives a row or an identity.
drop policy if exists icl35_owner_read on realtime.messages;
create policy icl35_owner_read on realtime.messages for select to authenticated
 using ((select realtime.topic())='icl35-owner' and extension='broadcast' and (select public.icl_owner35()));
create or replace function icl_private.signal35() returns trigger
language plpgsql security definer set search_path='' as $$
declare announce boolean:=false;
begin
 if tg_table_name='data22' then
  announce:=coalesce(new.bucket,old.bucket) in ('public','photo','rsvp','capacity');
  if tg_op<>'INSERT' and old.bucket='public' and (tg_op='DELETE' or new.value is distinct from old.value) then
   insert into icl_private.revisions35(item,previous) values(old.id,old.value);
   delete from icl_private.revisions35 where changed<now()-interval '90 days';
  end if;
 elsif tg_table_name='posts21' then
  announce:=coalesce(old.state='published',false) or coalesce(new.state='published',false);
 else announce:=true;end if;
 begin
  perform realtime.send('{}'::jsonb,'refresh','icl35-owner',true);
  if announce then perform realtime.send('{}'::jsonb,'refresh','icl35-site',false);end if;
 exception when others then raise warning 'Realtime unavailable. Polling will refresh.';
 end;
 return null;
end $$;
revoke all on function icl_private.signal35() from public,anon,authenticated;
do $$
declare tbl text;
begin
 foreach tbl in array array['posts21','data22','notices16'] loop
  if to_regclass('icl_private.'||tbl) is not null then
   execute format('drop trigger if exists icl_signal35 on icl_private.%I',tbl);
   execute format('create trigger icl_signal35 after insert or update or delete on icl_private.%I for each row execute function icl_private.signal35()',tbl);
  end if;
 end loop;
end $$;
commit;
