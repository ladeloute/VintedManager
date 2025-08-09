# Vinted Manager — Premium resale manager

This repo contains a full-stack application (Frontend React + Backend Node/Express + PostgreSQL via Prisma) optimized for buying/resale workflows and integrated with Gemini for AI features.

## Quick start (Development)

1. Copy `.env.example` to `.env` and fill in keys.
2. Run Docker compose (starts Postgres):
   ```bash
   docker compose up --build -d
   ```
3. Backend:
   ```bash
   cd backend
   npm install
   npx prisma migrate dev --name init
   npm run dev
   ```
4. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Gemini
Set `GEMINI_API_KEY` in backend `.env`. The backend exposes `/api/gemini/generate` which the frontend calls.

## Deployment
- Build Docker images for backend & frontend.
- Use managed Postgres (Railway / Supabase / Neon) and S3-compatible storage.
