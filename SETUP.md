# Virtual Labs Platform - Setup Guide

## 1. Requirements
- Node.js 20 or newer
- npm
- Git

## 2. Install Dependencies

Run:

npm install

## 3. Environment Variables

Copy `.env.example` to `.env.local`.

Add the required Supabase and AI credentials.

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