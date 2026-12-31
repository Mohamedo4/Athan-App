-- Weekend school. Run after backend 22. No edits or keys required.
begin;
create schema if not exists school42;
revoke all on schema school42 from public,anon,authenticated;
set local search_path=school42,pg_catalog;
create table if not exists rooms(id uuid primary key default gen_random_uuid(),title text unique not null);
create table if not exists pupils(id uuid primary key default gen_random_uuid(),title text not null,room uuid not null references rooms,
 first_month date not null,last_month date not null,uploads boolean default false,checkout text,
 check(last_month>=first_month and last_month<first_month+interval '24 months'));
create table if not exists access42(id uuid primary key default gen_random_uuid(),kind text not null,email text not null,
 room uuid references rooms,pupil uuid references pupils,account uuid references auth.users(id) on delete cascade,
 code uuid default gen_random_uuid(),expires timestamptz default now()+interval '7 days',
 check((kind='principal' and room is null and pupil is null) or (kind='teacher' and room is not null and pupil is null)
 or (kind in ('guardian','student') and pupil is not null and room is null)));
create unique index if not exists one_access on access42(email,kind,coalesce(room,pupil,'00000000-0000-0000-0000-000000000000'::uuid));
create table if not exists entries(id uuid primary key default gen_random_uuid(),stamp timestamptz default now(),author uuid not null,
 who text not null,kind text not null,room uuid references rooms,pupil uuid references pupils,body text not null,
 subject text,day date,task uuid references entries,verse text,mime text,media bytea);
create index if not exists school_scope on entries(room,pupil,stamp);
create unique index if not exists roll on entries(pupil,day) where kind='attendance';
create table if not exists payments(id uuid primary key default gen_random_uuid(),stamp timestamptz default now(),author uuid not null,
 pupil uuid not null references pupils,method text not null check(method in ('cash','online')),cents integer not null check(cents>0),ref text unique not null);
create table if not exists history(stamp timestamptz default now(),actor uuid,action text,target uuid);
revoke all on all tables in schema school42 from public,anon,authenticated;
create or replace function public.school42_api(op text,d jsonb default '{}') returns jsonb language plpgsql security definer
set search_path=pg_catalog,school42,pg_temp as $$
#variable_conflict use_column
declare
 me uuid:=auth.uid(); addr text; boss boolean; admin boolean; teacher boolean; guardian boolean; student boolean;
 p uuid:=(d->>'pupil')::uuid; r uuid:=(d->>'room')::uuid; k text:=d->>'kind'; item uuid:=(d->>'id')::uuid;
 title text:=trim(d->>'title'); email text:=lower(trim(d->>'email')); msg text:=trim(coalesce(d->>'body',''));
 dt date:=(d->>'day')::date; taskid uuid:=(d->>'task')::uuid; filedata bytea; mt text:=d->>'mime'; a access42; s pupils;
 today date:=(now() at time zone 'America/New_York')::date; result jsonb:='{}'; price integer; due integer; x uuid;
begin
 select lower(email_address.email) into addr from auth.users email_address where id=me and email_confirmed_at is not null;
 if addr is null or op is null or length(d::text)>2850000 then raise exception 'Check sign-in or file size';end if;
 boss:=exists(select from icl_private.owner where uid=me);
 admin:=boss or exists(select from access42 where account=me and kind='principal');
 if p is not null and op<>'read' then
  select * into strict s from pupils where id=p for update;
  r:=s.room;
 end if;
 teacher:=exists(select from access42 where account=me and kind='teacher' and room=r);
 guardian:=exists(select from access42 where account=me and kind='guardian' and pupil=p);
 student:=exists(select from access42 where account=me and kind='student' and pupil=p);
 if op='read' then
  return jsonb_build_object('admin',admin,'owner',boss,'today',today,
  'access',(select coalesce(jsonb_agg(to_jsonb(b)-'account'-'code'||jsonb_build_object('active',account is not null,'mine',account=me)),'[]') from access42 b where admin or account=me or (kind='student' and pupil in(select pupil from access42 where account=me and kind='guardian'))),
  'rooms',(select coalesce(jsonb_agg(b order by title),'[]') from rooms b where admin or id in(select room from access42 where account=me) or id in(select room from pupils where id in(select pupil from access42 where account=me))),
  'pupils',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'title',title,'room',room,'uploads',uploads)||
    case when admin or id in(select pupil from access42 where account=me and kind='guardian') then
    jsonb_build_object('first',first_month,'last',last_month,'checkout',checkout,'charged',
    10000*(select count(*) from generate_series(first_month,least(last_month,today),interval '1 month'))) else '{}'::jsonb end order by title),'[]')
    from pupils where admin or room in(select room from access42 where account=me) or id in(select pupil from access42 where account=me)),
  'payments',(select coalesce(jsonb_agg(to_jsonb(b)-'author'-'ref' order by stamp desc),'[]') from payments b where admin or pupil in(select pupil from access42 where account=me and kind='guardian')),
  'requests',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'info',value) order by updated desc),'[]') from icl_private.data22 where admin and bucket='registration' and value->>'status'='New'),
  'posts',(select coalesce(jsonb_agg(to_jsonb(q)),'[]') from (
    select id,stamp,who,kind,room,pupil,body,subject,day,task,verse,mime,author=me as mine from entries e
    where admin or exists(select from access42 b left join pupils c on c.id=b.pupil where b.account=me and
    (e.room is null and e.pupil is null or b.room=e.room and e.kind<>'office' or
     c.room=e.room and (e.pupil is null or e.pupil=b.pupil and (b.kind='guardian' or e.kind not in ('office','family')))))
    order by stamp desc) q));
 end if;
 if op='claim' then
  update access42 set account=me,code=null where code=item and account is null and email=addr and expires>now() returning * into strict a;
 elsif op='room' and admin and length(title) between 1 and 60 then
  insert into rooms(title) values(title);
 elsif op='approve' and admin and length(title) between 1 and 80 and email like '%_@_%._%' then
  insert into pupils(title,room,first_month,last_month) values(title,r,((d->>'first')||'-01')::date,((d->>'last')||'-01')::date) returning id into p;
  insert into access42(kind,email,pupil) values('guardian',email,p) returning * into a;
  if item is not null and d->>'finish'='true' then update icl_private.data22 set value=value||'{"status":"Enrolled"}'::jsonb where bucket='registration' and id=item::text;end if;
 elsif op='invite' and (boss and k='principal' or admin and k in ('teacher','guardian') or guardian and k='student' and email<>addr) and email like '%_@_%._%' then
  insert into access42(kind,email,room,pupil) values(k,email,case when k='teacher' then r end,case when k in ('guardian','student') then p end) returning * into a;
 elsif op='revoke' then
  if exists(select from access42 b where b.id=item and b.kind='guardian' and b.account is not null
    and exists(select from access42 c where c.kind='student' and c.pupil=b.pupil)
    and not exists(select from access42 c where c.id<>item and c.kind='guardian' and c.pupil=b.pupil and c.account is not null))
   then raise exception 'Remove student access first';end if;
  delete from access42 where id=item and (boss or admin and kind<>'principal' or guardian and pupil=p and kind='student') returning id into strict x;
 elsif op='uploads' and guardian then
  update pupils set uploads=(d->>'allow')::boolean where id=p;
 elsif op='checkout' and admin and (msg='' or msg ~ '^https://(buy[.]stripe[.]com|invoice[.]stripe[.]com)/[A-Za-z0-9_?-]+$') then
  update pupils set checkout=nullif(msg,'') where id=p;
 elsif op='pay' and admin and p is not null and length(msg) between 3 and 100 then
  price:=(d->>'cents')::integer;
  due:=10000*(select count(*) from generate_series(s.first_month,least(s.last_month,today),interval '1 month'))-coalesce((select sum(cents) from payments where pupil=p),0);
  if price>due then raise exception 'Above balance';end if;
  insert into payments(author,pupil,method,cents,ref) values(me,p,k,price,msg);
  update pupils set checkout=null where id=p;
 elsif op='file' then
  select encode(media,'base64') into strict msg from entries where id=item and pupil=p and (admin or guardian or teacher or student) and media is not null;
  return to_jsonb(msg);
 elsif op='roll' and (teacher or admin) and extract(isodow from dt) in (6,7) then
  for x in select id from pupils where room=r and d->'marks'->>id::text in ('Present','Late','Absent','Excused') loop
    insert into entries(author,who,kind,room,pupil,day,body) values(me,'teacher','attendance',r,x,dt,d->'marks'->>x::text)
    on conflict(pupil,day) where kind='attendance' do update set body=excluded.body,author=me,stamp=now();
  end loop;
 elsif op='post' and length(msg) between 1 and 2000 and coalesce(length(d->>'subject'),0)<=80 then
  if k='school' and admin then r:=null;p:=null;
  elsif k in ('class','lesson','homework') and (teacher or admin) and r is not null then
   p:=null;
   if k='homework' and dt is null then raise exception 'Missing due date';end if;
  elsif k='submission' and (student or guardian) and exists(select from entries where id=taskid and room=r and kind='homework') then
   if d->>'file' is not null then
    if s.uploads is not true or mt is null or mt not in ('application/pdf','image/jpeg','image/png','audio/mpeg','audio/mp4','audio/webm','audio/wav','audio/ogg') then raise exception 'Upload unavailable';end if;
    filedata:=decode(d->>'file','base64');
    if length(filedata)>2097152 or (select coalesce(sum(length(media)),0) from entries where pupil=p)+length(filedata)>20971520 then raise exception 'Storage limit';end if;
   else mt:=null;end if;
  elsif p is not null and (k='office' and (admin or guardian) or k='family' and (guardian or teacher or admin)
   or k='discussion' and (student or teacher or guardian or admin) or k='grade' and (teacher or admin)) then null;
  else raise exception 'Invalid post';end if;
  if k<>'submission' then mt:=null;end if;
  if taskid is not null and not exists(select from entries where id=taskid and room=r and (pupil is null or pupil=p)) then raise exception 'Invalid assignment';end if;
  insert into entries(author,who,kind,room,pupil,body,subject,day,task,verse,mime,media)
   values(me,case when k='submission' and guardian then 'guardian' when k='submission' then 'student' when admin then 'principal' when teacher then 'teacher' when guardian then 'guardian' else 'student' end,
   k,r,p,msg,d->>'subject',dt,taskid,case when d->>'verse' ~ '^[0-9]{1,3}:[0-9]{1,3}$' then d->>'verse' end,mt,filedata);
 else raise exception 'Not allowed or incomplete';end if;
 insert into history values(now(),me,op,coalesce(item,p,r,a.id));
 if op in ('invite','approve') then result:=jsonb_build_object('code',a.code);end if;
 return result;
end $$;
revoke all on function public.school42_api(text,jsonb) from public,anon,authenticated;
grant execute on function public.school42_api(text,jsonb) to authenticated;
commit;
