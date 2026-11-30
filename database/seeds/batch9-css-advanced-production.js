// Batch 9: CSS Advanced Techniques & Production — 15 original lessons.
export const cssAdvancedProductionBatch = [
  {
    "title": "Designing a maintainable CSS architecture",
    "slug": "css-advanced-production-designing-a-maintainable-css-architecture",
    "summary": "Architecture is the set of decisions that keeps styles predictable as a product grows.",
    "minutes": 15,
    "content": "## Why this matters\n\nArchitecture is the set of decisions that keeps styles predictable as a product grows. A useful system separates global foundations, reusable components and page-specific composition without turning every declaration into a framework. Start with a small vocabulary: tokens for shared values, low-specificity base rules, component classes with clear ownership, and explicit state classes. Keep selectors shallow so markup changes do not unexpectedly break distant parts of the interface.\n\n## Worked example\n\n```css\n@layer reset, tokens, base, components, utilities;\n@layer tokens {\n  :root { --space-card: 1.25rem; --ink: #202820; --surface: #fff; }\n}\n@layer components {\n  .course-card { padding: var(--space-card); color: var(--ink); background: var(--surface); }\n  .course-card__title { margin: 0; }\n  .course-card.is-featured { outline: 2px solid currentColor; }\n}\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nTake one existing page and classify its rules as reset, token, base, component or utility. Refactor a course card into a component block with title, metadata and featured state. Add a second card variant without increasing selector depth. Write down which file owns each rule.\n\n## Debugging and production trade-offs\n\nA common failure is creating a naming convention but continuing to override components from page stylesheets. Another is making every tiny element a separate abstraction. Review whether a rule is shared, whether its name describes its role, and whether changing it could affect unrelated screens. Keep specificity low and document the few intentional exceptions.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** Which approach best supports a growing stylesheet?\n\n- Organize rules by responsibility and keep component selectors shallow\n- Use deeply nested selectors tied to page structure\n- Put every declaration in one global stylesheet section\n- Add !important whenever a component needs a variant\n\n**Correct answer:** Organize rules by responsibility and keep component selectors shallow. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Designing a maintainable CSS architecture](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "Which approach best supports a growing stylesheet?",
        "o": [
          "Organize rules by responsibility and keep component selectors shallow",
          "Use deeply nested selectors tied to page structure",
          "Put every declaration in one global stylesheet section",
          "Add !important whenever a component needs a variant"
        ],
        "a": 0,
        "e": "Organize rules by responsibility and keep component selectors shallow. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Using CSS nesting without hiding selector relationships",
    "slug": "css-advanced-production-using-css-nesting-without-hiding-selector-relationships",
    "summary": "Native CSS nesting lets related rules live together, which can make a component easier to scan.",
    "minutes": 16,
    "content": "## Why this matters\n\nNative CSS nesting lets related rules live together, which can make a component easier to scan. Nesting is most useful when the child rule genuinely belongs to the parent component. The ampersand (&) represents the nesting selector and can be combined with modifiers and pseudo-classes. Avoid copying a preprocessor habit of nesting every descendant: deep nesting increases coupling to markup and makes the resulting selector harder to reason about.\n\n## Worked example\n\n```css\n.lesson-card {\n  padding: 1.25rem;\n  border: 1px solid #d9dfd5;\n\n  & :focus-visible { outline: 3px solid #527d40; }\n  &.is-complete { border-color: #527d40; }\n  & > .lesson-card__title { margin-block: 0 .5rem; }\n}\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nCreate a notification component with default, success and warning states. Use nesting for its direct title and state modifier, then inspect the compiled/matched selector in browser devtools. Flatten the rules and compare whether the relationship becomes easier or harder to understand.\n\n## Debugging and production trade-offs\n\nDo not assume nesting is automatically more maintainable. A broad nested descendant selector can match more markup than intended, and nesting can hide specificity growth. Prefer direct-child or component-element relationships where appropriate, and check target-browser support before relying on newer syntax in a production support matrix.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What is the strongest reason to use native CSS nesting?\n\n- Keep tightly related component rules together while preserving clear selector scope\n- Nest every selector to reduce the number of lines\n- Avoid thinking about specificity\n- Replace semantic class names with DOM-dependent paths\n\n**Correct answer:** Keep tightly related component rules together while preserving clear selector scope. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Using CSS nesting without hiding selector relationships](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What is the strongest reason to use native CSS nesting?",
        "o": [
          "Keep tightly related component rules together while preserving clear selector scope",
          "Nest every selector to reduce the number of lines",
          "Avoid thinking about specificity",
          "Replace semantic class names with DOM-dependent paths"
        ],
        "a": 0,
        "e": "Keep tightly related component rules together while preserving clear selector scope. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Registering typed custom properties with @property",
    "slug": "css-advanced-production-registering-typed-custom-properties-with-property",
    "summary": "Ordinary custom properties carry token streams, so the browser does not know whether a value is a length, color or number until it is consumed.",
    "minutes": 17,
    "content": "## Why this matters\n\nOrdinary custom properties carry token streams, so the browser does not know whether a value is a length, color or number until it is consumed. The @property at-rule adds a syntax definition, inheritance choice and initial value. This enables safer reusable values and can make transitions between compatible values possible. Registration is useful for component parameters such as an animated progress amount, but it should not be used to disguise invalid design-token values.\n\n## Worked example\n\n```css\n@property --progress {\n  syntax: '<percentage>';\n  inherits: false;\n  initial-value: 0%;\n}\n.progress__fill {\n  inline-size: var(--progress);\n  transition: inline-size 300ms ease;\n}\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nBuild a progress meter with a registered percentage property. Set the property to 35%, then 72%, and observe the transition. Try assigning an invalid token such as 'wide' and compare the behavior with an unregistered custom property. Add a non-animated fallback for browsers that do not support registration.\n\n## Debugging and production trade-offs\n\nThe syntax descriptor is intentionally strict: it is not a general-purpose parser for arbitrary CSS. The initial value must match the declared syntax, and inheritance should be chosen deliberately. If the property controls a meaningful state, ensure the numeric value is also exposed accessibly, for example through progress semantics in HTML.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What additional information does @property provide?\n\n- A syntax, inheritance behavior and initial value for a custom property\n- A way to load external stylesheets\n- A selector that targets parent elements\n- A replacement for HTML progress semantics\n\n**Correct answer:** A syntax, inheritance behavior and initial value for a custom property. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Registering typed custom properties with @property](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What additional information does @property provide?",
        "o": [
          "A syntax, inheritance behavior and initial value for a custom property",
          "A way to load external stylesheets",
          "A selector that targets parent elements",
          "A replacement for HTML progress semantics"
        ],
        "a": 0,
        "e": "A syntax, inheritance behavior and initial value for a custom property. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Feature queries with @supports",
    "slug": "css-advanced-production-feature-queries-with-supports",
    "summary": "Feature queries let a stylesheet progressively enhance an interface when a browser understands a particular CSS capability.",
    "minutes": 18,
    "content": "## Why this matters\n\nFeature queries let a stylesheet progressively enhance an interface when a browser understands a particular CSS capability. The baseline should remain useful without the enhancement. @supports can test a declaration or a logical combination of conditions, then apply newer layout or visual behavior inside the matching block. It checks whether a browser recognizes a feature, not whether the feature is bug-free or whether the design is usable at every viewport.\n\n## Worked example\n\n```css\n.catalog { display: grid; grid-template-columns: 1fr; gap: 1rem; }\n@supports (grid-template-columns: subgrid) {\n  .catalog__details { display: grid; grid-template-columns: subgrid; }\n}\n@supports not (backdrop-filter: blur(8px)) {\n  .glass-panel { background: rgb(255 255 255 / 95%); }\n}\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nChoose one enhancement for a course dashboard, such as subgrid or backdrop-filter. Write a plain baseline first, then wrap the enhancement in @supports. Use devtools or a temporary condition to verify that the fallback still communicates hierarchy and contrast.\n\n## Debugging and production trade-offs\n\nA frequent misconception is treating @supports as device detection. It does not tell you screen size, input type or performance. Use media queries for environment characteristics and feature queries for syntax support. Also test the fallback intentionally; a fallback that merely avoids an error can still be visually unreadable.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What should be true of CSS inside an @supports block?\n\n- The page should still work when the tested feature is unavailable\n- It should contain the only layout rules for the page\n- It should detect the user's exact device model\n- It should replace responsive media queries\n\n**Correct answer:** The page should still work when the tested feature is unavailable. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Feature queries with @supports](https://developer.mozilla.org/en-US/docs/Web/CSS/@supports)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What should be true of CSS inside an @supports block?",
        "o": [
          "The page should still work when the tested feature is unavailable",
          "It should contain the only layout rules for the page",
          "It should detect the user's exact device model",
          "It should replace responsive media queries"
        ],
        "a": 0,
        "e": "The page should still work when the tested feature is unavailable. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Building robust media queries from user preferences",
    "slug": "css-advanced-production-building-robust-media-queries-from-user-preferences",
    "summary": "Media queries can respond to more than viewport width.",
    "minutes": 14,
    "content": "## Why this matters\n\nMedia queries can respond to more than viewport width. User preference features communicate settings such as reduced motion, increased contrast or dark color scheme. These preferences should influence the interface without removing information or functionality. A robust design defines a comfortable default, then adapts motion, contrast and surfaces to the user's environment. Treat preference queries as meaningful accessibility inputs rather than decorative themes.\n\n## Worked example\n\n```css\n.dialog { transition: opacity 180ms ease, transform 180ms ease; }\n@media (prefers-reduced-motion: reduce) {\n  .dialog { transition: none; }\n  html { scroll-behavior: auto; }\n}\n@media (prefers-color-scheme: dark) {\n  :root { color-scheme: dark; --surface: #171b18; --ink: #f1f4ef; }\n}\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nAdd reduced-motion and dark-scheme adaptations to a lesson page. Verify that the dark theme preserves text contrast, borders and form affordances. Emulate reduced motion in devtools and check that opening a dialog and navigating to an anchor remain understandable without animation.\n\n## Debugging and production trade-offs\n\nDo not use a preference query as the only way to switch themes if the product also offers an explicit theme control. Explicit user choice should take precedence and be persisted appropriately. Reduced motion should remove nonessential movement, not suppress state changes or feedback that users need to understand an action.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** How should reduced-motion support be implemented?\n\n- Remove or reduce nonessential motion while keeping state and feedback clear\n- Hide animated content and all related controls\n- Disable every transition and interaction in the application\n- Use faster animations so they finish sooner\n\n**Correct answer:** Remove or reduce nonessential motion while keeping state and feedback clear. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Building robust media queries from user preferences](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "How should reduced-motion support be implemented?",
        "o": [
          "Remove or reduce nonessential motion while keeping state and feedback clear",
          "Hide animated content and all related controls",
          "Disable every transition and interaction in the application",
          "Use faster animations so they finish sooner"
        ],
        "a": 0,
        "e": "Remove or reduce nonessential motion while keeping state and feedback clear. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Managing animation performance with transform and opacity",
    "slug": "css-advanced-production-managing-animation-performance-with-transform-and-opacity",
    "summary": "Animation performance depends on what the browser must recalculate and repaint on each frame.",
    "minutes": 15,
    "content": "## Why this matters\n\nAnimation performance depends on what the browser must recalculate and repaint on each frame. Animating layout properties such as width, top or margin can trigger layout work. For many interface transitions, transform and opacity are better candidates because browsers can often composite them efficiently. This is not a guarantee: large layers, filters and excessive simultaneous animations still cost memory and GPU time. Measure the real page rather than assuming a property is always cheap.\n\n## Worked example\n\n```css\n.toast { opacity: 0; transform: translateY(.5rem); transition: opacity 160ms ease, transform 160ms ease; }\n.toast.is-visible { opacity: 1; transform: translateY(0); }\n@media (prefers-reduced-motion: reduce) { .toast { transition: none; } }\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nCreate a toast notification that enters and exits without changing surrounding layout. Compare animating margin-top with transform in the performance panel. Test several notifications at once, on a lower-powered device if possible, and with reduced motion enabled.\n\n## Debugging and production trade-offs\n\nAvoid applying will-change to every element pre-emptively; it can create too many layers and consume memory. Use it only after profiling identifies a real issue and remove it when the transition is over if appropriate. Keep animation duration short for routine feedback and never make essential information available only during motion.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** Which properties are commonly preferable for simple UI transitions?\n\n- transform and opacity, after checking the actual rendering cost\n- width and margin on every frame\n- top and left for all moving elements\n- filter blur on the entire document\n\n**Correct answer:** transform and opacity, after checking the actual rendering cost. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Managing animation performance with transform and opacity](https://web.dev/articles/animations-guide)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "Which properties are commonly preferable for simple UI transitions?",
        "o": [
          "transform and opacity, after checking the actual rendering cost",
          "width and margin on every frame",
          "top and left for all moving elements",
          "filter blur on the entire document"
        ],
        "a": 0,
        "e": "transform and opacity, after checking the actual rendering cost. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Creating accessible focus indicators for complex interfaces",
    "slug": "css-advanced-production-creating-accessible-focus-indicators-for-complex-interfaces",
    "summary": "A visible focus indicator is essential for people navigating with a keyboard, switch device or other non-pointer input.",
    "minutes": 16,
    "content": "## Why this matters\n\nA visible focus indicator is essential for people navigating with a keyboard, switch device or other non-pointer input. Removing the browser outline without a replacement makes controls difficult to locate. :focus-visible helps style focus when the browser determines that a visible indicator is appropriate, while preserving pointer behavior. The indicator needs sufficient contrast, thickness and separation from adjacent colors, and it must not be clipped by overflow containers.\n\n## Worked example\n\n```css\n:where(a, button, input, select, textarea, [tabindex]):focus-visible {\n  outline: 3px solid #176b43;\n  outline-offset: 3px;\n}\n.card-list { overflow: visible; }\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nAudit a dashboard with links, buttons, tabs and form fields using only the keyboard. Tab through every interactive element and record where focus disappears, is clipped or is hard to distinguish. Add a consistent focus-visible treatment and retest on both light and dark surfaces.\n\n## Debugging and production trade-offs\n\nDo not rely on color alone: an outline shape and offset make focus easier to see. Avoid using :focus-visible to hide focus on controls that need it. If a component uses custom keyboard interaction, ensure the focus order follows the visual and semantic order and that focus is not trapped unexpectedly.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What makes a focus indicator effective?\n\n- It is consistently visible, distinguishable and not clipped\n- It appears only after a mouse click\n- It uses the same color as the background\n- It is replaced with a subtle hover effect\n\n**Correct answer:** It is consistently visible, distinguishable and not clipped. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Creating accessible focus indicators for complex interfaces](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What makes a focus indicator effective?",
        "o": [
          "It is consistently visible, distinguishable and not clipped",
          "It appears only after a mouse click",
          "It uses the same color as the background",
          "It is replaced with a subtle hover effect"
        ],
        "a": 0,
        "e": "It is consistently visible, distinguishable and not clipped. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Supporting forced-colors mode and system contrast",
    "slug": "css-advanced-production-supporting-forced-colors-mode-and-system-contrast",
    "summary": "Some users enable a high-contrast or forced-colors environment that replaces author colors with a system palette.",
    "minutes": 17,
    "content": "## Why this matters\n\nSome users enable a high-contrast or forced-colors environment that replaces author colors with a system palette. This can improve legibility, but custom backgrounds, shadows and decorative borders may disappear or behave differently. Use system color keywords for essential boundaries and preserve meaning without depending on a specific brand color. Forced-colors adjustments should be targeted; do not turn off the browser's color adaptation globally.\n\n## Worked example\n\n```css\n.status { border: 1px solid currentColor; padding: .4rem .65rem; }\n@media (forced-colors: active) {\n  .status { border: 1px solid ButtonText; color: ButtonText; }\n  .brand-mark { forced-color-adjust: none; }\n}\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nInspect a status badge and a selected navigation item with forced-colors emulation enabled. Make sure selected, disabled and error states remain distinguishable through text, borders or symbols—not just background shades. Use forced-color-adjust only for a small graphic whose original colors are genuinely necessary.\n\n## Debugging and production trade-offs\n\nAvoid applying forced-color-adjust: none to whole pages or large components; that opts out of a user accessibility feature. Prefer currentColor and system colors for meaningful outlines. Check focus, hover and selected states separately because a design that survives in normal colors may lose its state cues in forced colors.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What is the safest general strategy for forced-colors mode?\n\n- Preserve meaning with system colors and clear non-color cues\n- Disable forced colors across the whole site\n- Keep all text as background images\n- Use only brand colors for status\n\n**Correct answer:** Preserve meaning with system colors and clear non-color cues. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Supporting forced-colors mode and system contrast](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What is the safest general strategy for forced-colors mode?",
        "o": [
          "Preserve meaning with system colors and clear non-color cues",
          "Disable forced colors across the whole site",
          "Keep all text as background images",
          "Use only brand colors for status"
        ],
        "a": 0,
        "e": "Preserve meaning with system colors and clear non-color cues. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Reducing layout shifts with intrinsic size and containment",
    "slug": "css-advanced-production-reducing-layout-shifts-with-intrinsic-size-and-containment",
    "summary": "Unexpected layout shifts make pages feel unstable and can cause users to lose their place.",
    "minutes": 18,
    "content": "## Why this matters\n\nUnexpected layout shifts make pages feel unstable and can cause users to lose their place. Reserve space for media using width and height attributes or aspect-ratio, avoid inserting content above what a person is reading, and understand how fonts affect line wrapping. CSS containment can limit some layout or paint work, but it changes layout behavior and should be applied only when the component's boundaries are understood. Stability is a product of HTML dimensions, CSS and loading strategy together.\n\n## Worked example\n\n```css\n.course-cover { aspect-ratio: 16 / 9; width: 100%; object-fit: cover; }\n.ad-slot { min-block-size: 15rem; }\n.widget { contain: layout paint; }\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nBuild a lesson page with a course image, a delayed announcement and an embedded progress widget. First measure the page with no reserved space, then add intrinsic dimensions and a stable slot. Use containment only on the self-contained widget and compare whether overflow or positioned descendants behave differently.\n\n## Debugging and production trade-offs\n\nContainment is not a universal performance switch. layout containment can establish containing-block behavior, and paint containment clips visual overflow. Do not apply it to a component whose shadows, menus or sticky descendants must escape. Use browser performance tools to find the actual source of shifts before adding broad containment rules.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What is the most reliable first step to prevent image-related layout shift?\n\n- Reserve the image's intrinsic dimensions or aspect ratio before it loads\n- Hide every image until the page finishes loading\n- Apply contain: strict to the body\n- Set all images to position: absolute\n\n**Correct answer:** Reserve the image's intrinsic dimensions or aspect ratio before it loads. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Reducing layout shifts with intrinsic size and containment](https://web.dev/articles/optimize-cls)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What is the most reliable first step to prevent image-related layout shift?",
        "o": [
          "Reserve the image's intrinsic dimensions or aspect ratio before it loads",
          "Hide every image until the page finishes loading",
          "Apply contain: strict to the body",
          "Set all images to position: absolute"
        ],
        "a": 0,
        "e": "Reserve the image's intrinsic dimensions or aspect ratio before it loads. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Loading web fonts without blocking the experience",
    "slug": "css-advanced-production-loading-web-fonts-without-blocking-the-experience",
    "summary": "Typography affects both brand expression and page geometry.",
    "minutes": 14,
    "content": "## Why this matters\n\nTypography affects both brand expression and page geometry. A web font that arrives late can change line breaks and move nearby content. Use a sensible fallback stack, load only the weights and subsets you need, and choose font-display behavior deliberately. Preload only a critical font that is genuinely needed early; excessive preloads compete with more important resources. Font metric overrides can reduce layout differences between fallback and final fonts, but they require measurement rather than guesswork.\n\n## Worked example\n\n```css\n@font-face {\n  font-family: 'Course Sans';\n  src: url('/fonts/course-sans.woff2') format('woff2');\n  font-weight: 400 700;\n  font-display: swap;\n}\nbody { font-family: 'Course Sans', system-ui, sans-serif; }\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nCreate a typography test page with headings, paragraphs, buttons and a long course title. Test with the font request throttled and blocked. Compare swap and fallback behavior, then choose a stack that remains readable and close in metrics. Record which font files and weights are actually used.\n\n## Debugging and production trade-offs\n\nDo not preload every font file or every weight. A preload that is unused wastes bandwidth and may compete with CSS, images or scripts. Ensure the font URL and CORS mode match the actual request. If using variable fonts, declare the supported weight range accurately and verify that the browser is not downloading duplicate files.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What is a good production font-loading strategy?\n\n- Use a resilient fallback, load only needed font files and choose font-display deliberately\n- Preload every font weight on every page\n- Hide text until the custom font arrives\n- Use a single decorative font for all scripts and languages\n\n**Correct answer:** Use a resilient fallback, load only needed font files and choose font-display deliberately. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Loading web fonts without blocking the experience](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What is a good production font-loading strategy?",
        "o": [
          "Use a resilient fallback, load only needed font files and choose font-display deliberately",
          "Preload every font weight on every page",
          "Hide text until the custom font arrives",
          "Use a single decorative font for all scripts and languages"
        ],
        "a": 0,
        "e": "Use a resilient fallback, load only needed font files and choose font-display deliberately. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Using image rendering and object positioning deliberately",
    "slug": "css-advanced-production-using-image-rendering-and-object-positioning-deliberately",
    "summary": "Images often need to fit a fixed component frame without distorting their intrinsic proportions.",
    "minutes": 15,
    "content": "## Why this matters\n\nImages often need to fit a fixed component frame without distorting their intrinsic proportions. object-fit controls how replaced content such as an image is fitted inside its box, while object-position controls which part remains visible when cropping occurs. The correct choice depends on the content: a decorative course thumbnail can use cover, while a diagram or screenshot often needs contain so labels are not cut off. Provide meaningful alternative text in HTML when the image conveys information.\n\n## Worked example\n\n```css\n.course-thumbnail {\n  inline-size: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n  object-position: 50% 35%;\n}\n.diagram-preview { object-fit: contain; background: #f3f5f1; }\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nPlace a portrait photo, a landscape photo and a code screenshot into identical cards. Use cover for the photographic thumbnails and contain for the screenshot. Adjust object-position to keep the subject's face or focal point visible, and verify that the image is still understandable at mobile width.\n\n## Debugging and production trade-offs\n\nDo not use object-fit as a substitute for choosing an appropriate source image. Cropping can remove meaningful information, especially text embedded in screenshots or diagrams. For responsive art direction, consider picture and source elements in HTML rather than relying on CSS cropping alone.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** When should object-fit: contain usually be preferred?\n\n- When the entire image, such as a diagram or screenshot, must remain visible\n- When a portrait must fill a wide card regardless of cropping\n- When the image should be stretched to fill the box\n- When image dimensions are unknown and distortion is acceptable\n\n**Correct answer:** When the entire image, such as a diagram or screenshot, must remain visible. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Using image rendering and object positioning deliberately](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "When should object-fit: contain usually be preferred?",
        "o": [
          "When the entire image, such as a diagram or screenshot, must remain visible",
          "When a portrait must fill a wide card regardless of cropping",
          "When the image should be stretched to fill the box",
          "When image dimensions are unknown and distortion is acceptable"
        ],
        "a": 0,
        "e": "When the entire image, such as a diagram or screenshot, must remain visible. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Applying scroll-driven animation as progressive enhancement",
    "slug": "css-advanced-production-applying-scroll-driven-animation-as-progressive-enhancement",
    "summary": "Scroll-driven animations connect an animation timeline to scrolling rather than elapsed time.",
    "minutes": 16,
    "content": "## Why this matters\n\nScroll-driven animations connect an animation timeline to scrolling rather than elapsed time. They can support subtle reading progress or reveal effects, but they are newer platform features and should be treated as enhancement. A page must communicate the same information without the animation, and users who prefer reduced motion should receive a calmer experience. Avoid tying essential controls or content visibility to a scroll timeline.\n\n## Worked example\n\n```css\n@supports (animation-timeline: scroll()) {\n  .reading-progress {\n    transform-origin: left;\n    animation: grow linear both;\n    animation-timeline: scroll(root);\n  }\n}\n@keyframes grow { to { transform: scaleX(1); } }\n@media (prefers-reduced-motion: reduce) { .reading-progress { animation: none; } }\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nAdd a thin reading-progress indicator to a long article. Keep a static accessible label or another non-animated indication of progress if the visual bar is unavailable. Test a browser without scroll-driven animation support and verify that the article remains complete and navigable.\n\n## Debugging and production trade-offs\n\nSupport for scroll-driven timelines is evolving, so confirm compatibility for your audience and avoid shipping it as the only implementation of a critical feature. Keep the animation lightweight and do not animate large areas of content on every scroll update. Respect reduced-motion preferences and test nested scrolling containers separately.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What is the right role for scroll-driven animation in production?\n\n- A progressive enhancement that does not carry essential information\n- The only way to reveal article content\n- A replacement for browser scrolling\n- A required animation on every page element\n\n**Correct answer:** A progressive enhancement that does not carry essential information. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Applying scroll-driven animation as progressive enhancement](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-timeline)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What is the right role for scroll-driven animation in production?",
        "o": [
          "A progressive enhancement that does not carry essential information",
          "The only way to reveal article content",
          "A replacement for browser scrolling",
          "A required animation on every page element"
        ],
        "a": 0,
        "e": "A progressive enhancement that does not carry essential information. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Preparing stylesheets for content security and safe delivery",
    "slug": "css-advanced-production-preparing-stylesheets-for-content-security-and-safe-delivery",
    "summary": "CSS delivery is part of application security and reliability.",
    "minutes": 17,
    "content": "## Why this matters\n\nCSS delivery is part of application security and reliability. A strict Content Security Policy can restrict where stylesheets and style attributes are allowed to come from. Inline style attributes and dynamically injected style blocks may be blocked unless the policy explicitly permits them with a nonce or hash. Prefer external stylesheets and predictable build output. Avoid treating CSP as a substitute for escaping untrusted HTML or validating application data.\n\n## Worked example\n\n```css\n/* app.css — delivered as a versioned same-origin asset */\n:root { --brand: #426b38; }\n.button { background: var(--brand); color: white; }\n/* HTML should link the stylesheet rather than constructing CSS from user input. */\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nInspect the app's stylesheet loading path and identify any inline style attributes or dynamically generated style blocks. In a local test environment, enable a restrictive style-src policy and watch the console for violations. Replace unnecessary inline styles with classes or approved nonce-based delivery where the architecture requires it.\n\n## Debugging and production trade-offs\n\nA policy that is too broad, such as allowing unsafe inline styles everywhere, weakens the protection it is meant to provide. Conversely, enabling a strict policy without inventorying existing styles can break legitimate UI. Roll out CSP with report-only monitoring first, fix violations, then enforce. Never build CSS selectors or declarations by concatenating untrusted user input.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What is a sensible way to introduce a stricter style policy?\n\n- Audit current style delivery, monitor report-only violations, then enforce a narrow policy\n- Allow every inline style permanently\n- Disable CSP because CSS is harmless\n- Insert user-provided strings directly into style blocks\n\n**Correct answer:** Audit current style delivery, monitor report-only violations, then enforce a narrow policy. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Preparing stylesheets for content security and safe delivery](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What is a sensible way to introduce a stricter style policy?",
        "o": [
          "Audit current style delivery, monitor report-only violations, then enforce a narrow policy",
          "Allow every inline style permanently",
          "Disable CSP because CSS is harmless",
          "Insert user-provided strings directly into style blocks"
        ],
        "a": 0,
        "e": "Audit current style delivery, monitor report-only violations, then enforce a narrow policy. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Auditing CSS bundle size and unused styles",
    "slug": "css-advanced-production-auditing-css-bundle-size-and-unused-styles",
    "summary": "A production stylesheet can accumulate rules from abandoned components, duplicated utilities and broad framework imports.",
    "minutes": 18,
    "content": "## Why this matters\n\nA production stylesheet can accumulate rules from abandoned components, duplicated utilities and broad framework imports. Large CSS files cost bandwidth and can increase style calculation work, but deleting rules based only on a static search can break dynamically rendered routes or state classes. Measure the delivered bundle, inspect coverage across representative user journeys, and remove duplication in small changes. Treat CSS optimization as a verification task, not a minification contest.\n\n## Worked example\n\n```css\n/* Prefer importing only the layers/components the app uses. */\n@import url('./tokens.css');\n@import url('./components/course-card.css');\n@import url('./components/progress.css');\n/* Build tooling should bundle and minify these imports for production. */\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nOpen the app's main routes and use devtools coverage to identify styles that appear unused. Repeat while opening menus, dialogs, validation errors and responsive navigation. Remove one confirmed-unused group, rebuild and retest those states. Record before/after compressed stylesheet sizes.\n\n## Debugging and production trade-offs\n\nCoverage is only as complete as the interactions you exercised. A class added after an API response or on a rarely visited route may appear unused. Avoid purging dynamically generated class names without an explicit safelist or build-time strategy. Compare compressed transfer size and real page behavior, not just raw source line count.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** Why is a single CSS coverage snapshot insufficient before deleting rules?\n\n- It may miss classes used by unvisited routes or interaction states\n- It always reports the exact compressed transfer size\n- It cannot inspect CSS selectors\n- It automatically tests every viewport and user journey\n\n**Correct answer:** It may miss classes used by unvisited routes or interaction states. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Auditing CSS bundle size and unused styles](https://web.dev/articles/fast#optimize-your-css)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "Why is a single CSS coverage snapshot insufficient before deleting rules?",
        "o": [
          "It may miss classes used by unvisited routes or interaction states",
          "It always reports the exact compressed transfer size",
          "It cannot inspect CSS selectors",
          "It automatically tests every viewport and user journey"
        ],
        "a": 0,
        "e": "It may miss classes used by unvisited routes or interaction states. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Testing CSS across browsers and real content",
    "slug": "css-advanced-production-testing-css-across-browsers-and-real-content",
    "summary": "CSS compatibility is not a yes-or-no property of a browser brand.",
    "minutes": 14,
    "content": "## Why this matters\n\nCSS compatibility is not a yes-or-no property of a browser brand. A feature may be supported but behave differently at an edge case, and a layout may fail because of content assumptions rather than missing syntax. Define a support matrix from your audience, test key workflows on representative engines and devices, and include long text, localization, zoom and keyboard use. Automated visual regression can detect unexpected changes, but it does not judge usability on its own.\n\n## Worked example\n\n```css\n/* A resilient baseline plus a narrowly scoped enhancement. */\n.results { display: flex; flex-wrap: wrap; gap: 1rem; }\n.results > * { flex: 1 1 16rem; min-inline-size: 0; }\n@supports (display: grid) {\n  .results { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); }\n}\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nChoose three important Trendril screens and create a test matrix: narrow phone, tablet, desktop, 200% zoom, long translated strings and keyboard-only navigation. Capture screenshots at fixed viewport sizes, then manually inspect focus, overflow and reading order. Fix the underlying layout assumption instead of adding a one-off browser hack.\n\n## Debugging and production trade-offs\n\nA screenshot diff can flag a change caused by font rendering, timing or dynamic content; investigate before accepting or rejecting it. Keep test data deterministic and include interaction states. Avoid user-agent sniffing where feature queries or a simpler baseline can solve the problem more robustly.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** What belongs in a useful CSS compatibility test plan?\n\n- Representative browsers, viewports, real content and interaction states\n- Only one desktop screenshot\n- Browser brand detection without feature testing\n- A test of the homepage before it finishes loading\n\n**Correct answer:** Representative browsers, viewports, real content and interaction states. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Testing CSS across browsers and real content](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_compatibility)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "What belongs in a useful CSS compatibility test plan?",
        "o": [
          "Representative browsers, viewports, real content and interaction states",
          "Only one desktop screenshot",
          "Browser brand detection without feature testing",
          "A test of the homepage before it finishes loading"
        ],
        "a": 0,
        "e": "Representative browsers, viewports, real content and interaction states. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  },
  {
    "title": "Shipping a production-ready CSS component",
    "slug": "css-advanced-production-shipping-a-production-ready-css-component",
    "summary": "A production-ready component is not simply a polished screenshot.",
    "minutes": 15,
    "content": "## Why this matters\n\nA production-ready component is not simply a polished screenshot. It has a defined contract: expected markup, supported variants, responsive behavior, interaction states, accessibility expectations and a clear fallback. It should tolerate content it did not author, including long titles, missing metadata and localization. Before shipping, verify focus visibility, reduced motion, contrast, overflow, browser support and the effect of the component on surrounding layout. Document only the decisions that another developer needs to use it safely.\n\n## Worked example\n\n```css\n.lesson-panel {\n  --panel-space: clamp(1rem, 2vw, 1.5rem);\n  display: grid;\n  gap: .75rem;\n  padding: var(--panel-space);\n  border: 1px solid #d8dfd5;\n  border-radius: 1rem;\n  min-inline-size: 0;\n}\n.lesson-panel :focus-visible { outline: 3px solid #176b43; outline-offset: 3px; }\n@media (prefers-reduced-motion: reduce) { .lesson-panel * { scroll-behavior: auto; } }\n```\n\nRead the declarations in order and predict the result before running the example. Identify the selector scope, the values that can be overridden, and any browser or user preference that changes the behavior. Adapt the sample to your own component rather than pasting it unchanged.\n\n## Practical studio\n\nChoose a component you built earlier in this course. Write its usage contract, then test default, featured, disabled and error states where relevant. Stress it with a very long title, missing image, 200% zoom, narrow viewport, dark scheme and keyboard navigation. Fix issues and add a short note explaining its intended variants and limits.\n\n## Debugging and production trade-offs\n\nDo not call a component production-ready because it works with one hard-coded example. Test content variation and the full state space that the component actually supports. Avoid adding variants that are not required; every public option becomes a maintenance commitment. If a state is represented visually, ensure it is also conveyed semantically where necessary.\n\nWhen testing, inspect computed styles and the accessibility tree as well as the visual result. Keep a short record of the browser, viewport, content and interaction state used. A production rule should solve a named problem without creating a hidden dependency elsewhere in the page.\n\n## Knowledge check\n\n**Question:** Which evidence best supports calling a component production-ready?\n\n- It passes realistic content, responsive, accessibility and state tests\n- It matches one screenshot on a developer laptop\n- It uses the newest CSS feature available\n- It has the shortest possible stylesheet\n\n**Correct answer:** It passes realistic content, responsive, accessibility and state tests. The best CSS decision is the one that meets the component's requirements and remains understandable, testable and usable under realistic conditions.\n\n## Further reading\n\n[MDN / web.dev reference: Shipping a production-ready CSS component](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility)\n\n## Key takeaways\n\n- Begin with a working baseline and add enhancements deliberately.\n- Test realistic content, responsive sizes and relevant interaction states.\n- Respect user preferences and accessibility requirements.\n- Measure browser behavior before optimizing or adding overrides.\n",
    "quiz": [
      {
        "q": "Which evidence best supports calling a component production-ready?",
        "o": [
          "It passes realistic content, responsive, accessibility and state tests",
          "It matches one screenshot on a developer laptop",
          "It uses the newest CSS feature available",
          "It has the shortest possible stylesheet"
        ],
        "a": 0,
        "e": "It passes realistic content, responsive, accessibility and state tests. The lesson explains the trade-offs and the checks needed to make this choice safely."
      }
    ]
  }
];
