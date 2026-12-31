-- Platform redesign: teacher onboarding, staff provisioning support and scale indexes.
-- Run after 202612310001 and 202612310002.

create table if not exists public.teacher_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  requested_subject text not null,
  grade_levels text[] not null default '{}',
  bio text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  review_note text,
  created_at timestamptz not null default now()
);

alter table public.teacher_applications enable row level security;

-- Administrators need to provision a teacher profile when approving an application.
drop policy if exists "Admins manage teacher profiles" on public.teacher_profiles;
create policy "Admins manage teacher profiles" on public.teacher_profiles
for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Applicants view own teacher application" on public.teacher_applications;
create policy "Applicants view own teacher application" on public.teacher_applications
for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "Admins manage teacher applications" on public.teacher_applications;
create policy "Admins manage teacher applications" on public.teacher_applications
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Signup metadata can request teacher review, but it never grants the teacher role.
-- All public signups remain students until an administrator approves the application.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_grade text := new.raw_user_meta_data ->> 'grade_level';
  requested_type text := new.raw_user_meta_data ->> 'account_type';
  requested_subject text := trim(coalesce(new.raw_user_meta_data ->> 'subject',''));
  requested_grades text[] := array(
    select jsonb_array_elements_text(
      case
        when jsonb_typeof(new.raw_user_meta_data -> 'grade_levels') = 'array'
        then new.raw_user_meta_data -> 'grade_levels'
        else '[]'::jsonb
      end
    )
  );
begin
  insert into public.profiles (id, full_name, role, grade_level)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 'عضو جديد'),
    'student',
    case when requested_grade in (
      'grade_4_primary','grade_5_primary','grade_6_primary',
      'grade_1_preparatory','grade_2_preparatory','grade_3_preparatory',
      'grade_1_secondary','grade_2_secondary','grade_3_secondary'
    ) then requested_grade else null end
  )
  on conflict (id) do nothing;

  if requested_type = 'teacher' and requested_subject <> '' then
    insert into public.teacher_applications (user_id, requested_subject, grade_levels, bio)
    values (
      new.id,
      left(requested_subject, 100),
      coalesce(requested_grades, '{}'),
      left(coalesce(new.raw_user_meta_data ->> 'bio',''), 2000)
    )
    on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$;

create index if not exists idx_profiles_role_created on public.profiles(role, created_at desc);
create index if not exists idx_courses_published_grade_subject on public.courses(is_published, grade_level, subject);
create index if not exists idx_courses_teacher_created on public.courses(teacher_id, created_at desc);
create index if not exists idx_course_sections_course_position on public.course_sections(course_id, position);
create index if not exists idx_lessons_section_position on public.lessons(section_id, position);
create index if not exists idx_quizzes_course_created on public.quizzes(course_id, created_at desc);
create index if not exists idx_quiz_attempts_student_created on public.quiz_attempts(student_id, submitted_at desc);
create index if not exists idx_lesson_progress_student on public.lesson_progress(student_id);
create index if not exists idx_discussion_questions_course_created on public.discussion_questions(course_id, created_at desc);
-- Existing installations may already have this table from a partial setup.
alter table public.teacher_applications
  add column if not exists created_at timestamptz not null default now();

create index if not exists idx_teacher_applications_status_created on public.teacher_applications(status, created_at desc);

grant select, update on public.teacher_applications to authenticated;
