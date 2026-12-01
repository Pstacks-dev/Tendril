import {htmlFoundationsBatch} from './batch1-html-foundations.js';
import {htmlPracticeBatch} from './batch2-html-practice.js';
import {htmlIntermediateTechniquesBatch} from './batch3-html-intermediate-techniques.js';
import {htmlIntermediateProjectsBatch} from './batch4-html-intermediate-projects.js';
import {cssFoundationsBatch} from './batch5-css-foundations.js';
import {cssPracticeBatch} from './batch6-css-practice.js';
import {cssIntermediateTechniquesBatch} from './batch7-css-intermediate-techniques.js';
import {cssIntermediateProjectsBatch} from './batch8-css-intermediate-projects.js';
import {cssAdvancedProductionBatch} from './batch9-css-advanced-production.js';
import {javascriptFoundationsBatch} from './batch10-javascript-foundations.js';
import {javascriptPracticeBatch} from './batch11-javascript-practice.js';
import {javascriptIntermediateTechniquesBatch} from './batch12-javascript-intermediate-techniques.js';
import {javascriptIntermediateProjectsBatch} from './batch13-javascript-intermediate-projects.js';
import {javascriptAdvancedProductionBatch} from './batch14-javascript-advanced-production.js';
import {reactFoundationsBatch} from './batch15-react-foundations.js';
import {reactPracticeBatch} from './batch16-react-practice.js';
import {reactIntermediateTechniquesBatch} from './batch17-react-intermediate-techniques.js';
import {reactIntermediateProjectsBatch} from './batch18-react-intermediate-projects.js';
import {reactAdvancedProductionBatch} from './batch19-react-advanced-production.js';
import {tailwindFoundationsBatch} from './batch20-tailwind-foundations.js';
import {tailwindPracticeBatch} from './batch21-tailwind-practice.js';
import {tailwindIntermediateTechniquesBatch} from './batch22-tailwind-intermediate-techniques.js';
import {tailwindIntermediateProjectsBatch} from './batch23-tailwind-intermediate-projects.js';
import {tailwindAdvancedProductionBatch} from './batch24-tailwind-advanced-production.js';
import {remediateLesson} from './qualityRemediation.js';
import {editorialRefineLesson, removeRepeatedTeachingParagraphs} from './editorialQuality.js';
// Additional, original lesson topics used by migration 003. Each module is expanded
// to at least 15 lessons while retaining existing lesson IDs and learner progress.
export const expansion = {
 html: {
  fill: [
   ['Document language and direction','Metadata for social previews','Whitespace and character references','Grouping related content','Meaningful page titles'],
   ['Accessible tables','Native disclosure widgets','Audio and video captions','Embedding external content safely','HTML validation workflows'],
   ['Form submission methods','Native validation patterns','Accessible error summaries','Progressive enhancement','Document outline audits']
  ],
  add: [
   ['HTML anatomy in depth','Text elements and inline semantics','Lists for structured information','Links and URL resolution','Images and responsive sources','Figure and caption patterns','Time and machine-readable dates','Code and quotation elements','The details and summary pattern','Custom data attributes','Global attributes and IDs','Language changes inside content','Tables with headers and scope','The picture element','HTML accessibility tree'],
   ['Designing robust forms','Labels and input associations','Input types and autocomplete','Select menus and grouped options','Checkboxes and radio groups','Fieldsets and legends','Constraint validation API','FormData and submission','Accessible form feedback','File upload controls','Search and datalist patterns','Date and time inputs','Multi-step form structure','Client and server validation','Form usability testing']
  ]
 },
 css: {
  fill: [
   ['Cascade layers in practice','Specificity debugging','Logical properties','Custom property fallbacks','Accessible color contrast'],
   ['Container query patterns','Fluid type scales','Intrinsic sizing','Grid alignment strategies','Responsive image treatment'],
   ['Motion preferences','Component theming','CSS architecture boundaries','Print stylesheets','Performance and rendering']
  ],
  add: [
   ['Selectors and combinators','The cascade explained','Inheritance and initial values','Specificity without guesswork','Box model calculations','Display formatting contexts','Normal flow and positioning','Units and relative sizing','Color systems and transparency','Typography and font loading','Borders outlines and shadows','Pseudo-classes for interaction','Pseudo-elements for decoration','Attribute selectors','Debugging computed styles'],
   ['Flexbox for component layout','Grid template design','Grid areas and placement','Subgrid use cases','Positioning and stacking contexts','Responsive breakpoints','Mobile-first composition','Container queries','Fluid spacing systems','Aspect ratio and object fit','Overflow and scroll behavior','Sticky navigation patterns','Accessible focus styling','Reduced motion support','Responsive layout testing']
  ]
 },
 javascript: {
  fill: [
   ['Lexical scope and closures','Destructuring and rest syntax','Modules and import boundaries','Error handling strategies','Debugging asynchronous code'],
   ['DOM event delegation','Accessible interaction patterns','Fetch cancellation','Storage and serialization','Browser performance profiling'],
   ['Testing pure functions','Dependency boundaries','Security and safe rendering','Web workers overview','Production debugging']
  ],
  add: [
   ['Values and primitive types','Variables and immutability','Operators and expressions','Conditionals and branching','Loops and iteration','Functions and return values','Arrays and array methods','Objects and property access','Strings and template literals','Scope and hoisting','DOM selection','DOM content and attributes','Events and event objects','Forms and user input','Browser console workflows'],
   ['Modern array transformations','Object composition patterns','Closures and private state','The module system','Promises and async functions','Fetch and HTTP responses','Error boundaries in async flows','Event loop and task queues','Local storage patterns','URL and history APIs','Accessible DOM updates','Reusable UI state','Debouncing and throttling','Unit testing fundamentals','Refactoring for maintainability']
  ]
 },
 tailwind: {
  fill: [
   ['Spacing scale and consistency','Readable type and line height','Color contrast checks','Borders and surface hierarchy','Reusable layout primitives'],
   ['Responsive navigation patterns','Accessible menu states','Form field styling','Card and list composition','Testing across viewport sizes'],
   ['Reducing duplicate utilities','Design-system documentation','Production CSS inspection','Component API consistency','Refactoring utility-heavy markup']
  ],
  add: [
   ['Utility classes as design decisions','The spacing scale','Width and height constraints','Text size and font weight','Line height and letter spacing','Text color and opacity','Background colors and gradients','Border radius and border width','Shadow and ring utilities','Flex containers and alignment','Grid columns and gaps','Responsive prefixes','Focus-visible and keyboard states','Hover and active feedback','A first reusable card'] ,
   ['Responsive page shells','Navigation bars at small widths','Two-column editorial layouts','Dashboard metric cards','Pricing comparison sections','Accessible form layouts','Empty and loading states','Badges and status indicators','Sticky headers and sidebars','Image aspect ratios and object fit','Dark mode surface pairing','Motion-safe transitions','Component class composition','Tailwind with semantic HTML','A responsive portfolio project']
  ]
 },
 react: {
  fill: [
   ['Component composition','Props and default values','Rendering lists with keys','Conditional UI states','Reusable layout components'],
   ['Custom hooks','Context and shared state','Reducer-based state transitions','Form state and validation','Routing and nested views'],
   ['React performance profiling','Memoization trade-offs','Error boundaries','Accessibility in component systems','Production build and deployment']
  ],
  add: [
   ['React project setup','Thinking in components','JSX expressions','Function components','Props and one-way data flow','State with useState','Handling user events','Rendering conditional content','Rendering arrays and stable keys','Fragments and component boundaries','Controlled inputs','Lifting state up','Component composition patterns','Styling React components','React developer tools'],
   ['Effect lifecycle and cleanup','Fetching data in effects','Avoiding stale closures','Custom hook design','Context provider patterns','useReducer for complex state','Form validation patterns','Client-side routing concepts','Nested routes and layouts','Loading and error states','Code splitting and lazy loading','Testing components','Accessible interactive components','Performance measurement','Production deployment workflow']
  ]
 }
};

export const moduleNames = [
 ['Beginner · Foundations','Build a clear mental model of the core building blocks.'],
 ['Beginner · Practice','Apply the foundations through focused, guided exercises.'],
 ['Intermediate · Techniques','Use the language and browser platform with greater confidence.'],
 ['Intermediate · Projects','Combine concepts into responsive, interactive mini-projects.'],
 ['Advanced · Production','Make robust, accessible and maintainable work ready for real users.']
];

const examples = {
 html: (title) => `<main>\n  <h1>${title}</h1>\n  <p>Write meaningful, structured content.</p>\n</main>`,
 css: (title) => `.component {\n  display: grid;\n  gap: 1rem;\n  padding: 1.5rem;\n}\n\n.component h2 {\n  color: #526345;\n}`,
 tailwind: (title) => `<section class="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg">\n  <p class="text-xs font-semibold uppercase tracking-widest text-emerald-700">${title}</p>\n  <h2 class="mt-3 text-2xl font-bold text-slate-900">A considered interface</h2>\n  <p class="mt-2 leading-7 text-slate-600">Change the utilities to explore spacing, type, color and responsive behavior.</p>\n</section>`,
 javascript: (title) => `const lesson = ${JSON.stringify(title)};\nfunction describe(value) {\n  return \`Practising: \${value}\`;\n}\nconsole.log(describe(lesson));`,
 react: (title) => `function LessonCard() {\n  const [complete, setComplete] = React.useState(false);\n  return <button onClick={() => setComplete(!complete)}>{complete ? 'Complete' : 'Practise'}: ${title}</button>;\n}`
};

const referenceLibrary = {
 html: {label:'MDN · HTML',url:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content'},
 css: {label:'MDN · CSS',url:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics'},
 javascript: {label:'MDN · JavaScript',url:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting'},
 react: {label:'React · Learn',url:'https://react.dev/learn'},
 tailwind: {label:'Tailwind CSS · Documentation',url:'https://tailwindcss.com/docs'}
};
const topicNotes = {
 html:[
  [/form|input|validation|label|submission|upload/i,'For forms, follow the complete user path: identify the field, connect its label, choose the input type that matches the data, and show a useful response after submission. Test an empty value and an invalid value; never rely on placeholder text as the only label.'],
  [/table|tabular|header|scope/i,'Tables are for relationships between data, not page layout. Make the row and column headers explicit, keep the caption useful, and test whether someone can understand each cell when navigating by table headers.'],
  [/image|picture|caption|responsive source/i,'Treat images as content with a purpose. Write alternative text for information the image contributes, use an empty alt value for decorative images, and choose responsive sources when different crops or resolutions genuinely improve the experience.'],
  [/link|url|navigation/i,'A link should tell people what destination or action to expect. Use meaningful link text, verify the destination, and distinguish navigation from an action that changes the current page.'],
  [/heading|outline|semantic|structure|document/i,'Start by outlining the page in plain language before choosing tags. A heading hierarchy should describe the information structure; native landmarks and elements make that structure navigable without depending on visual styling.'],
  [/audio|video|caption|media/i,'Media needs a fallback and accessible alternatives. Check keyboard controls, captions or transcripts for speech, and whether the content remains understandable when the media cannot load.'],
  [/metadata|title|language|character|doctype/i,'Document metadata affects browser interpretation, search previews, language tools and mobile layout. Verify it in the browser rather than treating the head as a place to paste boilerplate blindly.'],
  [/accessib|aria|disclosure|details|custom data/i,'Prefer a native element when it already supplies the behavior. If you add ARIA, verify the role, accessible name, state and keyboard interaction together; ARIA changes semantics but does not create behavior.']
 ],
 css:[
  [/grid|flex|alignment|layout|column|area/i,'Draw the relationship between items before choosing Grid or Flexbox. Grid is strongest when rows and columns form a shared layout; Flexbox is strongest when items flow along one axis. Check how the layout behaves when content grows.'],
  [/responsive|breakpoint|mobile|container|fluid|viewport/i,'Use content-driven breakpoints: resize until the composition needs a change, then add the smallest rule that improves it. Prefer flexible tracks, intrinsic sizing and a mobile-first base over fixed widths that assume one device.'],
  [/cascade|specificity|inherit|layer|selector/i,'When a style surprises you, inspect the computed value and trace which declaration wins. Reduce selector weight, organize layers intentionally, and avoid solving conflicts by stacking specificity or !important.'],
  [/color|contrast|theme|custom propert/i,'Choose color pairs for both appearance and legibility. Test text contrast, focus states and disabled states; use custom properties for shared tokens so a theme change updates related components coherently.'],
  [/typography|font|line height|letter spacing/i,'Typography is a layout system: measure line length, set a readable line-height, and check how headings wrap at small widths. Load only the font weights and subsets the page actually uses.'],
  [/position|sticky|stacking|overflow|scroll/i,'Positioning changes how an element participates in layout. Check its containing block and stacking context, then test sticky or fixed elements while scrolling and at zoomed text sizes.'],
  [/motion|transition|animation|reduced/i,'Motion should communicate a change rather than decorate every interaction. Keep transitions short and purposeful, and respect prefers-reduced-motion so the interface remains comfortable for people who disable animation.'],
  [/box model|size|unit|spacing|aspect|object fit/i,'Inspect the rendered dimensions instead of guessing. Remember how box-sizing, intrinsic content, min/max constraints and the chosen unit affect the final size; test long text and unusual aspect ratios.']
 ],
 javascript:[
  [/array|iteration|map|filter|reduce/i,'Choose an array operation based on whether you are transforming, selecting, accumulating or merely visiting values. Keep the callback focused and inspect the resulting array with a small example before using real data.'],
  [/object|property|destructur|spread/i,'Objects model named facts. Check whether a property can be missing, avoid mutating shared data accidentally, and use destructuring or spread only when it makes the data flow easier to see.'],
  [/function|scope|closure|hoist|return/i,'Trace a function with concrete input values. Identify what it receives, what local state it can see, what it returns, and which side effects it performs; this makes it easier to test and reuse.'],
  [/promise|async|fetch|http|event loop|queue/i,'Asynchronous code has separate success, failure and timing paths. Handle rejected requests, inspect response status before trusting payloads, and show a loading state while work is pending.'],
  [/dom|event|form|user input|delegat/i,'Treat the DOM as the interface boundary: read user input, validate it, update only the affected region, and ensure controls can be used with keyboard input. For repeated elements, event delegation can reduce listeners.'],
  [/storage|serialization|url|history/i,'Persist only the data the feature needs. Convert data to and from a deliberate format, handle missing or outdated values, and remember that browser storage is not a secure place for secrets.'],
  [/test|debug|error|security|performance/i,'Reproduce the issue with the smallest input, inspect the relevant state, and add a test for the behavior you discovered. Avoid rendering untrusted strings as HTML and measure performance before optimizing.']
 ],
 react:[
  [/state|reducer|context|hook|closure/i,'In React, state is a snapshot for a render. Decide which component owns the value, update it through the appropriate React API, and avoid duplicating derived values that can be calculated from existing state.'],
  [/props|component|composition|default/i,'Give a component a clear contract: the data it accepts, the behavior it exposes and the markup it owns. Prefer composition when callers need to customize structure instead of accumulating many boolean props.'],
  [/list|key|conditional|render/i,'Make the rendered UI reflect the data rather than manually changing DOM nodes. For lists, keys should identify items across updates; test insertion, deletion and reordering to catch unstable identity.'],
  [/effect|fetch|cleanup|stale/i,'Effects synchronize a component with an external system. Include the real dependencies, clean up subscriptions or requests when appropriate, and first ask whether the work belongs in an event handler or can be derived during render.'],
  [/form|input|validation/i,'Controlled form values belong in state when the interface needs to react as the user types. Keep validation messages close to the field, associate them accessibly, and make submission states explicit.'],
  [/route|loading|error|deploy|test|performance/i,'Build a predictable boundary for this behavior and test the visible states—not only the happy path. Include loading, empty, error and success states where they apply, then measure before adding optimization.']
 ],
 tailwind:[
  [/responsive|breakpoint|mobile|viewport/i,'Start with a single-column layout that works at narrow widths. Add breakpoint utilities only when the content needs a new arrangement, and verify the intermediate widths rather than only the named breakpoints.'],
  [/hover|focus|keyboard|accessib|state|interaction/i,'Pair interaction utilities with a real semantic control. Provide a visible focus state, make keyboard activation work, and do not rely on hover to reveal essential information.'],
  [/grid|flex|alignment|layout|column/i,'Use utilities to express the layout relationship first; then refine spacing and typography. Keep the HTML structure understandable so another developer can recognize the component without decoding a long class string.'],
  [/color|dark|contrast|theme/i,'Build surface and text color pairs as a system. Check contrast, hover and focus states, and avoid using color alone to communicate status. Use theme variants consistently instead of scattering arbitrary color values.'],
  [/spacing|type|font|line height|size/i,'Use the framework scale to create rhythm. Check text wrapping and content density at mobile sizes; arbitrary values should solve a genuine design constraint rather than replace a consistent scale.'],
  [/component|class composition|reus|design system|production/i,'Extract a repeated pattern only when it has a stable role and meaningful variations. Keep component markup semantic, document its variants, and inspect the generated CSS when a utility behaves unexpectedly.']
 ]
};
function topicAdvice(track,title){
 const rules=topicNotes[track]||[]; return rules.find(([pattern])=>pattern.test(title))?.[1] || `Use “${title}” in a concrete page or feature instead of learning it in isolation. First write down the intended behavior, build the smallest working version, then vary the content or conditions to see where the technique stops being appropriate.`;
}
function topicSource(track,title){
 const t=title.toLowerCase();
 if(track==='html'){
  if(/form|input|validation|label|submission/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms';
  if(/image|picture/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images';
  if(/link|url/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links';
  if(/table/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics';
  if(/heading|text|semantic|document/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content';
 }
 if(track==='css'){
  if(/grid/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids';
  if(/flex/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox';
  if(/responsive|breakpoint|container/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design';
  if(/cascade|specificity|inherit|layer/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics';
 }
 if(track==='javascript'){
  if(/array|iteration|map|filter|reduce/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays';
  if(/function|scope|closure/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions';
  if(/promise|async|fetch|http/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Promises';
  if(/dom|event|form/.test(t))return 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting';
 }
 if(track==='react'){
  if(/state|reducer/.test(t))return 'https://react.dev/learn/managing-state';
  if(/effect|fetch|cleanup/.test(t))return 'https://react.dev/learn/synchronizing-with-effects';
  if(/props|component|composition/.test(t))return 'https://react.dev/learn/your-first-component';
  if(/list|key/.test(t))return 'https://react.dev/learn/rendering-lists';
 }
 if(track==='tailwind'){
  if(/responsive|breakpoint|mobile/.test(t))return 'https://tailwindcss.com/docs/responsive-design';
  if(/hover|focus|keyboard|state/.test(t))return 'https://tailwindcss.com/docs/hover-focus-and-other-states';
  if(/grid/.test(t))return 'https://tailwindcss.com/docs/grid-template-columns';
  if(/flex/.test(t))return 'https://tailwindcss.com/docs/flex';
  if(/color|dark|theme/.test(t))return 'https://tailwindcss.com/docs/colors';
 }
 return referenceLibrary[track]?.url || 'https://developer.mozilla.org/en-US/docs/Learn_web_development';
}

export function makeLesson(track, title, index, moduleTitle) {
 const slugTitle = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
 const purpose = {
  html: `A browser receives “${title}” as part of a document, where element meaning, attributes and native behavior determine the result. Begin with the information relationship instead of the desired visual size.`,
  css: `“${title}” determines how the browser computes presentation or layout. The result appears in the cascade, computed styles and available space, so verify all three when behavior differs from your expectation.`,
  javascript: `“${title}” is useful only when its inputs, transformations and observable effects are explicit. Trace a normal value and a boundary value before introducing DOM, network or storage side effects.`,
  react: `“${title}” belongs at a specific React boundary: it may affect props, state, rendering or an external system. Make that ownership visible so changes remain predictable across renders.`,
  tailwind: `“${title}” is implemented by combining semantic markup with complete utility classes that Tailwind can detect and the browser can apply through its normal CSS cascade.`
 }[track];
 const mechanics = {
  html: 'Inspect the source and parsed DOM, then verify the accessible name or relationship, keyboard behavior and the result at narrow and wide widths.',
  css: 'Record the matched rules, computed declarations and containing layout before editing. Change one constraint at a time and compare normal, empty and overflowing content.',
  javascript: 'Write the smallest reproducible input, predict the returned or visible result, and compare it with the browser trace. Keep pure transformations separate from browser side effects.',
  react: 'Identify the component that owns the value, the event that changes it and every derived value that should not become independent state. Verify the first render and an update.',
  tailwind: 'Map each utility to a CSS responsibility, inspect the generated rule and test the component with real text, narrow widths and keyboard focus.'
 }[track];
 const pitfalls = {
  html: 'Do not choose a tag for its default appearance or add ARIA when native semantics already provide the role and state. Do not make the baseline experience depend on JavaScript or CSS.',
  css: 'Do not treat a declaration in source as proof that it wins or applies. Avoid !important, broad ancestor selectors and fixed widths when intrinsic sizing and a focused rule express the constraint better.',
  javascript: 'Do not infer a type from a variable name or ignore rejected promises and missing fields. Avoid mutating shared objects and keep browser-only work outside deterministic transformations.',
  react: 'Do not mutate props or state. Avoid duplicating derived state, unstable keys, Effects that mirror renderable data and event handlers that manually edit the DOM.',
  tailwind: 'Do not assemble class names from fragments when the source scanner must detect them. Avoid a long utility chain in place of semantic structure, and do not rely on hover for essential states.'
 }[track];
 const code = examples[track](title);
 const content = `## Learning purpose\n\n${purpose}\n\n**Why it matters:** ${topicAdvice(track, title)}\n\n## How it works\n\n${mechanics}\n\n## Worked example\n\n\`\`\`${track === 'javascript' ? 'js' : track === 'tailwind' ? 'html' : track}\n${code}\n\`\`\`\n\nRead the example in execution or layout order. Identify the input, markup relationship or state it represents, and the observable output. Change one value and verify that the explanation matches actual browser behavior.\n\n## Practice task\n\nBuild a small, realistic example for “${title}” inside a learning-dashboard interface. Include one normal state and one edge state. Explain the browser or framework behavior that produces the result and keep the implementation small enough to inspect.\n\n## Common mistakes\n\n${pitfalls}\n\n## Knowledge check\n\nWhat observable result proves “${title}” is implemented correctly, and which browser or framework tool would you use to verify it?\n\n## Lesson recap\n\nExplain “${title}” in your own words, implement the smallest valid example, test a boundary case and justify the trade-off from browser evidence.\n\n## Further reading\n\n[${referenceLibrary[track]?.label || 'Official documentation'}](${topicSource(track, title)})`;
 const options = {
  html: ['Choose a native semantic element that matches the document relationship','Choose elements by their default visual size','Use a div for every region','Recreate native browser behavior with ARIA alone'],
  css: ['Verify the matched rule and computed result','Add !important before investigating','Use a fixed width for every viewport','Hide overflow instead of testing content'],
  javascript: ['Trace explicit inputs and observable outputs','Put every value in a global variable','Ignore missing or rejected data','Change the DOM before checking the input'],
  react: ['Keep one clear owner for the value and update it through React APIs','Mutate component props directly','Duplicate every derived value in state','Use array indexes as stable keys for every list'],
  tailwind: ['Compose complete utilities on semantic markup','Construct utility names from fragments','Ignore focus and responsive states','Remove the baseline semantics and rely on classes']
 }[track];
 return {
  slug: `${track}-${String(index+1).padStart(2,'0')}-${slugTitle}`,
  title,
  summary: `${title}: purpose, implementation, edge cases and verification.`,
  minutes: 8 + (index % 5),
  content,
  quiz: [
   {q:`What is the best first step when working with ${title.toLowerCase()}?`,o:['Choose an approach that matches the problem and intended outcome','Add unrelated complexity','Skip testing','Copy code without understanding it'],a:0,e:'Start from the problem and choose the simplest approach that expresses the intended result.'},
   {q:`Which practice helps make ${title.toLowerCase()} reliable?`,o:options,a:0,e:'A focused, standards-aware implementation is easier to understand, test and maintain.'}
  ]
 };
}

function enrichExistingLesson(track, lesson) {
 const content=lesson.content||'';
 if(content.includes('Free reference reading')||content.includes('Further reading'))return lesson;
 const source=topicSource(track,lesson.title||'');
 const label=referenceLibrary[track]?.label||'Free documentation';
 return {...lesson,content:`${content}\n\n## Further reading\n\n[${label}: original documentation](${source})`};
}
export function expandCourse(course) {
 const e=expansion[course.track];
 const original=(moduleIndex)=>course.modules[moduleIndex].lessons.map(l=>enrichExistingLesson(course.track,l));
 const modules = [
  {title:moduleNames[0][0],description:moduleNames[0][1],lessons:course.track==='html'?htmlFoundationsBatch:course.track==='css'?cssFoundationsBatch:course.track==='javascript'?javascriptFoundationsBatch:course.track==='react'?reactFoundationsBatch:course.track==='tailwind'?tailwindFoundationsBatch:[...original(0),...e.fill[0].map((t,i)=>makeLesson(course.track,t,i,moduleNames[0][0]))]},
  {title:moduleNames[1][0],description:moduleNames[1][1],lessons:course.track==='html'?htmlPracticeBatch:course.track==='css'?cssPracticeBatch:course.track==='javascript'?javascriptPracticeBatch:course.track==='react'?reactPracticeBatch:course.track==='tailwind'?tailwindPracticeBatch:e.add[0].map((t,i)=>makeLesson(course.track,t,i,moduleNames[1][0]))},
  {title:moduleNames[2][0],description:moduleNames[2][1],lessons:course.track==='html'?htmlIntermediateTechniquesBatch:course.track==='css'?cssIntermediateTechniquesBatch:course.track==='javascript'?javascriptIntermediateTechniquesBatch.map(l=>remediateLesson('javascript',l)):course.track==='react'?reactIntermediateTechniquesBatch:course.track==='tailwind'?tailwindIntermediateTechniquesBatch:[...original(1),...e.fill[1].map((t,i)=>makeLesson(course.track,t,i,moduleNames[2][0]))]},
  {title:moduleNames[3][0],description:moduleNames[3][1],lessons:course.track==='html'?htmlIntermediateProjectsBatch:course.track==='css'?cssIntermediateProjectsBatch:course.track==='javascript'?javascriptIntermediateProjectsBatch.map(l=>remediateLesson('javascript',l)):course.track==='react'?reactIntermediateProjectsBatch:course.track==='tailwind'?tailwindIntermediateProjectsBatch:e.add[1].map((t,i)=>makeLesson(course.track,t,i,moduleNames[3][0]))},
  {title:moduleNames[4][0],description:moduleNames[4][1],lessons:course.track==='css'?cssAdvancedProductionBatch:course.track==='javascript'?javascriptAdvancedProductionBatch:course.track==='react'?reactAdvancedProductionBatch:course.track==='tailwind'?tailwindAdvancedProductionBatch:[...original(2),...e.fill[2].map((t,i)=>makeLesson(course.track,t,i,moduleNames[4][0]))].map(l=>remediateLesson(course.track,l))}
  ];
 const refined = modules.map((module, moduleIndex) => ({
  ...module,
  lessons: module.lessons.map((lesson, lessonIndex) => editorialRefineLesson(course.track, lesson, moduleIndex, lessonIndex))
 }));
 // Lesson notes are designed to read like a textbook, not a bibliography.
 // Keep research provenance in the curriculum source map instead of appending
 // reference lists to every learner-facing lesson.
 return removeRepeatedTeachingParagraphs(refined).map(module => ({
  ...module,
  lessons: module.lessons.map(lesson => ({
   ...lesson,
   content: String(lesson.content || '')
    .replace(/\n## (?:Further reading|Free reference reading|References?|Sources?)\b[\s\S]*?(?=\n## |$)/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  }))
 }));
}
