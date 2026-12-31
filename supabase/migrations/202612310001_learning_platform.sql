-- Virtual Labs learning platform foundation
-- Run this migration in the Supabase SQL Editor before enabling registration.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'student' check (role in ('student','teacher','admin')),
  grade_level text check (grade_level in (
    'grade_4_primary','grade_5_primary','grade_6_primary',
    'grade_1_preparatory','grade_2_preparatory','grade_3_preparatory',
    'grade_1_secondary','grade_2_secondary','grade_3_secondary'
  )),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- The signup trigger always assigns the student role. User-supplied metadata
-- can never grant teacher/admin permissions.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_grade text := new.raw_user_meta_data ->> 'grade_level';
begin
  insert into public.profiles (id, full_name, role, grade_level)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 'طالب جديد'),
    'student',
    case when requested_grade in (
      'grade_4_primary','grade_5_primary','grade_6_primary',
      'grade_1_preparatory','grade_2_preparatory','grade_3_preparatory',
      'grade_1_secondary','grade_2_secondary','grade_3_secondary'
    ) then requested_grade else null end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('teacher','admin')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create table if not exists public.teacher_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  headline text not null default '',
  bio text not null default '',
  subjects text[] not null default '{}',
  public_email text,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete restrict,
  title text not null,
  description text not null default '',
  subject text not null,
  grade_level text not null check (grade_level in (
    'grade_4_primary','grade_5_primary','grade_6_primary',
    'grade_1_preparatory','grade_2_preparatory','grade_3_preparatory',
    'grade_1_secondary','grade_2_secondary','grade_3_secondary'
  )),
  cover_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_sections (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text not null default '',
  pass_mark numeric(5,2) not null default 70 check (pass_mark between 0 and 100),
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.course_sections(id) on delete cascade,
  title text not null,
  description text not null default '',
  video_url text,
  duration_seconds integer check (duration_seconds is null or duration_seconds >= 0),
  position integer not null default 0,
  unlock_quiz_id uuid references public.quizzes(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  prompt text not null,
  position integer not null default 0
);

create table if not exists public.quiz_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.quiz_questions(id) on delete cascade,
  option_text text not null,
  position integer not null default 0
);

-- Correct answers are stored separately and never exposed to student queries.
create table if not exists public.quiz_answer_keys (
  question_id uuid primary key references public.quiz_questions(id) on delete cascade,
  correct_option_id uuid not null references public.quiz_options(id) on delete cascade
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  score numeric(5,2) not null default 0,
  passed boolean not null default false,
  answers jsonb not null default '[]'::jsonb,
  submitted_at timestamptz not null default now()
);

create index if not exists quiz_attempts_student_quiz_idx
  on public.quiz_attempts(student_id, quiz_id, passed);
create index if not exists courses_grade_subject_idx
  on public.courses(grade_level, subject, is_published);
create index if not exists lessons_section_position_idx
  on public.lessons(section_id, position);

-- This RPC grades answers on the server. Students cannot submit a fake
-- passed flag or read the answer-key table.
create or replace function public.submit_quiz_attempt(p_quiz_id uuid, p_answers jsonb)
returns table(attempt_id uuid, score numeric, passed boolean, correct_count integer, question_count integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_student uuid := auth.uid();
  v_total integer;
  v_correct integer;
  v_score numeric(5,2);
  v_pass_mark numeric(5,2);
  v_attempt uuid;
  v_course_published boolean;
begin
  if v_student is null then
    raise exception 'يجب تسجيل الدخول أولاً';
  end if;
  if jsonb_typeof(p_answers) <> 'array' then
    raise exception 'صيغة الإجابات غير صحيحة';
  end if;

  select q.pass_mark, c.is_published
    into v_pass_mark, v_course_published
  from public.quizzes q
  join public.courses c on c.id = q.course_id
  where q.id = p_quiz_id;

  if not found or not v_course_published then
    raise exception 'الاختبار غير متاح';
  end if;

  select count(*)::integer,
    count(*) filter (
      where k.correct_option_id = (
        select (answer ->> 'option_id')::uuid
        from jsonb_array_elements(p_answers) answer
        where answer ->> 'question_id' = question.id::text
        limit 1
      )
    )::integer
  into v_total, v_correct
  from public.quiz_questions question
  left join public.quiz_answer_keys k on k.question_id = question.id
  where question.quiz_id = p_quiz_id;

  if v_total = 0 then
    raise exception 'هذا الاختبار لا يحتوي على أسئلة جاهزة للتصحيح';
  end if;

  v_score := round((v_correct::numeric / v_total::numeric) * 100, 2);

  insert into public.quiz_attempts (quiz_id, student_id, score, passed, answers)
  values (p_quiz_id, v_student, v_score, v_score >= v_pass_mark, p_answers)
  returning id into v_attempt;

  return query select v_attempt, v_score, (v_score >= v_pass_mark), v_correct, v_total;
end;
$$;

create table if not exists public.lesson_progress (
  student_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz,
  watched_seconds integer not null default 0 check (watched_seconds >= 0),
  primary key (student_id, lesson_id)
);

create table if not exists public.discussion_questions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.discussion_replies (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.discussion_questions(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

-- Curriculum map: records the official book/year/page used to verify each
-- experiment. Learning explanations and simulations are original platform work.
create table if not exists public.curriculum_experiments (
  id uuid primary key default gen_random_uuid(),
  grade_level text not null check (grade_level in (
    'grade_4_primary','grade_5_primary','grade_6_primary',
    'grade_1_preparatory','grade_2_preparatory','grade_3_preparatory',
    'grade_1_secondary','grade_2_secondary','grade_3_secondary'
  )),
  subject text not null default 'العلوم',
  unit_title text not null default '',
  experiment_title text not null,
  learning_objective text not null default '',
  curriculum_year text not null,
  source_url text not null,
  source_page text,
  verification_status text not null default 'needs_review'
    check (verification_status in ('needs_review','verified','updated')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.teacher_profiles enable row level security;
alter table public.courses enable row level security;
alter table public.course_sections enable row level security;
alter table public.lessons enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_options enable row level security;
alter table public.quiz_answer_keys enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.discussion_questions enable row level security;
alter table public.discussion_replies enable row level security;
alter table public.curriculum_experiments enable row level security;

create policy "Profiles visible to owner and staff" on public.profiles
for select to authenticated using (id = auth.uid() or public.is_staff());
create policy "Students update own basic profile" on public.profiles
for update to authenticated using (id = auth.uid() and role = 'student')
with check (id = auth.uid() and role = 'student');
create policy "Admins manage profiles" on public.profiles
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Teacher profiles are public" on public.teacher_profiles
for select to anon, authenticated using (true);
create policy "Teachers manage own profile" on public.teacher_profiles
for all to authenticated using (user_id = auth.uid() and exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher'
)) with check (user_id = auth.uid() and exists (
  select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher'
));

create policy "Published courses are public" on public.courses
for select to anon, authenticated using (is_published or teacher_id = auth.uid() or public.is_admin());
create policy "Teachers manage own courses" on public.courses
for all to authenticated using (
  teacher_id = auth.uid() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher')
) with check (
  teacher_id = auth.uid() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher')
);
create policy "Admins manage courses" on public.courses
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Sections visible for published courses" on public.course_sections
for select to anon, authenticated using (
  exists (select 1 from public.courses c where c.id = course_id and (c.is_published or c.teacher_id = auth.uid() or public.is_admin()))
);
create policy "Course teachers manage sections" on public.course_sections
for all to authenticated using (
  exists (select 1 from public.courses c join public.profiles p on p.id = c.teacher_id
    where c.id = course_id and c.teacher_id = auth.uid() and p.role = 'teacher')
) with check (
  exists (select 1 from public.courses c join public.profiles p on p.id = c.teacher_id
    where c.id = course_id and c.teacher_id = auth.uid() and p.role = 'teacher')
);

create policy "Lessons require prerequisite quiz" on public.lessons
for select to anon, authenticated using (
  exists (
    select 1 from public.course_sections s join public.courses c on c.id = s.course_id
    where s.id = section_id and (c.teacher_id = auth.uid() or public.is_admin()
      or (c.is_published and (
        unlock_quiz_id is null or exists (
          select 1 from public.quiz_attempts a
          where a.quiz_id = unlock_quiz_id and a.student_id = auth.uid() and a.passed
        )
      )))
  )
);
create policy "Course teachers manage lessons" on public.lessons
for all to authenticated using (
  exists (select 1 from public.course_sections s join public.courses c on c.id = s.course_id
    where s.id = section_id and c.teacher_id = auth.uid())
) with check (
  exists (select 1 from public.course_sections s join public.courses c on c.id = s.course_id
    where s.id = section_id and c.teacher_id = auth.uid())
);

create policy "Quizzes visible in published courses" on public.quizzes
for select to anon, authenticated using (
  exists (select 1 from public.courses c where c.id = course_id and (c.is_published or c.teacher_id = auth.uid() or public.is_admin()))
);
create policy "Course teachers manage quizzes" on public.quizzes
for all to authenticated using (exists (select 1 from public.courses c where c.id = course_id and c.teacher_id = auth.uid()))
with check (exists (select 1 from public.courses c where c.id = course_id and c.teacher_id = auth.uid()));

create policy "Questions visible to course learners" on public.quiz_questions
for select to anon, authenticated using (
  exists (select 1 from public.quizzes q join public.courses c on c.id = q.course_id
    where q.id = quiz_id and (c.is_published or c.teacher_id = auth.uid() or public.is_admin()))
);
create policy "Teachers manage quiz questions" on public.quiz_questions
for all to authenticated using (exists (
  select 1 from public.quizzes q join public.courses c on c.id = q.course_id
  where q.id = quiz_id and c.teacher_id = auth.uid()
)) with check (exists (
  select 1 from public.quizzes q join public.courses c on c.id = q.course_id
  where q.id = quiz_id and c.teacher_id = auth.uid()
));

create policy "Options visible to quiz learners" on public.quiz_options
for select to anon, authenticated using (
  exists (select 1 from public.quiz_questions question join public.quizzes q on q.id = question.quiz_id
    join public.courses c on c.id = q.course_id
    where question.id = question_id and (c.is_published or c.teacher_id = auth.uid() or public.is_admin()))
);
create policy "Teachers manage quiz options" on public.quiz_options
for all to authenticated using (
  exists (select 1 from public.quiz_questions question join public.quizzes q on q.id = question.quiz_id
    join public.courses c on c.id = q.course_id where question.id = question_id and c.teacher_id = auth.uid())
) with check (
  exists (select 1 from public.quiz_questions question join public.quizzes q on q.id = question.quiz_id
    join public.courses c on c.id = q.course_id where question.id = question_id and c.teacher_id = auth.uid())
);

create policy "Answer keys only visible to course teachers" on public.quiz_answer_keys
for select to authenticated using (
  exists (select 1 from public.quiz_questions question join public.quizzes q on q.id = question.quiz_id
    join public.courses c on c.id = q.course_id where question.id = question_id
    and (c.teacher_id = auth.uid() or public.is_admin()))
);
create policy "Teachers manage answer keys" on public.quiz_answer_keys
for all to authenticated using (
  exists (select 1 from public.quiz_questions question join public.quizzes q on q.id = question.quiz_id
    join public.courses c on c.id = q.course_id where question.id = question_id and c.teacher_id = auth.uid())
) with check (
  exists (select 1 from public.quiz_questions question join public.quizzes q on q.id = question.quiz_id
    join public.courses c on c.id = q.course_id where question.id = question_id and c.teacher_id = auth.uid())
);

create policy "Students view own attempts" on public.quiz_attempts
for select to authenticated using (student_id = auth.uid() or public.is_staff());
create policy "Students view own progress" on public.lesson_progress
for select to authenticated using (student_id = auth.uid() or public.is_staff());
create policy "Students update own progress" on public.lesson_progress
for insert to authenticated with check (student_id = auth.uid());
create policy "Students update own progress row" on public.lesson_progress
for update to authenticated using (student_id = auth.uid()) with check (student_id = auth.uid());

create policy "Course discussions are public" on public.discussion_questions
for select to anon, authenticated using (
  exists (select 1 from public.courses c where c.id = course_id and c.is_published)
);
create policy "Students ask questions" on public.discussion_questions
for insert to authenticated with check (
  student_id = auth.uid() and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student'
  ) and exists (select 1 from public.courses c where c.id = course_id and c.is_published)
);
create policy "Students manage own questions" on public.discussion_questions
for update to authenticated using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "Discussion replies are public" on public.discussion_replies
for select to anon, authenticated using (
  exists (select 1 from public.discussion_questions d join public.courses c on c.id = d.course_id
    where d.id = question_id and c.is_published)
);
create policy "Course teachers reply" on public.discussion_replies
for insert to authenticated with check (
  author_id = auth.uid() and exists (
    select 1 from public.discussion_questions d join public.courses c on c.id = d.course_id
    where d.id = question_id and c.teacher_id = auth.uid()
  )
);

create policy "Verified curriculum experiments are public" on public.curriculum_experiments
for select to anon, authenticated using (verification_status = 'verified' or public.is_staff());
create policy "Staff manage curriculum experiments" on public.curriculum_experiments
for all to authenticated using (public.is_staff()) with check (public.is_staff());

revoke all on function public.submit_quiz_attempt(uuid, jsonb) from public;
grant execute on function public.submit_quiz_attempt(uuid, jsonb) to authenticated;
grant execute on function public.is_staff() to anon, authenticated;
grant execute on function public.is_admin() to authenticated;

-- Public visitors can read published course structure; registration is required
-- for progress, attempts, and discussion participation.
grant select on public.teacher_profiles, public.courses, public.course_sections,
  public.quizzes, public.quiz_questions, public.quiz_options,
  public.discussion_questions, public.discussion_replies,
  public.curriculum_experiments to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update on public.lesson_progress to authenticated;
grant select on public.quiz_attempts to authenticated;
grant insert, update, delete on public.teacher_profiles, public.courses,
  public.course_sections, public.lessons, public.quizzes, public.quiz_questions,
  public.quiz_options, public.quiz_answer_keys to authenticated;
grant insert, update on public.discussion_questions to authenticated;
grant insert on public.discussion_replies to authenticated;
grant insert, update, delete on public.curriculum_experiments to authenticated;


-- Public teacher names are visible, while student profiles remain private.
drop policy if exists "Teacher names are public" on public.profiles;
create policy "Teacher names are public" on public.profiles
for select to anon, authenticated using (role = 'teacher');

-- Return lesson metadata and prerequisite status without exposing the video URL.
create or replace function public.get_section_lessons(p_section_id uuid)
returns table(lesson_id uuid, lesson_title text, description text, quiz_id uuid, quiz_title text, is_unlocked boolean, course_id uuid)
language sql
stable
security definer
set search_path = ''
as $$
  select l.id, l.title, l.description, l.unlock_quiz_id, q.title,
    (l.unlock_quiz_id is null or exists (
      select 1 from public.quiz_attempts a
      where a.quiz_id = l.unlock_quiz_id and a.student_id = auth.uid() and a.passed
    )) as is_unlocked,
    c.id
  from public.lessons l
  join public.course_sections s on s.id = l.section_id
  join public.courses c on c.id = s.course_id
  left join public.quizzes q on q.id = l.unlock_quiz_id
  where s.id = p_section_id
    and (c.is_published or c.teacher_id = auth.uid() or public.is_admin())
  order by l.position;
$$;

create or replace function public.get_lesson_gate(p_lesson_id uuid)
returns table(lesson_id uuid, lesson_title text, description text, quiz_id uuid, quiz_title text, is_unlocked boolean, course_id uuid)
language sql
stable
security definer
set search_path = ''
as $$
  select l.id, l.title, l.description, l.unlock_quiz_id, q.title,
    (l.unlock_quiz_id is null or exists (
      select 1 from public.quiz_attempts a
      where a.quiz_id = l.unlock_quiz_id and a.student_id = auth.uid() and a.passed
    )) as is_unlocked,
    c.id
  from public.lessons l
  join public.course_sections s on s.id = l.section_id
  join public.courses c on c.id = s.course_id
  left join public.quizzes q on q.id = l.unlock_quiz_id
  where l.id = p_lesson_id
    and (c.is_published or c.teacher_id = auth.uid() or public.is_admin())
  limit 1;
$$;

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete restrict,
  title text not null,
  description text not null default '',
  grade_level text not null check (grade_level in (
    'grade_4_primary','grade_5_primary','grade_6_primary',
    'grade_1_preparatory','grade_2_preparatory','grade_3_preparatory',
    'grade_1_secondary','grade_2_secondary','grade_3_secondary'
  )),
  due_at timestamptz,
  max_score numeric(7,2) not null default 100 check (max_score > 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  answer_text text not null default '',
  file_url text,
  score numeric(7,2),
  feedback text,
  graded_at timestamptz,
  submitted_at timestamptz not null default now(),
  unique (assignment_id, student_id)
);

create index if not exists assignments_grade_publish_idx
  on public.assignments(grade_level, is_published, created_at desc);
create index if not exists submissions_assignment_idx
  on public.assignment_submissions(assignment_id, submitted_at desc);

alter table public.assignments enable row level security;
alter table public.assignment_submissions enable row level security;

create policy "Published assignments are visible" on public.assignments
for select to anon, authenticated using (
  is_published or teacher_id = auth.uid() or public.is_admin()
);
create policy "Teachers manage their assignments" on public.assignments
for all to authenticated using (
  teacher_id = auth.uid() and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher'
  )
) with check (
  teacher_id = auth.uid() and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher'
  )
);
create policy "Admins manage assignments" on public.assignments
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Students view own submissions and teachers view course submissions"
on public.assignment_submissions for select to authenticated using (
  student_id = auth.uid() or exists (
    select 1 from public.assignments a where a.id = assignment_id
      and (a.teacher_id = auth.uid() or public.is_admin())
  )
);
create policy "Students submit own assignment" on public.assignment_submissions
for insert to authenticated with check (
  student_id = auth.uid() and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student'
  ) and exists (
    select 1 from public.assignments a where a.id = assignment_id and a.is_published
      and (a.due_at is null or a.due_at >= now())
  )
);
create policy "Students edit own ungraded submission" on public.assignment_submissions
for update to authenticated using (
  student_id = auth.uid() and graded_at is null
) with check (student_id = auth.uid() and graded_at is null);
create policy "Teachers grade course submissions" on public.assignment_submissions
for update to authenticated using (
  exists (select 1 from public.assignments a where a.id = assignment_id and a.teacher_id = auth.uid())
) with check (
  exists (select 1 from public.assignments a where a.id = assignment_id and a.teacher_id = auth.uid())
);

grant execute on function public.get_section_lessons(uuid) to anon, authenticated;
grant execute on function public.get_lesson_gate(uuid) to anon, authenticated;
grant select on public.assignments to anon, authenticated;
grant select, insert, update, delete on public.assignments to authenticated;
grant select, insert, update on public.assignment_submissions to authenticated;

-- Restrict student submissions to their own grade and prevent student-side
-- edits to grading fields; only the owning teacher can update grades.
drop policy if exists "Students submit own assignment" on public.assignment_submissions;
create policy "Students submit own assignment" on public.assignment_submissions
for insert to authenticated with check (
  student_id = auth.uid()
  and exists (
    select 1 from public.profiles p
    join public.assignments a on a.grade_level = p.grade_level
    where p.id = auth.uid() and p.role = 'student' and a.id = assignment_id
  )
  and exists (
    select 1 from public.assignments a where a.id = assignment_id and a.is_published
      and (a.due_at is null or a.due_at >= now())
  )
);
drop policy if exists "Students edit own ungraded submission" on public.assignment_submissions;

grant select on public.profiles to anon;

-- is_admin() is used by read policies that also apply to public visitors.
grant execute on function public.is_admin() to anon, authenticated;

-- Only admins can approve curriculum records; teachers can submit records
-- into the review queue but cannot mark their own entries as verified.
drop policy if exists "Staff manage curriculum experiments" on public.curriculum_experiments;
create policy "Staff submit curriculum experiments for review"
on public.curriculum_experiments for insert to authenticated
with check (public.is_staff() and verification_status = 'needs_review');
create policy "Admins manage curriculum experiments"
on public.curriculum_experiments for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Teachers grade course submissions" on public.assignment_submissions;
create policy "Teachers and admins grade submissions" on public.assignment_submissions
for update to authenticated using (
  exists (select 1 from public.assignments a where a.id = assignment_id
    and (a.teacher_id = auth.uid() or public.is_admin()))
) with check (
  exists (select 1 from public.assignments a where a.id = assignment_id
    and (a.teacher_id = auth.uid() or public.is_admin()))
);

-- Private video storage. Object path format: <course UUID>/<lesson UUID>/<file name>.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('course-videos', 'course-videos', false, 524288000, array['video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Course video access follows lesson gate" on storage.objects
for select to authenticated using (
  bucket_id = 'course-videos' and exists (
    select 1 from public.lessons l
    join public.course_sections s on s.id = l.section_id
    join public.courses c on c.id = s.course_id
    where c.id::text = (storage.foldername(name))[1]
      and l.id::text = (storage.foldername(name))[2]
      and (c.teacher_id = auth.uid() or public.is_admin()
        or (c.is_published and (
          l.unlock_quiz_id is null or exists (
            select 1 from public.quiz_attempts a
            where a.quiz_id = l.unlock_quiz_id and a.student_id = auth.uid() and a.passed
          )
        )))
  )
);
create policy "Teachers upload course videos" on storage.objects
for insert to authenticated with check (
  bucket_id = 'course-videos' and exists (
    select 1 from public.courses c
    where c.id::text = (storage.foldername(name))[1]
      and (c.teacher_id = auth.uid() or public.is_admin())
  )
);
create policy "Teachers update course videos" on storage.objects
for update to authenticated using (
  bucket_id = 'course-videos' and exists (
    select 1 from public.courses c
    where c.id::text = (storage.foldername(name))[1]
      and (c.teacher_id = auth.uid() or public.is_admin())
  )
) with check (
  bucket_id = 'course-videos' and exists (
    select 1 from public.courses c
    where c.id::text = (storage.foldername(name))[1]
      and (c.teacher_id = auth.uid() or public.is_admin())
  )
);
create policy "Teachers delete course videos" on storage.objects
for delete to authenticated using (
  bucket_id = 'course-videos' and exists (
    select 1 from public.courses c
    where c.id::text = (storage.foldername(name))[1]
      and (c.teacher_id = auth.uid() or public.is_admin())
  )
);
