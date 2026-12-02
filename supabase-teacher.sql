-- CHP update: Primary 4 and Primary 5 classes, and the modern teacher portal
-- (lesson planner, quizzes, messages). Run once in Supabase → SQL Editor. Safe to run again.

-- 1. allow P4 and P5 as a student's class
alter table public.profiles drop constraint if exists profiles_year_check;
alter table public.profiles add constraint profiles_year_check check (year is null or year in ('P4','P5','P6','S1','S2','S3','S4','S5','S6'));

-- 2. teacher posts: lesson plans (private), quizzes and announcements (for a class)
create table if not exists public.class_posts (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  class_id uuid references public.classes(id) on delete cascade,
  kind text not null check (kind in ('plan', 'quiz', 'announcement')),
  title text not null,
  data jsonb not null default '{}',
  created_at timestamptz default now()
);
create table if not exists public.post_responses (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.class_posts(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  student_name text,
  score numeric,
  data jsonb default '{}',
  created_at timestamptz default now(),
  unique (post_id, student_id)
);
alter table public.class_posts enable row level security;
alter table public.post_responses enable row level security;

drop policy if exists "teacher manages posts" on public.class_posts;
drop policy if exists "students read class posts" on public.class_posts;
drop policy if exists "student own responses" on public.post_responses;
drop policy if exists "teacher reads responses" on public.post_responses;

create policy "teacher manages posts" on public.class_posts for all
  using (teacher_id = auth.uid()) with check (teacher_id = auth.uid() and public.is_teacher());
create policy "students read class posts" on public.class_posts for select
  using (kind <> 'plan' and class_id is not null and public.in_class(class_id));
create policy "student own responses" on public.post_responses for all
  using (student_id = auth.uid())
  with check (student_id = auth.uid() and exists (select 1 from public.class_posts p where p.id = post_id and p.kind = 'quiz' and public.in_class(p.class_id)));
create policy "teacher reads responses" on public.post_responses for select
  using (exists (select 1 from public.class_posts p where p.id = post_id and p.teacher_id = auth.uid()));
