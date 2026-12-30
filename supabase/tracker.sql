-- Job application tracker (/tracker).
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
--
-- The site ships only the publishable key, so these rules are what keep the data
-- private: signed-out visitors get nothing, and each account sees only its own rows.

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- Set on imported rows, so importing the same file twice adds nothing.
  import_key text check (char_length(import_key) <= 200),
  company text not null check (char_length(btrim(company)) between 1 and 200),
  role text not null check (char_length(btrim(role)) between 1 and 300),
  location text check (char_length(location) <= 300),
  source text check (char_length(source) <= 100),
  -- http(s) only: the page turns this into a link.
  url text check (url ~* '^https?://' and char_length(url) <= 2000),
  pay text check (char_length(pay) <= 200),
  resume text check (char_length(resume) <= 200),
  status text not null default 'to_apply' check (
    status in ('to_apply', 'applied', 'screening', 'interview', 'offer', 'rejected', 'closed')
  ),
  applied_on date,
  follow_up_on date,
  notes text check (char_length(notes) <= 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, import_key)
);

create or replace function public.job_applications_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists job_applications_touch on public.job_applications;
create trigger job_applications_touch
  before update on public.job_applications
  for each row execute function public.job_applications_touch();

alter table public.job_applications enable row level security;

revoke all on public.job_applications from anon, authenticated;
grant select, insert, update, delete on public.job_applications to authenticated;

drop policy if exists "Read own applications" on public.job_applications;
create policy "Read own applications" on public.job_applications
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Add own applications" on public.job_applications;
create policy "Add own applications" on public.job_applications
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Edit own applications" on public.job_applications;
create policy "Edit own applications" on public.job_applications
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Delete own applications" on public.job_applications;
create policy "Delete own applications" on public.job_applications
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Tell the API about the new table straight away.
notify pgrst, 'reload schema';
