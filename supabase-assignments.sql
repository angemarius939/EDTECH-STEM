-- CHP homework and real-life project assignments (run once in Supabase SQL editor)
create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  kind text not null default 'homework' check (kind in ('homework', 'project')),
  title text not null,
  instructions text default '',
  module_ids text[] default '{}',
  project_ids text[] default '{}',
  questions int default 3,
  due_date date,
  created_at timestamptz default now()
);
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  student_name text,
  item_id text not null,
  score numeric,
  answer text,
  reflection text,
  created_at timestamptz default now(),
  unique (assignment_id, student_id, item_id)
);
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;
drop policy if exists "teacher manages assignments" on public.assignments;
drop policy if exists "students read class assignments" on public.assignments;
drop policy if exists "student own submissions" on public.submissions;
drop policy if exists "teacher reads submissions" on public.submissions;
create policy "teacher manages assignments" on public.assignments for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid() and public.is_teacher());
create policy "students read class assignments" on public.assignments for select using (public.in_class(class_id));
create policy "student own submissions" on public.submissions for all using (student_id = auth.uid()) with check (student_id = auth.uid() and exists (select 1 from public.assignments a where a.id = assignment_id and public.in_class(a.class_id)));
create policy "teacher reads submissions" on public.submissions for select using (exists (select 1 from public.assignments a where a.id = assignment_id and a.teacher_id = auth.uid()));
