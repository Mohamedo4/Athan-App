-- Run once in the existing project's Supabase SQL Editor. Safe to run again.
-- Reuses the existing owner. No keys or UUIDs need to be pasted.
begin;
do $$ begin
 if not exists(select 1 from icl_private.owner) then raise exception 'No existing owner. Check that this is the project used for owner sign-in.'; end if;
end $$;
create table if not exists icl_private.posts21(
 id uuid primary key, kind text not null check(kind in ('Notice','Event','School','Ramadan & Eid')),
 title text not null check(length(trim(title)) between 1 and 72),
 message text not null check(length(trim(message)) between 1 and 420),
 title_ar text not null default '' check(length(title_ar)<=72),
 message_ar text not null default '' check(length(message_ar)<=420),
 target text not null check(target in ('Homepage','TV','Both')),
 state text not null check(state in ('draft','published','archived')),
 starts timestamptz not null, ends timestamptz not null check(ends>starts),
 event_at timestamptz, revision int not null default 1, changed timestamptz not null default now(),
 check(kind<>'Event' or (event_at is not null and event_at>=starts and event_at<ends))
);
create table if not exists icl_private.history21(
 seq bigint generated always as identity primary key, at_time timestamptz not null default now(),
 post_id uuid not null, revision int not null, action text not null, title text not null
);
alter table icl_private.posts21 enable row level security;
alter table icl_private.history21 enable row level security;
revoke all on icl_private.posts21,icl_private.history21 from public,anon,authenticated;
create index if not exists feed21 on icl_private.posts21(ends,starts) where state='published';
create or replace function public.icl_feed21(surface text) returns jsonb
language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(to_jsonb(p) order by p.event_at nulls first,p.starts desc),'[]'::jsonb)
 from (select kind,title,case when surface='Homepage' then message end as message,title_ar,case when surface='Homepage' then message_ar end as message_ar,event_at,starts,ends
 from icl_private.posts21 where surface in ('Homepage','TV') and target in (surface,'Both')
 and state='published' and starts<=now() and ends>now()
 order by starts desc limit 50) p;
$$;
create or replace function public.icl_console21() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 if not exists(select 1 from icl_private.owner o where o.uid=auth.uid()) then
  raise exception 'Owner only' using errcode='42501';
 end if;
 return jsonb_build_object('posts',coalesce((select jsonb_agg(to_jsonb(p) order by p.changed desc)
 from icl_private.posts21 p),'[]'::jsonb),'history',coalesce((select jsonb_agg(to_jsonb(h) order by h.seq desc)
 from (select * from icl_private.history21 order by seq desc limit 75) h),'[]'::jsonb));
end $$;
create or replace function public.icl_save21(doc jsonb) returns integer
language plpgsql security definer set search_path='' as $$
declare
 k uuid; rev int; p icl_private.posts21%rowtype; op text; oldstate text;
begin
 if not exists(select 1 from icl_private.owner o where o.uid=auth.uid()) then
  raise exception 'Owner only' using errcode='42501';
 end if;
 k:=(doc->>'id')::uuid; rev:=(doc->>'revision')::int;
 if rev is null or rev<0 then raise exception 'Missing revision'; end if;
 if rev>0 then
  select * into p from icl_private.posts21 where id=k for update;
  if not found or p.revision<>rev then raise exception 'Changed elsewhere. Refresh first.' using errcode='40001';end if;
  oldstate:=p.state;
 end if;
 if doc->>'state'='archived' then
  if rev=0 then raise exception 'Select an existing post'; end if;
  p.state:='archived';op:='Archived';
 else
  p.id:=k;p.kind:=doc->>'kind';p.title:=btrim(doc->>'title');p.message:=btrim(doc->>'message');
  p.title_ar:=btrim(coalesce(doc->>'title_ar',''));p.message_ar:=btrim(coalesce(doc->>'message_ar',''));
  p.target:=doc->>'target';p.state:=doc->>'state';
  p.starts:=(doc->>'starts')::timestamp at time zone 'America/New_York';
  p.ends:=(doc->>'ends')::timestamp at time zone 'America/New_York';
  p.event_at:=case when p.kind='Event' then (doc->>'event_at')::timestamp at time zone 'America/New_York' end;
  if p.state='published' and p.ends<=now() then raise exception 'Choose a future end time'; end if;
  op:=case when p.state='draft' and oldstate='published' then 'Unpublished'
   when p.state='draft' then 'Saved draft' when p.starts>now() then 'Scheduled' else 'Published' end;
 end if;
 p.revision:=rev+1; p.changed:=now();
 if rev=0 then insert into icl_private.posts21 select p.*;
 else update icl_private.posts21 set (kind,title,message,title_ar,message_ar,target,state,starts,ends,event_at,revision,changed)
 =(p.kind,p.title,p.message,p.title_ar,p.message_ar,p.target,p.state,p.starts,p.ends,p.event_at,p.revision,p.changed) where id=k;
 end if;
 insert into icl_private.history21(post_id,revision,action,title) values(k,p.revision,op,p.title);
 return p.revision;
end $$;
revoke all on function public.icl_feed21(text),public.icl_console21(),public.icl_save21(jsonb) from public,anon,authenticated;
grant execute on function public.icl_feed21(text) to anon,authenticated;
grant execute on function public.icl_console21(),public.icl_save21(jsonb) to authenticated;
notify pgrst,'reload schema';
commit;
