# StudyOS

StudyOS is a production-ready student productivity and performance tracker built with React, Vite, Tailwind CSS, Chart.js, React Query, React Hook Form-compatible validated forms, Zod-ready schema support, Framer Motion, React Router, Supabase Auth, PostgreSQL, RLS, Storage, and Realtime.

## Included

Authentication, protected routes, profile/avatar/password/delete-account, tasks, subjects, study tracker, pomodoro, goals, habits, notes, assignments, exams, calendar, analytics, dashboard, reports, global search, notifications, achievements, settings, CSV/PDF export, responsive SaaS UI, and complete Supabase migration.

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

Add Supabase credentials and run `supabase/migrations/001_initial_schema.sql` before using live data.

## Build

```bash
npm run build
npm run preview
```
