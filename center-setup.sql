begin;
create table if not exists public.icl_staff (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table if not exists public.icl_posts (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('notice','event','answer','fund','school','material','photo','prayer')),
  title text not null check (length(title) between 1 and 160),
  body text not null check (length(body) between 1 and 3000),
  starts timestamptz, goal numeric, raised numeric,
  created timestamptz default now(),
  check (kind <> 'event' or starts is not null),
  check (kind <> 'fund' or (goal>0 and raised>=0 and goal is not null and raised is not null))
);
create table if not exists public.icl_inbox (
  id uuid primary key default gen_random_uuid(),
  kind text not null check(kind in ('question','meeting','rsvp','enrollment')),
  owner_id uuid default auth.uid() references auth.users(id) on delete cascade,
  body text not null check(length(body) between 1 and 2000),
  contact text check(length(contact)<=200),
  event_id uuid references public.icl_posts(id) on delete cascade,
  created timestamptz default now(),
  check (kind <> 'rsvp' or event_id is not null),
  check (kind <> 'enrollment' or owner_id is not null),
  unique(event_id,owner_id)
);
create table if not exists public.icl_records (
  id uuid primary key default gen_random_uuid(),
  enrollment uuid not null references public.icl_inbox(id) on delete restrict,
  category text not null check(category in ('Attendance','Payment','Enrollment')),
  note text not null check(length(note) between 1 and 500),
  recorded date not null
);
alter table public.icl_staff enable row level security;
alter table public.icl_posts enable row level security;
alter table public.icl_inbox enable row level security;
alter table public.icl_records enable row level security;
revoke all on public.icl_staff,public.icl_posts,public.icl_inbox,public.icl_records from public,anon,authenticated;
grant select on public.icl_posts to anon, authenticated;
grant select on public.icl_staff,public.icl_inbox,public.icl_records to authenticated;
grant insert,update,delete on public.icl_posts,public.icl_records to authenticated;
grant insert(kind,body,contact,event_id) on public.icl_inbox to anon,authenticated;
grant delete on public.icl_inbox to authenticated;
drop policy if exists self on public.icl_staff;
create policy self on public.icl_staff for select to authenticated using(user_id=auth.uid());
drop policy if exists read_posts on public.icl_posts;
create policy read_posts on public.icl_posts for select using(true);
drop policy if exists publish on public.icl_posts;
create policy publish on public.icl_posts for all to authenticated
  using(exists(select 1 from public.icl_staff where user_id=auth.uid()))
  with check(exists(select 1 from public.icl_staff where user_id=auth.uid()));
drop policy if exists submit on public.icl_inbox;
create policy submit on public.icl_inbox for insert to anon,authenticated
  with check (owner_id is not distinct from auth.uid() and
  (kind in ('question','meeting') or (auth.uid() is not null and contact=auth.jwt()->>'email' and
   (kind='enrollment' or (kind='rsvp' and exists(select 1 from public.icl_posts where id=event_id and kind='event' and starts>now()))))));
drop policy if exists inbox_read on public.icl_inbox;
create policy inbox_read on public.icl_inbox for select to authenticated
  using(owner_id=auth.uid() or exists(select 1 from public.icl_staff where user_id=auth.uid()));
drop policy if exists remove_message on public.icl_inbox;
create policy remove_message on public.icl_inbox for delete to authenticated
  using((owner_id=auth.uid() and kind='rsvp') or exists(select 1 from public.icl_staff where user_id=auth.uid()));
drop policy if exists family on public.icl_records;
create policy family on public.icl_records for select to authenticated
  using(exists(select 1 from public.icl_inbox where id=enrollment and kind='enrollment' and owner_id=auth.uid()));
drop policy if exists record_admin on public.icl_records;
create policy record_admin on public.icl_records for all to authenticated
  using(exists(select 1 from public.icl_staff where user_id=auth.uid()))
  with check(exists(select 1 from public.icl_staff where user_id=auth.uid())
    and exists(select 1 from public.icl_inbox where id=enrollment and kind='enrollment'));
commit;
