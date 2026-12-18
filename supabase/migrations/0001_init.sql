-- Tarot Arcana: accounts, synced readings, synced progress, AI usage, photo storage.
-- Every table is locked down with row level security: a signed-in user reaches only their own rows.

-- ---------- profiles ----------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  -- Written only by the server (the RevenueCat webhook). Clients cannot change it.
  is_premium boolean not null default false,
  premium_until timestamptz
);

alter table public.profiles enable row level security;

create policy "profiles: read own" on public.profiles
  for select using (auth.uid() = id);

create function public.handle_new_user() returns trigger
  language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- readings ----------
-- The reading itself travels as one JSON document; the app owns its shape.
-- updated_at is the client clock in milliseconds and decides conflicts (last write wins).
create table public.readings (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null,
  created_at bigint not null,
  updated_at bigint not null,
  deleted boolean not null default false
);

create index readings_user_updated on public.readings (user_id, updated_at);

alter table public.readings enable row level security;

create policy "readings: read own" on public.readings
  for select using (auth.uid() = user_id);
create policy "readings: insert own" on public.readings
  for insert with check (auth.uid() = user_id);
create policy "readings: update own" on public.readings
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "readings: delete own" on public.readings
  for delete using (auth.uid() = user_id);

-- ---------- learning progress ----------
create table public.user_state (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at bigint not null
);

alter table public.user_state enable row level security;

create policy "user_state: read own" on public.user_state
  for select using (auth.uid() = user_id);
create policy "user_state: insert own" on public.user_state
  for insert with check (auth.uid() = user_id);
create policy "user_state: update own" on public.user_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- AI usage ----------
-- One row per reading that used the AI. Free accounts get a small number of such readings.
create table public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  reading_id uuid not null,
  first_at timestamptz not null default now(),
  calls integer not null default 0,
  primary key (user_id, reading_id)
);

alter table public.ai_usage enable row level security;

create policy "ai_usage: read own" on public.ai_usage
  for select using (auth.uid() = user_id);

-- Daily call counter, a ceiling that protects the API bill from a runaway client.
create table public.ai_daily (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  calls integer not null default 0,
  primary key (user_id, day)
);

alter table public.ai_daily enable row level security;

-- Checks the limits and records the call in one transaction. Called by the edge function only.
create function public.ai_register_call(
  p_user uuid,
  p_reading uuid,
  p_free_limit integer,
  p_daily_limit integer,
  p_per_reading_limit integer
) returns jsonb
  language plpgsql security definer set search_path = public
as $$
declare
  v_premium boolean;
  v_daily integer;
  v_calls integer;
  v_used integer;
begin
  select (is_premium and (premium_until is null or premium_until > now()))
    into v_premium from profiles where id = p_user;
  v_premium := coalesce(v_premium, false);

  insert into ai_daily (user_id, day, calls) values (p_user, current_date, 1)
    on conflict (user_id, day) do update set calls = ai_daily.calls + 1
    returning calls into v_daily;
  if v_daily > p_daily_limit then
    return jsonb_build_object('allowed', false, 'reason', 'daily', 'premium', v_premium);
  end if;

  select calls into v_calls from ai_usage where user_id = p_user and reading_id = p_reading;
  select count(*) into v_used from ai_usage where user_id = p_user;

  if v_calls is null then
    if not v_premium and v_used >= p_free_limit then
      return jsonb_build_object('allowed', false, 'reason', 'quota', 'premium', false,
        'free_used', v_used, 'free_limit', p_free_limit);
    end if;
    insert into ai_usage (user_id, reading_id, calls) values (p_user, p_reading, 1);
    v_used := v_used + 1;
  else
    if not v_premium and v_calls >= p_per_reading_limit then
      return jsonb_build_object('allowed', false, 'reason', 'quota', 'premium', false,
        'free_used', v_used, 'free_limit', p_free_limit);
    end if;
    update ai_usage set calls = calls + 1 where user_id = p_user and reading_id = p_reading;
  end if;

  return jsonb_build_object('allowed', true, 'premium', v_premium,
    'free_used', v_used, 'free_limit', p_free_limit);
end;
$$;

revoke all on function public.ai_register_call(uuid, uuid, integer, integer, integer) from public, anon, authenticated;

-- ---------- reading photos ----------
insert into storage.buckets (id, name, public)
  values ('reading-photos', 'reading-photos', false)
  on conflict (id) do nothing;

-- Objects live at <user id>/<reading id>.jpg, so the first folder is the owner.
create policy "photos: read own" on storage.objects
  for select using (bucket_id = 'reading-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "photos: insert own" on storage.objects
  for insert with check (bucket_id = 'reading-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "photos: update own" on storage.objects
  for update using (bucket_id = 'reading-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "photos: delete own" on storage.objects
  for delete using (bucket_id = 'reading-photos' and (storage.foldername(name))[1] = auth.uid()::text);
