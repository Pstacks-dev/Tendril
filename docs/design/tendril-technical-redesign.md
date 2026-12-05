# Tendril Technical Redesign — Approved Direction C

**Status:** Approved for implementation planning  
**Direction:** C — Technical / information-dense  
**Scope:** All application and learning surfaces except the landing page, login page, sign-up page, and forgot-password page  
**Reference standard:** `Pstacks-dev/Frontend-skill` — product discovery, semantic tokens, technical information hierarchy, dashboard patterns, responsive behavior, accessibility, and evidence-based QA  
**Implementation constraint:** Preserve the current vanilla JavaScript ES-module frontend, Express API contracts, route structure, authentication, permissions, learner progress, and existing course records unless a separately verified defect requires a data-safe change.

---

## 1. Visual thesis

Tendril is a practical web-development learning environment. Learners need to find their next lesson quickly, understand where they are in a course, read technical material comfortably, and move between learning and hands-on coding without losing context.

The interface should feel **precise, calm, technical, and dependable**. Use a crisp light workspace, deep ink typography, cool blue/teal actions, restrained borders, aligned data, and purposeful code surfaces. The product's technical character comes from useful structure and real code—not terminal cosplay, neon gradients, or monospace labels everywhere.

Keep the existing Tendril wordmark and leaf mark. The new application palette may refine the leaf's accent color, but should not change the logo artwork without a separate brand decision.

### Deliberately avoid

- Generic SaaS dashboards made from six identical KPI cards.
- Gradient orbs, glassmorphism, blurred panels, random decorative charts, and oversized empty hero sections.
- Emoji as navigation icons.
- Fake activity, fake progress, invented deadlines, fabricated achievements, or placeholder metrics.
- Making every label uppercase or monospace.
- Replacing real course/module content with generated filler.
- Redesigning the four explicitly excluded pages.

---

## 2. Scope and page inventory

### Included in the redesign

| Surface | Route / entry | Design requirement |
|---|---|---|
| Learner overview | `/dashboard` | Next action first; truthful progress and active learning |
| Course catalogue | `/courses` | Search/filter, enrolled state, clear course comparison |
| Course overview | `/courses/:slug` | Ordered module hierarchy, progress, lesson list, module tests, final exam |
| Lesson reader | `/courses/:slug?lesson=:id` | Focused reading, course outline, examples, quiz, navigation |
| Assessments | `/courses/:slug?assessment=:id` | Clear question state, progress, answer feedback, recovery |
| Practice | `/practice` | Practice tasks, clear status and launch actions |
| Browser playground | `/playground` | Distinct editor/preview/console workspace for each supported track |
| CodeSpace | `/codespace` | Separate IDE-like coding workspace; preserve its existing execution model |
| Profile and settings | `/profile` | Account identity, learning record, preferences, security grouped by task |
| Curriculum credits | `/courses/:slug?credits=1` | Separate source/license records, readable and traceable |
| Reset / verification | `/reset-password`, `/verify-email` | Include in application-system cleanup only if shared shell is appropriate; preserve secure token flow |

The admin area must be inventoried separately before changing it. Keep its dedicated login and authorization model; never fold admin permissions into the learner shell.

### Explicitly unchanged

- `/` — landing page
- `/login` — login page
- `/signup` — sign-up page
- `/forgot-password` — forgot-password page

Do not alter their layout, content, styling, assets, or interactions as part of this redesign. Shared global CSS changes must be scoped so they cannot leak into these pages.

---

## 3. Design tokens

Use semantic tokens in components. Keep raw palette values in the token layer only.

### Light theme

| Token | Value | Use |
|---|---|---|
| `--app-canvas` | `#F4F7FA` | Main application background |
| `--surface` | `#FFFFFF` | Main panels and menus |
| `--surface-subtle` | `#EDF2F6` | Secondary sections and selected rows |
| `--surface-raised` | `#FFFFFF` | Popovers and elevated controls |
| `--text-primary` | `#17232E` | Main text |
| `--text-secondary` | `#526474` | Supporting text |
| `--text-muted` | `#718190` | Metadata only |
| `--border` | `#D9E2E9` | Dividers and control boundaries |
| `--action` | `#126B86` | Primary actions and active navigation |
| `--action-hover` | `#0D586F` | Primary hover state |
| `--action-subtle` | `#E5F2F6` | Selected/active backgrounds |
| `--focus` | `#247EA0` | Visible keyboard focus |
| `--success` | `#237A54` | Passed/completed |
| `--warning` | `#9A6418` | Needs attention |
| `--danger` | `#B13F45` | Errors/destructive actions |
| `--info` | `#3569A8` | Informational status |

### Dark theme

Map the semantic roles independently rather than inverting the light theme:

- Canvas: `#111923`
- Surface: `#18232E`
- Subtle surface: `#202E3A`
- Raised surface: `#243441`
- Primary text: `#F1F5F8`
- Secondary text: `#C1CDD6`
- Muted text: `#91A2AF`
- Border: `#344654`
- Action: `#65B7CE`
- Action hover: `#8ACBDD`
- Action subtle: `#1D3B49`

Status colors must be tuned separately for dark mode and checked for contrast. Do not use the accent color as a substitute for success, warning, or error.

### Typography

Use the currently loaded font families to avoid unnecessary font churn:

- UI and reading: Inter Tight (existing project font)
- Code: JetBrains Mono (existing project font)
- Page title: 30–36px desktop, responsive down to 26–30px
- Section title: 20–24px
- Card/list title: 15–17px
- Body and lesson prose: 16–18px; line-height 1.65–1.8
- Supporting text: 13–14px, never used for essential instructions
- Code: 13–14px, line-height 1.65–1.75
- Numeric values: tabular numerals

Do not make every heading bold-heavy. Use weight and size to establish hierarchy, not all-caps tracking.

### Geometry and spacing

- App top bar: 64–68px.
- Desktop sidebar: 232–248px.
- Main content max width: 1440px; reading measure: 68–76ch.
- Page gutters: 28–36px desktop, 18–22px tablet, 14–16px mobile.
- Spacing base: 4px; common steps 8, 12, 16, 24, 32, 40, 48.
- Control radius: 8px; panel radius: 12px; large feature surface: 16px.
- Prefer thin borders and tonal grouping; reserve shadows for overlays and meaningful elevation.
- Avoid translucent/blurred surfaces as the default.

---

## 4. Application shell

### Desktop

- Stable left navigation with the Tendril mark, clear group labels, active route state, and a bottom account area.
- Compact top bar for contextual search, theme control, notifications only if real notification data exists, and the signed-in user's account menu.
- Main content region with one page title, a short purpose statement where needed, and one dominant action.
- Do not repeat global navigation links in page-body cards.
- Search must submit to the real catalogue search and retain query/filter state.

### Mobile

- Replace the fixed sidebar with an accessible drawer or compact navigation appropriate to the route.
- Keep current route context and provide a visible close action.
- Use a single-column content flow; do not shrink desktop grids into tiny cards.
- Keep controls at practical touch sizes (around 44px where possible).
- Code editors and wide tables may use intentional horizontal scrolling, but the page itself must not overflow.
- Avoid hover-only actions.

---

## 5. Page composition

### Dashboard — decision-first

The first viewport answers: **What am I learning, what should I do next, and where am I in the course?**

1. Compact greeting and a single Browse courses action.
2. A primary Continue learning panel showing the actual next incomplete lesson, course title, module title, and progress. The action should deep-link to the next lesson, not merely to the course root.
3. A compact learning summary using only real API values: enrolled courses, completed courses, and lessons completed. If a value is unavailable, show an unavailable state—not a guessed zero or fabricated trend.
4. Current courses as a clean list/table with course, progress, last activity only if the API provides it, and a Continue action.
5. Course recommendations only for courses not already enrolled; no duplicate course tiles.
6. Recent activity only if backed by real activity records. Do not invent activity to fill space.

Remove redundant stat cards and decorative charts. Avoid showing the same progress value in multiple large components.

### Course catalogue

- Title and concise explanation.
- Search, subject/track filter, and level filter only where those fields exist.
- Clearly distinguish enrolled and not-enrolled courses.
- Course rows/cards show title, actual description, track, lesson count, and enrollment state.
- Search results count and filtered-empty recovery.
- No arbitrary stock-photo collage; use restrained track marks or useful subject-specific artwork only when it helps recognition.

### Course overview and module hierarchy

Preserve the original module ordering and course data. The hierarchy must be visibly unambiguous:

**Course → Module → Lesson → Module test → Final exam**

Each module section should show:
- Stable module number and exact source title.
- Module description/objectives if present in source data.
- Lesson count and completion count.
- Ordered lesson rows with duration and status.
- Module test row with attempt/pass state if the API supplies it.
- Collapsible behavior only if it improves long-course navigation; default open/closed state must not hide the next required lesson.

The course-level progress denominator must be guarded against zero lessons. A course with no lessons should display a clear unavailable/content-incomplete state, not `NaN` or `Infinity`.

Never flatten module lesson lists into one ungrouped sequence in the overview. Never silently re-sort the source module order.

### Lesson reader

- Three-zone desktop pattern: course outline (about 250px), focused reading column (68–76ch), optional right-side contents/lesson context (about 180–210px).
- On tablet/mobile, course outline becomes a labelled drawer/disclosure; reading remains the primary column.
- Show course, module, lesson title, estimated time, completion state, and clear previous/next navigation.
- Lesson body uses textbook typography, semantic headings, lists, callouts, inline code, and separate syntax-coloured code panels with copy controls.
- Keep quizzes and knowledge checks close to the relevant lesson content.
- Keep source attribution outside the lesson body, under the course's separate Sources & Credits view.
- Preserve completed/current/locked distinctions using text and icons as well as color.

### Assessments

- One question per focus area; clear question count and progress.
- Explicit selected, unanswered, submitted, correct, incorrect, and retry states.
- Keyboard-accessible answer controls and visible focus.
- Explain whether answers are final or can be changed before submission.
- Preserve answer state during validation errors where the API supports it.
- Results include score, pass threshold, and a useful return-to-course action.

### Practice

- Organize tasks by track/topic and actual completion state.
- Explain the task before launch.
- Clear distinction between practice task, lesson, module test, and final exam.
- Do not show empty categories as if content exists.

### Browser playground

- Workspace tabs for HTML, CSS, JavaScript, React + JSX, and Tailwind CSS.
- Editor and preview remain visually distinct; console is a real output panel.
- Run, reset, and save actions must have clear states and working behavior.
- Use editor/preview split on desktop and stacked editor → preview → console on mobile.
- Preserve sandbox restrictions and current execution contracts.
- Do not merge this into CodeSpace.

### CodeSpace

- Preserve the existing CodeSpace execution/runtime model.
- Use a focused IDE layout: file explorer, editor, terminal/output, and clear run controls only where supported.
- Show actual runtime/terminal state; never fake a running process or successful build.
- Responsive behavior should prioritize the editor and allow panels to collapse.
- Do not introduce a new runtime dependency as part of visual redesign.

### Profile and settings

- Group by mental model: identity, profile details, avatar, learning record, preferences, security.
- Make save/pending/success/error states explicit.
- Keep account/security actions distinct from cosmetic preferences.
- Preserve avatar validation/crop behavior and existing auth endpoints.
- Do not expose administrative controls in learner profile.

### Sources & credits

- Separate page/section with source title, lesson association, original URL, and recorded license label.
- Preserve the exact stored attribution/license metadata; do not imply that a vague license label has been independently verified.
- Keep links safe and external links clearly identified.

---

## 6. Content and data correctness requirements

This redesign includes content hierarchy repair, not just CSS.

- Use API-provided course/module/lesson relationships as the source of truth.
- Preserve stable lesson IDs and learner progress. Never delete progress rows as a design cleanup.
- Confirm each lesson belongs to the correct course and module before rendering.
- Keep module and lesson ordering stable.
- Do not derive module count from a stale hard-coded list.
- Do not assume every module has a test or every course has a final exam.
- Handle missing descriptions, durations, question sets, progress values, and empty modules explicitly.
- Distinguish 0 from missing/null. Avoid JavaScript `||` fallbacks where zero is a valid value; use nullish handling and explicit numeric validation.
- Guard all progress denominators and cap displayed percentages to 0–100.
- Dashboard Continue action must target the next incomplete lesson when one exists.
- Recommendations must exclude enrolled courses and duplicate course records.
- If activity timestamps or last-visited records are not available, omit those labels rather than inventing them.

---

## 7. Shared component contracts

Create/reuse small components (or render helpers in the current vanilla-JS architecture) for:

- App shell, sidebar navigation, top bar, mobile drawer.
- Page heading and breadcrumbs.
- Course identity/track mark.
- Progress meter with accessible label and numeric text.
- Course row and lesson row.
- Module section with lesson list and assessment footer.
- Code panel with language label and copy feedback.
- Empty, loading, error, and permission states.
- Search/filter controls.
- Toast/inline status feedback.

Every component must define default, hover, focus, active, disabled, loading, empty, and error behavior as applicable. Avoid introducing a frontend framework solely for this redesign.

---

## 8. Accessibility and responsive QA

Test at 360, 390, 430, 768, 1024, 1280, and 1440 CSS px.

- Keyboard navigation for sidebar, drawer, menus, tabs, lesson outline, assessments, and editor actions.
- Visible focus that is not clipped or obscured.
- Correct landmarks, heading order, labels, and accessible names.
- Contrast for text, icons, borders, focus, selected, disabled, and status states.
- Reduced-motion support.
- No horizontal page overflow, clipped code toolbar, overlapping nav, or unreadable table.
- Test loading, empty, API failure, zero-progress, completed-course, no-enrolled-course, locked-course, and permission-denied states.
- Verify that excluded pages remain visually and behaviorally unchanged after shared CSS work.

---

## 9. Implementation sequence

1. Capture baseline screenshots and record the current Git state.
2. Inventory every learner route, the separate admin area, API response shapes, and all shared CSS that can leak into excluded pages.
3. Add scoped semantic tokens and the new application shell.
4. Redesign dashboard and course catalogue.
5. Repair course/module/lesson hierarchy and progress calculations.
6. Redesign lesson reader and assessment flow.
7. Redesign practice and browser playground.
8. Redesign CodeSpace without changing its runtime.
9. Redesign profile/settings and credits.
10. Verify reset/verification and admin surfaces without weakening auth or permissions.
11. Run project checks, API tests, browser tests, and responsive screenshot matrix.
12. Compare excluded pages before/after to confirm no unintended changes.
13. Deploy only after all checks pass and the production diff is reviewed.

### Release gate

No production deployment until:
- course/module/lesson relationships and counts are validated against the source curriculum and API;
- learner progress is demonstrably preserved;
- all included routes load and their primary actions work;
- login, sign-up, landing, and forgot-password pages are unchanged;
- mobile and desktop layouts have been visually inspected;
- test/build results and known limitations are reported accurately.

---

## 10. Evidence and reference basis

This direction is grounded in the supplied Frontend Design Engineering skill:

- `workflows/discovery-and-art-direction.md`
- `workflows/design-system-and-page-patterns.md`
- `references/visual-style-catalog.md`
- `references/typography-color-layout.md`
- `recipes/saas-dashboard-patterns.md`
- `workflows/audit-qa-and-release.md`

External visual research previously reviewed for the selected direction included education-dashboard work from Made Good Designs and Dribbble. Those references are inspiration for hierarchy and information architecture only; Tendril's layouts, tokens, components, and content must remain original and specific to its actual product.
