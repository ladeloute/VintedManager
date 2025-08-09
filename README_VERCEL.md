Vercel deployment notes
=======================

This package is prepared to run locally in Docker or be deployed to Vercel (frontend) + a Node backend host (e.g. Render, Railway, Fly).
**Important security note:** The file `backend/.env` included in this archive contains your Gemini key for local testing only.

**For production (Vercel):**
- Do NOT commit `.env` to your repo.
- On Vercel, go to your Project > Settings > Environment Variables and add:
  - `GEMINI_API_KEY` = AIzaSyDPm9pVEEWjZPcTfDoW2bcXoVNWSPbIfg8
  - `DATABASE_URL` = your production postgres URL
  - `JWT_SECRET` = a strong random string
  - S3 credentials if you use S3 storage

Backend host suggestion:
- Deploy the backend to Render / Railway / Fly, and set the same env vars there. Frontend (Vercel) will call the backend URL stored in `VITE_API_URL` (set in Vercel's env).

Local testing:
- You can run `docker compose up --build` to start Postgres and backend.
- The included `backend/.env` is pre-filled for convenience for local testing with Docker Compose.
