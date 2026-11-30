# Trendril

A full-stack learning platform for practical HTML, CSS, JavaScript and React study. The interface is vanilla HTML/CSS/ES modules; the API is Node 20 + Express; persistence uses Knex with SQLite for local development and PostgreSQL in production.

## What is included

- Editorial landing page inspired by the supplied reference: warm paper surfaces, natural SVG landscapes, restrained lime accents and a real lesson preview.
- Four learning tracks and four complete courses with five modules per course and at least 15 lessons in every module (301 lessons total). Every lesson includes an explanation, runnable example or task, and knowledge checks. Each module has a 10-question final test; each course has a 30-question final exam. Each lesson has its own explanation, code or task, and quiz material; the capstones are practical briefs rather than repeated placeholder paragraphs.
- Session-based authentication with Argon2 password hashing, HttpOnly/SameSite cookies, CSRF protection, email verification and password reset mail hooks.
- Course catalogue, search and level/track filters, enrollment, lesson progress, quizzes, dashboard, streaks, achievement rules, profile settings, avatar processing and a sandboxed five-workspace playground for HTML, CSS, JavaScript, React/JSX and Tailwind CSS.
- Knex migrations, SQLite development database, PostgreSQL production configuration, health endpoint, structured logging, Docker, GitHub Actions, OpenAPI and tests.

## Requirements

- Node.js 20 or newer
- npm
- Docker (optional)
- PostgreSQL for production; SQLite is used locally

## Local setup

```bash
cp .env.example .env
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Open http://localhost:3000. Health check: http://localhost:3000/health.

The development server logs verification and reset emails to the terminal when `SMTP_URL` is not configured. The forgot-password endpoint also returns a development reset token to make local testing straightforward. Never use development token behavior in production.

## Environment

| Variable | Purpose |
|---|---|
| `NODE_ENV` | development, test or production |
| `PORT` | HTTP port |
| `APP_ORIGIN` | Canonical public origin used in email links |
| `SESSION_SECRET` | At least 32 random characters |
| `DATABASE_CLIENT` | `sqlite3` locally or `pg` in production |
| `DATABASE_URL` | PostgreSQL connection string |
| `SQLITE_FILE` | Local SQLite database path |
| `UPLOAD_DIR` | Avatar storage directory |
| `MAX_AVATAR_BYTES` | Upload size limit; default 2 MiB |
| `SMTP_URL` | Nodemailer SMTP transport URL |
| `MAIL_FROM` | Sender address |

Generate a production session secret with `openssl rand -hex 32`. Use a managed PostgreSQL service, set `DATABASE_CLIENT=pg`, set `DATABASE_URL`, configure SMTP and serve behind HTTPS. Set `APP_ORIGIN` to the exact HTTPS origin.

## Scripts

- `npm run dev` — restart-on-change development server
- `npm start` — production server
- `npm run db:migrate` — apply Knex migrations
- `npm run db:seed` — seed curriculum and achievement definitions
- `npm test` — Vitest suite
- `npm run test:e2e` — Playwright browser suite
- `npm run check` — syntax, isolated-playground and curriculum validation
- `npm run test:curriculum` — validate four courses, 20 modules and minimum lesson counts

## Architecture

```text
Browser (HTML/CSS/ES modules)
  └── /api/v1 REST API
       ├── auth: signup, login, logout, verification, reset
       ├── learning: tracks, courses, enrollment, lessons, quizzes, dashboard
       ├── account: profile, avatar, email, password, deletion
       └── persistence: Knex → SQLite (dev) / PostgreSQL (production)
```

The frontend uses a small history-based router and an API helper that obtains and sends CSRF tokens. Server routes validate request bodies with Zod, use parameterized Knex queries and centralize errors. Passwords are hashed with Argon2id. Session identifiers are stored server-side and delivered only in HttpOnly cookies. Avatar files are decoded and re-encoded with Sharp rather than trusting their original extension. The playground runs user-authored code only inside an iframe with `sandbox="allow-scripts"`; no user code is evaluated by Node or the API server. HTML, CSS and JavaScript use local isolated previews. React/JSX uses React 18 UMD plus Babel Standalone; Tailwind uses its browser compiler. Those pinned runtime/compiler files are loaded from unpkg, cdnjs and cdn.tailwindcss.com only inside the isolated preview. The preview CSP blocks general network connections, parent-origin access, forms and nested frames; it permits only the pinned React, Babel and Tailwind script CDNs. React/Tailwind playground use therefore requires an internet connection to load those library scripts.

## Database model

`database/migrations/001_initial.js` creates the core account, course, lesson, progress and snippet tables. Later migrations add the assessment tables and additional React/Tailwind snippet fields. The full model includes `users`, `tracks`, `courses`, `modules`, `lessons`, `enrollments`, `progress`, `questions`, `attempts`, `assessments`, `assessment_questions`, `assessment_attempts`, `achievements`, `user_achievements`, `snippets` and `streak_days`. Foreign keys cascade where ownership requires it; enrollment, progress, user-achievement and daily streak records have uniqueness constraints. Common course, lesson, progress, attempt and streak lookups are indexed.

## API

All application endpoints are under `/api/v1`. Obtain a CSRF token from `GET /api/v1/csrf`; send it as `CSRF-Token` on state-changing requests. Authentication is cookie-based.

- `POST /auth/signup`, `/auth/login`, `/auth/logout`
- `GET /auth/me`, `POST /auth/forgot-password`, `/auth/reset-password`, `/auth/verify-email`
- `GET /tracks`, `/courses`, `/courses/:slug`, `/lessons/:id`
- `POST /courses/:id/enroll`, `/lessons/:id/complete`, `/lessons/:id/quiz`
- `GET /dashboard`, `/profile`, `/achievements`
- `PATCH /account/profile`, `/account/email`, `/account/password`
- `POST /account/avatar`, `DELETE /account/avatar`, `DELETE /account/account`
- `GET /assessments/:id`, `POST /assessments/:id/submit`
- `POST /playground/run`
- `GET /health`

See `docs/openapi.yaml` for the OpenAPI contract.

## Deployment guide (Render or Fly.io)

1. Create a PostgreSQL database and keep its connection string private.
2. Create a persistent disk/volume for `uploads` (or replace the disk adapter with an S3-compatible object store).
3. Deploy the repository using Node 20. Build command: `npm install && npm run db:migrate`. Start command: `npm start`.
4. Set all production environment variables, especially `NODE_ENV=production`, `SESSION_SECRET`, `DATABASE_CLIENT=pg`, `DATABASE_URL`, `APP_ORIGIN`, `SMTP_URL`, `MAIL_FROM` and `UPLOAD_DIR`.
5. Run `npm run db:seed` once after the first migration to install the initial curriculum; do not run the seed script on every release because it resets curriculum-owned tables.
6. Configure HTTPS and a trusted reverse proxy. The app uses secure cookies in production and `trust proxy=1`; adjust that setting to match your platform topology.
7. Confirm `/health`, create a test account, verify email, enroll, complete a lesson and upload an avatar.
8. Configure automated database backups, log retention, disk monitoring and an object-storage migration plan before public launch.

Render: create a Web Service from the repository, attach a persistent disk at the configured upload path, and add a managed PostgreSQL instance. Fly.io: create an app, attach a volume for uploads, provision Postgres, set secrets with `fly secrets set`, then deploy. Do not store production uploads on an ephemeral filesystem.

## Security notes and production hardening

- Keep the app and dependencies patched; run `npm audit` as part of release review.
- Configure SMTP with SPF/DKIM/DMARC and use a dedicated sending domain.
- Add a production email verification resend workflow and monitor delivery failures.
- For high-volume deployments, move avatar storage to private object storage with signed delivery URLs and malware scanning.
- Use a Redis-backed session store for multi-instance deployments if session volume or operational requirements justify it; the included PostgreSQL session store is appropriate for a single app cluster.
- Add an explicit account deletion confirmation UI and a retention policy for backups and legally required records.
- The included UI is an MVP foundation. Before claiming WCAG conformance or Lighthouse 90+, test with real assistive technology, representative devices and production assets.

## Testing

`npm test` runs API/service tests with Vitest and Supertest. `npm run test:e2e` runs the Playwright sign-up → enroll → lesson → achievement → profile flow. Tests require the development dependencies installed. Set `NODE_ENV=test`, `DATABASE_CLIENT=sqlite3`, and a test `SQLITE_FILE` in CI.

## Four-course learning curriculum

Trendril contains four complete courses: HTML, CSS, JavaScript and React. Every course has five modules arranged across the beginner, intermediate and advanced stages. Each module contains at least 15 lessons, for 301 lessons across the four courses. Each lesson includes original teaching notes, a code example or practical task, and lesson-level knowledge checks.

Every module ends with a 10-question final test (70% pass mark). Each subject ends with a 30-question final exam (70% pass mark). Assessment attempts are stored per learner and can be retaken; answer keys are not sent to the browser before submission.

The teaching flow is inspired by concise topic explanations and editable examples common to W3Schools, alongside freeCodeCamp's guided challenges, practical labs and project progression. All lesson text and exercises in Trendril are original.

The `002_three_stage_curriculum.js` migration consolidates the earlier tracks. `003_expand_curriculum_assessments.js` expands all four subjects to five modules, preserves existing lesson IDs and learner progress, adds React, and creates module tests and final exams. `004_playground_react_tailwind.js` adds React and Tailwind source fields to saved playground snippets.

## Photography

The sign-in, sign-up, password recovery and course catalogue photography uses real Unsplash-hosted photographs. Image source URLs, alternative text and on-page attribution are included in the client templates. These are external image assets and require an internet connection to load.

## Refreshing curriculum on an existing deployment

The lesson content is assembled by `database/seeds/expandedCurriculum.js`. To update an existing database without deleting learner activity, deploy the source and use the non-destructive updater:

```bash
npm run db:refresh-curriculum -- --dry-run
npm run db:refresh-curriculum
```

Back up the database first and confirm the dry run matches the expected 400 lesson slugs. **Do not run `npm run db:seed` on a live database**; the initial-install seed rebuilds curriculum tables and deletes learner progress and attempts. See `docs/curriculum-refresh-and-deploy.md`.

