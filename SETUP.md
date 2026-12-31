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