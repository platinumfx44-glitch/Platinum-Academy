-- Platinum Academy schema. Apply in Supabase SQL editor after creating a project.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  email text,
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.categories (
 id uuid primary key default gen_random_uuid(), title text not null, title_ar text not null default '', slug text unique not null, description text not null default '', description_ar text not null default '', created_at timestamptz not null default now()
);
create table if not exists public.courses (
 id uuid primary key default gen_random_uuid(), title text not null, title_ar text not null default '', description text not null default '', description_ar text not null default '', level text not null default 'beginner', published boolean not null default false, created_by uuid references auth.users(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.lessons (
 id uuid primary key default gen_random_uuid(), course_id uuid references public.courses(id) on delete cascade, title text not null, title_ar text not null default '', description text not null default '', description_ar text not null default '', category text not null default 'general', category_ar text not null default '', duration text not null default '', video_provider text not null default 'youtube' check (video_provider in ('youtube','private')), video_id text, video_url text, thumbnail_url text, position integer not null default 0, published boolean not null default false, created_by uuid references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists public.learning_progress (
 user_id uuid not null references auth.users(id) on delete cascade, lesson_id uuid not null references public.lessons(id) on delete cascade, completed_at timestamptz not null default now(), primary key(user_id,lesson_id)
);
create table if not exists public.video_watch_progress (
 user_id uuid not null references auth.users(id) on delete cascade,
 lesson_id uuid not null references public.lessons(id) on delete cascade,
 position_seconds integer not null default 0 check (position_seconds >= 0),
 duration_seconds integer not null default 0 check (duration_seconds >= 0),
 updated_at timestamptz not null default now(),
 primary key (user_id, lesson_id)
);
create table if not exists public.saved_courses (
 user_id uuid not null references auth.users(id) on delete cascade, course_id uuid not null references public.courses(id) on delete cascade, created_at timestamptz not null default now(), primary key(user_id,course_id)
);
create table if not exists public.articles (
 id uuid primary key default gen_random_uuid(), title text not null, title_ar text not null default '', slug text unique, description text not null default '', description_ar text not null default '', body text not null default '', body_ar text not null default '', category text not null default 'GENERAL', category_ar text not null default '', category_id uuid references public.categories(id), published boolean not null default false, created_by uuid references auth.users(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.market_analysis (
 id uuid primary key default gen_random_uuid(), title text not null, title_ar text not null default '', description text not null default '', description_ar text not null default '', instrument text not null default '', analysis text not null default '', analysis_ar text not null default '', risk_notes text not null default '', risk_notes_ar text not null default '', is_live boolean not null default false, published boolean not null default false, created_by uuid references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists public.bots (
 id uuid primary key default gen_random_uuid(), title text not null, title_ar text not null default '', description text not null default '', description_ar text not null default '', platform text not null default '', documentation_url text, risk_disclosure text not null default '', risk_disclosure_ar text not null default '', published boolean not null default false, created_by uuid references auth.users(id), created_at timestamptz not null default now()
);
-- Idempotent additions for projects that applied an earlier academy schema.
alter table public.profiles add column if not exists email text;
alter table public.courses add column if not exists title_ar text not null default '', add column if not exists description_ar text not null default '';
alter table public.lessons add column if not exists title_ar text not null default '', add column if not exists description_ar text not null default '', add column if not exists category text not null default 'general', add column if not exists category_ar text not null default '', add column if not exists duration text not null default '', add column if not exists video_url text, add column if not exists thumbnail_url text;
alter table public.articles add column if not exists title_ar text not null default '', add column if not exists description_ar text not null default '', add column if not exists body_ar text not null default '', add column if not exists category text not null default 'GENERAL', add column if not exists category_ar text not null default '';
alter table public.categories add column if not exists title_ar text not null default '', add column if not exists description_ar text not null default '';
alter table public.market_analysis add column if not exists title_ar text not null default '', add column if not exists description_ar text not null default '', add column if not exists analysis_ar text not null default '', add column if not exists risk_notes_ar text not null default '';
alter table public.bots add column if not exists title_ar text not null default '', add column if not exists description_ar text not null default '', add column if not exists risk_disclosure_ar text not null default '';
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$ select exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = 'admin'); $$;
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$ begin insert into public.profiles(id,display_name,email) values(new.id, coalesce(new.raw_user_meta_data->>'display_name',''),new.email) on conflict (id) do update set email=excluded.email; return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert or update on auth.users for each row execute procedure public.handle_new_user();
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.learning_progress enable row level security;
alter table public.video_watch_progress enable row level security;
alter table public.saved_courses enable row level security;
alter table public.articles enable row level security;
alter table public.market_analysis enable row level security;
alter table public.bots enable row level security;
-- Explicit grants are required in addition to RLS for Supabase Data API access.
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.courses, public.lessons, public.articles, public.market_analysis, public.bots to anon, authenticated;
grant insert, update, delete on public.categories, public.courses, public.lessons, public.articles, public.market_analysis, public.bots to authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, role) on public.profiles to authenticated;
grant select, insert, update, delete on public.learning_progress, public.video_watch_progress, public.saved_courses to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
drop policy if exists "Read own profile" on public.profiles;
drop policy if exists "Admin manage profiles" on public.profiles;
drop policy if exists "Public read categories" on public.categories;
drop policy if exists "Admin manage categories" on public.categories;
drop policy if exists "Read published courses" on public.courses;
drop policy if exists "Admin manage courses" on public.courses;
drop policy if exists "Read published lessons" on public.lessons;
drop policy if exists "Admin manage lessons" on public.lessons;
drop policy if exists "Users manage own progress" on public.learning_progress;
drop policy if exists "Users manage own video watch progress" on public.video_watch_progress;
drop policy if exists "Users manage own saved courses" on public.saved_courses;
drop policy if exists "Read published articles" on public.articles;
drop policy if exists "Admin manage articles" on public.articles;
drop policy if exists "Read published analysis" on public.market_analysis;
drop policy if exists "Admin manage analysis" on public.market_analysis;
drop policy if exists "Read published bots" on public.bots;
drop policy if exists "Admin manage bots" on public.bots;
create policy "Read own profile" on public.profiles for select to authenticated using (id = (select auth.uid()) or (select public.is_admin()));
create policy "Admin manage profiles" on public.profiles for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Public read categories" on public.categories for select using (true);
create policy "Admin manage categories" on public.categories for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Read published courses" on public.courses for select using (published = true or (select public.is_admin()));
create policy "Admin manage courses" on public.courses for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Read published lessons" on public.lessons for select using (published = true or (select public.is_admin()));
create policy "Admin manage lessons" on public.lessons for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Users manage own progress" on public.learning_progress for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users manage own video watch progress" on public.video_watch_progress for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users manage own saved courses" on public.saved_courses for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Read published articles" on public.articles for select using (published = true or (select public.is_admin()));
create policy "Admin manage articles" on public.articles for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Read published analysis" on public.market_analysis for select using (published = true or (select public.is_admin()));
create policy "Admin manage analysis" on public.market_analysis for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Read published bots" on public.bots for select using (published = true or (select public.is_admin()));
create policy "Admin manage bots" on public.bots for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
-- Public thumbnails, writable only by verified administrators.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('lesson-thumbnails','lesson-thumbnails',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp'];
drop policy if exists "Public read lesson thumbnails" on storage.objects;
drop policy if exists "Admins manage lesson thumbnails" on storage.objects;
create policy "Public read lesson thumbnails" on storage.objects for select using (bucket_id='lesson-thumbnails');
create policy "Admins manage lesson thumbnails" on storage.objects for all to authenticated using (bucket_id='lesson-thumbnails' and (select public.is_admin())) with check (bucket_id='lesson-thumbnails' and (select public.is_admin()));
-- Promote trusted administrators manually in the Supabase SQL editor only:
-- update public.profiles set role = 'admin' where id = '<verified-auth-user-uuid>';
