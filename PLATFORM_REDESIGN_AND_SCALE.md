# Platform redesign and capacity notes

## Interface direction
The public home page now uses a polished Arabic-first learning-platform layout: clear course/teacher navigation, subject cards, grade entry points, and prominent calls to action. It takes broad UX inspiration from familiar Egyptian learning platforms without copying their branding or exact layouts.

## Account roles
- Students can self-register and choose one of the supported grades.
- Teachers can self-register, choose a subject and teaching grades, and submit a profile application.
- Teacher applications do not grant privileges. An administrator reviews the application at `/admin/teachers`.
- Administrators create teacher/admin accounts at `/admin/users`. The endpoint checks the caller's Supabase session and admin role on the server.
- Set `SUPABASE_SERVICE_ROLE_KEY` only in Vercel server-side environment variables. Never prefix it with `NEXT_PUBLIC_` and never commit it.

## Curriculum and labs
All curriculum discovery is routed into `/labs`; the former `/curriculum` path redirects to the laboratories hub. Use original explanations and models aligned to the Egyptian curriculum. External books are references; do not republish their protected pages, illustrations, or answer keys without permission.

## 3D learning studio
`/labs/models-3d` contains interactive starter models for atoms, cells, solar systems, molecules, geometric solids, and Earth. Users can rotate and zoom the models. These are explanatory visual models, not precision scientific or anatomical assets. Additional subject-specific models and curriculum coverage should be added in reviewed batches.

## Target: 5,000 concurrent students
The codebase is not certified for 5,000 simultaneous users merely by setting a number. Before public launch at that scale:
1. Use a Supabase production project with connection pooling (Supavisor), appropriate compute, backups, and storage capacity.
2. Keep video in private object storage/CDN delivery; do not proxy large video files through Next.js serverless functions.
3. Add caching for public course/teacher/catalog reads and paginate all large lists.
4. Configure Vercel production plan/region and observe function concurrency, bandwidth, and build limits.
5. Load-test realistic login, course listing, quiz submission, discussion, and video playback flows at 5,000 virtual users; tune database indexes and limits based on measured bottlenecks.
6. Add monitoring, error reporting, rate limiting, abuse protection, and database backup/restore drills.

## Required Vercel environment
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only; required for admin-created accounts)

## Required Supabase setup
Run migrations in order:
1. `202612310001_learning_platform.sql`
2. `202612310002_paid_access_and_manual_payments.sql`
3. `202612310003_teacher_onboarding_and_scale.sql`
