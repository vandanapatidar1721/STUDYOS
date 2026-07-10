# Deployment Guide

Deploy to Vercel with build command `npm run build` and output directory `dist`. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_APP_URL`. Run the SQL migration in Supabase first. `vercel.json` supports React Router history fallback.
