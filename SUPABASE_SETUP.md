# Supabase Setup Guide

1. Create a Supabase project.
2. Add `.env` values.
3. Run `supabase/migrations/001_initial_schema.sql`.
4. Configure Auth Site URL and redirect URLs for local and Vercel.
5. Confirm storage buckets exist.
6. Deploy `delete-account` Edge Function and set service role secret.
7. Optionally run `supabase/seed.sql` after login for sample user-owned rows.
