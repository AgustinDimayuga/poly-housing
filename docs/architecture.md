# Repository structure & architecture

This page maps the architecture described in the team's technical
exploration (TE) onto the actual code in this repository: what lives
where, and which package owns which piece of the system.

## Repo layout at a glance

This repository is **not** a classic JavaScript monorepo with multiple
`packages/*` workspaces sharing one package manager. It's two
independently-managed projects living side by side in one Git
repository:

```
poly-housing/
├─ app/           Next.js frontend (pnpm-managed, TypeScript)
├─ backend/       FastAPI backend (uv-managed, Python)
├─ tests/         Jest (API/system tests) + Playwright (UI tests)
├─ docs/          this folder
├─ public/        static assets served by Next.js
└─ flake.nix      one dev shell providing both toolchains (Node/pnpm + Python/uv)
```

`pnpm-workspace.yaml` exists only to configure pnpm's build-script
allowlist — it does not declare multiple workspace packages. The two
halves are tied together by:

- the root `package.json` scripts (`dev:api`, `db:up`, `db:migrate`, …)
  that just shell out to `backend/`,
- the `API_URL` environment variable, which is how the frontend finds
  the backend at runtime (see [README.md](../README.md)), and
- `flake.nix`, which provides one dev shell with both toolchains so
  you don't set them up separately.

See [README.md](../README.md) for environment setup and
[backend/README.md](../backend/README.md) for backend-specific detail
(migrations, connecting to a hosted database, etc).

## System diagram

```
┌─────────────────────┐        fetch(API_URL + ...)        ┌──────────────────────┐
│  Next.js (app/)      │ ───────────────────────────────▶   │  FastAPI (backend/)  │
│  Server Components + │                                     │  routers/*.py        │
│  Server Actions       │ ◀───────────────────────────────   │                      │
└──────────┬───────────┘        JSON responses               └──────────┬───────────┘
           │                                                             │
           │ signed URLs for                                             │ raw SQL via
           │ photo uploads/reads                                         │ SQLAlchemy Core
           ▼                                                             ▼
┌─────────────────────┐                                     ┌──────────────────────┐
│  Supabase Storage    │                                     │  PostgreSQL          │
│  (listing photos)    │                                     │  (schema = Alembic   │
└─────────────────────┘                                     │   migration history) │
                                                              └──────────────────────┘
```

The frontend never talks to Postgres or Supabase Storage directly from
the browser — all of that happens in server-side code (Server
Components, Server Actions, and the one Route Handler under
`app/api/`), which is why `API_URL`, `SUPABASE_URL`, and
`SUPABASE_SECRET_KEY` are server-only environment variables, never
`NEXT_PUBLIC_*`.

## Architecture modules → where they live

| Module | Frontend (`app/`) | Backend (`backend/app/`) | Persistence |
|---|---|---|---|
| Auth (signup/login/session) | `login/`, `signup/`, `shared/auth.ts` | `routers/auth.py`, `routers/user.py`, `user_helper.py` (JWT), `model.py` (`Role`, signup schemas) | `users`, `user_cred` tables |
| Browse rentals | `listings/`, `components/browse-listings/` | `routers/listings.py` (`GET /listings/`) | `listing`, `campus` tables |
| Listing detail / edit | `listing/[listingId]/` | `routers/listings.py` (`GET/PUT/DELETE /listings/{id}`) | `listing`, `realtor_listing_details` |
| Post a listing | `posting/`, `components/create-posting/` | `routers/listings.py` (`POST /listings/publish`) | `listing`, `realtor_listing_details` |
| Subleases | `subleasings/`, `components/subleasings/` | `routers/listings.py` (`GET /listings/subleases`, publish) | `listing`, `sublease_listing_detail` |
| Saved listings | `saved/` | `routers/listings.py` (`GET/PUT/DELETE /listings/saved/*`) | `saved_listings` |
| Reviews | `reviews/`, `components/reviews/` | `routers/reviews.py` | `reviews`, `listing_reviews` |
| Poster dashboard | `dashboard/` | `routers/listings.py` (`GET /listings/mine`) | `listing` (filtered by poster) |
| Listing photos | `app/api/listing-photos/[listingId]/[index]/route.ts`, `posting/photo-storage.ts`, `posting/upload-photos.ts` | — (frontend talks to Supabase Storage directly) | Supabase Storage bucket |

## Frontend (`app/`)

Built with the Next.js App Router. Routable folders (containing
`page.tsx`) are feature areas; everything else is a shared module.

- **`components/`** — all React components, grouped by the feature
  they belong to (`browse-listings/`, `create-posting/`,
  `create-sublease/`, `subleasings/`, `listing/`, `reviews/`, `saved/`,
  `dashboard/`, `nav/`, `home/`) plus a handful of generic primitives
  at the top level (`button.tsx`, `dropdown.tsx`, `textarea.tsx`,
  `skeleton.tsx`, …).
- **`shared/`** — cross-feature server utilities: `auth.ts` (reads the
  session cookie, redirects unauthenticated users) and
  `constants.ts` (validation bounds and timeouts shared across
  features, e.g. `MAX_BATHROOMS`, `SESSION_COOKIE_MAX_AGE_SECONDS`).
- **`listings/`** — browsing rentals: the page itself, plus
  `listings.ts` (fetches from the backend), `format.ts` (URL/display
  formatting), `navbar.ts` (sort options).
- **`listing/[listingId]/`** — a single listing's detail and edit
  pages.
- **`posting/`** — the "create/edit a rental listing" flow:
  `actions.ts`/`edit-listing.ts` (Server Actions calling the backend),
  `fields.ts`/`edit-fields.ts` (form field config), `photo-files.ts`,
  `photo-storage.ts`, `upload-photos.ts` (Supabase Storage upload
  flow).
- **`subleasings/`** — the equivalent flow for sublease listings
  (`actions.ts`, `fields.ts`, `subleases.ts`, `terms.ts`), plus a
  `guide/` and `post/` sub-route.
- **`dashboard/`** — "my listings": a poster's own rentals/subleases,
  with its own `actions.ts` (delete, etc.) and `listings.ts` (fetch).
- **`saved/`**, **`reviews/`**, **`login/`**, **`signup/`** — one
  feature area each, following the same `page.tsx` + `actions.ts` /
  `*.ts` data-fetching module pattern.
- **`api/listing-photos/[listingId]/[index]/route.ts`** — the one
  Next.js Route Handler in the app; proxies a single listing photo
  from Supabase Storage so `<img>` tags don't need a signed URL
  embedded in the page.

## Backend (`backend/app/`)

A single FastAPI app, not split into sub-packages beyond `routers/`:

- **`main.py`** — creates the `FastAPI` app, configures CORS, and
  mounts routers. Only `/api/health` actually lives under `/api`; the
  resource routers below are mounted at the root (`/auth/*`,
  `/user/*`, `/listings/*`, `/reviews/*`).
- **`config.py`** — typed settings loaded from `backend/.env`
  (`DATABASE_URL`, `CORS_ORIGINS`, `SECRET_KEY`, `ALGORITHM`).
- **`db.py`** — the SQLAlchemy engine/session and the `DbSession`
  FastAPI dependency. Note: this backend does **not** use the
  SQLAlchemy ORM to declare table models — `Base` exists only so
  Alembic has a `target_metadata` to hang onto. Every query is
  hand-written SQL via SQLAlchemy Core (`sqlalchemy.text(...)` /
  `sa.table(...)`), executed through `DbSession`. The database schema
  itself is the source of truth, and it's defined entirely by the
  Alembic migration history, not by Python classes.
- **`model.py`** — Pydantic request/response schemas and the `Role`
  enum (`STUDENT` / `REALTOR`) — this is validation/serialization only,
  unrelated to `db.py`'s `Base`.
- **`user_helper.py`** — password hashing and JWT issuing/verification
  (`SECRET_KEY` + `ALGORITHM` from `config.py`).
- **`routers/auth.py`** — signup (`POST /auth/users`, discriminated on
  `role`) and login (`POST /auth/tokens`).
- **`routers/user.py`** — the current user (`GET /users/me`).
- **`routers/listings.py`** — by far the largest router: listing
  CRUD, publish/edit for both rentals and subleases, search/filter/
  sort/pagination, saved listings, and the poster's own listings
  (`/listings/mine`).
- **`routers/reviews.py`** — reading and writing resident reviews for
  a listing.
- **`alembic/`** — the migration history; `versions/` is the actual
  schema definition for the project (see
  [backend/README.md](../backend/README.md#migrations) for how to add
  one).

## Tests (`tests/`)

- **`jest-test/`** — Jest tests that exercise the real FastAPI backend
  over HTTP (unit tests for validation rules, system tests for the
  full create → retrieve → edit flow). Requires a running, migrated
  backend; see the root README's "Running tests" section.
- **`play-wright-tests/`** — Playwright browser tests against a
  running frontend at `localhost:3000`. Not wired into CI; run
  manually against a locally running `pnpm dev`.
