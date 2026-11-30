// Editorially authored first batch: HTML Foundations (15 lessons).
export const htmlFoundationsBatch = [
  {
    "title": "The document skeleton",
    "slug": "document-skeleton",
    "summary": "Understand the document skeleton through browser behavior, semantic choices and a focused practical task.",
    "minutes": 12,
    "content": "## Learning purpose\n\nA browser parses a document tree, not a visual mock-up. The doctype selects standards mode; the html element establishes the document root and language; head contains metadata; body contains the content rendered in the page.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Community Garden</title>\n</head>\n<body>\n  <main><h1>Community Garden</h1></main>\n</body>\n</html>\n```\n\n## Browser investigation\n\nOpen the file directly in a browser and inspect the document tree. Confirm that head metadata is not rendered as page content, that body content appears in the expected place, and that the document language is present on the root element.\n## Practice task\n\nChange lang to a language used by the page and observe how assistive technology may pronounce text. Then remove the viewport declaration in device emulation and compare the layout viewport.\n\n## Pitfalls and debugging\n\nDo not omit the doctype or place visible page content in head. If a browser repairs malformed markup, inspect the DOM rather than assuming the source was interpreted exactly as written.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** Which declaration makes this file an HTML document in standards mode?\n\n- <!doctype html>\n- <meta charset>\n- <title>\n- <main>\n\n**Answer:** <!doctype html>. The doctype declaration triggers standards mode in modern browsers.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: The document skeleton](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **the document skeleton** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "Which declaration makes this file an HTML document in standards mode?",
        "o": [
          "<!doctype html>",
          "<meta charset>",
          "<title>",
          "<main>"
        ],
        "a": 0,
        "e": "The doctype declaration triggers standards mode in modern browsers."
      }
    ]
  },
  {
    "title": "Headings describe structure",
    "slug": "headings-outline",
    "summary": "Understand headings describe structure through browser behavior, semantic choices and a focused practical task.",
    "minutes": 13,
    "content": "## Learning purpose\n\nA heading is a label for a section of content. Headings create a hierarchy that helps readers scan a page, understand how ideas are grouped, and move directly to a section with a browser or screen reader. They are not simply large, bold text.\n\nUse one clear `h1` for the main subject of the page. Use `h2` for the major sections beneath it, and `h3` for a subsection that belongs inside an `h2` section. Continue to the next level only when the content is genuinely nested. Do not choose a heading level because its default font size looks right; CSS controls appearance, while the HTML level communicates structure.\n\n## Worked example: a course lesson page\n\nImagine a page teaching a student how to build a navigation menu. Its outline could look like this:\n\n```html\n<main>\n  <h1>Build an accessible navigation menu</h1>\n\n  <section>\n    <h2>Plan the navigation</h2>\n    <p>Decide which destinations belong in the menu.</p>\n  </section>\n\n  <section>\n    <h2>Build the HTML</h2>\n    <p>Use a nav landmark and meaningful links.</p>\n\n    <h3>Label the navigation</h3>\n    <p>Give the navigation a useful accessible name\n       when the page has more than one nav region.</p>\n  </section>\n\n  <section>\n    <h2>Test the menu</h2>\n    <p>Check keyboard access and small screens.</p>\n  </section>\n</main>\n```\n\nThe `h1` names the whole lesson. The three `h2` elements introduce topics at the same level. The `h3` belongs only to “Build the HTML”, so it is nested beneath that section. The paragraphs explain the topics; they do not replace the headings.\n\n## How to choose the correct level\n\nAsk what relationship the new section has to the content around it:\n\n- If it introduces a major part of the page, use an `h2`.\n- If it divides one of those major parts into a smaller topic, use an `h3`.\n- If the next topic is at the same level as the previous topic, return to that same heading level.\n- If you only want text to look larger or bolder, use a paragraph or another suitable element and style it with CSS.\n\nA heading should describe the content that follows. “More information” is usually less helpful than “Test the menu with a keyboard”, because the second label tells the reader what to expect.\n\n## What the browser and assistive technology do\n\nBrowsers expose heading elements in the document's accessibility information. Screen-reader users can often open a list of headings and jump between them without reading every paragraph. Search and reading tools can also use headings to understand the organization of a page.\n\nThe visual size of a heading does not determine its level. A page can style an `h2` to look larger than an `h1`, but the semantic hierarchy should still make sense when the page is read as an outline.\n\n## Common mistakes\n\n1. **Skipping levels for appearance:** using `h4` after `h2` just because it looks smaller creates a confusing structure.\n2. **Using headings as decoration:** a heading should introduce real content, not just make a phrase bold.\n3. **Repeating vague labels:** headings such as “Introduction”, “Details” and “Other” do not tell readers enough about the section.\n4. **Using a heading when a label is needed:** form controls need labels; a heading does not replace a `label` element.\n\n## Practice task\n\nCreate an outline for a page called “Create your first HTML form”. Include an `h1`, three major `h2` sections, and two `h3` subsections under one of those sections.\n\nBefore writing paragraphs, read only the headings in order. Can someone understand the page's structure from those labels alone? Then inspect the page's heading list in your browser's accessibility tools and check that the outline matches your plan.\n\n## Knowledge check\n\n**A page has one main heading, three major sections, and a smaller topic inside the second section. Which structure is appropriate?**\n\n- One `h1`, three `h2` headings, and an `h3` under the second section\n- One `h1` followed by `h4` for every section\n- Paragraphs styled to look like headings\n- A new `h1` for every subsection\n\n**Answer:** The first structure. It communicates the page topic, the three sections at the same level, and the subsection nested within the second section.\n\n## Lesson recap\n\nHeading levels communicate the relationship between topics. Use them to create a useful outline, write specific labels, and use CSS—not heading levels—to control visual size.",
    "quiz": [
      {
        "q": "A page has a main heading and three major sections. Which hierarchy is most appropriate?",
        "o": [
          "h1 followed by h2 section headings",
          "h3 for every heading",
          "paragraphs styled to look like headings",
          "h1 repeated for every section"
        ],
        "a": 0,
        "e": "The h1 establishes the page subject and h2 introduces its major sections."
      }
    ]
  },
  {
    "title": "Links that explain their destination",
    "slug": "links-that-work",
    "summary": "Understand links that explain their destination through browser behavior, semantic choices and a focused practical task.",
    "minutes": 14,
    "content": "## Learning purpose\n\nAn anchor with a meaningful href represents navigation. Link text should remain understandable when read out of context; “download the planting calendar” communicates more than “click here”. Use a button for an action such as opening a dialog, not for navigation. Relative URLs resolve from the current document's URL, so moving a page can change what a relative path points to.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<nav aria-label=\"Course resources\">\n  <a href=\"/courses/html\">HTML course</a>\n  <a href=\"../downloads/guide.pdf\">Download the guide</a>\n  <a href=\"#requirements\">Jump to requirements</a>\n</nav>\n<section id=\"requirements\"><h2>Requirements</h2></section>\n```\n\n## Browser investigation\n\nActivate every anchor with keyboard and pointer. Check the address bar for external and relative destinations, then use the browser back button to confirm that navigation behaves like navigation rather than an improvised click handler.\n## Practice task\n\nCreate one link to another page, one link to a file in a sibling folder, and one fragment link. Test each destination after moving the page into a nested directory.\n\n## Pitfalls and debugging\n\nDo not use href=\"#\" as a fake button or leave placeholder link text in production. A link without a meaningful destination is not useful navigation.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** Which element should navigate to a different URL?\n\n- a with href\n- button with no behavior\n- span with tabindex\n- div with onclick\n\n**Answer:** a with href. An anchor with href provides native navigation semantics and keyboard behavior.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Links that explain their destination](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **links that explain their destination** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "Which element should navigate to a different URL?",
        "o": [
          "a with href",
          "button with no behavior",
          "span with tabindex",
          "div with onclick"
        ],
        "a": 0,
        "e": "An anchor with href provides native navigation semantics and keyboard behavior."
      }
    ]
  },
  {
    "title": "Images with a purpose",
    "slug": "images-and-alt",
    "summary": "Understand images with a purpose through browser behavior, semantic choices and a focused practical task.",
    "minutes": 15,
    "content": "## Learning purpose\n\nAlternative text communicates the information an image contributes; it is not a filename or a caption. A decorative image should use alt=\"\" so it does not add noise. An informative image needs a concise description of its relevant content. Width and height let the browser reserve an aspect ratio before download, reducing layout shifts. Use responsive image sources when resolution or art direction needs to vary.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<figure>\n  <img src=\"/images/seedlings.jpg\"\n       alt=\"Three tomato seedlings growing in recycled pots\"\n       width=\"1200\" height=\"800\">\n  <figcaption>Seedlings ready for transplanting.</figcaption>\n</figure>\n```\n\n## Browser investigation\n\nTemporarily disable images in devtools. The surrounding content should still make sense, and informative images should have alternatives that communicate the missing information. Resize the viewport to check whether the chosen asset remains appropriate.\n## Practice task\n\nFor three images in a sample page, decide which are informative and which are decorative. Write alt text only for the information that would otherwise be lost.\n\n## Pitfalls and debugging\n\nDo not repeat the surrounding paragraph as alt text or put 'image of' in every description. Describe the meaningful information, and use an empty alternative for decoration.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** A decorative divider image adds no information. What alternative text should it use?\n\n- alt=\"\"\n- alt=\"divider image\"\n- alt=\"photo\"\n- omit alt entirely\n\n**Answer:** alt=\"\". An empty alt marks a decorative image so it does not create redundant screen-reader output.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Images with a purpose](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **images with a purpose** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "A decorative divider image adds no information. What alternative text should it use?",
        "o": [
          "alt=\"\"",
          "alt=\"divider image\"",
          "alt=\"photo\"",
          "omit alt entirely"
        ],
        "a": 0,
        "e": "An empty alt marks a decorative image so it does not create redundant screen-reader output."
      }
    ]
  },
  {
    "title": "Landmarks make pages easier to navigate",
    "slug": "semantic-landmarks",
    "summary": "Understand landmarks make pages easier to navigate through browser behavior, semantic choices and a focused practical task.",
    "minutes": 12,
    "content": "## Learning purpose\n\nLandmark elements name broad regions of a page. header introduces a page or section; nav groups navigation; main contains the dominant content; aside contains complementary material; footer contains closing information. Use section for a thematic grouping, usually with a heading, and article for content that can stand on its own. A div remains appropriate when no semantic element describes the role. More semantic tags do not automatically make better HTML.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<header><a href=\"/\">Garden Journal</a></header>\n<nav aria-label=\"Main navigation\">...</nav>\n<main>\n  <article><h1>Growing herbs indoors</h1>...</article>\n  <aside><h2>Related guides</h2>...</aside>\n</main>\n<footer>...</footer>\n```\n\n## Browser investigation\n\nUse landmark navigation in a screen reader or accessibility inspector. Check whether the page has a clear route to main content and whether repeated navigation regions have useful accessible names.\n## Practice task\n\nSketch the landmarks for a news article with a related-stories region. Explain why each region has its chosen element.\n\n## Pitfalls and debugging\n\nDo not use main for every major region or choose section as a generic wrapper. Landmark and section elements should describe real content roles.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** Which element identifies the dominant content unique to the page?\n\n- main\n- nav\n- footer\n- aside\n\n**Answer:** main. Main identifies the dominant content of the body.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Landmarks make pages easier to navigate](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **landmarks make pages easier to navigate** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "Which element identifies the dominant content unique to the page?",
        "o": [
          "main",
          "nav",
          "footer",
          "aside"
        ],
        "a": 0,
        "e": "Main identifies the dominant content of the body."
      }
    ]
  },
  {
    "title": "Metadata that describes a page",
    "slug": "metadata-basics",
    "summary": "Understand metadata that describes a page through browser behavior, semantic choices and a focused practical task.",
    "minutes": 13,
    "content": "## Learning purpose\n\nMetadata lives in head because it describes the document rather than appearing as its main content. The title labels the browser tab and often becomes the page's search-result heading. A description can summarize the page for previews, but it is not a reliable ranking shortcut. The lang attribute belongs on html and helps speech tools select pronunciation rules. Charset should be declared early so text is decoded consistently.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"description\" content=\"Practical guides to growing food in small spaces\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Small-Space Growing | Garden Journal</title>\n</head>\n```\n\n## Browser investigation\n\nInspect the page title in the browser tab and the document language in the DOM. View the page source to confirm metadata is in head, and check that each page in a multi-page site has its own descriptive title.\n## Practice task\n\nWrite a unique title and concise description for an article about growing herbs in a small apartment. Check that the title still makes sense when shown without the site's logo.\n\n## Pitfalls and debugging\n\nDo not duplicate titles across unrelated pages or omit the document language. Metadata should describe the actual page, not be copied unchanged from a starter template.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** Where should a document title and description be declared?\n\n- head\n- main\n- footer\n- inside a paragraph\n\n**Answer:** head. Title and metadata describe the document and belong in head.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Metadata that describes a page](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **metadata that describes a page** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "Where should a document title and description be declared?",
        "o": [
          "head",
          "main",
          "footer",
          "inside a paragraph"
        ],
        "a": 0,
        "e": "Title and metadata describe the document and belong in head."
      }
    ]
  },
  {
    "title": "Emphasis with meaning",
    "slug": "text-emphasis",
    "summary": "Understand emphasis with meaning through browser behavior, semantic choices and a focused practical task.",
    "minutes": 14,
    "content": "## Learning purpose\n\nstrong marks content with strong importance, seriousness or urgency; em marks stress emphasis that can change how a sentence is understood. Their default bold and italic appearances are incidental. If the goal is purely visual styling, use CSS instead. Do not use strong as a substitute for a heading or em simply to italicize a book title when cite is more appropriate.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<p><strong>Safety:</strong> wear gloves when handling compost.</p>\n<p>You should water the soil <em>before</em> adding the seeds.</p>\n```\n\n## Browser investigation\n\nRead the sentence aloud twice, stressing different words. The meaning should change in a way that matches the em markup. For strong, ask whether the phrase carries importance even when visual bold styling is removed.\n## Practice task\n\nWrite two sentences where changing the stressed word changes the meaning. Mark the stressed word with em and explain the difference.\n\n## Pitfalls and debugging\n\nDo not use strong and em only to make text bold or italic. If the emphasis does not change meaning or importance, use a presentational style instead.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** Which element expresses stress emphasis that can affect sentence meaning?\n\n- em\n- b\n- span\n- small\n\n**Answer:** em. Em marks stress emphasis; its visual italic style is not the primary reason to use it.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Emphasis with meaning](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **emphasis with meaning** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "Which element expresses stress emphasis that can affect sentence meaning?",
        "o": [
          "em",
          "b",
          "span",
          "small"
        ],
        "a": 0,
        "e": "Em marks stress emphasis; its visual italic style is not the primary reason to use it."
      }
    ]
  },
  {
    "title": "Choose the right list",
    "slug": "choose-the-right-list",
    "summary": "Understand choose the right list through browser behavior, semantic choices and a focused practical task.",
    "minutes": 15,
    "content": "## Learning purpose\n\nUse ul when order does not matter, ol when sequence or ranking matters, and dl for name-and-description pairs. Lists are structural groups, not merely a way to indent text. Nest a list only when an item genuinely contains a sub-list. For instructions, an ordered list helps users understand that the steps have a required sequence.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<h2>Tools</h2>\n<ul><li>Trowel</li><li>Watering can</li></ul>\n<h2>Planting steps</h2>\n<ol><li>Fill the pot.</li><li>Sow the seeds.</li><li>Water gently.</li></ol>\n<dl><dt>Germination</dt><dd>The process by which a seed begins to grow.</dd></dl>\n```\n\n## Browser investigation\n\nRead the list with its markers hidden in devtools. The grouping and sequence should still be understandable from the text and source structure; then reorder items to see whether the chosen list type still makes sense.\n## Practice task\n\nClassify a menu of ingredients, a five-step recipe and a glossary. Choose the list type for each and justify the choice.\n\n## Pitfalls and debugging\n\nDo not choose ol simply because numbered markers look attractive. If the sequence can be rearranged without changing meaning, ul is usually the better structure.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** Which list is appropriate for steps that must happen in sequence?\n\n- ol\n- ul\n- dl\n- menu used as plain text\n\n**Answer:** ol. An ordered list communicates a meaningful sequence.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Choose the right list](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **choose the right list** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "Which list is appropriate for steps that must happen in sequence?",
        "o": [
          "ol",
          "ul",
          "dl",
          "menu used as plain text"
        ],
        "a": 0,
        "e": "An ordered list communicates a meaningful sequence."
      }
    ]
  },
  {
    "title": "Understand file paths",
    "slug": "understand-file-paths",
    "summary": "Understand understand file paths through browser behavior, semantic choices and a focused practical task.",
    "minutes": 12,
    "content": "## Learning purpose\n\nA URL path tells the browser where a resource is located. A relative path is resolved from the current document's directory; ./ refers to the current directory and ../ moves to its parent. A root-relative path begins at the site's root. Filenames and letter case can matter on production servers even if a local development machine appears forgiving. When a link breaks, inspect the final resolved URL in the browser rather than guessing.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<!-- page: /guides/basics/index.html -->\n<a href=\"../images/soil.jpg\">Soil photo</a>\n<a href=\"/downloads/checklist.pdf\">Checklist</a>\n```\n\n## Browser investigation\n\nOpen the page from its actual nested route and inspect each resolved link in the status bar or address bar. Test on a case-sensitive host if possible, because local file systems can hide path mistakes.\n## Practice task\n\nGiven a page at /lessons/html/links.html, write a relative path to /lessons/images/map.png and a root-relative path to /assets/site.css. Verify both by resolving them manually.\n\n## Pitfalls and debugging\n\nDo not assume a relative URL starts at the site root. Resolve it from the current page and check capitalization and file extensions on the deployed host.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** A page is /guides/html/index.html. What does ../assets/logo.svg resolve relative to?\n\n- The parent directory of /guides/html/\n- The domain root regardless of page\n- The browser download folder\n- A different domain\n\n**Answer:** The parent directory of /guides/html/. The .. path segment moves up one directory from the current document's directory.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Understand file paths](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **understand file paths** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "A page is /guides/html/index.html. What does ../assets/logo.svg resolve relative to?",
        "o": [
          "The parent directory of /guides/html/",
          "The domain root regardless of page",
          "The browser download folder",
          "A different domain"
        ],
        "a": 0,
        "e": "The .. path segment moves up one directory from the current document's directory."
      }
    ]
  },
  {
    "title": "Tables for tabular data",
    "slug": "tables-for-tabular-data",
    "summary": "Understand tables for tabular data through browser behavior, semantic choices and a focused practical task.",
    "minutes": 13,
    "content": "## Learning purpose\n\nA data table expresses relationships between row and column values. It is not a layout grid. Use caption to name the dataset, th for headers, and scope to clarify whether a header applies to a row or column. Keep the table structure simple; complex merged cells make navigation harder. On narrow screens, provide a deliberate overflow strategy rather than deleting columns that contain important information.\n\n## Read the markup\n\nThe example below is deliberately small so that each element has a clear job. Read it from the outside inward: identify the parent structure, then explain what each child contributes. Indentation helps people read source; the browser works with the parsed element tree and attributes.\n\n```html\n<table>\n  <caption>Weekly harvest totals</caption>\n  <thead><tr><th scope=\"col\">Week</th><th scope=\"col\">Tomatoes</th></tr></thead>\n  <tbody><tr><th scope=\"row\">Week 1</th><td>12</td></tr>\n  <tr><th scope=\"row\">Week 2</th><td>18</td></tr></tbody>\n</table>\n```\n\n## Browser investigation\n\nNavigate the table by header cells with assistive technology. Confirm that a data cell can be understood in relation to its row and column headings, and test horizontal scrolling at a narrow viewport.\n## Practice task\n\nCreate a two-column table with three data rows. Add a caption and test whether each cell can be associated with its row and column headers.\n\n## Pitfalls and debugging\n\nDo not use tables to align page columns or omit header cells. If users cannot identify what a value belongs to, the table structure is incomplete.\n\nA useful debugging habit is to isolate this feature in a tiny page. Change one attribute or element at a time, reload, and inspect the DOM or browser behavior. This makes it easier to distinguish an HTML problem from a CSS rule or JavaScript interaction that happens later.\n\n## Knowledge check\n\n**Question.** Which element names a table's dataset for users?\n\n- caption\n- legend\n- figcaption\n- summary\n\n**Answer:** caption. Caption provides a title or description for the table.\n\n**Explain it in your own words.** Describe one situation in which choosing the wrong element or attribute would confuse a visitor or assistive technology. Give a concrete example rather than repeating the definition.\n## Further reading\n\n[MDN: Tables for tabular data](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)\n\n## Lesson recap\n\nAfter this lesson, you should be able to apply **tables for tabular data** in a real document, explain why the chosen markup fits, and verify the browser's interpretation.\n",
    "quiz": [
      {
        "q": "Which element names a table's dataset for users?",
        "o": [
          "caption",
          "legend",
          "figcaption",
          "summary"
        ],
        "a": 0,
        "e": "Caption provides a title or description for the table."
      }
    ]
  },
  {
    "title": "Document language and direction",
    "slug": "html-01-document-language-and-direction",
    "summary": "Apply document language and direction in a real HTML document and verify the browser's interpretation.",
    "minutes": 14,
    "content": "## Learning purpose\n\nThe lang attribute declares the language of an element's text. Put the primary language on html, then use a nested lang attribute when a passage switches language. Language metadata helps screen readers select pronunciation, browsers choose language-sensitive behavior, and search systems interpret content. A language tag is not a country label: en, fr and yo identify languages, while en-GB and fr-CA add regional variation.\n\n## Worked example\n\n```html\n<html lang=\"en\">\n<body>\n  <p>Welcome to the guide.</p>\n  <p lang=\"yo\">Ẹ káàbọ̀ sí ìtọ́sọ́nà.</p>\n</body>\n</html>\n```\n\n## Browser investigation\n\nUse a minimal test document so that the feature is isolated. Inspect the element or metadata in devtools, then compare the source with the browser's interpretation. Change one value at a time and record what the browser or sharing preview does differently.\n\n## Practice task\n\nSet the document language for an English page containing a short Yoruba quotation. Inspect the DOM and confirm that only the quotation receives the nested language override.\n\n## Pitfalls and debugging\n\nAvoid copying a metadata or grouping pattern without checking whether it describes this page's actual content. Keep presentation concerns in CSS, document meaning in HTML, and test the result in the environment where the page will be used. If a value is not visible in the page body, inspect the document head or the relevant browser tooling rather than expecting it to appear as text.\n\n## Knowledge check\n\n**Question.** Which principle is most important when applying document language and direction?\n\n- Match the markup or metadata to the real meaning and purpose of the page.\n- Choose the option with the most attributes.\n- Use extra wrappers to make the source look complex.\n- Treat browser defaults as the design specification.\n\n**Answer:** Match the markup or metadata to the real meaning and purpose of the page. HTML should communicate the document accurately.\n\n## Further reading\n\n[MDN: Document language and direction](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang)\n\n## Lesson recap\n\nYou can now explain when and why to use **document language and direction**, build a small example, and check the result in a browser.\n",
    "quiz": [
      {
        "q": "What is the key decision when using document language and direction?",
        "o": [
          "Match the markup or metadata to the page's real purpose",
          "Add attributes without a reason",
          "Use CSS as a substitute for document meaning",
          "Skip browser testing"
        ],
        "a": 0,
        "e": "HTML decisions should reflect the content's meaning and the browser behavior required."
      }
    ]
  },
  {
    "title": "Metadata for social previews",
    "slug": "html-02-metadata-for-social-previews",
    "summary": "Apply metadata for social previews in a real HTML document and verify the browser's interpretation.",
    "minutes": 15,
    "content": "## Learning purpose\n\nA page can expose metadata used when a link is shared. Open Graph properties commonly describe the title, summary, image and canonical page URL. These values belong in head and should match the page a visitor will actually see. Preview crawlers may cache results, so test with the platform's preview debugger and allow for cache refreshes. Social metadata improves the shared presentation; it does not replace a useful document title or page content.\n\n## Worked example\n\n```html\n<meta property=\"og:title\" content=\"A Guide to Balcony Herbs\">\n<meta property=\"og:description\" content=\"Choose containers, light and herbs for a small space.\">\n<meta property=\"og:type\" content=\"article\">\n<meta property=\"og:url\" content=\"https://example.com/guides/balcony-herbs\">\n<meta property=\"og:image\" content=\"https://example.com/images/balcony-herbs.jpg\">\n```\n\n## Browser investigation\n\nUse a minimal test document so that the feature is isolated. Inspect the element or metadata in devtools, then compare the source with the browser's interpretation. Change one value at a time and record what the browser or sharing preview does differently.\n\n## Practice task\n\nWrite Open Graph title, description, URL and image metadata for an article. Check that the image is publicly reachable and the URL is the canonical page URL.\n\n## Pitfalls and debugging\n\nAvoid copying a metadata or grouping pattern without checking whether it describes this page's actual content. Keep presentation concerns in CSS, document meaning in HTML, and test the result in the environment where the page will be used. If a value is not visible in the page body, inspect the document head or the relevant browser tooling rather than expecting it to appear as text.\n\n## Knowledge check\n\n**Question.** Which principle is most important when applying metadata for social previews?\n\n- Match the markup or metadata to the real meaning and purpose of the page.\n- Choose the option with the most attributes.\n- Use extra wrappers to make the source look complex.\n- Treat browser defaults as the design specification.\n\n**Answer:** Match the markup or metadata to the real meaning and purpose of the page. HTML should communicate the document accurately.\n\n## Further reading\n\n[MDN: Metadata for social previews](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Webpage_metadata)\n\n## Lesson recap\n\nYou can now explain when and why to use **metadata for social previews**, build a small example, and check the result in a browser.\n",
    "quiz": [
      {
        "q": "What is the key decision when using metadata for social previews?",
        "o": [
          "Match the markup or metadata to the page's real purpose",
          "Add attributes without a reason",
          "Use CSS as a substitute for document meaning",
          "Skip browser testing"
        ],
        "a": 0,
        "e": "HTML decisions should reflect the content's meaning and the browser behavior required."
      }
    ]
  },
  {
    "title": "Whitespace and character references",
    "slug": "html-03-whitespace-and-character-references",
    "summary": "Apply whitespace and character references in a real HTML document and verify the browser's interpretation.",
    "minutes": 12,
    "content": "## Learning purpose\n\nHTML collapses most runs of ordinary whitespace in rendered text. Adding several spaces or line breaks in source usually does not create the same spacing on screen. When a character has special meaning in markup, use the correct character reference: for example, &amp; represents an ampersand and &lt; represents a less-than sign. Prefer CSS for layout spacing and actual Unicode characters when they are safe and clear to use.\n\n## Worked example\n\n```html\n<p>Research, design &amp; build.</p>\n<p>Write the comparison as 5 &lt; 8.</p>\n<p>Use CSS margin to create separation.</p>\n```\n\n## Browser investigation\n\nUse a minimal test document so that the feature is isolated. Inspect the element or metadata in devtools, then compare the source with the browser's interpretation. Change one value at a time and record what the browser or sharing preview does differently.\n\n## Practice task\n\nCreate a paragraph that displays an ampersand and a less-than sign. Add multiple spaces in the source, then observe how the browser renders them. Use CSS when the goal is layout spacing.\n\n## Pitfalls and debugging\n\nAvoid copying a metadata or grouping pattern without checking whether it describes this page's actual content. Keep presentation concerns in CSS, document meaning in HTML, and test the result in the environment where the page will be used. If a value is not visible in the page body, inspect the document head or the relevant browser tooling rather than expecting it to appear as text.\n\n## Knowledge check\n\n**Question.** Which principle is most important when applying whitespace and character references?\n\n- Match the markup or metadata to the real meaning and purpose of the page.\n- Choose the option with the most attributes.\n- Use extra wrappers to make the source look complex.\n- Treat browser defaults as the design specification.\n\n**Answer:** Match the markup or metadata to the real meaning and purpose of the page. HTML should communicate the document accurately.\n\n## Further reading\n\n[MDN: Whitespace and character references](https://developer.mozilla.org/en-US/docs/Glossary/Character_reference)\n\n## Lesson recap\n\nYou can now explain when and why to use **whitespace and character references**, build a small example, and check the result in a browser.\n",
    "quiz": [
      {
        "q": "What is the key decision when using whitespace and character references?",
        "o": [
          "Match the markup or metadata to the page's real purpose",
          "Add attributes without a reason",
          "Use CSS as a substitute for document meaning",
          "Skip browser testing"
        ],
        "a": 0,
        "e": "HTML decisions should reflect the content's meaning and the browser behavior required."
      }
    ]
  },
  {
    "title": "Grouping related content",
    "slug": "html-04-grouping-related-content",
    "summary": "Apply grouping related content in a real HTML document and verify the browser's interpretation.",
    "minutes": 13,
    "content": "## Learning purpose\n\nThe div element groups content when no semantic element describes the relationship; span groups phrasing content inline. They provide hooks for CSS and JavaScript but add no meaning by themselves. Prefer section when the content forms a named thematic section, article for self-contained content, and fieldset for a related group of form controls. A wrapper should clarify structure or support a real implementation need, not multiply without purpose.\n\n## Worked example\n\n```html\n<section aria-labelledby=\"season-heading\">\n  <h2 id=\"season-heading\">This season</h2>\n  <div class=\"season-summary\">\n    <p>Plant herbs after the last frost.</p>\n    <span class=\"status\">Updated today</span>\n  </div>\n</section>\n```\n\n## Browser investigation\n\nUse a minimal test document so that the feature is isolated. Inspect the element or metadata in devtools, then compare the source with the browser's interpretation. Change one value at a time and record what the browser or sharing preview does differently.\n\n## Practice task\n\nGiven a card containing a heading, paragraph and status label, decide whether section, article, div and span each have a meaningful role. Explain which wrappers you would remove and why.\n\n## Pitfalls and debugging\n\nAvoid copying a metadata or grouping pattern without checking whether it describes this page's actual content. Keep presentation concerns in CSS, document meaning in HTML, and test the result in the environment where the page will be used. If a value is not visible in the page body, inspect the document head or the relevant browser tooling rather than expecting it to appear as text.\n\n## Knowledge check\n\n**Question.** Which principle is most important when applying grouping related content?\n\n- Match the markup or metadata to the real meaning and purpose of the page.\n- Choose the option with the most attributes.\n- Use extra wrappers to make the source look complex.\n- Treat browser defaults as the design specification.\n\n**Answer:** Match the markup or metadata to the real meaning and purpose of the page. HTML should communicate the document accurately.\n\n## Further reading\n\n[MDN: Grouping related content](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div)\n\n## Lesson recap\n\nYou can now explain when and why to use **grouping related content**, build a small example, and check the result in a browser.\n",
    "quiz": [
      {
        "q": "What is the key decision when using grouping related content?",
        "o": [
          "Match the markup or metadata to the page's real purpose",
          "Add attributes without a reason",
          "Use CSS as a substitute for document meaning",
          "Skip browser testing"
        ],
        "a": 0,
        "e": "HTML decisions should reflect the content's meaning and the browser behavior required."
      }
    ]
  },
  {
    "title": "Meaningful page titles",
    "slug": "html-05-meaningful-page-titles",
    "summary": "Apply meaningful page titles in a real HTML document and verify the browser's interpretation.",
    "minutes": 14,
    "content": "## Learning purpose\n\nA document title should identify the current page without forcing users to infer its purpose from a generic site name. A useful pattern is the specific page topic followed by the site or section name. Keep titles distinct across routes, avoid keyword stuffing, and update the title when a single-page application changes its primary view. The visible h1 and document title can differ, but they should describe the same page accurately.\n\n## Worked example\n\n```html\n<title>HTML Forms: Labels and Validation | Trendril</title>\n<h1>Build forms people can complete</h1>\n```\n\n## Browser investigation\n\nUse a minimal test document so that the feature is isolated. Inspect the element or metadata in devtools, then compare the source with the browser's interpretation. Change one value at a time and record what the browser or sharing preview does differently.\n\n## Practice task\n\nWrite distinct titles for a course overview, a lesson page and a module test. Check that each remains meaningful in a browser tab when several tabs from the same site are open.\n\n## Pitfalls and debugging\n\nAvoid copying a metadata or grouping pattern without checking whether it describes this page's actual content. Keep presentation concerns in CSS, document meaning in HTML, and test the result in the environment where the page will be used. If a value is not visible in the page body, inspect the document head or the relevant browser tooling rather than expecting it to appear as text.\n\n## Knowledge check\n\n**Question.** Which principle is most important when applying meaningful page titles?\n\n- Match the markup or metadata to the real meaning and purpose of the page.\n- Choose the option with the most attributes.\n- Use extra wrappers to make the source look complex.\n- Treat browser defaults as the design specification.\n\n**Answer:** Match the markup or metadata to the real meaning and purpose of the page. HTML should communicate the document accurately.\n\n## Further reading\n\n[MDN: Meaningful page titles](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/title)\n\n## Lesson recap\n\nYou can now explain when and why to use **meaningful page titles**, build a small example, and check the result in a browser.\n",
    "quiz": [
      {
        "q": "What is the key decision when using meaningful page titles?",
        "o": [
          "Match the markup or metadata to the page's real purpose",
          "Add attributes without a reason",
          "Use CSS as a substitute for document meaning",
          "Skip browser testing"
        ],
        "a": 0,
        "e": "HTML decisions should reflect the content's meaning and the browser behavior required."
      }
    ]
  }
];
