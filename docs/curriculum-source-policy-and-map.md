# Trendril curriculum source policy and course map

**Prepared:** 28 November 2026  
**Purpose:** Build a commercially usable, technically current curriculum for HTML, CSS, JavaScript, React, and Tailwind CSS without copying restricted course prose.

## Editorial decision

Trendril lessons will be original instructional writing. External courses and documentation are used to verify topic coverage, technical accuracy, sequencing, examples of real-world practice, and assessment ideas. Do not paste source lessons into Trendril or lightly rewrite them.

**No per-lesson reference sections will be displayed.** Keep source provenance and licence decisions in this project-level document and, when needed, in internal editorial metadata. Lesson pages should read as coherent textbook chapters rather than bibliographies.

## Source and licence register

| Source | Best use in Trendril | Licence / reuse decision |
|---|---|---|
| MDN Curriculum and MDN Web Docs | Front-end topic coverage, prerequisites, browser behavior, accessibility, standards, and sequencing | MDN prose is CC BY-SA 2.5; newer code examples are CC0. Do not transplant MDN prose into proprietary Trendril notes. Use as a research/verification source and independently explain the underlying concepts. If any prose is adapted, obtain a licence review and comply with attribution and ShareAlike requirements. |
| freeCodeCamp curriculum | Challenge progression, practical labs, project scope, and assessment design | Do not assume the repository-wide BSD-3-Clause software licence covers curriculum lessons. The repository distinguishes software from learning resources; curriculum resources carry CC BY-SA 4.0 terms. Use only as a reference for ideas unless Trendril is prepared to comply with the applicable ShareAlike terms and required attribution. |
| The Odin Project | Compare learning order, project-based progression, and learner workload | CC BY-NC-SA 4.0. Do not copy or adapt its lesson content for a commercial Trendril product without permission. Use only as a high-level reference for curriculum planning. |
| React documentation (`react.dev/learn`) | Authoritative React concepts, APIs, examples to independently verify, and current recommended practices | Reference-only until the exact licence for the specific text/assets is verified. Write Trendril's own explanations and examples. |
| Tailwind CSS documentation (`tailwindcss.com/docs`) | Current utility syntax, responsive variants, theme/configuration, variants, and production workflow | Reference-only until the exact licence for the specific text/assets is verified. Verify version-sensitive syntax against the current documentation; write original explanations and examples. |
| WHATWG HTML Living Standard | Normative HTML behavior and element/attribute definitions | Use to verify facts and browser semantics; do not reproduce large passages. |
| W3C WAI tutorials and WCAG | Accessibility requirements, form labels, image alternatives, media captions, keyboard use, and table relationships | Use as standards/guidance references; independently teach the practical implications. Check the individual page's licence before reproducing any prose or graphics. |
| ECMAScript specification | JavaScript language semantics and version-sensitive behavior | Use as a technical authority, not as lesson prose. Explain concepts in learner-friendly original language. |
| CSS specifications (W3C / CSSWG) | Cascade, layout, selectors, media queries, container queries, and platform behavior | Use for factual verification; do not copy specification text into lessons. |

## Course-to-source map

### HTML — 5 modules

1. **Foundations:** MDN HTML learning path, HTML Living Standard, MDN curriculum. Cover document parsing, document skeleton, headings, links, images, metadata, text semantics, lists, paths, and language/direction.
2. **Practice and accessible content:** MDN HTML guides and W3C WAI. Cover semantic article pages, landmarks, alternative text decisions, responsive images, figures/captions, audio/video accessibility, data tables, form labels, input types, buttons versus links, disclosure widgets, embeds, and validation.
3. **Intermediate techniques:** HTML forms and validation, structured data, responsive media, native browser behavior, and accessibility tree inspection. Verify every claim against HTML and WAI guidance.
4. **Intermediate projects:** Build multi-page content experiences with forms, navigation, media, and data tables. Define acceptance criteria and keyboard/accessibility checks per project.
5. **Advanced production:** Robust forms, progressive enhancement, security-aware embedding, metadata, performance-aware media, validation, and maintainable semantic architecture.

### CSS — 5 modules

1. **Foundations:** MDN CSS first steps and CSS building blocks; CSSWG specifications. Cover selectors, declarations, cascade, specificity, inheritance, box model, units, color, typography, and basic layout.
2. **Practice and layout:** Flexbox, Grid, normal flow, positioning, responsive design, and component styling. Every lab should solve a concrete layout problem rather than merely recolor a sample.
3. **Intermediate techniques:** Custom properties, pseudo-classes/elements, transforms, transitions, animations, stacking contexts, overflow, and advanced selectors.
4. **Intermediate projects:** Responsive editorial page, dashboard layout, accessible navigation, and reusable component patterns with explicit viewport and interaction acceptance criteria.
5. **Advanced production:** Cascade layers, container queries, maintainable architecture, rendering/performance considerations, progressive enhancement, and cross-browser debugging.

### JavaScript — 5 modules

1. **Foundations:** MDN JavaScript Guide and ECMAScript specification. Cover values, variables, types, operators, coercion, conditionals, loops, functions, arrays, objects, and errors.
2. **Practice and browser programming:** DOM selection/manipulation, events, forms, validation, storage, modules, and browser APIs. Labs must specify observable behavior and edge cases.
3. **Intermediate techniques:** Scope, closures, prototypes, `this`, destructuring, iteration, promises, async/await, fetch, and error handling.
4. **Intermediate projects:** State-driven interfaces, API-backed search, form workflows, and data transformation. Include loading, empty, invalid, and failure states.
5. **Advanced production:** Event loop, concurrency model, performance, security boundaries, testing, modular architecture, and maintainability.

### React — 5 modules

1. **Foundations:** Official React Learn path. Cover components, JSX, props, rendering, lists/keys, events, state, and sharing state.
2. **Practice:** Forms, controlled inputs, conditional UI, component composition, and state-driven mini-projects.
3. **Intermediate techniques:** State design, reducers, context, refs, effects where appropriate, custom hooks, and component lifecycle through modern React mental models.
4. **Intermediate projects:** Multi-screen app with reusable components, form flows, async data, loading/error/empty states, and tests.
5. **Advanced production:** Performance profiling, memoization trade-offs, accessibility, error boundaries, testing strategy, server/client boundaries where relevant, and production maintainability.

### Tailwind CSS — 5 modules

1. **Foundations:** Current official Tailwind docs. Confirm the current major version and setup model before writing lessons. Cover utility-first thinking, installation, source detection, spacing, sizing, typography, color, and basic layout.
2. **Practice:** Responsive variants, hover/focus states, forms, grids, flex layouts, and accessible component styling.
3. **Intermediate techniques:** Theme variables, custom utilities, arbitrary values, variants, dark mode, container queries, and component extraction trade-offs.
4. **Intermediate projects:** Build responsive page sections and a multi-component interface from a design brief; evaluate consistency, accessibility, and maintainability.
5. **Advanced production:** Production builds, source scanning/content detection, design tokens, reusable patterns, performance, version migration, and maintainable team conventions.

## Lesson authoring contract

Every lesson must have content that is specific to its actual topic. A lesson is not accepted merely because its title, slug, or body string is unique.

Required editorial elements:

1. A precise learning outcome and prerequisite context.
2. A technically accurate explanation of the concept, including why it exists and when to use it.
3. A worked example that demonstrates the lesson's actual concept; explain the important lines and expected result.
4. A realistic scenario or debugging investigation tied to the concept, including likely failure causes.
5. A practical task with observable acceptance criteria, not a vague instruction to “experiment”.
6. A knowledge check that tests the specific lesson outcome, with plausible distractors and an explanation for the correct answer.
7. A useful recap that names the skill the learner can now perform.

Avoid repeating generic paragraphs such as “read the snippet from the outside inward”, “change the content rather than only the colors”, or generic accessibility/debugging advice in every lesson. Explain browser tools, accessibility checks, debugging methods, and design trade-offs only where they are relevant to the lesson.

## Batch review gates

Before a two-module batch is accepted:

- Check all lesson bodies for repeated long paragraphs and repeated instructional sentences across the batch and the existing curriculum.
- Compare the worked examples: they must differ in purpose, structure, and demonstrated behavior, not only in variable names or labels.
- Check each quiz against the lesson's own learning outcome; reject generic questions that could be attached to any topic.
- Verify code syntax and behavior against the relevant current documentation/specification.
- Check accessibility and security implications where relevant.
- Run the curriculum validator and relevant tests after integration.
- Do not run the destructive database seed against production.
- Do not call a batch “textbook quality” solely because it passes structural uniqueness checks.

## Acquisition note

The current execution environment could inspect public web documentation but could not resolve GitHub from the project container for repository cloning/download. No external course archive has been downloaded into this project. This document therefore records verified online sources and a safe reuse policy; it does not claim that third-party course files were downloaded.
