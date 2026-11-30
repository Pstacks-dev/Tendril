// Individually authored HTML curriculum batch. 15 distinct lessons.
export const htmlIntermediateTechniquesBatch = [
  {
    "title": "HTML parsing and the DOM",
    "slug": "html-intermediate-html-parsing-and-the-dom",
    "summary": "Explain how the browser tokenizes markup, builds a node tree and repairs some malformed input.",
    "minutes": 13,
    "content": "## Why this matters\n\nThe source file is not the final tree. The HTML parser consumes tokens and constructs a Document Object Model (DOM). Elements become element nodes, text becomes text nodes, and attributes become node data. Error recovery is deliberate: browsers often repair omitted tags or misnested markup, which is why a page can appear to work while its source is still invalid. Inspect the DOM in DevTools rather than assuming the browser displays the source literally.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<main><h1>Community garden</h1><p>Open day <strong>Saturday</strong>.</p></main>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nIn DevTools, expand main and identify the heading, paragraph, text nodes and strong element. Then deliberately misnest a paragraph and heading; compare source with the repaired DOM.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not use successful rendering as proof of valid markup. Parser recovery can hide errors that affect accessibility, selectors or later maintenance.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Which structure does the browser build from parsed HTML?\n\n- A DOM tree\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** A DOM tree. The DOM is the browser's object representation of the document.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — HTML parsing and the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)\n\n## Lesson recap\n\nYou have explored html parsing and the dom by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Which structure does the browser build from parsed HTML?",
        "o": [
          "A DOM tree",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The DOM is the browser's object representation of the document."
      }
    ]
  },
  {
    "title": "Void elements and content models",
    "slug": "html-intermediate-void-elements-and-content-models",
    "summary": "Distinguish void elements from elements that require closing tags and understand valid child content.",
    "minutes": 14,
    "content": "## Why this matters\n\nHTML elements have content models. Some elements, such as img, input, meta and source, are void: they cannot contain children and must not have end tags. Other elements have restrictions on what they may contain. For example, a paragraph cannot contain another paragraph or most block-level sectioning elements. Knowing these rules prevents malformed nesting and surprising parser repair.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label for=\"email\">Email</label><input id=\"email\" type=\"email\" required>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a small form containing a label, input, button and paragraph. Check the markup with a validator, then remove or add end tags to see which errors it catches.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nA slash at the end of a void element is not what makes it void in HTML. Avoid XHTML habits such as closing every element with a slash.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Which element is void in HTML?\n\n- input\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** input. Input cannot contain child content and has no end tag.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Void elements and content models](https://developer.mozilla.org/en-US/docs/Glossary/Void_element)\n\n## Lesson recap\n\nYou have explored void elements and content models by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Which element is void in HTML?",
        "o": [
          "input",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Input cannot contain child content and has no end tag."
      }
    ]
  },
  {
    "title": "The hidden attribute and visibility",
    "slug": "html-intermediate-the-hidden-attribute-and-visibility",
    "summary": "Choose between hidden content, CSS visibility and removal from the document.",
    "minutes": 15,
    "content": "## Why this matters\n\nThe hidden global attribute indicates that content is not currently relevant and should not be presented. It is not a substitute for a robust disclosure interaction. CSS display:none also removes content from layout and the accessibility tree in typical cases, while visibility:hidden preserves layout space. If a control reveals content, keep its state and accessible name synchronized; do not leave invisible controls focusable.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<button type=\"button\" aria-expanded=\"false\" aria-controls=\"details\">Show details</button><div id=\"details\" hidden>Delivery takes two days.</div>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a details toggle with a button. When activated, update hidden and aria-expanded together. Test keyboard activation and ensure the button's label remains meaningful.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not hide content visually while leaving it in the keyboard tab order. Avoid using hidden to conceal information that must remain available to assistive technology.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What should change when a disclosure button opens its panel?\n\n- The panel's hidden state and the button's aria-expanded value\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** The panel's hidden state and the button's aria-expanded value. The visual state and announced state must agree.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — The hidden attribute and visibility](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/hidden)\n\n## Lesson recap\n\nYou have explored the hidden attribute and visibility by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What should change when a disclosure button opens its panel?",
        "o": [
          "The panel's hidden state and the button's aria-expanded value",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The visual state and announced state must agree."
      }
    ]
  },
  {
    "title": "The inert attribute for inactive regions",
    "slug": "html-intermediate-the-inert-attribute-for-inactive-regions",
    "summary": "Prevent focus and interaction inside a temporarily inactive part of a page.",
    "minutes": 16,
    "content": "## Why this matters\n\nThe inert attribute makes a subtree unavailable for user interaction. Descendants cannot receive focus or clicks, and the subtree is generally excluded from the accessibility tree. This is useful for background content while a modal dialog is active. It is different from aria-hidden: aria-hidden changes accessibility exposure but does not itself prevent keyboard focus or pointer interaction. Prefer native dialog behavior where it fits, and always restore the page state when the modal closes.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<main id=\"page\" inert><h1>Account settings</h1><button>Save</button></main><dialog open><p>Confirm your changes?</p><button>Continue</button></dialog>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nPrototype a modal state: make the background inert while the dialog is open, then remove inert when it closes. Verify that focus cannot escape into the background.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not leave inert on the page after dismissing a dialog. Never treat aria-hidden alone as a focus-management mechanism.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Which attribute blocks focus and interaction in a subtree?\n\n- inert\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** inert. Inert makes the subtree non-interactive.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — The inert attribute for inactive regions](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert)\n\n## Lesson recap\n\nYou have explored the inert attribute for inactive regions by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Which attribute blocks focus and interaction in a subtree?",
        "o": [
          "inert",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Inert makes the subtree non-interactive."
      }
    ]
  },
  {
    "title": "Accessible names and descriptions",
    "slug": "html-intermediate-accessible-names-and-descriptions",
    "summary": "Work out how a control receives its accessible name and supporting description.",
    "minutes": 12,
    "content": "## Why this matters\n\nA visible label, associated label element, button text or aria-label can provide an accessible name. aria-labelledby points to visible text elsewhere and is often preferable when that text already exists. aria-describedby adds supplementary information such as format guidance or an error; it does not replace the name. Naming should be concise and stable because assistive technology uses it to identify controls in navigation and forms.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<label for=\"phone\">Mobile number</label><input id=\"phone\" aria-describedby=\"phone-help\"><small id=\"phone-help\">Include your country code.</small>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nInspect the accessibility pane for a phone input. Change the label association and description separately, then observe which value is announced as the name and which as the description.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nAvoid duplicate names such as a visible label plus an identical aria-label that overrides it. Do not use placeholder text as the only name.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What is the role of aria-describedby?\n\n- It adds supplementary descriptive text\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** It adds supplementary descriptive text. It supplies a description rather than the control's primary name.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Accessible names and descriptions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)\n\n## Lesson recap\n\nYou have explored accessible names and descriptions by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What is the role of aria-describedby?",
        "o": [
          "It adds supplementary descriptive text",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "It supplies a description rather than the control's primary name."
      }
    ]
  },
  {
    "title": "Landmark naming and duplicate regions",
    "slug": "html-intermediate-landmark-naming-and-duplicate-regions",
    "summary": "Name repeated navigation and complementary landmarks so people can distinguish them.",
    "minutes": 13,
    "content": "## Why this matters\n\nLandmarks are most useful when they are both semantically correct and distinguishable. Two navigation regions can be valid, but a screen-reader landmark list should make their purposes clear: “Primary” and “On this page” are more helpful than two identical unnamed entries. Use aria-label or aria-labelledby only when a landmark needs a name. Do not add labels to every landmark simply to make the source look more accessible.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<nav aria-label=\"Primary\"><a href=\"/courses\">Courses</a></nav><nav aria-label=\"On this page\"><a href=\"#fees\">Fees</a></nav>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a page with global navigation and a table of contents. Navigate by landmarks using a screen reader or browser accessibility tools and verify that the regions are distinguishable.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not turn every group of links into a navigation landmark. Use nav for significant navigation blocks, not arbitrary link collections.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Why give two nav elements different accessible names?\n\n- So users can tell their purposes apart\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** So users can tell their purposes apart. Distinct names make landmark navigation meaningful.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Landmark naming and duplicate regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)\n\n## Lesson recap\n\nYou have explored landmark naming and duplicate regions by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Why give two nav elements different accessible names?",
        "o": [
          "So users can tell their purposes apart",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Distinct names make landmark navigation meaningful."
      }
    ]
  },
  {
    "title": "Language changes within a document",
    "slug": "html-intermediate-language-changes-within-a-document",
    "summary": "Mark passages whose language differs from the document's primary language.",
    "minutes": 14,
    "content": "## Why this matters\n\nThe lang attribute on html sets the document's primary language. A nested lang attribute identifies a passage in another language, helping speech tools choose pronunciation rules and supporting language-aware processing. Use valid BCP 47 language tags such as fr or en-GB. Do not use lang to describe a person's nationality or the language you hope a browser will translate into.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<html lang=\"en\"><body><p>The phrase <span lang=\"fr\">bonjour</span> means hello.</p></body></html>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nWrite a short bilingual announcement and mark each phrase whose language changes. Test it with a screen reader that supports language switching.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not put lang on the whole paragraph if only one phrase changes language. A wrong language tag can make pronunciation worse than no tag.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Where should the primary language be declared?\n\n- On the html element\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** On the html element. The document language belongs on the root html element.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Language changes within a document](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang)\n\n## Lesson recap\n\nYou have explored language changes within a document by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Where should the primary language be declared?",
        "o": [
          "On the html element",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The document language belongs on the root html element."
      }
    ]
  },
  {
    "title": "Machine-readable dates with time",
    "slug": "html-intermediate-machine-readable-dates-with-time",
    "summary": "Represent dates and times in a format tools can parse without guessing.",
    "minutes": 15,
    "content": "## Why this matters\n\nThe time element can expose a machine-readable datetime value while keeping a human-friendly date in the page. This is valuable for event schedules, publication dates and deadlines. The datetime value should be a valid date or time representation; the visible text can use a localized format that reads naturally. Avoid asking machines to infer a date from ambiguous text such as 04/05/26.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<p>Applications close <time datetime=\"2026-05-04\">4 May 2026</time>.</p>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate an event listing with a human-readable date and an ISO-style datetime value. Check the value against the date shown and explain how a calendar tool could consume it.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nA datetime value that disagrees with visible text creates a trust problem. Include a timezone when the event time needs one.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What does datetime provide?\n\n- A machine-readable date or time value\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** A machine-readable date or time value. The visible text is for people; datetime is for software.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Machine-readable dates with time](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time)\n\n## Lesson recap\n\nYou have explored machine-readable dates with time by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What does datetime provide?",
        "o": [
          "A machine-readable date or time value",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The visible text is for people; datetime is for software."
      }
    ]
  },
  {
    "title": "Data attributes as application hooks",
    "slug": "html-intermediate-data-attributes-as-application-hooks",
    "summary": "Use data-* attributes to attach custom metadata without inventing HTML attributes.",
    "minutes": 16,
    "content": "## Why this matters\n\nCustom data attributes let authors associate small pieces of page-specific data with an element. They are available through the element's dataset property in JavaScript. They are not a replacement for semantic attributes, and they should not hold secrets or large serialized application state. Names such as data-product-id are clearer than undocumented abbreviations.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<button data-course-id=\"html-02\" data-action=\"enrol\">Enrol</button>\n<script>\n  const button = document.querySelector('[data-action=\"enrol\"]');\n  console.log(button.dataset.courseId);\n</script>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nAdd a data-status attribute to three course cards and use JavaScript to select only cards marked data-status=\"open\". Keep the displayed status text in sync.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not store private tokens in data attributes: anyone can inspect them. Prefer native attributes when HTML already defines the behavior.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** How does JavaScript read data-course-id?\n\n- element.dataset.courseId\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** element.dataset.courseId. The dataset API maps data attribute names to camelCase properties.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Data attributes as application hooks](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/data-*)\n\n## Lesson recap\n\nYou have explored data attributes as application hooks by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "How does JavaScript read data-course-id?",
        "o": [
          "element.dataset.courseId",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The dataset API maps data attribute names to camelCase properties."
      }
    ]
  },
  {
    "title": "The picture element and art direction",
    "slug": "html-intermediate-the-picture-element-and-art-direction",
    "summary": "Use picture when different viewports need different image crops or formats.",
    "minutes": 12,
    "content": "## Why this matters\n\nThe picture element provides source candidates that the browser evaluates before the img fallback. It can support art direction, where a portrait crop is better on a narrow screen, and format selection, where a modern image format can be offered with a fallback. The img remains essential: it supplies the fallback resource and alternative text. Use srcset and sizes on img when the same image composition is available at multiple resolutions.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<picture>\n  <source media=\"(max-width: 600px)\" srcset=\"portrait-crop.webp\">\n  <source type=\"image/avif\" srcset=\"wide.avif\">\n  <img src=\"wide.jpg\" alt=\"Students collaborating around a laptop\" width=\"1200\" height=\"800\">\n</picture>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nPrepare a desktop landscape and a mobile portrait crop for a course hero. Use picture to switch crops, then test the breakpoint in responsive DevTools.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not omit img as the fallback. Avoid downloading multiple large images through CSS backgrounds when picture can select the appropriate source.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Which element remains the required fallback inside picture?\n\n- img\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** img. The img element provides the image and its alternative text.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — The picture element and art direction](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture)\n\n## Lesson recap\n\nYou have explored the picture element and art direction by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Which element remains the required fallback inside picture?",
        "o": [
          "img",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The img element provides the image and its alternative text."
      }
    ]
  },
  {
    "title": "Responsive image candidates with srcset",
    "slug": "html-intermediate-responsive-image-candidates-with-srcset",
    "summary": "Let the browser choose an image resource suited to device density and layout size.",
    "minutes": 13,
    "content": "## Why this matters\n\nsrcset describes available image resources. Width descriptors such as 480w and 960w tell the browser the intrinsic widths of candidates; sizes describes the rendered slot width under media conditions. The browser combines that information with device characteristics to choose a suitable file. This avoids forcing a high-density phone to download a huge desktop asset while also avoiding blurry images on dense screens.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<img src=\"campus-800.jpg\" srcset=\"campus-480.jpg 480w, campus-800.jpg 800w, campus-1400.jpg 1400w\" sizes=\"(max-width: 700px) 100vw, 50vw\" alt=\"A student entering the campus library\" width=\"1400\" height=\"900\">\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate three resized versions of one photograph and configure srcset and sizes for a card grid. Use the network panel to see which candidate the browser selected.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nThe width descriptors must match the actual intrinsic widths. If sizes is inaccurate, the browser may choose a file that is unnecessarily large or too small.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What does sizes communicate?\n\n- The expected rendered slot width under media conditions\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** The expected rendered slot width under media conditions. The browser uses sizes with srcset candidates to choose a resource.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Responsive image candidates with srcset](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img)\n\n## Lesson recap\n\nYou have explored responsive image candidates with srcset by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What does sizes communicate?",
        "o": [
          "The expected rendered slot width under media conditions",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The browser uses sizes with srcset candidates to choose a resource."
      }
    ]
  },
  {
    "title": "Loading priority and layout stability",
    "slug": "html-intermediate-loading-priority-and-layout-stability",
    "summary": "Balance image loading speed against layout shift and bandwidth.",
    "minutes": 14,
    "content": "## Why this matters\n\nThe browser can reserve image space when width and height are known, reducing cumulative layout shift. loading=\"lazy\" defers offscreen images, but the likely Largest Contentful Paint image should generally be discovered early rather than lazily deferred. fetchpriority can express relative importance for key resources, but it should be used sparingly. Performance attributes are hints, not guarantees; measure real loading behavior.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<img src=\"course-hero.webp\" alt=\"A learner working through a coding exercise\" width=\"1600\" height=\"900\" fetchpriority=\"high\">\n<img src=\"lesson-thumb.webp\" alt=\"HTML lesson preview\" width=\"640\" height=\"360\" loading=\"lazy\">\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nUse DevTools network throttling to compare an above-the-fold hero image with below-the-fold thumbnails. Observe layout shift when dimensions are removed and restored.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not mark every image high priority. Lazy-loading the hero can delay the most visually important content.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Which image is usually a poor candidate for lazy loading?\n\n- The main above-the-fold hero image\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** The main above-the-fold hero image. The hero may be the page's largest contentful paint element.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Loading priority and layout stability](https://web.dev/articles/optimize-lcp)\n\n## Lesson recap\n\nYou have explored loading priority and layout stability by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Which image is usually a poor candidate for lazy loading?",
        "o": [
          "The main above-the-fold hero image",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The hero may be the page's largest contentful paint element."
      }
    ]
  },
  {
    "title": "Figure, caption and image grouping",
    "slug": "html-intermediate-figure-caption-and-image-grouping",
    "summary": "Use figure and figcaption when media and its caption form a self-contained unit.",
    "minutes": 15,
    "content": "## Why this matters\n\nA figure can group an illustration, code sample, chart or photograph with an optional caption. Its content should be referenced as a unit from the surrounding flow. The figcaption provides a caption for the figure; it is not a generic container for every image label. A caption can add context that alt text should not duplicate. The image alternative should still communicate essential information when the image itself cannot be seen.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<figure>\n  <img src=\"network-map.png\" alt=\"Three campus buildings connected to a central router\">\n  <figcaption>Figure 2. The campus network topology.</figcaption>\n</figure>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nCreate a figure containing a small chart and caption. Write alt text that summarizes the chart's essential trend without copying the caption.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not use figcaption outside figure. Do not assume a caption removes the need for meaningful alternative text.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What relationship does figcaption express?\n\n- It captions the contents of its parent figure\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** It captions the contents of its parent figure. The caption belongs to the figure as a unit.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Figure, caption and image grouping](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure)\n\n## Lesson recap\n\nYou have explored figure, caption and image grouping by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What relationship does figcaption express?",
        "o": [
          "It captions the contents of its parent figure",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The caption belongs to the figure as a unit."
      }
    ]
  },
  {
    "title": "Embedded content and sandbox boundaries",
    "slug": "html-intermediate-embedded-content-and-sandbox-boundaries",
    "summary": "Control the capabilities of embedded documents and provide a useful fallback.",
    "minutes": 16,
    "content": "## Why this matters\n\nAn iframe embeds another browsing context, which means it can load a separate document with its own scripts, navigation and origin. Give it a descriptive title. Use sandbox to restrict capabilities, then selectively grant only what the embed needs. Permissions Policy through allow can further restrict features such as camera or fullscreen. Embedding untrusted content without boundaries can expose users to unwanted navigation or script behavior.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<iframe src=\"https://example.org/map\" title=\"Map of the training centre\" sandbox=\"allow-scripts\" loading=\"lazy\"></iframe>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nEmbed a trusted map or demo. Add a meaningful title, decide whether scripts are needed, and test which features stop working when sandbox restrictions are tightened.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not grant allow-same-origin and allow-scripts to untrusted content casually. A sandbox is a security boundary; each exception should have a reason.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** Why should an iframe have a title?\n\n- To identify the embedded content to users of assistive technology\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** To identify the embedded content to users of assistive technology. The title describes the purpose of the embedded browsing context.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Embedded content and sandbox boundaries](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)\n\n## Lesson recap\n\nYou have explored embedded content and sandbox boundaries by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "Why should an iframe have a title?",
        "o": [
          "To identify the embedded content to users of assistive technology",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "The title describes the purpose of the embedded browsing context."
      }
    ]
  },
  {
    "title": "Native dialog and modal behavior",
    "slug": "html-intermediate-native-dialog-and-modal-behavior",
    "summary": "Use the dialog element for modal and non-modal dialogs while managing focus and dismissal.",
    "minutes": 12,
    "content": "## Why this matters\n\nThe dialog element represents a dialog window. showModal() places it in the top layer and makes the rest of the document inert; show() opens a non-modal dialog. A dialog opened modally should have a clear accessible name and a deliberate initial focus target. Provide an obvious close action and consider Escape behavior. Native dialog handles several difficult platform behaviors, but the author still owns the dialog's content, focus choice and meaningful return path.\n\n## Read the markup\n\nThe example below is deliberately small enough to inspect. Identify the element that carries the meaning, the attribute that changes its behavior, and the information a browser or assistive technology can obtain from it.\n\n```html\n<dialog id=\"confirm\">\n  <h2>Delete this draft?</h2>\n  <p>This action cannot be undone.</p>\n  <form method=\"dialog\"><button>Cancel</button><button value=\"delete\">Delete</button></form>\n</dialog>\n<script>document.querySelector('#confirm').showModal();</script>\n```\n\nNotice that the markup describes intent rather than visual appearance. CSS can change its presentation without changing the underlying meaning. JavaScript can enhance it, but should not silently contradict the native behavior.\n\n## Guided investigation\n\nBuild a confirmation dialog for deleting a draft. Test Tab, Shift+Tab, Escape and the focus position after closing. Make sure the destructive action is not the accidental default.\n\nRecord what you observe in three places: the source, the browser's rendered page, and the accessibility or network panel where relevant. If those views disagree, explain which representation is responsible and why.\n\n## Common failure modes\n\nDo not simulate a modal with a positioned div unless you are prepared to implement focus trapping, background inertness and dismissal behavior correctly.\n\nA useful review is not simply “does it look right?” Ask whether the markup is valid, whether the behavior is predictable with a keyboard, whether the accessible name and relationships are clear, and whether the feature still works under realistic constraints.\n\n## Knowledge check\n\n**Question.** What does showModal() add beyond show()?\n\n- It opens the dialog modally in the top layer and makes the rest of the page inert\n- It changes only the visual styling\n- It replaces the need for semantic HTML\n- It is a security guarantee supplied by the browser\n\n**Correct answer:** It opens the dialog modally in the top layer and makes the rest of the page inert. Modal behavior blocks interaction with the background.\n\n**Apply it:** Describe one real interface where this concept matters. What would a visitor notice if the implementation were missing or incorrect?\n\n## Further reading\n\n[MDN / W3C reference — Native dialog and modal behavior](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)\n\n## Lesson recap\n\nYou have explored native dialog and modal behavior by connecting the HTML model to browser behavior, inspecting a concrete example and testing a realistic implementation. Keep the central distinction in mind: semantic markup communicates purpose, while styling and scripting should build on that meaning rather than replace it.\n",
    "quiz": [
      {
        "q": "What does showModal() add beyond show()?",
        "o": [
          "It opens the dialog modally in the top layer and makes the rest of the page inert",
          "It changes only the visual styling",
          "It replaces the need for semantic HTML",
          "It is a security guarantee supplied by the browser"
        ],
        "a": 0,
        "e": "Modal behavior blocks interaction with the background."
      }
    ]
  }
];
