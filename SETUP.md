# Virtual Labs Platform - Setup Guide

## 1. Requirements
- Node.js 22 or newer
- npm
- Git

## 2. Install Dependencies

Run:

npm ci

## 3. Environment Variables

Copy `.env.example` to `.env.local`.

Add these environment variables in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY` (server-side only; optional until the AI assistant is enabled)
- `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never expose it in browser code)
- `NEXT_PUBLIC_APP_URL`

Never share secret keys publicly.

## 4. Run Development Server

Run:

npm run dev

Open:

http://localhost:3000

## 5. Production Build

Run:

npm run build

## 6. Start Production Server

Run:

npm run start

## 7. Deployment

The project is intended to be deployed using Vercel.

Configure all environment variables securely in the hosting dashboard.

## Owner and administration portal

1. Apply `supabase/migrations/202612310006_owner_role.sql` in the Supabase SQL Editor after the earlier platform migrations.
2. In Vercel Project Settings → Environment Variables, add `OWNER_SETUP_SECRET` with a unique random value of at least 32 characters. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only; never prefix it with `NEXT_PUBLIC_`.
3. After deploying the code and migration, open `/owner/setup` once, enter the setup secret, the owner's name, email, and a strong password. The endpoint permits only one owner account.
4. Sign in at `/staff/login`. The owner can create administrator accounts; administrators can create teacher accounts.

Do not share the setup secret, service-role key, or account password in chat or source control.
