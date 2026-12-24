-- Optional public notice board. Apply owner.sql first and confirm owner access.
begin;
create table if not exists icl_private.board16(
 topic text primary key check(topic in ('general','taraweeh','eid')),
 en text not null, ar text not null, expires date not null
);
revoke all on icl_private.board16 from public,anon,authenticated;
create or replace function public.icl_notices16() returns table(topic text,en text,ar text,expires date)
 language sql stable security definer set search_path='' as $$
 select b.topic,b.en,b.ar,b.expires from icl_private.board16 b
 where b.expires >= (now() at time zone 'America/New_York')::date order by b.topic;
$$;
create or replace function public.icl_edit16(kind text,english text,arabic text,until_day date) returns void
 language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from icl_private.owner o where o.uid=auth.uid()) then
  raise exception 'Access denied' using errcode='42501';
 end if;
 if length(english)>360 or length(arabic)>360 then raise exception 'Text too long'; end if;
 if trim(english)='' and trim(arabic)='' then
   delete from icl_private.board16 where topic=kind;
 else
   insert into icl_private.board16 values(kind,trim(english),trim(arabic),until_day)
   on conflict(topic) do update set en=excluded.en,ar=excluded.ar,expires=excluded.expires;
 end if;
end;
$$;
revoke all on function public.icl_notices16(),public.icl_edit16(text,text,text,date) from public,anon,authenticated;
grant execute on function public.icl_notices16() to anon,authenticated;
grant execute on function public.icl_edit16(text,text,text,date) to authenticated;
commit;
