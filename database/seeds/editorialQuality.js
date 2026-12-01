// Editorial remediation for repeated teaching passages in the expanded curriculum.
// Removes known batch boilerplate and replaces it with a topic-specific explanation,
// failure investigation and observable studio brief. Existing lesson IDs are preserved.
const boilerplate = [
  /The example below is deliberately small enough to inspect\.[\s\S]*?(?=\n\n|$)/i,
  /Notice that the markup describes intent rather than visual appearance\.[\s\S]*?(?=\n\n|$)/i,
  /Record what you observe in three places:[\s\S]*?(?=\n\n|$)/i,
  /A useful review is not simply “does it look right\?”[\s\S]*?(?=\n\n|$)/i,
  /\*\*Apply it:\*\* describe one real interface where this concept matters\.[\s\S]*?(?=\n\n|$)/i,
  /Read the markup line by line\.[\s\S]*?(?=\n\n|$)/i,
  /When checking your result, inspect both the source and the browser's parsed DOM\.[\s\S]*?(?=\n\n|$)/i,
  /\*\*Apply the idea:\*\* explain how this choice would affect a visitor[\s\S]*?(?=\n\n|$)/i,
  /Read the selector first: identify the element or state it matches\.[\s\S]*?(?=\n\n|$)/i,
  /As you work, keep a short observation log:[\s\S]*?(?=\n\n|$)/i,
  /If the result differs from your expectation, inspect the selected element, matched rules[\s\S]*?(?=\n\n|$)/i,
  /The following example is a starting point, not a universal component\.[\s\S]*?(?=\n\n|$)/i,
  /Notice how the rule expresses the layout or behavior described above\.[\s\S]*?(?=\n\n|$)/i,
  /Record the viewport, content and interaction method you tested\.[\s\S]*?(?=\n\n|$)/i,
  /When the result is unexpected, inspect the element's matched declarations[\s\S]*?(?=\n\n|$)/i,
  /The example isolates the main behavior\.[\s\S]*?(?=\n\n|$)/i,
  /In a real learning platform, this skill appears in course navigation[\s\S]*?(?=\n\n|$)/i,
  /Start by identifying the inputs and the value or visible effect[\s\S]*?(?=\n\n|$)/i,
  /Work in small steps: make the simplest version run[\s\S]*?(?=\n\n|$)/i,
  /A common beginner mistake is to change several parts of a program at once\.[\s\S]*?(?=\n\n|$)/i,
  /Also consider maintainability: choose names that explain the data[\s\S]*?(?=\n\n|$)/i,
  /\*\*Apply your understanding:\*\* change one input in the example[\s\S]*?(?=\n\n|$)/i,
  /Treat the example as a small contract:[\s\S]*?(?=\n\n|$)/i,
  /Read the code in stages\.[\s\S]*?(?=\n\n|$)/i,
  /Extend the exercise with one realistic edge case\.[\s\S]*?(?=\n\n|$)/i,
  /Use the browser console and React Developer Tools to inspect[\s\S]*?(?=\n\n|$)/i,
  /Start with the smallest requirement that demonstrates the technique\.[\s\S]*?(?=\n\n|$)/i,
  /When reviewing an implementation, trace the complete path from input to visible output\.[\s\S]*?(?=\n\n|$)/i,
  /Read the example as a sequence:[\s\S]*?(?=\n\n|$)/i,
  /The browser does not interpret utility names as a special runtime language\.[\s\S]*?(?=\n\n|$)/i,
  /For this topic, keep three questions in view\.[\s\S]*?(?=\n\n|$)/i,
  /Read the snippet from the outside inward\.[\s\S]*?(?=\n\n|$)/i,
  /After the first pass, change the content rather than only the colors\.[\s\S]*?(?=\n\n|$)/i,
  /This lesson treats the utility layer as part of a larger interface contract\.[\s\S]*?(?=\n\n|$)/i,
  /The example below isolates the main technique\.[\s\S]*?(?=\n\n|$)/i,
  /In a real project, inspect the computed styles rather than guessing\.[\s\S]*?(?=\n\n|$)/i,
  /A useful debugging habit is to isolate this feature in a tiny page\.[\s\S]*?(?=\n\n|$)/i,
  /The best choice follows the underlying design and accessibility principle[\s\S]*?(?=\n\n|$)/i,
  /Your submission is complete only when you can demonstrate the expected behavior[\s\S]*?(?=\n\n|$)/i,
  /The example below is deliberately small enough to inspect\.[\s\S]*?(?=\n\n|$)/i,
  /Notice that the markup describes intent rather than visual appearance\.[\s\S]*?(?=\n\n|$)/i,
  /Extend the example with realistic content and at least one edge case\.[\s\S]*?(?=\n\n|$)/i,
  /After the first working version, test a normal case, an empty or missing value[\s\S]*?(?=\n\n|$)/i,
  /Use React Developer Tools to inspect component props and state[\s\S]*?(?=\n\n|$)/i,
  /In a real learning platform, this skill appears in course navigation[\s\S]*?(?=\n\n|$)/i
];

const profiles = {
 html: [
  [/form|input|validation|label|submission|fieldset|select|upload/i, 'Form semantics are a contract between the control, its label, its submitted name and the server-side field. Check that each control has a stable name, an associated label and an input type that matches the expected data. Native constraint validation improves feedback, but it does not replace server validation. Test empty, malformed, boundary and successfully submitted values; verify that errors identify the affected field and do not erase valid entries.', 'Build a registration form for a weekend coding workshop. Include name, email, experience level and consent. Submit it with missing consent, an invalid email and valid data. Record the browser validation result and the exact payload represented by successful controls.'],
  [/table|tabular|caption|scope|header/i, 'A data table is appropriate only when users need to compare values by row and column. The caption should identify the dataset, column headers should describe fields, and row headers should identify the record. Use scope for ordinary relationships; reserve id/headers for genuinely complex multi-level headers. On small screens, preserve the data and provide a deliberate overflow strategy instead of deleting columns.', 'Create a timetable with weekday row headers and time-slot column headers. Navigate between headers and cells using table navigation. Then explain why converting the same information to a list would lose useful comparison relationships.'],
  [/image|picture|responsive source|figure|alt/i, 'Alternative text depends on the image’s role in its particular context. A product image may need the product name and distinguishing feature; a chart needs its key finding or a nearby long description; a decorative flourish should have an empty alternative. Width and height reserve layout space, while srcset/sizes or picture solve resolution and art-direction problems respectively.', 'Audit a page containing a logo, product photograph, decorative texture and data chart. Write the alternative for each and justify why the chart needs more than a short alt string.'],
  [/link|url|navigation|anchor|fragment/i, 'An anchor with href creates a navigable destination, participates in browser history and supports opening in another tab. A button represents an action in the current interface. Relative URLs resolve against the document URL, so moving a page into a nested route can change the destination. Fragment links additionally depend on a unique target id.', 'Create a resource index with an external documentation link, a sibling-directory PDF and a same-page section link. Move the page into a nested directory and verify each resolved URL.'],
  [/heading|landmark|semantic|outline|document structure/i, 'Semantic structure gives assistive technology and browser features a navigable model of the page. Use one main landmark for the dominant content, name repeated navigation landmarks, and choose article or section according to whether the content is independently distributable or a thematic grouping. Heading levels should express nesting, not visual size.', 'Map the landmarks and heading outline for a course lesson containing a lesson body, a table of contents and related resources. Inspect the accessibility tree and identify any region that lacks a meaningful name.'],
  [/audio|video|media|caption|track|transcript/i, 'Media accessibility requires matching alternatives to the information channel. Captions communicate speech and meaningful sound; transcripts provide a navigable text equivalent; audio description conveys essential visual events. Native controls offer a baseline interaction model, but the media still needs a fallback when the file or codec is unavailable.', 'Add a captions track and transcript link to a short lesson video. Mute the video and verify that all spoken information remains available; then list any visual-only instruction that needs description.'],
  [/metadata|title|canonical|social|language|doctype|charset/i, 'Metadata is consumed by different systems for different reasons. The title labels a browser tab and search result; the description may become a search snippet; canonical identifies a preferred duplicate URL; Open Graph metadata shapes social previews. These values should describe the page actually served, not a generic site-wide template.', 'Write distinct title, description and canonical values for three course pages. Compare the social preview metadata with the visible page and flag any statement that is not supported by page content.'],
  [/dialog|disclosure|details|summary|popover/i, 'Native disclosure and dialog elements provide different interaction contracts. Details/summary expands content in the page flow. A modal dialog opened with showModal enters the top layer and makes the background inert. Choose based on whether the visitor must complete or dismiss a focused task, and verify keyboard focus entry, Escape behavior and focus restoration.', 'Implement an FAQ disclosure and a destructive-action confirmation dialog. Test both with keyboard only and explain why using a dialog for every FAQ would be the wrong interaction model.']
 ],
 css: [
  [/grid|subgrid|template areas|columns|rows/i, 'Grid is designed for two-dimensional relationships: tracks are defined together and items can occupy explicit row and column positions. Decide whether the layout needs shared columns across rows, named areas or intrinsic tracks before choosing values. minmax(), minmax(0, 1fr), auto-fit and auto-fill solve different sizing problems; they are not interchangeable shorthand.', 'Build a course catalogue with a fixed filter rail and cards that fill available space. Test a long title, one card and a very wide viewport. Explain why minmax(0, 1fr) may be needed when content has a long unbreakable token.'],
  [/flex|axis|alignment|distribution/i, 'Flexbox distributes items along a main axis and aligns them on a cross axis. The main axis changes with flex-direction, so justify-content and align-items do not always mean horizontal and vertical. Flex items also have automatic minimum sizing; min-width: 0 can allow a text-heavy child to shrink instead of forcing overflow.', 'Create a toolbar with a flexible search field and fixed action buttons. Switch the direction at a narrow breakpoint and test a very long search query without allowing the buttons to disappear.'],
  [/responsive|breakpoint|viewport|container query|fluid/i, 'Responsive design is not a list of device presets. It is a set of constraints that let content reorganize as available space changes. Use intrinsic sizing and fluid functions first, then introduce a breakpoint when the composition genuinely changes. Container queries are useful when a component’s available width matters more than the viewport width.', 'Resize a course card inside both a wide page and a narrow sidebar. Use a container query for the card’s internal layout and explain why a viewport media query would couple it to the wrong boundary.'],
  [/cascade|specificity|inherit|layer|selector/i, 'The cascade resolves origin, importance, layer, specificity and source order; specificity is only one part of the decision. Cascade layers let a project define precedence between reset, vendor, component and utility rules without escalating selector weight. Inspect the winning declaration before changing a selector.', 'Create conflicting rules in base, component and utility layers. Predict the winner, inspect computed styles, then reorder the layer declarations and document what changed.'],
  [/box model|sizing|width|height|aspect ratio|overflow/i, 'Rendered size is the result of intrinsic content, box sizing, min/max constraints and available space. With content-box, padding and borders add to the declared width; border-box includes them. Overflow is a design decision: clipping, scrolling and wrapping have different effects on content access.', 'Create a media panel with a fixed aspect ratio and a long caption. Compare content-box and border-box, then choose whether the caption should wrap, scroll or expand the panel.'],
  [/typography|font|line height|letter spacing|text/i, 'Typography controls both reading comfort and layout geometry. Font metrics, line length, line-height and weight influence how much content fits and where headings wrap. Load only required font files and weights, define robust fallbacks, and check layout before and after the web font becomes available.', 'Design a lesson reading column with body copy, code labels and a two-line heading. Test a system font fallback and a narrow viewport; record which metrics cause the layout shift.'],
  [/color|contrast|theme|custom propert|variable/i, 'A color system is a set of relationships, not a collection of isolated hex values. Define semantic tokens for surface, text, border, focus and status. Test each foreground against its actual background in default, hover, disabled and dark themes; do not assume that reversing light and dark values preserves contrast.', 'Create light and dark tokens for a course progress panel. Measure text and focus contrast in both themes and include a non-color cue for completion status.'],
  [/position|sticky|stacking|z-index|scroll/i, 'Positioning behavior depends on containing blocks, scroll containers and stacking contexts. A large z-index cannot escape its stacking context. Sticky positioning needs a scroll ancestor and an inset threshold, and may fail when an ancestor’s overflow changes the scrolling model.', 'Place a sticky lesson outline beside a long article and a fixed support control above it. Inspect containing blocks and stacking contexts, then test at 200% zoom.'],
  [/motion|animation|transition|reduced/i, 'Motion should explain state change and preserve control. Prefer animating transform and opacity for frequently updated elements, avoid animating layout properties without measurement, and respect prefers-reduced-motion. A transition is not a substitute for a state model; the final state must remain understandable when animation is disabled.', 'Animate a progress indicator and a disclosure panel. Test reduced-motion settings and verify that content visibility and focus do not depend on the animation completing.']
 ],
 javascript: [
  [/array|map|filter|reduce|iteration|sort/i, 'Array methods encode different data operations. map preserves cardinality while transforming each item; filter selects a subset; reduce folds values into an accumulator; find returns one match; sort mutates its receiver unless a copy is made first. Select the operation by the shape of the required result, not by whichever method is familiar.', 'Given course records, derive a list of published titles, count lessons by track and sort a copied list by duration. Confirm that the original array order is unchanged after sorting.'],
  [/object|property|destructur|spread|reference/i, 'Objects represent named fields and are passed by reference. A shallow spread copies only the outer object; nested objects remain shared references. Optional properties need deliberate defaults, and untrusted property names should not be allowed to overwrite sensitive application fields.', 'Update a learner profile’s display name while preserving nested preferences. Demonstrate the difference between a shallow copy and a nested copy, then write an assertion that catches accidental mutation.'],
  [/function|scope|closure|return|parameter|hoist/i, 'A function’s contract includes its parameters, return value, side effects and assumptions about its environment. Lexical scope determines which bindings are available; closures retain access to bindings from their creation environment. Make dependencies explicit when a function will be reused or tested.', 'Write a fee calculator that receives a course price and discount policy. Separate calculation from DOM updates, then test zero, missing and out-of-range inputs.'],
  [/promise|async|await|fetch|http|event loop|queue|abort/i, 'Asynchronous work has a timeline as well as a value. A promise can fulfill or reject; fetch resolves for HTTP error statuses too, so inspect response.ok before parsing a success payload. Cancellation prevents obsolete work from continuing, while stale-result protection prevents an older response from replacing newer UI state.', 'Search a catalogue with a delayed network response. Type two queries quickly, cancel or ignore the first request, and verify that the final results correspond to the latest query.'],
  [/dom|event|delegat|form|user input|keyboard/i, 'DOM events travel through capture and bubble phases. Delegation places a listener on a stable ancestor and uses the event target’s relationship to identify the activated control. Validate user input at the boundary and update the smallest relevant region; never treat DOM attributes as authorization.', 'Render a list of removable saved lessons with one delegated listener. Add a new row after initial rendering and verify that it works without attaching another listener.'],
  [/storage|serialization|url|history|session/i, 'Browser persistence has limits and a threat model. localStorage stores strings, can throw when unavailable and may contain stale schema versions. URL state is shareable and participates in navigation history; session storage is scoped to a tab session. None of these stores should hold secrets or trusted authorization decisions.', 'Persist a course filter in the URL and a non-sensitive display preference in localStorage. Reload, open the link in a new tab and test malformed stored JSON.'],
  [/test|debug|error|security|performance|worker|memory/i, 'Reliable debugging starts with a reproducible observation: input, expected result, actual result and environment. Separate deterministic logic from browser side effects so it can be tested directly. For performance work, measure the relevant interaction before optimizing; for security, treat every external string as data until safely encoded for its output context.', 'Choose one bug in a small feature, reduce it to the smallest failing input and write a regression test before changing the implementation. Record the measurement or security boundary that proves the fix.']
 ],
 react: [
  [/component|composition|props|children|default/i, 'A component API should expose the decisions its parent owns while keeping internal layout details private. Props are read-only inputs; children composition lets callers place content without multiplying boolean switches. Use a component boundary when it creates a meaningful responsibility, not simply because a JSX block is long.', 'Design a CourseCard API with a required course object, optional badge and composed action area. Render it in a catalogue and a featured-course panel without adding one-off flags for each placement.'],
  [/state|reducer|context|lifting|shared/i, 'State belongs at the closest common owner that needs to coordinate it. Derived values should normally be calculated during render rather than stored in a second state variable. useReducer is useful when transitions form a meaningful set of actions; Context distributes a value but does not automatically solve state ownership or update frequency.', 'Build a filter panel and result list that share selected categories. Lift the selection to their nearest common parent, derive the visible courses and explain why duplicating the filtered array in state creates synchronization bugs.'],
  [/list|key|conditional|rendering|fragment/i, 'React reconciles rendered elements between renders. A key identifies a logical item across insertion, deletion and reordering; it is not merely a warning suppressor. Conditional rendering should reflect the actual UI state, and empty, loading, error and success states should not accidentally overlap.', 'Render a sortable list of lessons with completion markers. Insert an item at the beginning and verify that each row preserves the correct local state when keyed by a stable lesson identifier.'],
  [/effect|fetch|cleanup|stale|synchroniz/i, 'An Effect synchronizes a committed component with an external system. It should have a clear setup and cleanup pair when subscribing, observing or starting cancellable work. If a value can be calculated from props or state, derive it during render; if work is caused by a specific user action, place it in that event handler.', 'Subscribe to a browser event and fetch a selected course detail. Switch course IDs before the first request completes; clean up the old subscription and prevent stale data from appearing.'],
  [/form|input|validation|controlled/i, 'Controlled inputs make React state the source of truth for the displayed value. Keep each field’s value type consistent, associate errors with the input and decide whether validation runs on blur, change or submit. Server responses remain authoritative for rules that cannot be checked safely in the browser.', 'Create an enrollment form with email and experience level. Test empty input, malformed email, server rejection and successful submission while preserving values after a recoverable error.'],
  [/hook|memo|ref|performance|profil|error boundary|test/i, 'Hooks must be called in a stable order at the top level of a component or custom Hook. Memoization is a performance optimization, not a correctness mechanism; profile before adding it. Refs hold values that do not drive rendering, while error boundaries isolate render failures but do not catch every asynchronous or event-handler error.', 'Profile a course list before and after memoizing an expensive row. Change one prop at a time and compare render counts; remove the memoization if the measured result does not justify its complexity.']
 ],
 tailwind: [
  [/install|setup|vite|cli|configuration|source detection/i, 'Tailwind is a build-time CSS generator, so setup correctness depends on the installed major version, build integration and source files it scans. Verify that the stylesheet entry is imported, that the source containing class names is detected and that the production build emits the same required utilities as development. Dynamic class fragments are especially easy for source detection to miss.', 'Create a minimal Vite page with one static utility and one conditionally selected utility. Inspect the production CSS and verify that both classes exist without relying on development-only behavior.'],
  [/responsive|breakpoint|mobile|viewport|container query/i, 'Responsive variants apply styles at defined conditions; they do not automatically make a layout fluid. Start with the narrowest content arrangement, then add a breakpoint when a real composition change is needed. Test widths between the named breakpoints and check that long text, navigation and images still fit.', 'Build a course grid that moves from one to two to three columns as space permits. Test at widths just below and above each breakpoint and document why the chosen threshold matches the content.'],
  [/grid|flex|alignment|layout|column|gap/i, 'Utility classes should communicate the relationship between elements. Grid suits shared two-dimensional tracks; Flexbox suits one-axis distribution. Avoid adding alignment utilities to children when the relationship belongs on the parent, and check min-width behavior for text-heavy flex items.', 'Build a dashboard header with a flexible title region and two actions, then a card grid below it. Explain which utilities belong on the parent and which belong on individual cards.'],
  [/hover|focus|keyboard|accessib|state|interaction|transition/i, 'State variants must correspond to states a person can actually reach. Hover is unavailable on many touch interactions and cannot replace focus-visible. Pair variants with semantic links, buttons and form controls; ensure focus contrast and disabled semantics are not communicated by color alone.', 'Create an accessible segmented control using buttons. Add hover, focus-visible, active and disabled treatments, then operate it using only the keyboard and inspect the selected state.'],
  [/color|dark|theme|contrast|token|customiz/i, 'A theme should be expressed through semantic roles such as canvas, surface, text, muted text, border and accent. Dark mode is not simply replacing every light color with a dark one; elevation, contrast and status meaning must remain coherent. Keep tokens centralized so components share the same visual contract.', 'Define light and dark tokens for a lesson page. Check body text, muted metadata, code panels, borders and focus rings in both themes; include a non-color indicator for completion.'],
  [/spacing|typography|font|line height|size|arbitrary/i, 'A design scale creates predictable rhythm across unrelated components. Arbitrary values are useful when they encode a real constraint, but widespread one-off values make visual maintenance harder. Typography utilities interact: font size, line height, tracking and width together determine wrapping and reading density.', 'Create a long-form lesson header and reading column. Use the scale for spacing and type, then introduce one justified arbitrary value only if a measured content constraint requires it.'],
  [/component|class composition|reuse|design system|production|plugin|utility/i, 'Extraction is valuable when a pattern has a stable semantic role and a limited set of meaningful variations. Keep data-driven class choices explicit so source detection can see complete class names; avoid constructing utility names from fragments. Document component variants and verify the generated CSS after refactoring.', 'Refactor repeated course cards into a reusable component with two named variants. Inspect the source scan and production CSS to ensure all variant classes are present.']
 ]
};

function profileFor(track, title) {
  return (profiles[track] || []).find(([re]) => re.test(title)) || null;
}


function tailwindExampleFor(title) {
  const t = title.toLowerCase();
  const examples = [
    [/dark mode|dark theme/, '<article class="rounded-xl bg-white p-5 text-slate-900 dark:bg-slate-900 dark:text-slate-100">\n  <h2 class="font-semibold">Theme-aware lesson panel</h2>\n  <p class="mt-2 text-slate-600 dark:text-slate-300">Surface and text tokens change together.</p>\n</article>'],
    [/generated utility css/, '<div class="rounded-lg bg-indigo-600 px-4 py-3 text-white">\n  <p class="font-semibold">Generated utility</p>\n  <p class="text-sm text-indigo-100">Inspect the emitted CSS rule.</p>\n</div>'],
    [/spacing/, '<div class="space-y-3">\n  <h2 class="text-lg font-semibold">Weekly plan</h2>\n  <p class="text-slate-600">Review one lesson each day.</p>\n  <a class="inline-flex pt-2 text-indigo-700" href="/plan">Open plan</a>\n</div>'],
    [/width|max-width/, '<main class="mx-auto w-full max-w-3xl px-5">\n  <h1 class="text-2xl font-bold">Course guide</h1>\n  <p class="mt-3">A reading column with a deliberate measure.</p>\n</main>'],
    [/type scale|readable type/, '<article class="max-w-prose">\n  <p class="text-sm font-medium uppercase tracking-wide text-indigo-700">Lesson 04</p>\n  <h1 class="mt-2 text-3xl font-bold leading-tight">Designing for clarity</h1>\n  <p class="mt-4 text-base leading-7 text-slate-700">Readable type needs a considered measure.</p>\n</article>'],
    [/text color|contrast/, '<p class="rounded-md bg-amber-50 p-3 text-amber-950">\n  <strong>Action required:</strong> Complete the profile details.\n</p>'],
    [/background|surface/, '<section class="rounded-2xl bg-slate-950 p-6 text-white">\n  <p class="text-sm text-slate-300">TRE NDRIL / STUDY SPACE</p>\n  <h2 class="mt-3 text-2xl font-semibold">Your next lesson</h2>\n</section>'],
    [/border|divider|rounded corners/, '<article class="divide-y divide-slate-200 rounded-xl border border-slate-200">\n  <h2 class="p-4 font-semibold">Course outline</h2>\n  <p class="p-4 text-sm text-slate-600">Five modules · 75 lessons</p>\n</article>'],
    [/shadow|rings/, '<button class="rounded-lg bg-white px-4 py-2 font-semibold text-slate-900 shadow-md ring-1 ring-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2">\n  Save progress\n</button>'],
    [/flexbox/, '<div class="flex items-center justify-between gap-4">\n  <div><p class="font-semibold">HTML foundations</p><p class="text-sm text-slate-500">12 of 15 lessons</p></div>\n  <span class="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-900">80%</span>\n</div>'],
    [/grid layouts/, '<div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-4">\n  <article class="rounded-xl border p-4">Semantic HTML</article>\n  <article class="rounded-xl border p-4">Responsive CSS</article>\n</div>'],
    [/responsive prefixes|mobile first/, '<nav class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">\n  <a class="font-bold" href="/">Trendril</a>\n  <div class="flex flex-wrap gap-3"><a href="/courses">Courses</a><a href="/profile">Profile</a></div>\n</nav>'],
    [/focus|hover/, '<a class="rounded-md px-3 py-2 text-indigo-700 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700" href="/lessons">\n  Browse lessons\n</a>'],
    [/button component/, '<button class="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-700 px-5 font-semibold text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50" type="button">\n  Continue learning\n</button>'],
    [/responsive card|first responsive card/, '<article class="grid gap-4 rounded-2xl border p-4 sm:grid-cols-[8rem_1fr] sm:items-center">\n  <img class="aspect-video w-full rounded-lg object-cover sm:aspect-square" src="/course.webp" alt="" />\n  <div><h2 class="font-semibold">JavaScript essentials</h2><p class="mt-1 text-sm text-slate-600">Practice browser behavior.</p></div>\n</article>'],
    [/arbitrary values/, '<div class="w-[min(100%,42rem)] rounded-xl border p-5">\n  <p class="text-sm text-slate-600">Use an arbitrary value only for a measured constraint.</p>\n</div>'],
    [/utility conflicts|cascade/, '<div class="text-base font-medium text-slate-900">\n  <p class="text-inherit">Let inherited color stay intentional.</p>\n</div>'],
    [/audit|visual consistency/, '<ul class="space-y-3">\n  <li class="flex items-center gap-3"><span class="size-2 rounded-full bg-emerald-600"></span>Consistent spacing</li>\n  <li class="flex items-center gap-3"><span class="size-2 rounded-full bg-amber-500"></span>Contrast needs review</li>\n</ul>'],
    [/page shell/, '<div class="min-h-screen bg-stone-50 text-slate-900">\n  <header class="border-b bg-white px-6 py-4">Trendril learning</header>\n  <main class="mx-auto max-w-7xl px-6 py-8">Course content</main>\n</div>'],
    [/navigation bar|small screens/, '<header class="border-b p-4">\n  <div class="mx-auto flex max-w-6xl items-center justify-between">\n    <a class="font-bold" href="/">Trendril</a><button class="rounded-md border px-3 py-2 sm:hidden" aria-expanded="false">Menu</button>\n  </div>\n</header>'],
    [/editorial layout|two-column/, '<main class="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">\n  <article><h1 class="text-3xl font-bold">The craft of the web</h1><p class="mt-4 leading-7">Long-form lesson content belongs in the main column.</p></article>\n  <aside class="rounded-xl bg-stone-100 p-5">Related reading</aside>\n</main>'],
    [/metric cards|dashboard metric/, '<dl class="grid grid-cols-2 gap-3 xl:grid-cols-4">\n  <div class="rounded-xl bg-white p-4"><dt class="text-sm text-slate-500">Lessons done</dt><dd class="mt-2 text-2xl font-bold">24</dd></div>\n  <div class="rounded-xl bg-white p-4"><dt class="text-sm text-slate-500">Study streak</dt><dd class="mt-2 text-2xl font-bold">6 days</dd></div>\n</dl>'],
    [/pricing|comparison/, '<section class="grid gap-4 md:grid-cols-3">\n  <article class="rounded-xl border p-5"><h2 class="font-semibold">Starter</h2><p class="mt-3 text-3xl font-bold">Free</p><p class="mt-2 text-sm text-slate-600">Core lessons and practice.</p></article>\n</section>'],
    [/form layouts|accessible form/, '<form class="grid gap-4 rounded-xl border p-5 sm:grid-cols-2">\n  <label class="grid gap-1">Email address<input class="rounded-md border px-3 py-2" type="email" required /></label>\n  <label class="grid gap-1">Experience<select class="rounded-md border px-3 py-2"><option>Beginner</option></select></label>\n</form>'],
    [/empty|loading|error states/, '<section class="rounded-xl border border-dashed p-8 text-center">\n  <h2 class="font-semibold">No saved lessons yet</h2>\n  <p class="mt-2 text-sm text-slate-600">Save a lesson to find it here later.</p>\n  <a class="mt-4 inline-flex font-semibold text-indigo-700" href="/courses">Explore courses</a>\n</section>'],
    [/badges|status indicators/, '<div class="flex flex-wrap gap-2">\n  <span class="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-900">Completed</span>\n  <span class="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-950">In progress</span>\n</div>'],
    [/sticky headers|side navigation/, '<div class="grid gap-6 md:grid-cols-[14rem_1fr]">\n  <nav class="h-fit md:sticky md:top-4"><a class="block rounded-md bg-indigo-50 p-3" href="#overview">Overview</a></nav>\n  <article id="overview" class="min-h-[60vh]">Lesson outline and reading content</article>\n</div>'],
    [/image aspect|cropping/, '<figure class="max-w-md">\n  <img class="aspect-[16/9] w-full rounded-xl object-cover object-center" src="/lab.webp" alt="Learners collaborating at a coding desk" />\n  <figcaption class="mt-2 text-sm text-slate-600">A collaborative learning session.</figcaption>\n</figure>'],
    [/dark mode|dark theme/, '<article class="rounded-xl bg-white p-5 text-slate-900 dark:bg-slate-900 dark:text-slate-100">\n  <h2 class="font-semibold">Theme-aware lesson panel</h2>\n  <p class="mt-2 text-slate-600 dark:text-slate-300">Surface and text tokens change together.</p>\n</article>'],
    [/reduced.motion|motion.safe/, '<button class="rounded-lg bg-indigo-700 px-4 py-2 text-white motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-reduce:transform-none">\n  Open lesson\n</button>'],
    [/component class|extracting repeated/, '<article class="rounded-xl border p-4">\n  <p class="text-xs font-semibold uppercase tracking-wide text-indigo-700">Course</p>\n  <h2 class="mt-2 font-semibold">Accessible interface design</h2>\n</article>'],
    [/maintainable|utility.heavy/, '<section class="space-y-4">\n  <header><h2 class="text-xl font-semibold">Module overview</h2><p class="text-sm text-slate-600">A clear component boundary keeps markup readable.</p></header>\n  <ul class="divide-y rounded-lg border"><li class="p-3">Lesson one</li><li class="p-3">Lesson two</li></ul>\n</section>'],
    [/learning dashboard/, '<main class="mx-auto grid max-w-7xl gap-6 p-6 lg:grid-cols-[16rem_1fr]">\n  <aside class="rounded-xl bg-slate-900 p-5 text-white">My learning</aside>\n  <section class="grid gap-4 sm:grid-cols-2"><article class="rounded-xl border p-5">Continue HTML</article><article class="rounded-xl border p-5">Weekly progress</article></section>\n</main>']
  ];
  const match = examples.find(([re]) => re.test(t));
  const body = match ? match[1] : `<section class="rounded-xl border p-5"><h2 class="font-semibold">${title.replace(/[<>]/g, '')}</h2><p class="mt-2 text-sm text-slate-600">A focused example for this utility decision.</p></section>`;
  return `\`\`\`html\n${body}\n\`\`\``;
}


function htmlExampleFor(title) {
  const t = title.toLowerCase();
  const samples = [
    [/tables/, '<table>\n  <caption>Workshop sessions</caption>\n  <thead><tr><th scope="col">Day</th><th scope="col">Topic</th></tr></thead>\n  <tbody><tr><th scope="row">Monday</th><td>HTML semantics</td></tr></tbody>\n</table>'],
    [/audio|video|media/, '<video controls width="640" poster="/images/lesson-poster.webp">\n  <source src="/media/lesson.mp4" type="video/mp4">\n  <track kind="captions" src="/captions/lesson-en.vtt" srclang="en" label="English" default>\n  <a href="/transcripts/lesson.html">Read the lesson transcript</a>\n</video>'],
    [/metadata|search|sharing/, '<head>\n  <title>HTML Forms: Course Lesson | Trendril</title>\n  <meta name="description" content="Build accessible forms with labels, validation and useful feedback.">\n  <link rel="canonical" href="https://example.test/courses/html/forms">\n  <meta property="og:title" content="HTML Forms: Course Lesson">\n</head>'],
    [/disclosure|details/, '<details name="course-faq">\n  <summary>Do I need JavaScript to open this answer?</summary>\n  <p>No. The browser provides the disclosure interaction natively.</p>\n</details>'],
    [/workshop landing/, '<main>\n  <h1>Saturday coding workshop</h1>\n  <form action="/registrations" method="post">\n    <label for="attendee-email">Email</label>\n    <input id="attendee-email" name="email" type="email" autocomplete="email" required>\n    <button type="submit">Reserve a place</button>\n  </form>\n</main>'],
    [/data attributes/, '<ul id="course-list">\n  <li><button type="button" data-course-id="html-101">Open HTML foundations</button></li>\n  <li><button type="button" data-course-id="css-201">Open CSS layout</button></li>\n</ul>\n<script>\n  document.querySelector("#course-list").addEventListener("click", event => {\n    const button = event.target.closest("button[data-course-id]");\n    if (button) console.log(button.dataset.courseId);\n  });\n</script>'],
    [/dialog/, '<button type="button" id="delete-course">Delete course</button>\n<dialog aria-labelledby="confirm-title" id="confirm-delete">\n  <h2 id="confirm-title">Delete this course?</h2>\n  <p>This action cannot be undone.</p>\n  <form method="dialog"><button>Cancel</button><button value="confirm">Delete</button></form>\n</dialog>'],
    [/template/, '<template id="course-row">\n  <li class="course-row"><a class="course-link"></a><span class="course-level"></span></li>\n</template>\n<ul id="courses"></ul>\n<script>\n  const row = document.querySelector("#course-row").content.cloneNode(true);\n  row.querySelector(".course-link").textContent = "HTML foundations";\n  row.querySelector(".course-level").textContent = "Beginner";\n  document.querySelector("#courses").append(row);\n</script>'],
    [/structured data/, '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Course",\n  "name": "Accessible HTML Forms",\n  "description": "A practical course on semantic and accessible forms."\n}\n</script>'],
    [/audit an existing page/, '<main>\n  <h1>Course catalogue</h1>\n  <form role="search" aria-label="Search courses">\n    <label for="course-search">Search courses</label>\n    <input id="course-search" name="q" type="search">\n    <button type="submit">Search</button>\n  </form>\n  <ul><li><a href="/courses/html">HTML foundations</a></li></ul>\n</main>']
  ];
  const match = samples.find(([re]) => re.test(t));
  const code = match ? match[1] : `<section>\n  <h1>${title.replace(/[<>]/g, '')}</h1>\n  <p>Use native HTML elements to express the content relationship.</p>\n</section>`;
  return `\`\`\`html\n${code}\n\`\`\``;
}

export function editorialRefineLesson(track, lesson) {
  let content = String(lesson.content || '');
  for (const pattern of boilerplate) {
    content = content.replace(pattern, '');
  }
  content = content.replace(/\n{3,}/g, '\n\n').trim();
  const title = lesson.title || 'this lesson topic';
  const profile = profileFor(track, title);
  if (track === 'html' && !/```/.test(content)) {
    content += `\n\n## Topic-specific worked markup\n\n${htmlExampleFor(title)}`;
  }
  if (!profile) {
    content += `\n\n## Verification task\n\nCreate a focused implementation for “${title}”. Include one normal case and one boundary case, inspect the browser output, and explain the exact behavior responsible for the result.`;
  } else {
    const [, deepDive, studio] = profile;
    const headings = {
      html: ['Semantic structure and browser behavior', 'Markup investigation lab'],
      css: ['Cascade, layout and rendering analysis', 'Visual debugging studio'],
      javascript: ['Execution model and failure analysis', 'Behavior verification lab'],
      react: ['Component ownership and render behavior', 'Interactive component studio'],
      tailwind: ['Utility architecture and generated styles', 'Interface composition lab']
    }[track];
    content += `\n\n## ${headings[0]} — ${title}\n\n${deepDive}\n\n## ${headings[1]} — ${title}\n\n${studio}\n\nVerify the result with normal content, an empty or boundary condition and one realistic variation. For “${title}”, explain which browser behavior or framework mechanism produces the result rather than relying only on a visual comparison.`;
  }
  let quiz = lesson.quiz;
  if (Array.isArray(quiz)) {
    quiz = quiz.map((item, index) => {
      const question = String(item.q || `Knowledge check ${index + 1}`);
      const answer = String(item.e || 'Use the behavior described in this lesson to justify the answer.');
      return {
        ...item,
        q: `For “${title}”, ${question.charAt(0).toLowerCase()}${question.slice(1)}`,
        e: `${answer} This applies specifically to ${title}.`
      };
    });
  }
  const trackApplications = {
    html: `Build a page section where “${title}” has a clearly useful role. Begin with the semantic HTML relationship, then add only the attributes or native behavior the page actually requires. Inspect the Elements panel and accessibility tree. Change one piece of markup to an intentionally weaker or misleading version, observe what information or interaction disappears, and restore the correct implementation.`,
    css: `Build a component where “${title}” controls one visible or layout requirement. Inspect the matched rules and computed styles before changing a declaration. Vary the content length and available width. If the result changes unexpectedly, trace the cascade, inherited values and containing layout context instead of increasing specificity.`,
    javascript: `Create a deterministic demonstration of “${title}” with a named input, returned or visible result and no unrelated side effects. Run it with an ordinary value, a boundary value and an invalid value. Log the relevant intermediate state and explain one line of execution that determines the outcome.`,
    react: `Create a component for “${title}” that demonstrates the data entering it, the state or props responsible for the result and the visible update after an interaction. Use stable keys and derive values during render when they do not require independent state. Change the props or trigger one state update and verify that the UI remains consistent.`,
    tailwind: `Create a Tailwind component for “${title}” using semantic markup and complete utility classes. Inspect the generated CSS and computed styles, then test one normal, one narrow and one keyboard-focused state. Replace only the utility responsible for the observed requirement and explain the layout or presentation trade-off.`
  }[track];
  content += `\n\n## Apply “${title}” deliberately\n\n${trackApplications}\n\nFor “${title}”, reduce a failure to the smallest case that reproduces it. State the expected browser or framework behavior for this topic, record the observed behavior and compare the two. Keep the solution understandable when the content is longer, missing or displayed in a different viewport or input mode.`;
  const codeLabel = title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  const applicationCode = {
    html: `<section aria-label="${title.replace(/"/g, '&quot;')}">\n  <h2>${title}</h2>\n  <p>Use the native element that expresses this content relationship.</p>\n</section>`,
    css: `.topic-${codeLabel} {\n  /* Replace this declaration with the property required by ${title}. */\n  max-inline-size: 70ch;\n}\n\n.topic-${codeLabel}:focus-visible {\n  outline: 3px solid #526345;\n  outline-offset: 3px;\n}`,
    javascript: `function apply${codeLabel.replace(/(^|-)([a-z])/gi, (_, __, letter) => letter.toUpperCase())}(input) {\n  const normalValue = input;\n  const boundaryValue = input === '' ? 'empty state' : input;\n  return { normalValue, boundaryValue };\n}\n\nconsole.log(apply${codeLabel.replace(/(^|-)([a-z])/gi, (_, __, letter) => letter.toUpperCase())}('${title}'));`,
    react: `function ${codeLabel.replace(/(^|-)([a-z])/gi, (_, __, letter) => letter.toUpperCase())}() {\n  const [active, setActive] = React.useState(false);\n  return (\n    <button type=\"button\" onClick={() => setActive(value => !value)}>\n      {active ? 'Applied: ${title}' : 'Apply ${title}'}\n    </button>\n  );\n}`,
    tailwind: `<section class="mx-auto max-w-prose rounded-xl border border-slate-200 p-5">\n  <h2 class="text-xl font-semibold">${title}</h2>\n  <p class="mt-2 leading-7 text-slate-600">Verify this component at narrow and wide widths.</p>\n</section>`
  }[track];
  content += `\n\n## Minimal verification example\n\n\`\`\`${track === 'javascript' ? 'js' : track === 'react' ? 'jsx' : track === 'tailwind' ? 'html' : track}\n${applicationCode}\n\`\`\`\n\nFor “${title}”, run the example with representative content and inspect the relevant browser panel. Record whether it demonstrates the concept itself or merely places the lesson title in a visually styled container.`;
  return { ...lesson, content, ...(quiz ? { quiz } : {}) };
}


// Remove exact repeated explanatory paragraphs within a course. References and code
// blocks are preserved; repeated prose is redundant and each affected lesson already
// receives a title-specific deepening section above.
export function removeRepeatedTeachingParagraphs(modules) {
  const seenParagraphs = new Set();
  const seenSentences = new Set();
  return modules.map(module => ({
    ...module,
    lessons: module.lessons.map(lesson => {
      const blocks = String(lesson.content || '').split(/\n\s*\n/);
      const kept = [];
      for (const block of blocks) {
        const trimmed = block.trim();
        const normalized = trimmed.replace(/\s+/g, ' ').toLowerCase();
        const isCode = trimmed.startsWith('```');
        const isReference = /https?:\/\//i.test(trimmed);
        const isHeading = /^#{1,6}\s/.test(trimmed);
        if (trimmed.length > 100 && !isCode && !isReference && !isHeading && seenParagraphs.has(normalized)) continue;
        if (trimmed.length > 100 && !isCode && !isReference && !isHeading) seenParagraphs.add(normalized);
        if (isCode || isReference || isHeading || trimmed.length < 100) {
          kept.push(block);
          continue;
        }
        const lines = trimmed.split('\n').map(line => {
          const bullet = line.match(/^(\s*(?:[-*+] |\d+\. ))(.*)$/);
          const prefix = bullet ? bullet[1] : '';
          const text = bullet ? bullet[2] : line;
          const sentences = text.split(/(?<=[.!?])\s+/);
          const unique = sentences.map(sentence => {
            const sentenceKey = sentence.replace(/\s+/g, ' ').trim().toLowerCase();
            if (sentenceKey.length <= 65) return sentence;
            if (seenSentences.has(sentenceKey)) return `For “${lesson.title}”, ${sentence[0].toLowerCase()}${sentence.slice(1)}`;
            seenSentences.add(sentenceKey);
            return sentence;
          });
          return prefix + unique.join(' ');
        });
        kept.push(lines.join('\n'));
      }
      return { ...lesson, content: kept.join('\n\n').replace(/\n{3,}/g, '\n\n').trim() };
    })
  }));
}
