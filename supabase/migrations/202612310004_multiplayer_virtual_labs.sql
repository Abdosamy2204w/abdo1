-- Multiplayer virtual laboratories: room capacity is enforced atomically in PostgreSQL.
-- Apply after the existing learning-platform migrations.
create table if not exists public.virtual_lab_rooms (
  id uuid primary key default gen_random_uuid(),
  lab_key text not null check (lab_key in (
    'chemistry','physics','biology','anatomy','general-science','models-3d'
  )),
  experiment_key text not null,
  created_by uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'open' check (status in ('open','closed')),
  max_players smallint not null default 4 check (max_players = 4),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '2 hours')
);
create index if not exists idx_virtual_lab_rooms_match
  on public.virtual_lab_rooms(lab_key, experiment_key, status, created_at);

create table if not exists public.virtual_lab_room_members (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  room_id uuid not null references public.virtual_lab_rooms(id) on delete cascade,
  joined_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
create index if not exists idx_virtual_lab_room_members_room
  on public.virtual_lab_room_members(room_id, last_seen_at);

alter table public.virtual_lab_rooms enable row level security;
alter table public.virtual_lab_room_members enable row level security;

drop policy if exists "Room visible to members" on public.virtual_lab_rooms;
create policy "Room visible to members" on public.virtual_lab_rooms
for select to authenticated using (
  exists (
    select 1 from public.virtual_lab_room_members m
    where m.room_id = id and m.user_id = auth.uid()
  )
);

drop policy if exists "Members visible to room participants" on public.virtual_lab_room_members;
create policy "Members visible to room participants" on public.virtual_lab_room_members
for select to authenticated using (
  user_id = auth.uid() or exists (
    select 1 from public.virtual_lab_room_members mine
    where mine.room_id = virtual_lab_room_members.room_id and mine.user_id = auth.uid()
  )
);

-- All membership changes go through these RPCs so concurrent joins cannot
-- exceed the four-student room limit.
create or replace function public.join_virtual_lab_room(
  p_lab_key text,
  p_experiment_key text
)
returns table(room_id uuid, player_count integer, max_players integer, lab_key text, experiment_key text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_room public.virtual_lab_rooms%rowtype;
  v_count integer;
  v_match_key text;
begin
  if v_user is null then raise exception 'يجب تسجيل الدخول لدخول المعمل'; end if;
  if p_lab_key not in ('chemistry','physics','biology','anatomy','general-science','models-3d') then
    raise exception 'المعمل غير معروف';
  end if;
  if p_experiment_key is null or length(trim(p_experiment_key)) = 0 or length(p_experiment_key) > 160 then
    raise exception 'معرّف التجربة غير صالح';
  end if;
  if not exists (
    select 1 from public.profiles p
    where p.id = v_user and p.role in ('student','teacher','admin')
  ) then raise exception 'الحساب غير مسموح له بدخول المعامل'; end if;

  -- Serialize this user's join attempts, then serialize room allocation for
  -- this exact experiment. The row lock protects the selected room as well.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_user::text));
  v_match_key := p_lab_key || ':' || p_experiment_key;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_match_key));

  delete from public.virtual_lab_room_members m
  where m.last_seen_at < now() - interval '90 seconds';

  select r.* into v_room
  from public.virtual_lab_rooms r
  where r.lab_key = p_lab_key
    and r.experiment_key = p_experiment_key
    and r.status = 'open'
    and r.expires_at > now()
    and (select count(*) from public.virtual_lab_room_members m where m.room_id = r.id) < 4
  order by r.created_at
  limit 1
  for update;

  if not found then
    insert into public.virtual_lab_rooms(lab_key, experiment_key, created_by)
    values (p_lab_key, trim(p_experiment_key), v_user)
    returning * into v_room;
  end if;

  insert into public.virtual_lab_room_members(user_id, room_id, joined_at, last_seen_at)
  values (v_user, v_room.id, now(), now())
  on conflict (user_id) do update
    set room_id = excluded.room_id, joined_at = now(), last_seen_at = now();

  select count(*)::integer into v_count
  from public.virtual_lab_room_members m where m.room_id = v_room.id;

  return query select v_room.id, v_count, 4, v_room.lab_key, v_room.experiment_key;
end;
$$;

create or replace function public.heartbeat_virtual_lab_room(p_room_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.virtual_lab_room_members
  set last_seen_at = now()
  where room_id = p_room_id and user_id = auth.uid();
  return found;
end;
$$;

create or replace function public.leave_virtual_lab_room(p_room_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_removed integer;
begin
  delete from public.virtual_lab_room_members
  where room_id = p_room_id and user_id = auth.uid();
  get diagnostics v_removed = row_count;
  update public.virtual_lab_rooms r set status = 'closed'
  where r.id = p_room_id
    and not exists (select 1 from public.virtual_lab_room_members m where m.room_id = r.id);
  return v_removed > 0;
end;
$$;

revoke all on function public.join_virtual_lab_room(text,text) from public;
revoke all on function public.heartbeat_virtual_lab_room(uuid) from public;
revoke all on function public.leave_virtual_lab_room(uuid) from public;
grant execute on function public.join_virtual_lab_room(text,text) to authenticated;
grant execute on function public.heartbeat_virtual_lab_room(uuid) to authenticated;
grant execute on function public.leave_virtual_lab_room(uuid) to authenticated;
grant select on public.virtual_lab_rooms, public.virtual_lab_room_members to authenticated;

-- Private Realtime channels use topic lab-room:<room UUID>. Only current
-- members can receive or send room messages (presence/broadcast).
drop policy if exists "Lab room members can receive realtime" on realtime.messages;
create policy "Lab room members can receive realtime" on realtime.messages
for select to authenticated using (
  split_part(realtime.topic(), ':', 1) = 'lab-room'
  and exists (
    select 1 from public.virtual_lab_room_members m
    where m.room_id::text = split_part(realtime.topic(), ':', 2)
      and m.user_id = auth.uid()
  )
);
drop policy if exists "Lab room members can send realtime" on realtime.messages;
create policy "Lab room members can send realtime" on realtime.messages
for insert to authenticated with check (
  split_part(realtime.topic(), ':', 1) = 'lab-room'
  and exists (
    select 1 from public.virtual_lab_room_members m
    where m.room_id::text = split_part(realtime.topic(), ':', 2)
      and m.user_id = auth.uid()
  )
);
