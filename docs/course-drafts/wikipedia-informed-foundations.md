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
