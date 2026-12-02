-- CHP Learning Lab database schema. Run once in Supabase → SQL Editor.
-- Safe to re-run: it creates tables and policies only if missing.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('student','teacher')),
  full_name text not null,
  username text unique,
  year text check (year in ('P4','P5','P6','S1','S2','S3','S4','S5','S6')),
  school text,
  subjects text,
  lang text default 'en',
  created_at timestamptz default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  year text not null,
  code text unique not null,
  created_at timestamptz default now()
);

create table if not exists public.class_members (
  class_id uuid references public.classes(id) on delete cascade,
  student_id uuid references public.profiles(id) on delete cascade,
  joined_at timestamptz default now(),
  primary key (class_id, student_id)
);

create table if not exists public.progress (
  student_id uuid references public.profiles(id) on delete cascade,
  module_id text not null,
  correct int default 0,
  attempts int default 0,
  completed boolean default false,
  updated_at timestamptz default now(),
  primary key (student_id, module_id)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  class_id uuid references public.classes(id) on delete cascade,
  title text not null,
  notes text,
  module_ids text[] not null default '{}',
  due_date date,
  created_at timestamptz default now()
);

create table if not exists public.custom_formulas (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'draft' check (status in ('draft','approved','changes')),
  def jsonb not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  module_id text not null,
  reviewer_id uuid not null references public.profiles(id) on delete cascade,
  verdict text not null check (verdict in ('approved','changes')),
  checks jsonb default '{}',
  comment text,
  created_at timestamptz default now(),
  unique (module_id, reviewer_id)
);

create table if not exists public.translations (
  module_id text not null,
  lang text not null check (lang in ('fr','rw')),
  field text not null,
  value text not null,
  status text not null default 'draft' check (status in ('draft','approved')),
  editor_id uuid references public.profiles(id) on delete set null,
  updated_at timestamptz default now(),
  primary key (module_id, lang, field)
);

-- helper functions (security definer so policies don't recurse)
create or replace function public.is_teacher() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from profiles where id = auth.uid() and role = 'teacher') $$;
create or replace function public.teaches_student(s uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from class_members m join classes c on c.id = m.class_id where m.student_id = s and c.teacher_id = auth.uid()) $$;
create or replace function public.in_class(cid uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from class_members where class_id = cid and student_id = auth.uid()) $$;
-- join a class by its code (students cannot list all classes)
create or replace function public.join_class(p_code text) returns json language plpgsql security definer set search_path = public as
$$ declare c classes; begin
  select * into c from classes where upper(code) = upper(trim(p_code));
  if c.id is null then return json_build_object('ok', false, 'error', 'No class has this code.'); end if;
  insert into class_members(class_id, student_id) values (c.id, auth.uid()) on conflict do nothing;
  return json_build_object('ok', true, 'id', c.id, 'name', c.name, 'year', c.year);
end $$;

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.progress enable row level security;
alter table public.lessons enable row level security;
alter table public.custom_formulas enable row level security;
alter table public.reviews enable row level security;
alter table public.translations enable row level security;

do $$ begin
  -- profiles
  create policy "own profile" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
  create policy "teacher sees own students" on public.profiles for select using (public.teaches_student(id));
  -- classes
  create policy "teacher manages classes" on public.classes for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid() and public.is_teacher());
  create policy "student sees joined classes" on public.classes for select using (public.in_class(id));
  -- members
  create policy "student own memberships" on public.class_members for select using (student_id = auth.uid());
  create policy "student leaves class" on public.class_members for delete using (student_id = auth.uid());
  create policy "teacher sees members" on public.class_members for select using (exists (select 1 from public.classes c where c.id = class_id and c.teacher_id = auth.uid()));
  create policy "teacher removes members" on public.class_members for delete using (exists (select 1 from public.classes c where c.id = class_id and c.teacher_id = auth.uid()));
  -- progress
  create policy "student own progress" on public.progress for all using (student_id = auth.uid()) with check (student_id = auth.uid());
  create policy "teacher reads class progress" on public.progress for select using (public.teaches_student(student_id));
  -- lessons
  create policy "teacher manages lessons" on public.lessons for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid() and public.is_teacher());
  create policy "students read class lessons" on public.lessons for select using (public.in_class(class_id));
  -- custom formulas: authors manage drafts; everyone signed in reads approved ones; teachers read all to review
  create policy "author manages formulas" on public.custom_formulas for all using (author_id = auth.uid()) with check (author_id = auth.uid() and public.is_teacher());
  create policy "read approved formulas" on public.custom_formulas for select using (status = 'approved' or public.is_teacher());
  create policy "teachers set review status" on public.custom_formulas for update using (public.is_teacher());
  -- reviews and translations: teachers write, everyone reads
  create policy "read reviews" on public.reviews for select using (true);
  create policy "teacher writes own review" on public.reviews for all using (reviewer_id = auth.uid()) with check (reviewer_id = auth.uid() and public.is_teacher());
  create policy "read translations" on public.translations for select using (true);
  create policy "teachers edit translations" on public.translations for all using (public.is_teacher()) with check (public.is_teacher());
exception when duplicate_object then null; end $$;

-- create the profile automatically when an account is created (works even before email confirmation)
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as
$$ begin
  insert into public.profiles (id, role, full_name, username, year, school, subjects)
  values (new.id,
          case when new.raw_user_meta_data->>'role' = 'teacher' then 'teacher' else 'student' end,
          coalesce(new.raw_user_meta_data->>'full_name', 'Learner'),
          new.raw_user_meta_data->>'username',
          nullif(new.raw_user_meta_data->>'year', ''),
          new.raw_user_meta_data->>'school',
          new.raw_user_meta_data->>'subjects')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
-- CHP: teacher accounts must be approved by an approved teacher. The first teacher is approved automatically.
alter table public.profiles add column if not exists teacher_approved boolean not null default false;
update public.profiles set teacher_approved = true
  where role = 'teacher' and not exists (select 1 from public.profiles where role = 'teacher' and teacher_approved);

create or replace function public.is_teacher() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from profiles where id = auth.uid() and role = 'teacher' and teacher_approved) $$;

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as
$$ declare is_t boolean := (new.raw_user_meta_data->>'role' = 'teacher'); begin
  insert into public.profiles (id, role, full_name, username, year, school, subjects, teacher_approved)
  values (new.id, case when is_t then 'teacher' else 'student' end,
          coalesce(new.raw_user_meta_data->>'full_name', 'Learner'), new.raw_user_meta_data->>'username',
          nullif(new.raw_user_meta_data->>'year', ''), new.raw_user_meta_data->>'school', new.raw_user_meta_data->>'subjects',
          is_t and not exists (select 1 from public.profiles where role = 'teacher' and teacher_approved))
  on conflict (id) do nothing;
  return new;
end $$;

-- users may edit their own profile but not grant themselves teacher approval or change role
create or replace function public.protect_profile() returns trigger language plpgsql security definer set search_path = public as
$$ begin
  if current_setting('chp.approving', true) = 'yes' then return new; end if;
  new.role := old.role; new.teacher_approved := old.teacher_approved; return new;
end $$;
drop trigger if exists protect_profile on public.profiles;
create trigger protect_profile before update on public.profiles for each row execute function public.protect_profile();

create or replace function public.pending_teachers() returns table (id uuid, full_name text, username text, school text, subjects text, created_at timestamptz)
language sql stable security definer set search_path = public as
$$ select p.id, p.full_name, p.username, p.school, p.subjects, p.created_at from profiles p
   where p.role = 'teacher' and not p.teacher_approved and public.is_teacher() order by p.created_at $$;

create or replace function public.approve_teacher(t uuid) returns boolean language plpgsql security definer set search_path = public as
$$ begin
  if not public.is_teacher() then raise exception 'Only approved teachers can approve teachers.'; end if;
  perform set_config('chp.approving', 'yes', true);
  update profiles set teacher_approved = true where id = t and role = 'teacher';
  return found;
end $$;
