// Individually authored HTML curriculum batch. 15 distinct lessons.
export const htmlIntermediateProjectsBatch = [
  {
    "title": "Template elements for reusable fragments",
    "slug": "html-intermediate-template-elements-for-reusable-fragments",
    "summary": "Store inert markup in template and clone it when creating repeated interface items.",
    "minutes": 13,
    "content": "## Why this matters\n\nA template element contains markup that is not rendered as part of the page until code clones its content. Its DocumentFragment can be populated and inserted into the DOM. This is useful for repeated cards or list items when the content is generated from data. The template is a markup pattern, not a component system by itself: JavaScript must still fill values safely and define event behavior.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<template id=\"course-card\">\n  <article class=\"course-card\"><h2></h2><p></p></article>\n</template>\n<script>\n  const fragment = document.querySelector('#course-card').content.cloneNode(true);\n  fragment.querySelector('h2').textContent = 'HTML essentials';\n  fragment.querySelector('p').textContent = 'Build accessible page structure.';\n  document.querySelector('#courses').append(fragment);\n</script>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nRender three course cards from an array by cloning one template. Use textContent for user-provided values and verify each card has a unique heading.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not insert untrusted strings with innerHTML. A template does not sanitize content or automatically bind application state.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What does template.content provide?\n\n- A DocumentFragment containing the template's inert contents\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** A DocumentFragment containing the template's inert contents. Clone the fragment to create rendered instances.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Template elements for reusable fragments](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)\n\n## Lesson recap\n\nYou have explored template elements for reusable fragments by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What does template.content provide?",
        "o": [
          "A DocumentFragment containing the template's inert contents",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Clone the fragment to create rendered instances."
      }
    ]
  },
  {
    "title": "Custom elements and web component markup",
    "slug": "html-intermediate-custom-elements-and-web-component-markup",
    "summary": "Recognize custom element naming rules and how HTML integrates with component APIs.",
    "minutes": 14,
    "content": "## Why this matters\n\nCustom elements extend HTML with author-defined tags. Names must include a hyphen, such as course-card, to avoid collisions with future standard elements. The browser can parse a custom tag before its definition is registered; when customElements.define() runs, matching elements are upgraded. HTML provides the declarative host element, while JavaScript defines behavior and optional shadow DOM encapsulation.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<course-card course=\"html\" level=\"beginner\"></course-card>\n<script>\n  class CourseCard extends HTMLElement {\n    connectedCallback() {\n      this.textContent = `Course: ${this.getAttribute('course')}`;\n    }\n  }\n  customElements.define('course-card', CourseCard);\n</script>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a reading-list custom element with a required hyphenated name. Add an attribute for the item title and test what happens when the element appears before its class is registered.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not choose a name that matches a native element. Keep custom-element attributes documented and avoid surprising side effects during connection.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What naming rule applies to autonomous custom elements?\n\n- Their names must contain a hyphen\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** Their names must contain a hyphen. The hyphen distinguishes custom names from standard HTML elements.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Custom elements and web component markup](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements)\n\n## Lesson recap\n\nYou have explored custom elements and web component markup by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What naming rule applies to autonomous custom elements?",
        "o": [
          "Their names must contain a hyphen",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The hyphen distinguishes custom names from standard HTML elements."
      }
    ]
  },
  {
    "title": "Microdata and structured metadata trade-offs",
    "slug": "html-intermediate-microdata-and-structured-metadata-trade-offs",
    "summary": "Understand how semantic markup can expose structured facts to crawlers and other consumers.",
    "minutes": 15,
    "content": "## Why this matters\n\nStructured data adds machine-readable relationships to page content. HTML microdata uses itemscope, itemtype and itemprop to describe an item and its properties. JSON-LD is often easier to maintain separately from visible markup, while microdata keeps annotations close to the content. Neither format guarantees a rich search result. The structured facts must accurately match visible page content and the vocabulary being described.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<article itemscope itemtype=\"https://schema.org/Course\">\n  <h1 itemprop=\"name\">Accessible HTML</h1>\n  <p itemprop=\"description\">Learn to structure useful web documents.</p>\n</article>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nAnnotate a course page with a small set of accurate properties. Compare the markup with an equivalent JSON-LD representation and decide which is easier for your team to maintain.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not add invented ratings, prices or dates to qualify for rich results. Structured data that misrepresents visible content undermines trust.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What must structured metadata agree with?\n\n- The facts visible on the page\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** The facts visible on the page. Structured data should not describe facts that users cannot verify on the page.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Microdata and structured metadata trade-offs](https://developer.mozilla.org/en-US/docs/Web/HTML/Microdata)\n\n## Lesson recap\n\nYou have explored microdata and structured metadata trade-offs by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What must structured metadata agree with?",
        "o": [
          "The facts visible on the page",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Structured data should not describe facts that users cannot verify on the page."
      }
    ]
  },
  {
    "title": "HTML form ownership and association",
    "slug": "html-intermediate-html-form-ownership-and-association",
    "summary": "Connect controls to a form even when layout places them outside its form element.",
    "minutes": 16,
    "content": "## Why this matters\n\nA form-associated control normally belongs to its nearest ancestor form. The form attribute can explicitly associate a control with a form by id, even when the control is elsewhere in the document. This can help when page layout requires controls in separate regions. The association affects submission and form APIs, but it does not replace labels or sensible grouping.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<form id=\"profile\" action=\"/profile\" method=\"post\">\n  <label for=\"display-name\">Display name</label>\n  <input id=\"display-name\" name=\"displayName\">\n</form>\n<button form=\"profile\" type=\"submit\">Save profile</button>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a settings page where the submit button sits in a sticky footer outside the form. Associate it using the form attribute and verify that it submits the intended form.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nThe form attribute references an id, not a CSS selector. Ensure ids remain unique when multiple forms appear on one page.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** How can a submit button outside a form submit it?\n\n- Use its form attribute to reference the form id\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** Use its form attribute to reference the form id. Form ownership can be assigned explicitly.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — HTML form ownership and association](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)\n\n## Lesson recap\n\nYou have explored html form ownership and association by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "How can a submit button outside a form submit it?",
        "o": [
          "Use its form attribute to reference the form id",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Form ownership can be assigned explicitly."
      }
    ]
  },
  {
    "title": "Autocomplete tokens and user effort",
    "slug": "html-intermediate-autocomplete-tokens-and-user-effort",
    "summary": "Use autocomplete tokens to help browsers fill known personal information accurately.",
    "minutes": 12,
    "content": "## Why this matters\n\nThe autocomplete attribute describes the kind of information a field expects. Tokens such as name, email, street-address and postal-code help browsers and password managers offer appropriate saved values. Group related fields with section tokens when a form contains multiple people or addresses. Autocomplete is a hint about meaning, not a replacement for a label, and it should not be disabled without a strong reason.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label for=\"email\">Email address</label>\n<input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\">\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a registration form with name, email, new password and postal code fields. Choose autocomplete tokens and test suggestions in a browser that has saved profile data.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not use autocomplete=\"off\" as a blanket security measure. Password managers are an important part of safer account creation and sign-in.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Which autocomplete token suits an email address?\n\n- email\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** email. The token identifies the expected email value.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Autocomplete tokens and user effort](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete)\n\n## Lesson recap\n\nYou have explored autocomplete tokens and user effort by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Which autocomplete token suits an email address?",
        "o": [
          "email",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The token identifies the expected email value."
      }
    ]
  },
  {
    "title": "Input modes, patterns and native constraints",
    "slug": "html-intermediate-input-modes-patterns-and-native-constraints",
    "summary": "Select constraints that help people enter valid data without blocking legitimate input.",
    "minutes": 13,
    "content": "## Why this matters\n\nHTML input types provide built-in semantics and often trigger useful mobile keyboards. inputmode hints which virtual keyboard is appropriate, while pattern constrains text input using a regular expression. required, minlength, maxlength, min, max and step express other constraints. These checks improve feedback but are not security boundaries: a user can bypass them, so the server must validate every submitted value again.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label for=\"code\">Six-digit access code</label>\n<input id=\"code\" name=\"code\" inputmode=\"numeric\" pattern=\"[0-9]{6}\" minlength=\"6\" maxlength=\"6\" required>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a form for a six-digit code and a phone number. Test empty, short, alphabetic and valid values. Decide whether type, inputmode or pattern best expresses each field.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nA pattern should match the intended value, not an imagined user. Do not reject valid international phone formats with an overly narrow expression.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Why must server-side validation still happen?\n\n- Client-side constraints can be bypassed\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** Client-side constraints can be bypassed. Browser validation improves usability but cannot enforce trust.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Input modes, patterns and native constraints](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/pattern)\n\n## Lesson recap\n\nYou have explored input modes, patterns and native constraints by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Why must server-side validation still happen?",
        "o": [
          "Client-side constraints can be bypassed",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Browser validation improves usability but cannot enforce trust."
      }
    ]
  },
  {
    "title": "Fieldset and legend for related controls",
    "slug": "html-intermediate-fieldset-and-legend-for-related-controls",
    "summary": "Group related controls so their shared question is announced with each choice.",
    "minutes": 14,
    "content": "## Why this matters\n\nfieldset groups related form controls, and legend gives the group a caption. This is especially valuable for radio groups, where each individual choice makes sense only in relation to the question. A fieldset can also group related address fields. Keep legends concise and avoid nesting fieldsets unless the groups truly have a hierarchy.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<fieldset>\n  <legend>Preferred contact method</legend>\n  <label><input type=\"radio\" name=\"contact\" value=\"email\"> Email</label>\n  <label><input type=\"radio\" name=\"contact\" value=\"sms\"> SMS</label>\n</fieldset>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a survey with two radio groups and one checkbox group. Give each group a clear legend and verify that the group context is available while navigating choices.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not use a heading as a visual substitute for legend. A fieldset with no meaningful legend can leave the group ambiguous.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What does legend name?\n\n- The related controls grouped by its fieldset\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** The related controls grouped by its fieldset. Legend supplies the group caption.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Fieldset and legend for related controls](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/fieldset)\n\n## Lesson recap\n\nYou have explored fieldset and legend for related controls by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What does legend name?",
        "o": [
          "The related controls grouped by its fieldset",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Legend supplies the group caption."
      }
    ]
  },
  {
    "title": "Select, optgroup and option value",
    "slug": "html-intermediate-select-optgroup-and-option-value",
    "summary": "Build selection controls whose submitted values are stable and understandable.",
    "minutes": 15,
    "content": "## Why this matters\n\nA select element offers a finite set of choices. Each option has visible text and can have a value that is submitted to the server. optgroup groups related options under a label, which helps when a long list has meaningful categories. A disabled placeholder option can prompt a choice, but the form should still explain whether the field is required. Avoid using a select for a very small set of mutually exclusive options when visible radio buttons would be easier to compare.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label for=\"track\">Choose a learning track</label>\n<select id=\"track\" name=\"track\" required>\n  <option value=\"\" disabled selected>Select a track</option>\n  <optgroup label=\"Foundations\">\n    <option value=\"html\">HTML</option><option value=\"css\">CSS</option>\n  </optgroup>\n</select>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a track selector with grouped options and meaningful submitted values. Inspect FormData to confirm that the value, not the visible label, is submitted.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not rely on option text as a stable database identifier. Localized labels may change while submitted values should remain stable.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What does optgroup provide?\n\n- A labeled grouping of related options\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** A labeled grouping of related options. It organizes a long option list into meaningful sections.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Select, optgroup and option value](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select)\n\n## Lesson recap\n\nYou have explored select, optgroup and option value by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What does optgroup provide?",
        "o": [
          "A labeled grouping of related options",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "It organizes a long option list into meaningful sections."
      }
    ]
  },
  {
    "title": "Checkbox semantics and indeterminate state",
    "slug": "html-intermediate-checkbox-semantics-and-indeterminate-state",
    "summary": "Use checkboxes for independent choices and understand their tri-state visual state.",
    "minutes": 16,
    "content": "## Why this matters\n\nA checkbox represents an independently selectable option. Multiple checkboxes may share a name when the server should receive several values. The indeterminate property is a visual state often used by a parent checkbox to indicate that some, but not all, child items are selected; it does not change the checked value submitted by the form. Use a label so the clickable area and accessible name are clear.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label><input type=\"checkbox\" name=\"topics\" value=\"html\"> HTML</label>\n<label><input type=\"checkbox\" name=\"topics\" value=\"css\"> CSS</label>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a “select all topics” control that sets child checkboxes and shows an indeterminate state when only some are checked. Confirm submitted values using FormData.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not use radio buttons when people may select several independent choices. Do not assume indeterminate is a third submitted value.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Does indeterminate create a third submitted checkbox value?\n\n- No\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** No. The indeterminate property is a presentation state; checked controls submission.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Checkbox semantics and indeterminate state](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox)\n\n## Lesson recap\n\nYou have explored checkbox semantics and indeterminate state by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Does indeterminate create a third submitted checkbox value?",
        "o": [
          "No",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The indeterminate property is a presentation state; checked controls submission."
      }
    ]
  },
  {
    "title": "Radio group naming and keyboard behavior",
    "slug": "html-intermediate-radio-group-naming-and-keyboard-behavior",
    "summary": "Create a mutually exclusive choice group with one shared name and clear labels.",
    "minutes": 12,
    "content": "## Why this matters\n\nRadio inputs with the same name form a group in which only one option can be selected. Native browser keyboard behavior lets users move among choices with arrow keys after entering the group. Each radio needs a label, and a fieldset with legend provides the shared question. Use distinct values so the server can tell which choice was selected.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<fieldset><legend>Study schedule</legend>\n<label><input type=\"radio\" name=\"schedule\" value=\"morning\"> Morning</label>\n<label><input type=\"radio\" name=\"schedule\" value=\"evening\"> Evening</label>\n</fieldset>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a two-choice schedule question. Test arrow-key selection and submit the form to verify that only one schedule value is sent.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nIf each radio has a different name, the browser treats them as separate groups and allows multiple selections. Keep the name shared within one question.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What makes radio inputs one group?\n\n- They share the same name within the form\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** They share the same name within the form. A shared name enforces one selected value.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Radio group naming and keyboard behavior](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio)\n\n## Lesson recap\n\nYou have explored radio group naming and keyboard behavior by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What makes radio inputs one group?",
        "o": [
          "They share the same name within the form",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "A shared name enforces one selected value."
      }
    ]
  },
  {
    "title": "File inputs and upload affordances",
    "slug": "html-intermediate-file-inputs-and-upload-affordances",
    "summary": "Configure file selection with clear constraints and explain what happens after choosing a file.",
    "minutes": 13,
    "content": "## Why this matters\n\nThe file input opens the platform's file picker. accept can suggest allowed extensions or MIME types, and multiple permits more than one file. These are user-interface hints, not trustworthy validation: a server must check file type, size and content. A label and nearby help text should explain what users can upload. For large uploads, show progress and provide a recoverable error state.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label for=\"cv\">Upload your CV (PDF, up to 5 MB)</label>\n<input id=\"cv\" name=\"cv\" type=\"file\" accept=\"application/pdf\" required>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a CV upload field with a clear label and help text. Test selecting the wrong file type and explain which checks must happen on the server.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nThe accept attribute does not prevent a malicious or incorrectly named file from reaching the server. Never trust a filename extension alone.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Does accept guarantee the selected file is safe?\n\n- No\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** No. Accept guides the picker; server-side inspection is still required.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — File inputs and upload affordances](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file)\n\n## Lesson recap\n\nYou have explored file inputs and upload affordances by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Does accept guarantee the selected file is safe?",
        "o": [
          "No",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Accept guides the picker; server-side inspection is still required."
      }
    ]
  },
  {
    "title": "Form submission methods and request semantics",
    "slug": "html-intermediate-form-submission-methods-and-request-semantics",
    "summary": "Choose GET or POST according to whether the form retrieves or changes data.",
    "minutes": 14,
    "content": "## Why this matters\n\nGET submits form data as part of the URL and is appropriate for searches and other safe retrieval operations. POST sends the data in the request body and is commonly used for actions that create or change server state. Method choice affects browser history, caching, sharing and privacy. Sensitive values should not be placed in a query string. The server must still authenticate and authorize state-changing requests and protect against request forgery where relevant.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<form action=\"/search\" method=\"get\">\n  <label for=\"q\">Search courses</label><input id=\"q\" name=\"q\">\n  <button>Search</button>\n</form>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a search form and a profile-update form. Choose a method for each and explain how the resulting request differs in DevTools.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nPOST is not encryption. HTTPS protects transport; the method alone does not make submitted data private.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Which method suits a shareable search query?\n\n- GET\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** GET. GET places the search parameters in the URL.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Form submission methods and request semantics](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form)\n\n## Lesson recap\n\nYou have explored form submission methods and request semantics by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Which method suits a shareable search query?",
        "o": [
          "GET",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "GET places the search parameters in the URL."
      }
    ]
  },
  {
    "title": "Accessible validation and error messaging",
    "slug": "html-intermediate-accessible-validation-and-error-messaging",
    "summary": "Pair native constraints with clear, specific feedback that identifies how to fix a problem.",
    "minutes": 15,
    "content": "## Why this matters\n\nNative constraint validation can prevent a form from submitting when required fields are missing or values do not match their types. Custom validation should add useful instructions, not remove browser feedback without replacement. An error summary can link to invalid fields; each field can expose its error through aria-describedby and aria-invalid. Move focus to the summary after an unsuccessful submission when that is the clearest next step, and preserve valid values so users do not have to start again.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" required aria-describedby=\"email-error\" aria-invalid=\"true\">\n<p id=\"email-error\">Enter an email address such as name@example.com.</p>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a two-field form with an error summary and field-level messages. Submit invalid data, then test whether keyboard and screen-reader users can locate and understand each error.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not communicate errors with color alone. Avoid vague messages such as “Invalid input”; tell the person what needs to change.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What should a useful validation message explain?\n\n- What is wrong and how to correct it\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** What is wrong and how to correct it. Specific guidance turns an error into an actionable next step.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Accessible validation and error messaging](https://www.w3.org/WAI/tutorials/forms/notifications/)\n\n## Lesson recap\n\nYou have explored accessible validation and error messaging by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What should a useful validation message explain?",
        "o": [
          "What is wrong and how to correct it",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Specific guidance turns an error into an actionable next step."
      }
    ]
  },
  {
    "title": "FormData and successful controls",
    "slug": "html-intermediate-formdata-and-successful-controls",
    "summary": "Understand which named controls are included when a form is submitted.",
    "minutes": 16,
    "content": "## Why this matters\n\nThe FormData interface collects successful form controls: controls generally need a name, must not be disabled, and checkboxes or radio buttons must be checked. A button's name and value are included only when that button initiated submission. This explains why a visible input can be missing from the request payload. FormData can be inspected in JavaScript or sent with fetch, but the server remains responsible for validation.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<form id=\"enrol\"><input name=\"course\" value=\"html\"><input type=\"checkbox\" name=\"updates\" value=\"yes\" checked></form>\n<script>\n  const data = new FormData(document.querySelector('#enrol'));\n  console.log([...data.entries()]);\n</script>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nAdd a disabled field, an unnamed input and an unchecked checkbox. Inspect FormData and explain why each is omitted.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not assume every visible control is submitted. Give each data-bearing control a meaningful name and test the actual payload.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Why might a visible input be missing from FormData?\n\n- It may have no name or be disabled\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** It may have no name or be disabled. Only successful controls are included.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — FormData and successful controls](https://developer.mozilla.org/en-US/docs/Web/API/FormData)\n\n## Lesson recap\n\nYou have explored formdata and successful controls by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Why might a visible input be missing from FormData?",
        "o": [
          "It may have no name or be disabled",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Only successful controls are included."
      }
    ]
  },
  {
    "title": "Progressive enhancement for forms",
    "slug": "html-intermediate-progressive-enhancement-for-forms",
    "summary": "Keep essential form tasks available when optional JavaScript fails.",
    "minutes": 12,
    "content": "## Why this matters\n\nProgressive enhancement starts with a working HTML form and adds JavaScript improvements around it. The form should have an action and method that work on the server. JavaScript can add inline validation, asynchronous submission or richer status feedback, but the core task should not depend on a script running unless the product genuinely requires it. This approach improves resilience, accessibility and compatibility with assistive technology or constrained networks.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<form action=\"/feedback\" method=\"post\">\n  <label for=\"message\">Your feedback</label>\n  <textarea id=\"message\" name=\"message\" required></textarea>\n  <button type=\"submit\">Send feedback</button>\n</form>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a feedback form that submits normally. Add a JavaScript enhancement for a character count, then disable JavaScript and confirm the form remains usable.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nA button with type=button and no fallback submission can make the entire form depend on JavaScript. Test the no-script path deliberately.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What should remain true if the enhancement script fails?\n\n- The core form can still submit\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** The core form can still submit. Progressive enhancement keeps essential behavior in the base document.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Progressive enhancement for forms](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms)\n\n## Lesson recap\n\nYou have explored progressive enhancement for forms by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What should remain true if the enhancement script fails?",
        "o": [
          "The core form can still submit",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Progressive enhancement keeps essential behavior in the base document."
      }
    ]
  }
];
