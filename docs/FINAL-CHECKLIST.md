# Trendril delivery checklist

## Product and design
- [x] Responsive landing page with hero, four tracks, product preview, FAQ and account entry points
- [x] Warm beige/cream/ink/lime design tokens and dark theme tokens
- [x] Hand-built SVG landscape artwork for hero and tracks
- [x] Responsive course catalogue with title search, track and level filters
- [x] Course overview and lesson reader with module navigation, progress and mobile drawer
- [x] Lesson notes, code blocks with copy actions, callouts, mini playground, console, quiz and previous/next navigation
- [x] Dashboard, streak, enrolled courses and recent achievements
- [x] Profile editing, image crop preview, avatar upload/removal, stats, course progress, achievements and account settings
- [x] Practice page, full playground and client-side 404
- [x] Reduced-motion styles, focus styles, responsive layout and loading skeletons

## Curriculum
- [x] 4 tracks: HTML, CSS, JavaScript and React
- [x] 4 complete courses: HTML, CSS, JavaScript and React
- [x] 20 modules, each with at least 15 lessons (301 lessons total)
- [x] Lesson knowledge checks, 20 module final tests and 4 subject final exams
- [x] 15 achievement definitions, including first actions, lesson counts, streaks, perfect quiz, course completion and track completion

## Backend and security
- [x] Node 20+ Express REST API under `/api/v1`
- [x] Knex migrations for SQLite development and PostgreSQL production
- [x] Argon2 password hashing and server-side session storage
- [x] HttpOnly, SameSite cookies; Secure in production
- [x] Session-backed CSRF tokens and auth-specific rate limiting
- [x] Zod request validation and parameterized Knex queries
- [x] Email verification and password-reset email transport hooks
- [x] Avatar MIME/size checks, Sharp decoding/resizing, crop preview and disk storage
- [x] Sandboxed HTML/CSS/JavaScript/React/Tailwind playground; user code is not executed by the server
- [x] Helmet CSP, centralized errors, structured logging and health endpoint

## Engineering and delivery
- [x] Dockerfile and Docker Compose
- [x] GitHub Actions workflow
- [x] Vitest/Supertest API tests and Playwright end-to-end flow
- [x] OpenAPI 3.1 specification
- [x] `.env.example`, setup README and Render/Fly deployment guide
- [x] JavaScript syntax checks, playground harness checks and curriculum count audit
- [ ] Dependency installation and full automated test execution in this environment (npm registry DNS was unavailable during build)
- [ ] Production Lighthouse 90+ verification on a deployed build
- [ ] Manual WCAG AA verification with keyboard, screen reader and representative devices

The last three items require an environment with package registry access and a real deployment/device test matrix. They are deliberately not marked complete based on static inspection alone.

- [x] Four courses with five modules each and at least 15 lessons per module
- [x] Ten-question final test for every module and 30-question final exam for every subject
- [x] Isolated HTML, CSS, JavaScript, React/JSX and Tailwind CSS playground workspaces
