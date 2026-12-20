-- ============================================================================
-- LostAndFound - Supabase setup (Release 1 MVP)
-- Run this ONCE in: Supabase Dashboard > SQL Editor > New query > paste > Run
-- ============================================================================

-- ---------- 1. PROFILES (public display name for each user) ----------
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  full_name  text not null default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Only the display name is stored here (NOT the email), so it is safe to make readable.
create policy "Profiles are readable by everyone"
  on public.profiles for select using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);

-- Automatically create a profile when someone signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- 2. ITEMS (lost / found posts) ----------
create table if not exists public.items (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  type        text not null check (type in ('lost', 'found')),
  title       text not null check (char_length(title) between 3 and 80),
  description text not null default '' check (char_length(description) <= 1000),
  category    text not null,
  location    text not null check (char_length(location) between 2 and 120),
  -- "+ 1 day" avoids rejecting "today" for users whose timezone is ahead of the server's.
  event_date  date not null check (event_date <= current_date + 1),
  image_url   text,
  image_path  text,
  status      text not null default 'active' check (status in ('active', 'resolved')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists items_created_at_idx on public.items (created_at desc);
create index if not exists items_type_status_idx on public.items (type, status);
create index if not exists items_user_id_idx on public.items (user_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists items_set_updated_at on public.items;
create trigger items_set_updated_at
  before update on public.items
  for each row execute function public.set_updated_at();

-- ---------- 3. ROW LEVEL SECURITY: this is what REALLY enforces ownership ----------
alter table public.items enable row level security;

-- Public-read policy (architecture doc: open decision). To require login to browse, change
-- "using (true)" to "using (auth.role() = 'authenticated')" and set VITE_PUBLIC_BROWSING=false.
create policy "Anyone can read items"
  on public.items for select using (true);

create policy "Members can create their own items"
  on public.items for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Members can update only their own items"
  on public.items for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Members can delete only their own items"
  on public.items for delete to authenticated
  using (auth.uid() = user_id);

-- ---------- 4. REALTIME ----------
alter publication supabase_realtime add table public.items;

-- ---------- 5. STORAGE (photos) ----------
-- 5 MB limit, PNG/JPG only. Files are saved as  <user-id>/<file>  so policies can check the folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('item-images', 'item-images', true, 5242880, array['image/png', 'image/jpeg'])
on conflict (id) do nothing;

create policy "Item images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'item-images');

create policy "Members can upload into their own folder"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'item-images' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Members can update only their own photos"
  on storage.objects for update to authenticated
  using (bucket_id = 'item-images' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Members can delete only their own photos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'item-images' and (storage.foldername(name))[1] = auth.uid()::text);
