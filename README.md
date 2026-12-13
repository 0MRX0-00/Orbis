# Orbis — Creative Digital Agency Platform

Full-stack agency platform combining a motion-driven **Next.js (App Router)** frontend with a **Rust + Axum + SQLx + PostgreSQL** backend.

## Architecture

- **Frontend (`frontend/`)**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP (`ScrollTrigger`), Motion, Lenis, Three.js + React Three Fiber, Lucide React.
- **Backend (`backend/`)**: Rust, Axum 0.8, Tokio, Serde, SQLx 0.8, PostgreSQL 16, Tower HTTP (CORS + tracing), sliding-window IP rate limiter.
- **Database**: `contact_inquiries` table managed by SQLx migrations in `backend/migrations/`.

## Customizing Brand, Services & Portfolio

Edit **one file** to replace placeholders with your actual agency logo, name, projects, services, testimonials, and contact details:

- `frontend/src/config/site.ts`
- Replace concept visuals in `frontend/public/images/` (`concept-velora.jpg`, `concept-auralis.jpg`, `concept-monolith.jpg`, `concept-pulsegrid.jpg`, `about-studio.jpg`).
- Replace the geometric SVG mark in `frontend/src/components/layout/Navbar.tsx` (`OrbisBrandMark`) with your studio logo.

## Environment Variables

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Backend (`backend/.env` or `docker-compose.yml`)
```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/orbis_db
PORT=8080
CORS_ALLOWED_ORIGINS=http://localhost:3000
RATE_LIMIT_MAX_REQUESTS=5
RATE_LIMIT_WINDOW_SECS=60
```

## Database & Backend Startup (Docker Compose)

```powershell
cd G:\Orbis
docker compose up --build -d
```

Verify health:
```powershell
Invoke-RestMethod http://localhost:8080/api/health
```

*(If running Rust natively with Cargo and local PostgreSQL installed: copy `backend/.env.example` to `backend/.env`, run `cargo test`, then `cargo run` inside `G:\Orbis\backend`.)*

## Frontend Development & Build

```powershell
cd G:\Orbis\frontend
npm install
npm run dev
```

Production lint & build:
```powershell
npm run lint
npm run build
```

## API Endpoints

- `GET /api/health` — Checks live PostgreSQL connectivity (`200 OK` or `503 Service Unavailable`).
- `POST /api/contact` — Validates inquiry fields, checks honeypot & per-IP rate limit (`5 req / 60s`), persists to PostgreSQL `contact_inquiries`, returns `201 Created`.

## Deployment

- **Frontend**: Deploy `frontend/` to Vercel or any Node.js host with `NEXT_PUBLIC_API_URL` pointing to your deployed Axum URL.
- **Backend + DB**: Deploy `backend/Dockerfile` alongside managed PostgreSQL, setting `CORS_ALLOWED_ORIGINS` to your production frontend origin.
