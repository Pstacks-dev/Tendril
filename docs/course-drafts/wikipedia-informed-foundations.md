# Tendril beginner lesson drafts

These are independently authored learning materials informed by the imported Wikipedia reference articles. They are not copied course content. The imported source records and their revision/licence metadata are in `data/wikipedia-sources/`. Review the current source licence and attribution terms before redistributing source text. These drafts are not yet connected to production curriculum records.

---

# HTML foundations: build a meaningful page

**Level:** Beginner · **Estimated time:** 20 minutes

## Learning outcomes
Explain HTML's role, distinguish elements from attributes, and build a small semantic page with headings, paragraphs, links and lists.

## 1. HTML describes document structure
HTML (HyperText Markup Language) is the markup language browsers use to interpret the structure and meaning of web content. HTML describes content; CSS controls presentation; JavaScript adds behaviour.

A typical element has an opening tag, content and a closing tag:

```html
<p>Our school library opens at nine.</p>
```

Here, `p` is the element name. Some elements, such as `img` and `br`, are void elements: they do not wrap content or use a closing tag.

## 2. Attributes add information
Attributes appear in an element's start tag and provide extra information:

```html
<a href="/library">Library catalogue</a>
```

The `href` attribute supplies the link destination. The visible link text should explain the destination rather than saying only “click here”.

## 3. Build a meaningful structure
Use headings for sections, paragraphs for prose, and lists for related items. Choose elements for their meaning, not their default appearance.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Library opening hours</title>
</head>
<body>
  <header>
    <h1>School library</h1>
    <p>Information for students and staff.</p>
  </header>
  <main>
    <section aria-labelledby="hours-heading">
      <h2 id="hours-heading">Opening hours</h2>
      <ul>
        <li>Monday to Friday: 9:00–16:00</li>
        <li>Saturday: 10:00–13:00</li>
      </ul>
    </section>
    <p><a href="/catalogue">Browse the catalogue</a></p>
  </main>
</body>
</html>
```

The doctype triggers standards mode. `html` is the root element; `head` contains document information; `body` contains page content. The `lang` attribute identifies the document language. The viewport metadata helps mobile browsers use the device width.

## 4. Debugging checks
- A link does not navigate: inspect its `href` and verify the destination.
- The page has no clear outline: check whether heading levels reflect the section hierarchy.
- Characters display incorrectly: confirm UTF-8 is declared.
- The page appears tiny on a phone: check the viewport metadata.

## Practice
Create `club.html` for a school coding club. Include one `h1`, two `h2` headings, a paragraph under each section, an unordered list of three meeting topics, and one descriptive link.

**Acceptance criteria:** meaningful title, `lang`, UTF-8 declaration, viewport metadata, and headings chosen for structure rather than font size.

## Knowledge check
1. What is HTML primarily used for? A. Describing document structure B. Styling colours C. Storing database records D. Running server processes. **Answer: A.** HTML gives content structure and meaning.
2. In `<a href="/clubs">Coding clubs</a>`, what does `href` provide? A. Text colour B. Link destination C. Heading level D. Image size. **Answer: B.** `href` is the hyperlink destination.
3. Which element is best for ordinary prose? A. `p` B. `h1` C. `img` D. `br`. **Answer: A.** The paragraph element marks prose.

**Recap:** You can create a basic HTML document and use elements and attributes to give content a meaningful structure.

---

# CSS foundations: select and style page elements

**Level:** Beginner · **Estimated time:** 20 minutes

## Learning outcomes
Describe CSS's role, write a rule with a selector and declarations, connect a stylesheet to HTML, and diagnose a selector mismatch.

## 1. What CSS does
Cascading Style Sheets (CSS) describes how HTML documents are presented. A browser combines the document with applicable style rules to determine how elements look and are laid out.

A CSS rule has a selector and a declaration block:

```css
.notice {
  color: #17324d;
  background-color: #eaf3ff;
  padding: 1rem;
}
```

`.notice` is the selector. It matches elements whose class list includes `notice`. Each declaration has a property and a value: `color` is the property and `#17324d` is its value.

## 2. Connect CSS to HTML
Put the stylesheet link in the document's `head`:

```html
<head>
  <title>Club notice</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <p class="notice">The coding club meets on Thursday.</p>
</body>
```

Save the CSS rule in `styles.css` beside the HTML file. The path and spelling in `href` must match the real file location.

## 3. Common selectors
```css
p { line-height: 1.5; }       /* every paragraph */
.notice { padding: 1rem; }    /* class selector */
#announcement { border: 1px solid; } /* ID selector */
```

An element selector targets elements by name. A class selector starts with a period and can be reused. An ID selector starts with `#` and targets the element with that ID. Classes are usually the better choice for reusable styling patterns.

## 4. Why is a rule not appearing?
1. Is the stylesheet link present, and is its path correct?
2. Does the selector match? `.notice` does not match `class="message"`.
3. Is another applicable rule taking precedence because of the cascade, specificity or source order?
4. Check property spelling, punctuation and value syntax.

## Practice
Create three paragraphs: an introduction, an important announcement, and a closing note. Link an external stylesheet. Give only the announcement class `notice`, then style its text colour, background and padding. Add a general paragraph line-height rule.

**Acceptance criteria:** only the announcement gets the notice background; all three paragraphs get the line-height rule; CSS is in a separate file.

## Knowledge check
1. What does a CSS selector do? A. Chooses which elements a rule applies to B. Creates HTML files C. Sends a network request D. Stores database records. **Answer: A.** A selector identifies matching elements.
2. Which selector matches `class="notice"`? A. `#notice` B. `.notice` C. `notice()` D. `*notice`. **Answer: B.** Class selectors begin with a period.
3. Where does an external stylesheet link normally belong? A. In `head` B. In every paragraph C. After `</html>` D. In a CSS comment. **Answer: A.** The link is document metadata.

**Recap:** You can connect an external stylesheet and use element, class and ID selectors to target content.

---

# JavaScript foundations: make a page respond

**Level:** Beginner · **Estimated time:** 20 minutes

## Learning outcomes
Explain JavaScript's role in a web page, declare values with `const` and `let`, write a function, and respond to a button click.

## 1. What JavaScript adds
JavaScript is a programming language commonly used in browsers to make pages interactive. HTML describes content and structure; CSS controls presentation; JavaScript can respond to events, calculate values and update the page.

## 2. Store values
A variable gives a value a name:

```js
const clubName = "Code Club";
let memberCount = 12;
memberCount = memberCount + 1;
console.log(clubName, memberCount);
```

Use `const` when you will not reassign the variable. Use `let` when it needs a new value later. Here, `memberCount` changes from 12 to 13. `const` prevents reassignment of the binding; it does not make an object stored in a constant deeply immutable.

## 3. Write a function
```js
function welcomeMessage(name) {
  return `Welcome to the club, ${name}!`;
}
const message = welcomeMessage("Amina");
console.log(message);
```

The parameter `name` receives the value supplied when the function is called. `return` sends a result back to the caller. The template literal inserts the parameter into the string.

## 4. Respond to a browser event
HTML:

```html
<button id="welcome-button" type="button">Show welcome</button>
<p id="welcome-output">Your message will appear here.</p>
<script src="app.js" defer></script>
```

JavaScript in `app.js`:

```js
const button = document.querySelector("#welcome-button");
const output = document.querySelector("#welcome-output");

button.addEventListener("click", function () {
  output.textContent = welcomeMessage("Amina");
});

function welcomeMessage(name) {
  return `Welcome to the club, ${name}!`;
}
```

`querySelector` finds the first element matching a CSS selector. `addEventListener` registers a function to run on a click. `textContent` updates text without interpreting it as HTML. The `defer` attribute lets the browser parse the document before executing the external script.

## 5. Debugging checks
- If the button does nothing, check the script path and browser console.
- If `querySelector` returns `null`, confirm the selector matches an element and the script runs after the document is parsed.
- If the message does not update, verify the listener is attached to the right button and the callback changes the intended output element.

## Practice
Build a page with an “Add attendee” button and a paragraph showing the current count. Start at zero. Each click should increase the count by one and update the paragraph.

**Acceptance criteria:** count starts at zero, increases once per click, and displayed value always matches stored value. Use `const` for element references and `let` for the changing count.

## Knowledge check
1. Which declaration suits a count that will be reassigned? A. `let` B. `const` C. `return` D. `function`. **Answer: A.** A changing count needs a reassignable binding.
2. What does `addEventListener("click", callback)` do? A. Registers code to run on a click B. Changes the page title C. Creates a button D. Downloads a file. **Answer: A.** It registers a callback for the event.
3. What does `textContent` set? A. An element's text content B. The browser URL C. A CSS selector D. The server port. **Answer: A.** It reads or sets an element's text.

**Recap:** You can store and update values, write a function, and connect JavaScript to a browser event.


---

# React foundations: build reusable interactive interfaces

**Level:** Beginner · **Estimated time:** 25 minutes

**Prerequisites:** Basic HTML, CSS, JavaScript functions, arrays and arrow functions.

## Learning outcomes
By the end, you can explain what React is, create and nest function components, write JSX, pass information with props, and use state to update a component after a click.

## 1. What React is for
React is a JavaScript library for building user interfaces. Instead of writing one large page as a single block, you split the interface into small reusable pieces called **components**. A component might represent a navigation bar, course card, button or complete page.

A component is commonly a JavaScript function that returns JSX:

```jsx
function WelcomeMessage() {
  return <h1>Welcome to the coding club</h1>;
}
```

The function name starts with a capital letter. React uses that capitalized name to distinguish your component from built-in HTML elements such as `h1` and `button`.

## 2. JSX: markup inside JavaScript
JSX is a syntax extension that lets you describe UI with markup-like syntax inside JavaScript. It resembles HTML, but it follows a few rules:

- Return one parent element, or wrap siblings in a fragment (`<>...</>`).
- Close elements, including elements such as `img`.
- Use `className` instead of HTML's `class` attribute.
- Use curly braces to insert a JavaScript expression.

```jsx
function ClubCard() {
  const clubName = "Web Builders";
  const meetingDay = "Thursday";

  return (
    <article className="club-card">
      <h2>{clubName}</h2>
      <p>We meet every {meetingDay}.</p>
    </article>
  );
}
```

The curly braces tell JSX to evaluate JavaScript. `{clubName}` inserts the value of the variable; it is not displayed as the literal characters `clubName`.

## 3. Compose components
A component can render another component. This lets you build a larger interface from smaller pieces:

```jsx
function CourseCard() {
  return (
    <article>
      <h2>HTML foundations</h2>
      <p>Learn to structure a web page.</p>
    </article>
  );
}

export default function CoursesPage() {
  return (
    <main>
      <h1>Available courses</h1>
      <CourseCard />
      <CourseCard />
    </main>
  );
}
```

`CoursesPage` is the parent component. Each `CourseCard` is a child component. Reusing the same component avoids copying the same markup into multiple places.

## 4. Props: give components different data
Props are values a parent passes to a child component. They let one component display different information without rewriting its structure.

```jsx
function CourseCard({ title, level }) {
  return (
    <article className="course-card">
      <h2>{title}</h2>
      <p>Level: {level}</p>
    </article>
  );
}

export default function CoursesPage() {
  return (
    <main>
      <CourseCard title="HTML" level="Beginner" />
      <CourseCard title="CSS" level="Beginner" />
      <CourseCard title="JavaScript" level="Intermediate" />
    </main>
  );
}
```

The parent supplies `title` and `level`. The child receives them in its parameter object. Props are read-only inputs: a child should not change the props it receives.

## 5. State: remember information that changes
Props come from a parent. **State** is information a component remembers between renders. Use React's `useState` Hook when a value changes because of user interaction.

```jsx
import { useState } from "react";

function AttendanceCounter() {
  const [attendees, setAttendees] = useState(0);

  function addAttendee() {
    setAttendees(currentCount => currentCount + 1);
  }

  return (
    <section>
      <p>Attendees: {attendees}</p>
      <button type="button" onClick={addAttendee}>
        Add attendee
      </button>
    </section>
  );
}
```

Break down this line:

`const [attendees, setAttendees] = useState(0);`

- `useState(0)` creates state with an initial value of zero.
- `attendees` is the current value.
- `setAttendees` is the function used to request an update.
- When the state changes, React renders the component again so the displayed value can match the new state.

The updater function receives the previous value. This is a reliable pattern when the next value depends on the previous one. Do not change a state variable directly, such as `attendees = attendees + 1`; use its setter.

## 6. Render a list of data
A common React task is turning an array into repeated components. JavaScript's `map()` method is useful for this:

```jsx
const courses = [
  { id: 1, title: "HTML" },
  { id: 2, title: "CSS" },
  { id: 3, title: "JavaScript" }
];

function CourseList() {
  return (
    <ul>
      {courses.map(course => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}
```

The `map()` method creates one list item for each course. The `key` gives each sibling item a stable identity so React can track items when the list changes. Use a stable ID from the data when possible, rather than generating a new random key on every render.

## 7. Debugging checks
- **Component does not appear:** check that it is imported and rendered, and that its name starts with a capital letter.
- **JSX syntax error:** check that every tag is closed and sibling elements have one shared parent.
- **Value is missing:** check the prop name at both the parent and child.
- **Click does not update the screen:** check that the event handler is passed as a function and that it calls the state setter.
- **List warning about keys:** give each rendered sibling a stable, unique key from the data.

## Practice task
Build a small course catalogue with three course cards. Each card should receive its title and level through props. Add a separate enrolment counter component with a button that increases the count when clicked.

**Acceptance criteria:**
- The page is composed from at least two function components.
- Course titles and levels are passed through props.
- The list is rendered from an array using `map()`.
- Every list item has a stable key.
- The counter begins at zero and increases once per click using `useState`.
- No component directly mutates its props or state.

## Knowledge check
1. What is a React component commonly written as? A. A JavaScript function that returns UI B. A CSS selector C. A database table D. An HTML attribute. **Answer: A.** Function components return the UI React should render.
2. What are props used for? A. Passing data from a parent to a child B. Changing CSS files C. Connecting to a database automatically D. Replacing JavaScript functions. **Answer: A.** Props are component inputs supplied by a parent.
3. Which Hook is commonly used to remember a value that changes? A. `useState` B. `useImage` C. `useHTML` D. `useButton`. **Answer: A.** `useState` provides a state value and its setter.
4. Why should mapped list items have keys? A. To help React identify items between renders B. To change their colour C. To make every item clickable D. To sort the array automatically. **Answer: A.** Keys give sibling elements stable identities.

**Recap:** You can build a React interface from reusable components, describe UI with JSX, pass data with props, update information with state, and render arrays as keyed lists.

**Further reading:** React documentation — [Quick Start](https://react.dev/learn) and [Describing the UI](https://react.dev/learn/describing-the-ui).


# Tailwind CSS — Beginner Foundations

## Learning outcomes
Explain utility-first CSS, read common Tailwind classes, build a responsive component, apply interaction states, and debug missing styles.

## 1. What Tailwind CSS is
Tailwind CSS is a utility-first CSS framework. Instead of writing a new stylesheet class for every design decision, you compose small, single-purpose utility classes directly in HTML or component markup. For example, **p-4** adds padding, **bg-lime-100** sets a background, **rounded-lg** rounds corners, and **font-semibold** changes font weight.

Tailwind does not replace CSS. It gives you a consistent vocabulary for applying CSS properties. You still need to understand layout, spacing, typography, colour, and the box model.

~~~html
<article class="rounded-xl bg-white p-6 shadow-md">
  <h2 class="text-xl font-semibold text-slate-900">Web development</h2>
  <p class="mt-2 text-slate-600">Learn by building and testing small projects.</p>
</article>
~~~

## 2. Common utility groups
- **Spacing:** p-4, px-6, mt-3, gap-4.
- **Typography:** text-lg, font-semibold, leading-relaxed, text-center.
- **Colour:** bg-slate-900, text-white, border-slate-200.
- **Sizing:** w-full, max-w-xl, min-h-screen.
- **Effects:** rounded-xl, border, shadow-md.
- **Layout:** flex, grid, items-center, justify-between.

The number is a value from Tailwind's spacing or design scale; it is not automatically a number of pixels.

## 3. Set up Tailwind in Vite
Use the installation method that matches your build tool. The current Tailwind v4 Vite setup uses its Vite plugin:

~~~bash
npm install tailwindcss @tailwindcss/vite
~~~

In vite.config.js:

~~~js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
~~~

In your CSS entry file:

~~~css
@import "tailwindcss";
~~~

Start the project with its normal development command. Tailwind scans source files for class names and generates the CSS needed by those classes. The Play CDN is useful for experiments, but it is documented as development-only; do not use it as the production installation for a real application.

## 4. Flexbox and Grid
Tailwind utilities map to familiar CSS layout concepts:

~~~html
<div class="flex items-center justify-between gap-4">
  <span class="font-semibold">My courses</span>
  <button class="rounded-full bg-slate-900 px-4 py-2 text-white">View all</button>
</div>
~~~

**flex** enables Flexbox, **items-center** aligns items on the cross axis, **justify-between** distributes space between items, and **gap-4** adds space between children. For card layouts, combine **grid**, **grid-cols-1**, and responsive column utilities.

## 5. Responsive design
An unprefixed utility is the small-screen starting point. A breakpoint prefix applies an override at that breakpoint and above:

~~~html
<section class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  <!-- course cards -->
</section>
~~~

This starts with one column, changes to two at the medium breakpoint, and three at the large breakpoint. Build from the narrow layout first, then add wider-screen changes only when the content needs them.

## 6. Interaction states
State variants style an element during interaction:

~~~html
<button class="rounded-lg bg-slate-900 px-5 py-3 text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-50">
  Save changes
</button>
~~~

**hover:** applies while a pointer is over the button. **focus-visible:** helps keyboard users see which control is focused. **disabled:** styles a control that cannot currently be used. Keep focus indicators visible.

## 7. Arbitrary values and debugging
Tailwind supports bracket notation for values outside its standard scale, such as **w-[37rem]** or **bg-[#123456]**. Prefer built-in theme values when they are close enough.

Common problems:
- A class has no effect: check spelling and confirm the file is included in source detection.
- A class is assembled dynamically: Tailwind may not detect it. Use complete class strings or a mapping of complete class names.
- The layout breaks on mobile: check unprefixed utilities before breakpoint overrides.
- Items are not aligned: confirm Flexbox or Grid is enabled.
- Keyboard focus is hard to see: add a visible focus-visible treatment.

## Practice task
Create a responsive course-card grid with three cards. Each card needs a title, short description, and button. Show one card per row on small screens, two on medium screens, and three on wide screens. Add hover and keyboard-focus styles.

**Acceptance criteria:** use utility classes for spacing, typography, colour, borders, and shadows; use a mobile-first grid; keep buttons keyboard accessible; and avoid horizontal scrolling on narrow screens.

## Knowledge check
1. What does utility-first mean? A. Building a page from small single-purpose classes B. Writing all styles inline C. Removing CSS D. Using only JavaScript. **Answer: A.** Each utility applies a focused styling decision.
2. What does md:grid-cols-2 mean? A. Always show two columns B. Show two columns from the medium breakpoint upward C. Hide the grid D. Add two rows. **Answer: B.**
3. Which variant styles keyboard-visible focus? A. hover: B. focus-visible: C. disabled: D. dark:. **Answer: B.**
4. Why should complete class names be present in source files? A. Tailwind can detect and generate their CSS B. To make HTML valid C. To load images D. To create database records. **Answer: A.**

**Recap:** Tailwind CSS provides utility classes for styling. Combine them to create components, use responsive prefixes for layouts, add state variants for interaction, and use CSS knowledge to debug.

**Further reading:** [Tailwind CSS installation](https://tailwindcss.com/docs/installation/using-vite), [Utility classes](https://tailwindcss.com/docs/styling-with-utility-classes), and [Responsive design](https://tailwindcss.com/docs/responsive-design).
