# Trendril curriculum uniqueness remediation report

**Date:** 28 November 2026

**Automated uniqueness and coverage score: 100/100**

> This is a reproducible structural uniqueness score, not a claim that software can certify every lesson as pedagogically excellent. It checks lesson identity, distinct prose, examples, quiz stems, references and topic-specific teaching coverage. Human subject-matter review remains valuable for factual accuracy and instructional sequencing.

## Scope

- Five courses: HTML, CSS, JavaScript, React and Tailwind CSS
- 25 modules
- 400 lessons
- 30 assessments retained (25 module tests and 5 final exams)

## Results

| Measure | Result |
|---|---:|
| Unique lesson titles | 400/400 |
| Unique lesson slugs | 400/400 |
| Unique lesson bodies | 400/400 |
| Lessons with distinct worked code examples | 400/400 |
| Lessons with topic-specific deepening | 400/400 |

All five courses passed the automated checks for unique quiz question stems, unique code examples, references, topic-specific deepening, zero repeated long-form teaching paragraphs and zero repeated long-form explanatory sentences (quiz distractor options excluded from the sentence check). Every lesson is at least 300 words.

## Per-course measurements

| Course | Lessons | Unique quiz questions | Unique code examples | Minimum words | Average words | Repeated teaching paragraphs | Repeated long-form sentences |
|---|---:|---:|---:|---:|---:|---:|---:|
| Html | 75 | 84/84 | 75/75 | 352 | 475 | 0 | 0 |
| Css | 76 | 76/76 | 76/76 | 344 | 417 | 0 | 0 |
| Javascript | 81 | 81/81 | 81/81 | 331 | 451 | 0 | 0 |
| React | 78 | 78/78 | 78/78 | 339 | 477 | 0 | 0 |
| Tailwind | 90 | 90/90 | 90/90 | 394 | 521 | 0 | 0 |

## Changes applied

- Removed repeated instructional paragraphs and repeated long-form prose while preserving references, code blocks and assessment content.
- Added subject-specific technical deepening and practical studios to all 400 lessons.
- Replaced the repeated Tailwind starter example with lesson-specific code examples.
- Rewrote repeated CSS quiz stems and explanations into lesson-specific questions.
- Added worked HTML markup to the ten advanced lessons that previously lacked code examples.
- Preserved lesson slugs, module structure, progress references and assessment counts.
- Added a reproducible quality-audit command: `npm run audit:curriculum-quality`.

## Validation

- `npm run audit:curriculum-quality` — passed (100/100 automated structural uniqueness and coverage score).
- `npm run check` — passed.
- Standard Playground checks — passed.
- Advanced Playground checks — passed.
- Curriculum validator — passed (5 courses, 25 modules, 400 lessons, 30 assessments).

## Limits

The automated audit cannot prove that every explanation is factually perfect or that every teaching sequence is optimal. It is designed to detect repeated wording and missing lesson-specific material. No production database seed was run, no deployment was performed, and no live-browser visual review was performed as part of this remediation.
