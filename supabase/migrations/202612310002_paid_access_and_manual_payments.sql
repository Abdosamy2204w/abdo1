-- Teacher photos, course covers, paid access and manual payment review.
-- Apply after 202612310001_learning_platform.sql.

alter table public.teacher_profiles
  add column if not exists avatar_url text,
  add column if not exists page_access_fee numeric(10,2) not null default 0
    check (page_access_fee >= 0);

alter table public.courses
  add column if not exists price numeric(10,2) not null default 0
    check (price >= 0);

create table if not exists public.teacher_page_grants (
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric(10,2) not null check (amount >= 0),
  granted_at timestamptz not null default now(),
  primary key (teacher_id, student_id)
);

create table if not exists public.course_purchases (
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric(10,2) not null check (amount >= 0),
  purchased_at timestamptz not null default now(),
  primary key (course_id, student_id)
);

create table if not exists public.manual_payment_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  target_type text not null check (target_type in ('teacher_page','course')),
  target_id uuid not null,
  amount numeric(10,2) not null check (amount > 0),
  receipt_path text not null,
  note text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists manual_payment_requests_status_idx
  on public.manual_payment_requests(status, created_at desc);
create index if not exists manual_payment_requests_student_idx
  on public.manual_payment_requests(student_id, created_at desc);

alter table public.teacher_page_grants enable row level security;
alter table public.course_purchases enable row level security;
alter table public.manual_payment_requests enable row level security;

create policy "Students view own teacher access grants" on public.teacher_page_grants
for select to authenticated using (student_id = auth.uid() or public.is_admin());
create policy "Students view own course purchases" on public.course_purchases
for select to authenticated using (student_id = auth.uid() or public.is_admin());

create policy "Students create own manual payment requests" on public.manual_payment_requests
for insert to authenticated with check (
  student_id = auth.uid()
  and status = 'pending'
  and reviewed_by is null
  and reviewed_at is null
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'student')
  and (
    (target_type = 'teacher_page' and exists (
      select 1 from public.teacher_profiles tp
      where tp.user_id = target_id and tp.page_access_fee = amount and tp.page_access_fee > 0
    ))
    or
    (target_type = 'course' and exists (
      select 1 from public.courses c
      where c.id = target_id and c.price = amount and c.price > 0 and c.is_published
    ))
  )
);
create policy "Students and admins view payment requests" on public.manual_payment_requests
for select to authenticated using (student_id = auth.uid() or public.is_admin());
create policy "Admins review manual payment requests" on public.manual_payment_requests
for update to authenticated using (public.is_admin())
with check (public.is_admin());

grant select on public.teacher_page_grants, public.course_purchases to authenticated;
grant select, insert on public.manual_payment_requests to authenticated;
grant update on public.manual_payment_requests to authenticated;

-- Public, limited paywall metadata. Full teacher profile content remains protected.
create or replace function public.get_teacher_page_access(p_teacher_id uuid)
returns table(
  has_access boolean,
  access_fee numeric,
  teacher_name text,
  avatar_url text,
  headline text
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    (
      auth.uid() = p_teacher_id
      or public.is_admin()
      or coalesce(tp.page_access_fee, 0) = 0
      or exists (
        select 1 from public.teacher_page_grants g
        where g.teacher_id = p_teacher_id and g.student_id = auth.uid()
      )
    ) as has_access,
    coalesce(tp.page_access_fee, 0),
    p.full_name,
    coalesce(tp.avatar_url, p.avatar_url),
    tp.headline
  from public.profiles p
  left join public.teacher_profiles tp on tp.user_id = p.id
  where p.id = p_teacher_id and p.role in ('teacher','admin');
$$;

create or replace function public.get_course_access(p_course_id uuid)
returns table(
  has_access boolean,
  course_price numeric,
  course_title text,
  course_cover_url text,
  teacher_id uuid
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    (
      c.teacher_id = auth.uid()
      or public.is_admin()
      or coalesce(c.price, 0) = 0
      or exists (
        select 1 from public.course_purchases cp
        where cp.course_id = c.id and cp.student_id = auth.uid()
      )
      or exists (
        select 1 from public.teacher_page_grants tg
        where tg.teacher_id = c.teacher_id and tg.student_id = auth.uid()
      )
    ) as has_access,
    c.price,
    c.title,
    c.cover_url,
    c.teacher_id
  from public.courses c
  where c.id = p_course_id and c.is_published;
$$;

grant execute on function public.get_teacher_page_access(uuid) to anon, authenticated;
grant execute on function public.get_course_access(uuid) to anon, authenticated;

-- An approved manual receipt automatically grants the requested access.
create or replace function public.apply_manual_payment_approval()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'approved' and old.status is distinct from 'approved' then
    if new.target_type = 'teacher_page' then
      insert into public.teacher_page_grants(teacher_id, student_id, amount)
      values (new.target_id, new.student_id, new.amount)
      on conflict (teacher_id, student_id) do update set amount = excluded.amount;
    elsif new.target_type = 'course' then
      insert into public.course_purchases(course_id, student_id, amount)
      values (new.target_id, new.student_id, new.amount)
      on conflict (course_id, student_id) do update set amount = excluded.amount;
    end if;
    new.reviewed_at := now();
    new.reviewed_by := auth.uid();
  end if;
  return new;
end;
$$;

drop trigger if exists manual_payment_approval_grant on public.manual_payment_requests;
create trigger manual_payment_approval_grant
before update of status on public.manual_payment_requests
for each row execute function public.apply_manual_payment_approval();

-- Keep course listings and teacher paywall metadata discoverable, but protect
-- the teacher's full profile and all paid course learning content.
drop policy if exists "Teacher profiles are public" on public.teacher_profiles;
create policy "Teacher profiles visible after page access" on public.teacher_profiles
for select to anon, authenticated using (
  user_id = auth.uid()
  or public.is_admin()
  or coalesce(page_access_fee, 0) = 0
  or exists (
    select 1 from public.teacher_page_grants g
    where g.teacher_id = user_id and g.student_id = auth.uid()
  )
);

drop policy if exists "Sections visible for published courses" on public.course_sections;
create policy "Sections visible to course purchasers" on public.course_sections
for select to anon, authenticated using (
  exists (
    select 1 from public.courses c
    where c.id = course_id and c.is_published
      and (
        c.teacher_id = auth.uid()
        or public.is_admin()
        or (coalesce(c.price,0) = 0 and (
          coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0
          or exists (select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
        ))
        or exists (select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
        or exists (select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
      )
  )
);

drop policy if exists "Lessons require prerequisite quiz" on public.lessons;
create policy "Lessons require quiz and payment access" on public.lessons
for select to anon, authenticated using (
  exists (
    select 1 from public.course_sections s join public.courses c on c.id=s.course_id
    where s.id=section_id and c.is_published
      and (
        c.teacher_id=auth.uid() or public.is_admin()
        or exists (select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
        or exists (select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
        or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0)
      )
      and (unlock_quiz_id is null or exists (
        select 1 from public.quiz_attempts a
        where a.quiz_id=unlock_quiz_id and a.student_id=auth.uid() and a.passed
      ) or c.teacher_id=auth.uid() or public.is_admin())
  )
);

drop policy if exists "Quizzes visible in published courses" on public.quizzes;
create policy "Quizzes visible to course purchasers" on public.quizzes
for select to anon, authenticated using (
  exists (
    select 1 from public.courses c where c.id=course_id and c.is_published
      and (c.teacher_id=auth.uid() or public.is_admin()
        or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
        or exists(select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
        or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0))
  )
);

drop policy if exists "Questions visible to course learners" on public.quiz_questions;
create policy "Questions visible to course purchasers" on public.quiz_questions
for select to anon, authenticated using (
  exists (select 1 from public.quizzes q join public.courses c on c.id=q.course_id
    where q.id=quiz_id and c.is_published and (c.teacher_id=auth.uid() or public.is_admin()
      or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
      or exists(select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
      or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0))
  )
);

drop policy if exists "Options visible to quiz learners" on public.quiz_options;
create policy "Options visible to course purchasers" on public.quiz_options
for select to anon, authenticated using (
  exists (select 1 from public.quiz_questions qq join public.quizzes q on q.id=qq.quiz_id
    join public.courses c on c.id=q.course_id where qq.id=question_id and c.is_published
      and (c.teacher_id=auth.uid() or public.is_admin()
        or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
        or exists(select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
        or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0))
  )
);

-- Keep discussion content behind the same course entitlement.
drop policy if exists "Course discussions are public" on public.discussion_questions;
create policy "Course discussions require access" on public.discussion_questions
for select to anon, authenticated using (
  exists (select 1 from public.courses c where c.id=course_id and c.is_published
    and (c.teacher_id=auth.uid() or public.is_admin()
      or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
      or exists(select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
      or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0)))
);
drop policy if exists "Discussion replies are public" on public.discussion_replies;
create policy "Discussion replies require course access" on public.discussion_replies
for select to anon, authenticated using (
  exists (select 1 from public.discussion_questions d join public.courses c on c.id=d.course_id
    where d.id=question_id and c.is_published
      and (c.teacher_id=auth.uid() or public.is_admin()
        or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
        or exists(select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
        or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0)))
);

-- RPCs that enumerate lessons and issue lesson gates also enforce purchases.
create or replace function public.get_section_lessons(p_section_id uuid)
returns table(lesson_id uuid, lesson_title text, description text, quiz_id uuid, quiz_title text, is_unlocked boolean, course_id uuid)
language sql stable security definer set search_path = ''
as $$
  select l.id, l.title, l.description, l.unlock_quiz_id, q.title,
    (l.unlock_quiz_id is null or exists(select 1 from public.quiz_attempts a where a.quiz_id=l.unlock_quiz_id and a.student_id=auth.uid() and a.passed)),
    c.id
  from public.lessons l join public.course_sections s on s.id=l.section_id
  join public.courses c on c.id=s.course_id left join public.quizzes q on q.id=l.unlock_quiz_id
  where s.id=p_section_id and c.is_published
    and (c.teacher_id=auth.uid() or public.is_admin()
      or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
      or exists(select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
      or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0))
  order by l.position;
$$;

create or replace function public.get_lesson_gate(p_lesson_id uuid)
returns table(lesson_id uuid, lesson_title text, description text, quiz_id uuid, quiz_title text, is_unlocked boolean, course_id uuid)
language sql stable security definer set search_path = ''
as $$
  select l.id, l.title, l.description, l.unlock_quiz_id, q.title,
    (l.unlock_quiz_id is null or exists(select 1 from public.quiz_attempts a where a.quiz_id=l.unlock_quiz_id and a.student_id=auth.uid() and a.passed)),
    c.id
  from public.lessons l join public.course_sections s on s.id=l.section_id
  join public.courses c on c.id=s.course_id left join public.quizzes q on q.id=l.unlock_quiz_id
  where l.id=p_lesson_id and c.is_published
    and (c.teacher_id=auth.uid() or public.is_admin()
      or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
      or exists(select 1 from public.teacher_page_grants tg where tg.teacher_id=c.teacher_id and tg.student_id=auth.uid())
      or (coalesce(c.price,0)=0 and coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=c.teacher_id),0)=0))
  limit 1;
$$;

grant execute on function public.get_section_lessons(uuid) to anon, authenticated;
grant execute on function public.get_lesson_gate(uuid) to anon, authenticated;

-- Private proof uploads; the admin is the only role that can read uploaded proofs.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('payment-proofs','payment-proofs',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict(id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

create policy "Students upload own payment proofs" on storage.objects
for insert to authenticated with check (
  bucket_id='payment-proofs' and (storage.foldername(name))[1]=auth.uid()::text
);
create policy "Students and admins read payment proofs" on storage.objects
for select to authenticated using (
  bucket_id='payment-proofs' and (
    (storage.foldername(name))[1]=auth.uid()::text or public.is_admin()
  )
);


-- Public profile/course images. Upload paths are prefixed by the owning teacher UUID.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('teacher-course-images','teacher-course-images',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict(id) do update set public=true,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

create policy "Public read teacher and course images" on storage.objects
for select to anon, authenticated using (bucket_id='teacher-course-images');
create policy "Teachers upload own public images" on storage.objects
for insert to authenticated with check (
  bucket_id='teacher-course-images'
  and (storage.foldername(name))[1]=auth.uid()::text
  and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('teacher','admin'))
);
create policy "Teachers update own public images" on storage.objects
for update to authenticated using (
  bucket_id='teacher-course-images' and (storage.foldername(name))[1]=auth.uid()::text
) with check (
  bucket_id='teacher-course-images' and (storage.foldername(name))[1]=auth.uid()::text
);
create policy "Teachers delete own public images" on storage.objects
for delete to authenticated using (
  bucket_id='teacher-course-images' and (storage.foldername(name))[1]=auth.uid()::text
);

-- A student must first have access to the teacher page, then separately satisfy
-- the course price (unless a teacher-page grant also grants all of that teacher's courses).
create or replace function public.has_teacher_page_access(p_teacher_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select auth.uid() = p_teacher_id or public.is_admin()
    or coalesce((select tp.page_access_fee from public.teacher_profiles tp where tp.user_id=p_teacher_id),0)=0
    or exists(select 1 from public.teacher_page_grants g where g.teacher_id=p_teacher_id and g.student_id=auth.uid());
$$;

create or replace function public.has_course_access(p_course_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists(
    select 1 from public.courses c
    where c.id=p_course_id and c.is_published
      and public.has_teacher_page_access(c.teacher_id)
      and (
        coalesce(c.price,0)=0
        or exists(select 1 from public.course_purchases cp where cp.course_id=c.id and cp.student_id=auth.uid())
        or c.teacher_id=auth.uid() or public.is_admin()
      )
  );
$$;

grant execute on function public.has_teacher_page_access(uuid) to anon, authenticated;
grant execute on function public.has_course_access(uuid) to anon, authenticated;

create or replace function public.get_teacher_page_access(p_teacher_id uuid)
returns table(has_access boolean,access_fee numeric,teacher_name text,avatar_url text,headline text)
language sql stable security definer set search_path = ''
as $$
  select public.has_teacher_page_access(p_teacher_id),coalesce(tp.page_access_fee,0),
    p.full_name,coalesce(tp.avatar_url,p.avatar_url),tp.headline
  from public.profiles p left join public.teacher_profiles tp on tp.user_id=p.id
  where p.id=p_teacher_id and p.role in ('teacher','admin');
$$;

create or replace function public.get_course_access(p_course_id uuid)
returns table(has_access boolean,course_price numeric,course_title text,course_cover_url text,teacher_id uuid)
language sql stable security definer set search_path = ''
as $$
  select public.has_course_access(c.id),c.price,c.title,c.cover_url,c.teacher_id
  from public.courses c where c.id=p_course_id and c.is_published;
$$;

drop policy if exists "Teacher profiles visible after page access" on public.teacher_profiles;
create policy "Teacher profiles visible after page access" on public.teacher_profiles
for select to anon, authenticated using (public.has_teacher_page_access(user_id));

drop policy if exists "Sections visible to course purchasers" on public.course_sections;
create policy "Sections visible to entitled students" on public.course_sections
for select to anon, authenticated using (public.has_course_access(course_id));

drop policy if exists "Lessons require quiz and payment access" on public.lessons;
create policy "Lessons require quiz and payment access" on public.lessons
for select to anon, authenticated using (
  exists(select 1 from public.course_sections s where s.id=section_id and public.has_course_access(s.course_id))
  and (unlock_quiz_id is null or exists(
    select 1 from public.quiz_attempts a where a.quiz_id=unlock_quiz_id and a.student_id=auth.uid() and a.passed
  ) or exists(select 1 from public.course_sections s join public.courses c on c.id=s.course_id where s.id=section_id and (c.teacher_id=auth.uid() or public.is_admin())))
);

drop policy if exists "Quizzes visible to course purchasers" on public.quizzes;
create policy "Quizzes visible to entitled students" on public.quizzes
for select to anon, authenticated using (public.has_course_access(course_id));

drop policy if exists "Questions visible to course purchasers" on public.quiz_questions;
create policy "Questions visible to entitled students" on public.quiz_questions
for select to anon, authenticated using (
  exists(select 1 from public.quizzes q where q.id=quiz_id and public.has_course_access(q.course_id))
);

drop policy if exists "Options visible to course purchasers" on public.quiz_options;
create policy "Options visible to entitled students" on public.quiz_options
for select to anon, authenticated using (
  exists(select 1 from public.quiz_questions qq join public.quizzes q on q.id=qq.quiz_id
    where qq.id=question_id and public.has_course_access(q.course_id))
);

drop policy if exists "Course discussions require access" on public.discussion_questions;
create policy "Course discussions require access" on public.discussion_questions
for select to anon, authenticated using (public.has_course_access(course_id));

drop policy if exists "Discussion replies require course access" on public.discussion_replies;
create policy "Discussion replies require course access" on public.discussion_replies
for select to anon, authenticated using (
  exists(select 1 from public.discussion_questions d where d.id=question_id and public.has_course_access(d.course_id))
);

create or replace function public.get_section_lessons(p_section_id uuid)
returns table(lesson_id uuid,lesson_title text,description text,quiz_id uuid,quiz_title text,is_unlocked boolean,course_id uuid)
language sql stable security definer set search_path = ''
as $$
  select l.id,l.title,l.description,l.unlock_quiz_id,q.title,
    (l.unlock_quiz_id is null or exists(select 1 from public.quiz_attempts a where a.quiz_id=l.unlock_quiz_id and a.student_id=auth.uid() and a.passed)),
    c.id
  from public.lessons l join public.course_sections s on s.id=l.section_id
  join public.courses c on c.id=s.course_id left join public.quizzes q on q.id=l.unlock_quiz_id
  where s.id=p_section_id and public.has_course_access(c.id)
  order by l.position;
$$;

create or replace function public.get_lesson_gate(p_lesson_id uuid)
returns table(lesson_id uuid,lesson_title text,description text,quiz_id uuid,quiz_title text,is_unlocked boolean,course_id uuid)
language sql stable security definer set search_path = ''
as $$
  select l.id,l.title,l.description,l.unlock_quiz_id,q.title,
    (l.unlock_quiz_id is null or exists(select 1 from public.quiz_attempts a where a.quiz_id=l.unlock_quiz_id and a.student_id=auth.uid() and a.passed)),
    c.id
  from public.lessons l join public.course_sections s on s.id=l.section_id
  join public.courses c on c.id=s.course_id left join public.quizzes q on q.id=l.unlock_quiz_id
  where l.id=p_lesson_id and public.has_course_access(c.id)
  limit 1;
$$;

drop policy if exists "Course video access follows lesson gate" on storage.objects;
create policy "Course video access follows lesson gate" on storage.objects
for select to authenticated using (
  bucket_id='course-videos' and exists(
    select 1 from public.lessons l join public.course_sections s on s.id=l.section_id
    where l.id::text=(storage.foldername(name))[2]
      and s.course_id::text=(storage.foldername(name))[1]
      and public.has_course_access(s.course_id)
      and (l.unlock_quiz_id is null or exists(
        select 1 from public.quiz_attempts a where a.quiz_id=l.unlock_quiz_id and a.student_id=auth.uid() and a.passed
      ) or exists(select 1 from public.courses c where c.id=s.course_id and (c.teacher_id=auth.uid() or public.is_admin())))
  )
);


create table if not exists public.manual_payment_methods (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  instructions text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.manual_payment_methods enable row level security;
create policy "Students view active manual payment methods" on public.manual_payment_methods
for select to anon, authenticated using (is_active or public.is_admin());
create policy "Admins manage manual payment methods" on public.manual_payment_methods
for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.manual_payment_methods to anon, authenticated;
grant insert, update, delete on public.manual_payment_methods to authenticated;


-- Paid access also protects question posting, quiz attempts, and assignments.
drop policy if exists "Students ask questions" on public.discussion_questions;
create policy "Students ask questions with course access" on public.discussion_questions
for insert to authenticated with check (
  student_id=auth.uid()
  and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='student')
  and public.has_course_access(course_id)
);

drop policy if exists "Published assignments are visible" on public.assignments;
create policy "Assignments visible with course access" on public.assignments
for select to anon, authenticated using (
  teacher_id=auth.uid() or public.is_admin()
  or (is_published and public.has_course_access(course_id))
);

drop policy if exists "Students submit own assignment" on public.assignment_submissions;
create policy "Students submit own paid assignment" on public.assignment_submissions
for insert to authenticated with check (
  student_id=auth.uid()
  and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='student')
  and exists(select 1 from public.assignments a where a.id=assignment_id and a.is_published
    and (a.due_at is null or a.due_at>=now()) and public.has_course_access(a.course_id))
);


-- A payment request can only reference a proof uploaded into the submitter's folder.
drop policy if exists "Students create own manual payment requests" on public.manual_payment_requests;
create policy "Students create own manual payment requests" on public.manual_payment_requests
for insert to authenticated with check (
  student_id=auth.uid()
  and status='pending' and reviewed_by is null and reviewed_at is null
  and receipt_path like auth.uid()::text || '/%'
  and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='student')
  and (
    (target_type='teacher_page' and exists(select 1 from public.teacher_profiles tp
      where tp.user_id=target_id and tp.page_access_fee=amount and tp.page_access_fee>0))
    or
    (target_type='course' and exists(select 1 from public.courses c
      where c.id=target_id and c.price=amount and c.price>0 and c.is_published))
  )
);


-- The teacher fee check uses a SECURITY DEFINER accessor so RLS does not hide
-- the fee from a student who is intentionally requesting access.
drop policy if exists "Students create own manual payment requests" on public.manual_payment_requests;
create policy "Students create own manual payment requests" on public.manual_payment_requests
for insert to authenticated with check (
  student_id=auth.uid()
  and status='pending' and reviewed_by is null and reviewed_at is null
  and receipt_path like auth.uid()::text || '/%'
  and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='student')
  and (
    (target_type='teacher_page' and exists(
      select 1 from public.get_teacher_page_access(target_id) gate
      where gate.access_fee=amount and gate.access_fee>0
    ))
    or
    (target_type='course' and exists(select 1 from public.courses c
      where c.id=target_id and c.price=amount and c.price>0 and c.is_published))
  )
);
