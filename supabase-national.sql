-- CHP national release. Run once in Supabase → SQL Editor, AFTER supabase-schema.sql,
-- supabase-teacher-approval.sql, supabase-assignments.sql and supabase-teacher.sql. Safe to run again.

-- 1. CHP administrators (RAAS / school heads) can approve teachers, as well as approved teachers.
alter table public.profiles add column if not exists is_admin boolean not null default false;

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from profiles where id = auth.uid() and is_admin) $$;

create or replace function public.pending_teachers() returns table (id uuid, full_name text, username text, school text, subjects text, created_at timestamptz)
language sql stable security definer set search_path = public as
$$ select p.id, p.full_name, p.username, p.school, p.subjects, p.created_at from profiles p
   where p.role = 'teacher' and not p.teacher_approved and (public.is_teacher() or public.is_admin()) order by p.created_at $$;

create or replace function public.approve_teacher(t uuid) returns boolean language plpgsql security definer set search_path = public as
$$ begin
  if not (public.is_teacher() or public.is_admin()) then raise exception 'Only approved teachers or a CHP administrator can approve teachers.'; end if;
  perform set_config('chp.approving', 'yes', true);
  update profiles set teacher_approved = true where id = t and role = 'teacher';
  return found;
end $$;

-- 2. Profile protection: nobody can make themselves teacher, approved or admin.
--    A student who has joined a class cannot change their own class (year); their teacher can.
create or replace function public.protect_profile() returns trigger language plpgsql security definer set search_path = public as
$$ begin
  if current_setting('chp.approving', true) = 'yes' then return new; end if;
  new.role := old.role; new.teacher_approved := old.teacher_approved; new.is_admin := old.is_admin;
  if old.role = 'student' and new.year is distinct from old.year then
    if exists (select 1 from class_members where student_id = old.id) then new.year := old.year; end if;
  end if;
  return new;
end $$;
drop trigger if exists protect_profile on public.profiles;
create trigger protect_profile before update on public.profiles for each row execute function public.protect_profile();

-- teachers move their own students to another class level
create or replace function public.set_student_year(s uuid, y text) returns boolean language plpgsql security definer set search_path = public as
$$ begin
  if not (public.is_teacher() and public.teaches_student(s)) then raise exception 'Only this student''s teacher can change the class.'; end if;
  if y not in ('P4','P5','P6','S1','S2','S3','S4','S5','S6') then raise exception 'Unknown class.'; end if;
  perform set_config('chp.approving', 'yes', true);
  update profiles set year = y where id = s and role = 'student';
  return found;
end $$;

-- 3. Online AI usage log (used by the chp-ai Edge Function for daily limits; stores no question text).
create table if not exists public.ai_usage (
  id bigserial primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  task text not null,
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_user_day on public.ai_usage (user_id, created_at);
alter table public.ai_usage enable row level security;
drop policy if exists "own ai usage" on public.ai_usage;
create policy "own ai usage" on public.ai_usage for select using (user_id = auth.uid());

-- 4. Make the first administrator (replace the username, then run these two lines on their own):
-- select set_config('chp.approving', 'yes', false);
-- update public.profiles set is_admin = true, teacher_approved = true where username = 'your-admin-username';
