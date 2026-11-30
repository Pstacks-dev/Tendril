# Trendril curriculum quality audit

**Audit date:** 28 November 2026  
**Audit target:** The exact 400-lesson curriculum returned by `expandCourse()` at runtime, not the unexpanded seed fragments.

## Results

| Check | Result |
|---|---:|
| Courses | 5 |
| Modules | 25 |
| Lessons | 400 |
| Assessments | 30 (25 module tests + 5 final exams) |
| Minimum lesson length | 300 words |
| Average lesson length | 435 words |
| Lessons with code examples | 400 / 400 |
| Lessons with knowledge checks | 400 / 400 |
| Learner-facing reference sections | 0 |
| Duplicate lesson titles | 0 |
| Duplicate lesson slugs | 0 |
| Exact teaching paragraphs repeated more than twice | 0 |

## Lessons by course

| Course | Modules | Lessons |
|---|---:|---:|
| HTML | 5 | 75 |
| CSS | 5 | 76 |
| JavaScript | 5 | 81 |
| React | 5 | 78 |
| Tailwind CSS | 5 | 90 |

## What changed in this pass

- Removed end-of-lesson reference lists from the learner-facing lesson output. Research provenance and licence notes remain in the project-level source map.
- Audited the expanded runtime curriculum rather than only the raw seed batches. This matters because the expansion pipeline adds topic-specific editorial deepening, examples and exercises before lessons reach the database.
- Kept topic-specific worked examples, debugging guidance, practice briefs and knowledge checks.
- Added a non-destructive database content refresh command. It updates lesson text by stable slug and does not delete learners, enrollments, progress, attempts, questions or assessments.
- Kept the existing course/module/lesson counts and stable lesson slugs.

## How to reproduce the audit

```bash
node database/audit-expanded-curriculum.js
node database/validate-curriculum.js
```

The audit checks structural coverage, word counts, code examples, knowledge checks, duplicate titles/slugs, learner-facing reference headings and exact prose blocks repeated more than twice.

**Limit:** this is a reproducible automated content audit, not a substitute for a subject-matter expert reading every lesson and running every code example in a browser. It does not claim human editorial certification.
