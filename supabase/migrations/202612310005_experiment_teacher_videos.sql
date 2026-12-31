-- Assign a teacher-owned course lesson to a curriculum experiment.
-- Students can only read assignments when they are entitled to the owning course.

create table if not exists public.experiment_video_assignments (
  course_id uuid not null references public.courses(id) on delete cascade,
  experiment_key text not null check (experiment_key ~ '^(physics|chemistry|biology|anatomy)-[0-9]+$'),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (course_id, experiment_key),
  unique (lesson_id)
);

create index if not exists experiment_video_assignments_experiment_idx
  on public.experiment_video_assignments(experiment_key);

alter table public.experiment_video_assignments enable row level security;

drop policy if exists "Entitled students view experiment video assignments" on public.experiment_video_assignments;
create policy "Entitled students view experiment video assignments"
on public.experiment_video_assignments
for select to anon, authenticated
using (public.has_course_access(course_id));

drop policy if exists "Course teachers manage experiment video assignments" on public.experiment_video_assignments;
create policy "Course teachers manage experiment video assignments"
on public.experiment_video_assignments
for all to authenticated
using (
  exists (
    select 1 from public.courses c
    where c.id = course_id
      and (c.teacher_id = auth.uid() or public.is_admin())
  )
)
with check (
  exists (
    select 1 from public.courses c
    where c.id = course_id
      and (c.teacher_id = auth.uid() or public.is_admin())
  )
  and exists (
    select 1
    from public.lessons l
    join public.course_sections s on s.id = l.section_id
    where l.id = lesson_id and s.course_id = course_id
  )
);

grant select on public.experiment_video_assignments to anon, authenticated;
grant insert, update, delete on public.experiment_video_assignments to authenticated;

create or replace function public.touch_experiment_video_assignment()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists experiment_video_assignments_touch on public.experiment_video_assignments;
create trigger experiment_video_assignments_touch
before update on public.experiment_video_assignments
for each row execute function public.touch_experiment_video_assignment();
