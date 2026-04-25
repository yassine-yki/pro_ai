-- ============================================================
-- AI Atlas — Supabase Database Setup
-- ============================================================
-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor)
-- This creates all tables, indexes, and Row Level Security policies.
-- ============================================================

-- ── 1. User Progress ─────────────────────────────────────────

create table if not exists public.user_progress (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid references auth.users(id) on delete cascade not null,
  track         text not null check (track in ('beginner', 'intermediate', 'advanced')),
  module_id     text not null,                -- e.g. "M1", "M2"
  status        text not null default 'not_started'
                  check (status in ('not_started', 'in_progress', 'complete')),
  completed_at  timestamptz,
  updated_at    timestamptz default now() not null,
  
  -- Each user can only have one row per track+module
  unique (user_id, track, module_id)
);

-- Index for fast dashboard queries
create index if not exists idx_progress_user on public.user_progress(user_id);
create index if not exists idx_progress_user_track on public.user_progress(user_id, track);

-- Enable RLS
alter table public.user_progress enable row level security;

-- Users can only see and modify their own progress
create policy "Users read own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Users insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Users update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id);

create policy "Users delete own progress"
  on public.user_progress for delete
  using (auth.uid() = user_id);


-- ── 2. Paper Bookmarks ───────────────────────────────────────

create table if not exists public.paper_bookmarks (
  id          uuid default gen_random_uuid() primary key,
  user_id     uuid references auth.users(id) on delete cascade not null,
  paper_slug  text not null,                  -- matches slug in papers.json
  created_at  timestamptz default now() not null,

  unique (user_id, paper_slug)
);

create index if not exists idx_paper_bm_user on public.paper_bookmarks(user_id);

alter table public.paper_bookmarks enable row level security;

create policy "Users read own paper bookmarks"
  on public.paper_bookmarks for select
  using (auth.uid() = user_id);

create policy "Users insert own paper bookmarks"
  on public.paper_bookmarks for insert
  with check (auth.uid() = user_id);

create policy "Users delete own paper bookmarks"
  on public.paper_bookmarks for delete
  using (auth.uid() = user_id);


-- ── 3. Resource Bookmarks ────────────────────────────────────

create table if not exists public.resource_bookmarks (
  id           uuid default gen_random_uuid() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  resource_id  text not null,                 -- matches id in resources.json
  created_at   timestamptz default now() not null,

  unique (user_id, resource_id)
);

create index if not exists idx_resource_bm_user on public.resource_bookmarks(user_id);

alter table public.resource_bookmarks enable row level security;

create policy "Users read own resource bookmarks"
  on public.resource_bookmarks for select
  using (auth.uid() = user_id);

create policy "Users insert own resource bookmarks"
  on public.resource_bookmarks for insert
  with check (auth.uid() = user_id);

create policy "Users delete own resource bookmarks"
  on public.resource_bookmarks for delete
  using (auth.uid() = user_id);


-- ── 4. Updated-at trigger ────────────────────────────────────
-- Automatically sets updated_at on user_progress rows

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_progress_updated_at
  before update on public.user_progress
  for each row execute function public.set_updated_at();


-- ============================================================
-- Done! Your tables are ready.
-- Next: copy your Supabase URL and anon key into .env.local
-- ============================================================
