# Architecture and data model

## Request path

```mermaid
flowchart TD
  Browser[Vanilla HTML / CSS / ES modules] -->|same-origin fetch + session cookie + CSRF token| API[Express REST API /api/v1]
  API --> Auth[Auth and account routes]
  API --> Learning[Learning and achievement routes]
  Auth --> Services[Argon2 / mail / image processing]
  Learning --> Rules[Server-side achievement evaluator]
  Auth --> DB[(Knex database adapter)]
  Learning --> DB
  DB --> SQLite[(SQLite development)]
  DB --> PG[(PostgreSQL production)]
  Browser -->|sandbox allow-scripts only| Preview[Isolated iframe playground]
```

## Entity relationships

```mermaid
erDiagram
  USERS ||--o{ ENROLLMENTS : joins
  COURSES ||--o{ ENROLLMENTS : has
  TRACKS ||--o{ COURSES : contains
  COURSES ||--o{ MODULES : contains
  MODULES ||--o{ LESSONS : contains
  USERS ||--o{ PROGRESS : records
  LESSONS ||--o{ PROGRESS : receives
  LESSONS ||--o{ QUESTIONS : tests
  USERS ||--o{ ATTEMPTS : submits
  LESSONS ||--o{ ATTEMPTS : receives
  USERS ||--o{ USER_ACHIEVEMENTS : earns
  ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : awards
  USERS ||--o{ SNIPPETS : saves
  USERS ||--o{ STREAK_DAYS : records
```

## Ownership and integrity

- `tracks → courses → modules → lessons` is the curriculum hierarchy.
- `enrollments` is unique on `(user_id, course_id)`.
- `progress` is unique on `(user_id, lesson_id)` and stores completion time.
- `questions` belongs to one lesson; `attempts` stores each user's scored submission.
- `achievements` stores immutable rule definitions; `user_achievements` stores the first unlock timestamp and is unique per user/achievement.
- `snippets` and `streak_days` belong to a user. A streak day is unique per user and calendar day.
- User-owned records cascade on account deletion. Curriculum children cascade when a course or track is removed.

## Milestone verification plan

| Milestone | Verification |
|---|---|
| 1. Foundation | Apply migrations on SQLite and PostgreSQL; verify health endpoint |
| 2. Authentication | Sign up, login, logout, CSRF rejection, reset expiry, email verification |
| 3. Public UI | Check 360px, keyboard navigation, FAQ and auth validation |
| 4. Curriculum | Assert 4 tracks, 4 courses, 20 modules, 301 lessons and 24 assessments |
| 5. Lesson player | Complete lesson, submit quiz, pass module tests and course exam, run all five playground workspaces |
| 6. Dashboard | Verify course progress, recent badges and consecutive-day streak |
| 7. Profile | Upload invalid/valid avatar, crop, remove, update settings and delete |
| 8. Practice | Verify filters, empty states and 404 handling |
| 9. Tests | Vitest/Supertest API tests and Playwright user journey |
| 10. Release | Docker build, CI pass, HTTPS cookies, SMTP and persistent storage |

The source includes the automated test suites and static syntax/content checks. Full dependency-backed execution still needs a package-registry connection.
