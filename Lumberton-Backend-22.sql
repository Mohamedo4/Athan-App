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
alter table icl_private.posts21 add column if not exists photo text default '';
create or replace function public.icl_feed21(surface text) returns jsonb
language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(to_jsonb(p) order by p.event_at nulls first,p.starts desc),'[]'::jsonb)
 from (select id,photo,kind,title,case when surface='Homepage' then message end as message,title_ar,case when surface='Homepage' then message_ar end as message_ar,event_at,starts,ends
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
  p.id:=k;p.kind:=doc->>'kind';p.photo:=case when doc->>'photo' in ('post1','post2','post3') then doc->>'photo' else '' end;p.title:=btrim(doc->>'title');p.message:=btrim(doc->>'message');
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
 else update icl_private.posts21 set (photo,kind,title,message,title_ar,message_ar,target,state,starts,ends,event_at,revision,changed)
 =(p.photo,p.kind,p.title,p.message,p.title_ar,p.message_ar,p.target,p.state,p.starts,p.ends,p.event_at,p.revision,p.changed) where id=k;
 end if;
 insert into icl_private.history21(post_id,revision,action,title) values(k,p.revision,op,p.title);
 return p.revision;
end $$;
revoke all on function public.icl_feed21(text),public.icl_console21(),public.icl_save21(jsonb) from public,anon,authenticated;
grant execute on function public.icl_feed21(text) to anon,authenticated;
grant execute on function public.icl_console21(),public.icl_save21(jsonb) to authenticated;
notify pgrst,'reload schema';

do $$ begin
 if not exists(select from icl_private.owner) or to_regclass('icl_private.posts21') is null then raise exception 'Check Version 21 setup first';end if;
end $$;
create table if not exists icl_private.data22 (
 bucket text, id text, value jsonb not null, updated timestamptz not null default now(), primary key(bucket,id));
create table if not exists icl_private.log22 (
 seq bigint generated always as identity primary key, stamp timestamptz default now(), action text not null);
create table if not exists icl_private.hits22(day date, page text,device text,total bigint default 1, primary key(day,page,device));
alter table icl_private.data22 enable row level security;
alter table icl_private.log22 enable row level security;
alter table icl_private.hits22 enable row level security;
revoke all on icl_private.data22,icl_private.log22,icl_private.hits22 from public,anon,authenticated;
create or replace function public.icl_hit22(section text,screen text) returns void language plpgsql security definer set search_path='' as $$
begin
 if screen in ('Mobile','Tablet','Desktop') and section in ('Home','Prayers','Quran','Tools','Community','School','Other','Push enabled') then
 insert into icl_private.hits22 as h values ((now() at time zone 'America/New_York')::date,section,screen,1)
 on conflict(day,page,device) do update set total=h.total+1;
 end if;
end $$;
create or replace function public.icl_site22() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object(
 'settings',coalesce((select jsonb_object_agg(id,value) from icl_private.data22 where bucket='public'),'{}'),
 'photos',coalesce((select jsonb_agg(id) from icl_private.data22 where bucket='photo'),'[]'),
 'limits',coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'title',p.title,'starts',p.starts,'left',greatest(0,(d.value->>'limit')::int-(select count(*) from icl_private.data22 z where z.bucket='rsvp' and z.value->>'event'=d.id)))) from icl_private.posts21 p join icl_private.data22 d on d.bucket='capacity' and d.id=p.id::text where p.kind='Event' and p.state='published' and p.target in ('Both','Homepage') and p.starts<=now() and p.event_at>now() and p.ends>now() and (d.value->>'limit')::int>0),'[]'));
$$;
create or replace function public.icl_photo22(slot text) returns text language sql stable security definer set search_path='' as $$
 select value->>'jpeg' from icl_private.data22 where bucket='photo' and id=slot
$$;
create or replace function public.icl_submit22(category text,doc jsonb) returns void
language plpgsql security definer set search_path='' as $$
declare body jsonb; cap int; k text:=gen_random_uuid()::text; addr text:=lower(trim(doc->>'email')); ev text:=doc->>'event';
begin
 if category is null or category not in ('question','suggestion','contact','registration','rsvp') or doc is null or length(doc::text)>3500 or coalesce(addr,'')!~'^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' or coalesce(trim(doc->>'name'),'')='' or length(addr)>254 or length(doc->>'name')>120 then raise exception 'Check contact';end if;
 if category in ('contact','question','suggestion') and not exists(select from icl_private.data22 where bucket='public' and id='site' and value->>'inbox'='On') then raise exception 'Inbox disabled';end if;
 if category='registration' and not exists(select from icl_private.data22 where bucket='public' and id='site' and value->>'school'='on') then raise exception 'Registration disabled';end if;
 body:=jsonb_build_object('name',trim(doc->>'name'),'email',addr,'text',left(doc->>'text',1000),'phone',left(doc->>'phone',40),'status','New');
 if category='rsvp' then
  select (value->>'limit')::int into cap from icl_private.data22 where bucket='capacity' and id=ev for update;
  if cap is null or not exists(select from icl_private.posts21 where id::text=ev and kind='Event' and state='published' and target in ('Both','Homepage') and starts<=now() and event_at>now() and ends>now()) then raise exception 'Closed';end if;
  if (select count(*) from icl_private.data22 where bucket='rsvp' and value->>'event'=ev)>=cap or exists(select from icl_private.data22 where bucket='rsvp' and value->>'event'=ev and value->>'email'=addr) then raise exception 'Unavailable';end if;
  body:=body||jsonb_build_object('event',ev,'text',(select title from icl_private.posts21 where id::text=ev));
 elsif coalesce(trim(doc->>'text'),'')='' then raise exception 'Missing details';
 end if;
 if (select count(*) from icl_private.data22 where bucket=category and value->>'email'=addr and updated>now()-interval '1 hour')>=8 then raise exception 'Try later';end if;
 insert into icl_private.data22(bucket,id,value) values(category,k,body);
end $$;
create or replace function public.icl_admin22(op text,doc jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare b text:=doc->>'bucket'; k text:=doc->>'id'; v jsonb:=doc->'value'; ref text; tm text; result jsonb;
begin
 if not exists(select from icl_private.owner where uid=auth.uid()) then raise exception 'Owner access required' using errcode='42501';end if;
 if op='login' then
  insert into icl_private.log22(action) values('Owner dashboard opened');
  return 'true'::jsonb;
 end if;
 if op='read' then
 return jsonb_build_object(
 'data',coalesce((select jsonb_agg(jsonb_build_object('bucket',bucket,'id',id,'value',value,'updated',updated) order by updated desc) from icl_private.data22 where bucket<>'photo'),'[]'),
 'log',coalesce((select jsonb_agg(to_jsonb(x) order by seq desc) from (select * from icl_private.log22 order by seq desc limit 100)x),'[]'),
 'stats',coalesce((select jsonb_agg(to_jsonb(x)) from icl_private.hits22 x where day>=(now() at time zone 'America/New_York')::date-29),'[]'),
 'photos',coalesce((select jsonb_agg(id) from icl_private.data22 where bucket='photo'),'[]'));
 end if;
 if op='convert' then return to_jsonb((doc->>'time')::timestamp at time zone 'America/New_York'); end if;
 if k is null or b is null or length(k)>140 or length(doc::text)>440000 then raise exception 'Invalid input';end if;
 if op='remove' and b in ('photo','question','contact','suggestion','registration','rsvp','student','attendance','tuition','public','capacity') then
  delete from icl_private.data22 where bucket=b and id=k;
  if b='student' then delete from icl_private.data22 where bucket in ('tuition','attendance') and value->>'student'=k;end if;
 elsif op='update' and b in ('registration','contact','question','suggestion','rsvp') and v->>'status' in ('Reviewed','Closed','Enrolled','New') then
  update icl_private.data22 set value=value||jsonb_build_object('status',v->>'status'),updated=now() where bucket=b and id=k;
 elsif op='save' and jsonb_typeof(v)='object' then
  if b='public' and k in ('site','tv','prayer') then
   if length(v::text)>2600 then raise exception 'Too long';end if;
   if k='prayer' then
    if coalesce(v->>'date','')!~'^\d{4}-\d\d-\d\d$' then raise exception 'Choose date';end if;
    k:='prayer-'||(v->>'date')::date::text;
    foreach ref in array array['Fajr','Dhuhr','Asr','Maghrib','Isha','Friday'] loop
     tm:=v->>ref;
     if tm<>'' and tm!~'^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'Bad time';end if;
    end loop;
   end if;
  elsif b='photo' and k in ('0','1','2','post1','post2','post3') then
   if coalesce(left(v->>'jpeg',27),'') not like 'data:image/jpeg;base64,/9j%' then raise exception 'JPEG only';end if;
  elsif b='capacity' and exists(select from icl_private.posts21 where id::text=k and kind='Event') then
   if (v->>'limit')::int not between 0 and 5000 then raise exception 'Invalid limit';end if;
  elsif b='student' and length(trim(v->>'name')) between 1 and 120 then null;
  elsif b in ('tuition','attendance') and exists(select from icl_private.data22 where bucket='student' and id=v->>'student') then
   if (b='tuition' and v->>'status' not in ('Paid','Due','Waived','Partial')) or (b='attendance' and v->>'status' not in ('Present','Absent','Excused')) then raise exception 'Bad status';end if;
   k:=(v->>'student')||'/'||(v->>'date');
  elsif b='push' and k~'^[a-f0-9-]{36}$' then null;
  else raise exception 'Unknown resource';end if;
  insert into icl_private.data22(bucket,id,value) values(b,k,v) on conflict(bucket,id) do update set value=excluded.value,updated=now();
 else raise exception 'Unsupported operation';end if;
 insert into icl_private.log22(action) values(op||' · '||b||case when b='public' then ' · '||k else '' end);
 return jsonb_build_object('saved',true);
end $$;
revoke all on function public.icl_hit22(text,text),public.icl_site22(),public.icl_photo22(text),public.icl_submit22(text,jsonb),public.icl_admin22(text,jsonb) from public,anon,authenticated;
grant execute on function public.icl_admin22(text,jsonb) to authenticated;
grant execute on function public.icl_hit22(text,text),public.icl_site22(),public.icl_photo22(text),public.icl_submit22(text,jsonb) to anon,authenticated;
notify pgrst,'reload schema';
commit;
