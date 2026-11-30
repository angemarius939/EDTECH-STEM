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
