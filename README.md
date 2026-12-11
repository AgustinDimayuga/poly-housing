# Poly Housing

Poly Housing is an off-campus housing platform built for Cal Poly
students. General listing sites like Zillow aren't built around
student needs — realtors who won't rent to students, no good way to
sublease, and no single place to compare listings. Poly Housing gives
students one platform to browse rental and sublease listings, save
listings for later, read and leave reviews from past residents, and
contact listing owners directly, while giving landlords and realtors a
place to post and manage their listings.

## Figma Design 
  [https://www.figma.com/design/067tzg3iAZAtgfUTUt7eb9/Untitled?node-id=0-1&t=oCVkxmizyiX8vXMh-1](url) 

## Tech stack

- **Frontend:** Next.js (App Router) + React + TypeScript, Tailwind CSS
- **Backend:** FastAPI + SQLAlchemy 2 + Alembic, Python 3.13 (managed with [uv](https://docs.astral.sh/uv/))
- **Database:** PostgreSQL 17
- **Testing:** Jest (unit + system tests against the API), Playwright (UI)

See [docs/architecture.md](docs/architecture.md) for how the system is
put together and how the repo's directories map to it.

## Prerequisites

- [Node.js](https://nodejs.org/) 22+ and [pnpm](https://pnpm.io/)
- Python 3.13 and [uv](https://docs.astral.sh/uv/)
- [Docker](https://www.docker.com/) (for a local Postgres instance)
- Git

If you use [Nix](https://nixos.org/) with flakes enabled, you can skip
installing all of the above individually — `nix develop` at the repo
root drops you into a shell with Node, pnpm, uv, a `psql` client, and
everything else already on `PATH`.

## Quick start

```bash
git clone https://github.com/AgustinDimayuga/poly-housing.git
cd poly-housing

# 1. Frontend dependencies
pnpm install

# 2. Backend dependencies
cd backend && uv sync && cd ..

# 3. Environment variables — see "Environment variables" below
cp backend/.env.example backend/.env
# create .env.local at the repo root yourself (not committed)

# 4. Local database
pnpm db:up        # starts Postgres 17 in Docker on localhost:5433
pnpm db:migrate   # applies all Alembic migrations

# 5. Run the backend and frontend (in two separate terminals)
pnpm dev:api      # FastAPI on http://127.0.0.1:8000 (docs at /docs)
pnpm dev          # Next.js on http://localhost:3000
```

Open http://localhost:3000 — you should see the home page. Signing up
and browsing listings works at this point; posting a listing with
photos additionally needs the Supabase variables below.

## Environment variables

Two separate env files are needed: one for the Next.js frontend (repo
root) and one for the FastAPI backend (`backend/`). Neither is
committed to git.

### Frontend — `.env.local` (repo root)

```dotenv
# Base URL of the FastAPI backend. The frontend calls this directly
# from server-side code (e.g. app/shared/auth.ts) — there is no
# Next.js proxy/rewrite in front of it.
API_URL=http://127.0.0.1:8000

# Supabase Storage, used only for listing photo uploads.
# Not required to browse, sign up, or post a listing without photos.
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_STORAGE_BUCKET=your-bucket-name
SUPABASE_SECRET_KEY=your-server-side-secret-key
```

Use an existing Supabase Storage bucket that accepts JPEG and PNG
uploads up to 10 MB each — the app uses signed URLs to show photos
from a private bucket to signed-in users. Keep `SUPABASE_SECRET_KEY`
server-side only (never give it a `NEXT_PUBLIC_` prefix). The first
uploaded photo becomes a listing's cover photo.

### Backend — `backend/.env`

```bash
cp backend/.env.example backend/.env
```

```dotenv
# Defaults to the local Docker Postgres started by `pnpm db:up`
DATABASE_URL=postgresql+psycopg://polyhousing:polyhousing@localhost:5433/polyhousing

CORS_ORIGINS=http://localhost:3000
SECRET_KEY=some-long-random-string   # signs auth JWTs; any value works locally
ALGORITHM=HS256
```

`SECRET_KEY` can be any string in development (e.g. output of
`openssl rand -hex 32`) — just don't reuse a dev secret in production.
To point at a hosted Supabase Postgres instance instead of the local
Docker one, see `backend/README.md` for the connection string format.

## Local database

The backend needs Postgres. `backend/docker-compose.yml` already
defines a local instance:

```bash
pnpm db:up        # start Postgres 17 in Docker on localhost:5433
pnpm db:migrate   # apply all Alembic migrations (uv run alembic upgrade head)
pnpm db:down      # stop the container, keep the data
```

Data persists in a Docker volume between restarts. To wipe it and
start over from an empty database:

```bash
cd backend && docker compose down -v
```

## Running everything

Three things run at once for full local development:

1. **Database** — `pnpm db:up` (once per session)
2. **Backend API** — `pnpm dev:api` → http://127.0.0.1:8000 (interactive docs at `/docs`)
3. **Frontend** — `pnpm dev` → http://localhost:3000

## Running tests

```bash
pnpm test       # Jest: unit + system tests against a running backend
pnpm test:ui    # Playwright: UI tests against a running frontend
pnpm test:all   # both
```

`pnpm test` (`tests/jest-test/`) expects a migrated, running backend
(`pnpm dev:api`) and expects the first account ever created to be a
`REALTOR` with user id `1`. On a freshly migrated database, create
that account before running the tests:

```bash
curl -X POST http://127.0.0.1:8000/auth/users \
  -H "Content-Type: application/json" \
  -d '{"role":"REALTOR","name":"Test Realtor","email":"test-realtor@example.test","password":"test-password-123","license_num":"TEST-0001","license_state":"CA"}'
```

(This is exactly what CI does in `.github/workflows/ci-testing.yml`
before running the test suite — see that file for the full sequence.)

`pnpm test:ui` (`tests/play-wright-tests/`) is not wired up to start
the app itself — it expects `pnpm dev` already running at
`localhost:3000`, and expects a `STUDENT` account to already exist
with email `test@gmail.com` / password `test` (campus id `1`).

## Code style & contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for formatting, linting, and PR
conventions, and `backend/README.md` for backend-specific details
(layout, writing migrations, connecting to a hosted database).
