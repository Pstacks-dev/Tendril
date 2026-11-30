// Editorially authored second batch: HTML Beginner Practice (15 lessons).
export const htmlPracticeBatch = [
  {
    "title": "Build a semantic article page",
    "slug": "semantic-article-page",
    "summary": "Turn a plain collection of text into a page whose regions and reading order communicate its purpose.",
    "minutes": 12,
    "content": "## Concept and context\n\nSemantic HTML gives content a role that browsers, assistive technologies, search engines and future developers can understand. An article is appropriate when the content could make sense independently: a news story, recipe, product review or forum post. A section groups content around a subject and normally earns a heading. A div has no inherent meaning; it is useful when a neutral grouping hook is genuinely needed for styling or scripting. These elements are not interchangeable decoration. Choose them by asking what the content is, not what shape you want in CSS.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<main>\n  <article aria-labelledby=\"story-title\">\n    <header>\n      <p>Field notes · 6 min read</p>\n      <h1 id=\"story-title\">A small garden in a hot city</h1>\n    </header>\n    <p>Container gardens can make use of a sunny balcony.</p>\n    <section aria-labelledby=\"watering\">\n      <h2 id=\"watering\">A reliable watering routine</h2>\n      <p>Check the soil before watering again.</p>\n    </section>\n  </article>\n</main>\n```\n\n## Guided practice\n\nBuild an article page for a local community announcement. Include a clear article title, author or date metadata, and two headed sections. Explain why each article or section boundary exists.\n\n## Debugging notes\n\nDo not wrap every paragraph in a section. A section is a thematic grouping, not a generic spacing container. Avoid choosing article merely because the element name sounds more professional; the content should be independently distributable or reusable.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** A reader wants to syndicate a self-contained recipe from a page. Which element best represents that unit?\n\n- article\n- div\n- span\n- footer\n\n**Answer:** article. An article represents a self-contained composition that could stand on its own.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/article)\n\n## Lesson recap\n\nYou have practised build a semantic article page by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "A reader wants to syndicate a self-contained recipe from a page. Which element best represents that unit?",
        "o": [
          "article",
          "div",
          "span",
          "footer"
        ],
        "a": 0,
        "e": "An article represents a self-contained composition that could stand on its own."
      }
    ]
  },
  {
    "title": "Create useful page landmarks",
    "slug": "page-landmarks",
    "summary": "Use landmark elements to make large pages easier to navigate without changing their visual design.",
    "minutes": 13,
    "content": "## Concept and context\n\nLandmarks expose the major regions of an interface. header, nav, main, aside and footer provide recognizable structure, but their meaning depends on where and how they are used. A page should generally have one main content landmark. A navigation region should have a purpose; if there are multiple nav elements, give each a distinct accessible name. A header inside an article is not necessarily the page banner, and a footer inside a card is not necessarily the site footer. The element's context matters.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<header>\n  <a href=\"/\">Green Corner</a>\n  <nav aria-label=\"Primary\">\n    <a href=\"/plants\">Plants</a>\n    <a href=\"/guides\">Guides</a>\n  </nav>\n</header>\n<main id=\"content\">\n  <h1>Growing herbs indoors</h1>\n  <p>Start with a bright window.</p>\n</main>\n<footer>Contact the garden team</footer>\n```\n\n## Guided practice\n\nCreate a page with a primary navigation and a separate in-page table of contents. Name the two navigation regions so a screen-reader user can distinguish them. Use the browser accessibility tree to inspect the resulting landmarks.\n\n## Debugging notes\n\nDo not add role=\"main\" to a main element; native semantics already provide it. Do not create several unlabeled navigation landmarks that all sound identical in a screen-reader landmark list.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Which statement about main is correct?\n\n- It identifies the dominant content of the document\n- It is required around every section\n- It replaces the body element\n- It is only a visual layout container\n\n**Answer:** It identifies the dominant content of the document. Main identifies the document's dominant content region.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/main)\n\n## Lesson recap\n\nYou have practised create useful page landmarks by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Which statement about main is correct?",
        "o": [
          "It identifies the dominant content of the document",
          "It is required around every section",
          "It replaces the body element",
          "It is only a visual layout container"
        ],
        "a": 0,
        "e": "Main identifies the document's dominant content region."
      }
    ]
  },
  {
    "title": "Write alternative text for images",
    "slug": "image-alternative-text",
    "summary": "Decide what an image contributes and write alternative text that preserves that information.",
    "minutes": 14,
    "content": "## Concept and context\n\nAlternative text is a text replacement for an image's purpose in its current context. It is not automatically a literal inventory of everything visible. A photo that adds evidence or meaning needs a concise description of the relevant information. An image that merely decorates a page should usually have alt=\"\" so it does not interrupt the reading flow. If an image is the only content inside a link, its alternative text should communicate the link's destination or action. Complex charts may need a nearby long description or data table rather than an overloaded alt attribute.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<figure>\n  <img src=\"balcony-plan.jpg\" alt=\"Three herb pots arranged along the balcony rail, with the tallest pot at the left\">\n  <figcaption>The arrangement leaves the doorway clear.</figcaption>\n</figure>\n\n<!-- Decorative texture: -->\n<img src=\"paper-grain.png\" alt=\"\">\n```\n\n## Guided practice\n\nWrite alternative text for three cases: a meaningful garden photograph, a decorative divider, and a linked logo that returns to the homepage. Ask what information a person would lose if the image disappeared.\n\n## Debugging notes\n\nAvoid starting every alternative with “image of”. Do not repeat a caption word for word when it adds no new information. Never put essential instructions only inside an image without a text equivalent.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** A faint decorative flourish sits behind a heading and conveys no information. What alt value is appropriate?\n\n- An empty string\n- A long visual description\n- The filename\n- The word decorative\n\n**Answer:** An empty string. An empty alt value tells assistive technology to ignore a purely decorative image.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://www.w3.org/WAI/tutorials/images/)\n\n## Lesson recap\n\nYou have practised write alternative text for images by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "A faint decorative flourish sits behind a heading and conveys no information. What alt value is appropriate?",
        "o": [
          "An empty string",
          "A long visual description",
          "The filename",
          "The word decorative"
        ],
        "a": 0,
        "e": "An empty alt value tells assistive technology to ignore a purely decorative image."
      }
    ]
  },
  {
    "title": "Choose image formats and responsive sources",
    "slug": "responsive-image-sources",
    "summary": "Serve an image that suits the available layout and device instead of forcing every visitor to download the largest file.",
    "minutes": 15,
    "content": "## Concept and context\n\nHTML offers two related tools. srcset and sizes let the browser choose among alternate resolutions of the same image, while picture with source elements lets you offer different crops or formats under media or type conditions. The browser selects a candidate; it does not blindly download every source. The fallback img remains essential because it supplies the image's semantic alternative text and a usable default. Responsive image markup is most valuable when image dimensions or crop choices materially affect loading cost or composition.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<picture>\n  <source\n    type=\"image/avif\"\n    srcset=\"garden-640.avif 640w, garden-1280.avif 1280w\"\n    sizes=\"(max-width: 700px) 100vw, 50vw\">\n  <img src=\"garden-1280.jpg\"\n       srcset=\"garden-640.jpg 640w, garden-1280.jpg 1280w\"\n       sizes=\"(max-width: 700px) 100vw, 50vw\"\n       alt=\"Raised herb beds beside a brick wall\">\n</picture>\n```\n\n## Guided practice\n\nPrepare small and large versions of one photograph. Use srcset and sizes for resolution selection, then test the page at different viewport widths and inspect the chosen resource in the Network panel.\n\n## Debugging notes\n\nDo not list multiple width descriptors without matching real image dimensions. The sizes attribute describes rendered slot width, not the file's pixel width. Keep a valid img fallback.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** What is the main purpose of sizes when using width-descriptor srcset candidates?\n\n- To describe the expected rendered slot width\n- To set the image's alt text\n- To force all candidates to download\n- To define the image's intrinsic height\n\n**Answer:** To describe the expected rendered slot width. Sizes helps the browser estimate which source width is appropriate for the rendered slot.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images)\n\n## Lesson recap\n\nYou have practised choose image formats and responsive sources by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "What is the main purpose of sizes when using width-descriptor srcset candidates?",
        "o": [
          "To describe the expected rendered slot width",
          "To set the image's alt text",
          "To force all candidates to download",
          "To define the image's intrinsic height"
        ],
        "a": 0,
        "e": "Sizes helps the browser estimate which source width is appropriate for the rendered slot."
      }
    ]
  },
  {
    "title": "Pair images with captions",
    "slug": "figure-and-figcaption",
    "summary": "Keep a visual and its explanation together when the explanation belongs to that specific item.",
    "minutes": 16,
    "content": "## Concept and context\n\nfigure represents self-contained content that is referenced as a unit from the main flow. It can contain an image, code sample, illustration, diagram or other material. figcaption provides the figure's caption and must be a child of figure. The caption is not a replacement for useful alternative text: alt communicates the image's essential information when the image cannot be perceived, while the caption can add context for everyone. A figure is optional; a standalone image does not need one simply to be valid HTML.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<figure>\n  <img src=\"rain-gauge.jpg\" alt=\"A marked glass rain gauge showing 18 millimetres\">\n  <figcaption>Rainfall recorded in the school garden on Monday morning.</figcaption>\n</figure>\n```\n\n## Guided practice\n\nAdd a diagram to a lesson page and write a caption that explains why the diagram matters. Then write alternative text that communicates its essential content without copying the caption.\n\n## Debugging notes\n\nDo not use figure as a generic card wrapper. If the caption describes an entire section rather than one self-contained item, a heading or paragraph may be a better fit.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Which element is designed to provide a caption for its parent figure?\n\n- figcaption\n- caption\n- label\n- summary\n\n**Answer:** figcaption. Figcaption is the caption element associated with its parent figure.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure)\n\n## Lesson recap\n\nYou have practised pair images with captions by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Which element is designed to provide a caption for its parent figure?",
        "o": [
          "figcaption",
          "caption",
          "label",
          "summary"
        ],
        "a": 0,
        "e": "Figcaption is the caption element associated with its parent figure."
      }
    ]
  },
  {
    "title": "Add audio with accessible controls",
    "slug": "audio-controls",
    "summary": "Embed sound while ensuring visitors can start, stop and understand the media.",
    "minutes": 12,
    "content": "## Concept and context\n\nThe audio element gives the browser native media playback. The controls attribute exposes browser-provided controls; without it, the media may be inaccessible unless you build a complete custom controller. Provide fallback text for browsers that do not support the element, and consider captions or a transcript so the information is available without hearing the recording. Do not autoplay sound: unexpected audio interrupts users and can create serious accessibility problems. Use preload thoughtfully because downloading media before a visitor requests it can waste bandwidth.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<audio controls preload=\"metadata\">\n  <source src=\"welcome.ogg\" type=\"audio/ogg\">\n  <source src=\"welcome.mp3\" type=\"audio/mpeg\">\n  <p>Your browser cannot play this recording.\n     <a href=\"welcome.mp3\">Download the audio</a>.</p>\n</audio>\n<p><a href=\"welcome-transcript.html\">Read the transcript</a></p>\n```\n\n## Guided practice\n\nEmbed a short spoken introduction with controls, two supported formats and a transcript link. Test keyboard operation and confirm the controls remain usable at a narrow viewport.\n\n## Debugging notes\n\nDo not autoplay audio or rely on an icon-only custom player with no accessible name. A transcript should include meaningful spoken information, not merely a note that audio exists.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Which attribute displays the browser's native playback controls?\n\n- controls\n- autoplay\n- muted\n- loop\n\n**Answer:** controls. Controls requests the browser's native audio controls.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio)\n\n## Lesson recap\n\nYou have practised add audio with accessible controls by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Which attribute displays the browser's native playback controls?",
        "o": [
          "controls",
          "autoplay",
          "muted",
          "loop"
        ],
        "a": 0,
        "e": "Controls requests the browser's native audio controls."
      }
    ]
  },
  {
    "title": "Provide captions for video",
    "slug": "video-captions",
    "summary": "Make spoken dialogue and meaningful sound information available to people who cannot hear the video.",
    "minutes": 13,
    "content": "## Concept and context\n\nCaptions are synchronized text for dialogue and relevant sounds. A track element with kind=\"captions\" points to a WebVTT file, while kind=\"subtitles\" commonly represents dialogue translated or transcribed without all sound cues. A video may also need a transcript, audio description or descriptive text depending on what visual information is essential. Native controls make playback available, but they do not make the media itself accessible. Review captions for timing, speaker identification and meaningful non-speech audio.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<video controls width=\"640\" poster=\"workshop-poster.jpg\">\n  <source src=\"workshop.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"workshop-en.vtt\"\n         srclang=\"en\" label=\"English\" default>\n  Your browser does not support embedded video.\n</video>\n```\n\n## Guided practice\n\nCreate a short WebVTT caption file for a 20-second clip. Include speaker labels and a meaningful sound cue. Test the captions using the browser's media controls.\n\n## Debugging notes\n\nDo not confuse a poster image with captions. Captions are time-based text. Check that the track URL loads and that timestamps use the WebVTT format.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Which element associates a timed text track with a video?\n\n- track\n- source\n- caption\n- figcaption\n\n**Answer:** track. Track associates timed text such as captions with audio or video.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/track)\n\n## Lesson recap\n\nYou have practised provide captions for video by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Which element associates a timed text track with a video?",
        "o": [
          "track",
          "source",
          "caption",
          "figcaption"
        ],
        "a": 0,
        "e": "Track associates timed text such as captions with audio or video."
      }
    ]
  },
  {
    "title": "Structure data with an HTML table",
    "slug": "data-table-structure",
    "summary": "Use a table when the relationships between rows and columns are meaningful data relationships.",
    "minutes": 14,
    "content": "## Concept and context\n\nA data table is a two-dimensional relationship. table contains the structure, tr creates rows, th identifies header cells, and td contains data cells. A caption gives the table a short name or description. Do not use tables to position page sections; layout tables obscure responsive behavior and create confusing reading order. Keep tables simple where possible. If a header applies to a row or column, mark its scope so assistive technology can associate data with the correct heading.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<table>\n  <caption>Weekly seedling checks</caption>\n  <thead>\n    <tr><th scope=\"col\">Plant</th><th scope=\"col\">Monday</th><th scope=\"col\">Friday</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\">Basil</th><td>Moist</td><td>Dry</td></tr>\n    <tr><th scope=\"row\">Mint</th><td>Moist</td><td>Moist</td></tr>\n  </tbody>\n</table>\n```\n\n## Guided practice\n\nBuild a small table comparing three course modules by duration and assessment type. Add a caption and identify row and column headers. Explain why this information is tabular rather than a list.\n\n## Debugging notes\n\nDo not use th just to make text bold; use it for a genuine header. Avoid merging cells unless the relationship is clear, because complex spans can make navigation harder.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Which cell element marks a header in a data table?\n\n- th\n- td\n- tr\n- thead\n\n**Answer:** th. Th identifies a header cell; scope can clarify whether it labels a row or column.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics)\n\n## Lesson recap\n\nYou have practised structure data with an html table by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Which cell element marks a header in a data table?",
        "o": [
          "th",
          "td",
          "tr",
          "thead"
        ],
        "a": 0,
        "e": "Th identifies a header cell; scope can clarify whether it labels a row or column."
      }
    ]
  },
  {
    "title": "Connect complex table headers",
    "slug": "table-header-associations",
    "summary": "Make multi-level table headings understandable when a cell belongs to more than one header.",
    "minutes": 15,
    "content": "## Concept and context\n\nSimple tables can often be understood from th with scope=\"row\" or scope=\"col\". When a table has grouped headers or irregular relationships, headers and id can create explicit associations. Each header cell receives a unique id; a data cell lists the relevant header ids in its headers attribute. This is powerful but should be a last resort: a simpler table is easier to navigate and maintain. Consider splitting a complicated table into smaller tables if users struggle to follow the relationships.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<table>\n  <caption>Quarterly attendance</caption>\n  <tr><th rowspan=\"2\" id=\"team\">Team</th><th colspan=\"2\" id=\"q1\">Quarter 1</th></tr>\n  <tr><th id=\"jan\">January</th><th id=\"feb\">February</th></tr>\n  <tr><th id=\"design\">Design</th><td headers=\"design q1 jan\">24</td><td headers=\"design q1 feb\">21</td></tr>\n</table>\n```\n\n## Guided practice\n\nSketch a grouped table for two departments, each with two monthly values. Give each header a unique id and explicitly associate one data cell with its row, group and month headers.\n\n## Debugging notes\n\nDo not add headers attributes to every cell in a simple two-column table without need. Ensure each referenced id exists and is unique across the document.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** What does the headers attribute on a data cell contain?\n\n- IDs of header cells associated with that data cell\n- CSS class names for styling\n- The visible text of every row\n- A URL to the table caption\n\n**Answer:** IDs of header cells associated with that data cell. Headers contains the IDs of the header cells that apply to the data cell.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td)\n\n## Lesson recap\n\nYou have practised connect complex table headers by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "What does the headers attribute on a data cell contain?",
        "o": [
          "IDs of header cells associated with that data cell",
          "CSS class names for styling",
          "The visible text of every row",
          "A URL to the table caption"
        ],
        "a": 0,
        "e": "Headers contains the IDs of the header cells that apply to the data cell."
      }
    ]
  },
  {
    "title": "Build a form with explicit labels",
    "slug": "form-label-associations",
    "summary": "Make each form control understandable before a visitor enters information.",
    "minutes": 16,
    "content": "## Concept and context\n\nA label gives a control its accessible name and a larger clickable target. The for attribute on label must match the id of its control. Wrapping the control inside label is another valid association pattern. Placeholder text is not a substitute: it disappears or becomes difficult to read after typing and is not a persistent label. Group related controls with fieldset and legend when a shared question or category applies. A clear label should describe the expected information, not merely repeat the control's technical type.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<form action=\"/subscribe\" method=\"post\">\n  <label for=\"email\">Email address</label>\n  <input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required>\n  <button type=\"submit\">Subscribe</button>\n</form>\n```\n\n## Guided practice\n\nCreate a sign-up form with name, email and preferred contact method. Associate every label, use suitable autocomplete tokens, and inspect each control's accessible name in browser developer tools.\n\n## Debugging notes\n\nDo not duplicate an id or mismatch for and id values. A label that says only “Input” does not tell users what information is expected.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** How does a label's for attribute associate with a form control?\n\n- It matches the control's unique id\n- It matches the control's name attribute\n- It points to the form action URL\n- It sets the placeholder text\n\n**Answer:** It matches the control's unique id. The for value must match the control's id.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://www.w3.org/WAI/tutorials/forms/labels/)\n\n## Lesson recap\n\nYou have practised build a form with explicit labels by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "How does a label's for attribute associate with a form control?",
        "o": [
          "It matches the control's unique id",
          "It matches the control's name attribute",
          "It points to the form action URL",
          "It sets the placeholder text"
        ],
        "a": 0,
        "e": "The for value must match the control's id."
      }
    ]
  },
  {
    "title": "Choose input types and autocomplete",
    "slug": "input-types-autocomplete",
    "summary": "Use native input types to give browsers enough information to provide appropriate keyboards, validation and autofill.",
    "minutes": 12,
    "content": "## Concept and context\n\nThe type attribute communicates what kind of value a control expects. email, tel, url, number, date and search can influence validation, mobile keyboards and browser UI. The name attribute identifies the submitted field; id connects labels and scripts. autocomplete tokens tell the browser what a value represents, such as name, email or postal-code. Pick a type based on the data and user task, not simply on the visual control you prefer. A number input is for quantities, not identifiers such as phone numbers or account codes.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<label for=\"phone\">Phone number</label>\n<input id=\"phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\">\n\n<label for=\"start\">Preferred start date</label>\n<input id=\"start\" name=\"start-date\" type=\"date\">\n```\n\n## Guided practice\n\nBuild a contact form with email, telephone, website and date fields. On a phone-sized viewport, test the keyboard offered for each field. Explain why telephone numbers should not be treated as arithmetic quantities.\n\n## Debugging notes\n\nDo not use type=\"number\" for values with leading zeros or symbols. Autocomplete tokens are standardized hints; arbitrary labels may prevent browsers from recognizing the field.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Which input type is most appropriate for a phone number?\n\n- tel\n- number\n- range\n- text with no label\n\n**Answer:** tel. Tel is intended for telephone numbers and can prompt a suitable mobile keyboard.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input)\n\n## Lesson recap\n\nYou have practised choose input types and autocomplete by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Which input type is most appropriate for a phone number?",
        "o": [
          "tel",
          "number",
          "range",
          "text with no label"
        ],
        "a": 0,
        "e": "Tel is intended for telephone numbers and can prompt a suitable mobile keyboard."
      }
    ]
  },
  {
    "title": "Choose between buttons and links",
    "slug": "button-versus-link",
    "summary": "Select the native control whose behavior matches the user's intention: navigation or an action.",
    "minutes": 13,
    "content": "## Concept and context\n\nA link moves a visitor to a resource or location. A button performs an action in the current interface, such as submitting a form, opening a dialog or toggling a setting. These controls have different keyboard behavior, context-menu options and expectations. A clickable div may look similar after styling, but it does not automatically provide the semantics and keyboard support of a native control. Use the correct element first, then style it to match the design.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<a href=\"/account/settings\">Account settings</a>\n\n<button type=\"button\" id=\"show-help\">Show help</button>\n\n<form action=\"/search\" method=\"get\">\n  <label for=\"q\">Search lessons</label>\n  <input id=\"q\" name=\"q\">\n  <button type=\"submit\">Search</button>\n</form>\n```\n\n## Guided practice\n\nAudit a page containing five clickable items. Classify each as navigation, form submission or an in-page action, then replace any generic clickable element with the appropriate native element.\n\n## Debugging notes\n\nDo not use a link with href=\"#\" as a button. Inside a form, a button defaults to submit unless its type is specified; set type=\"button\" for actions that must not submit.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** A control opens a settings dialog without changing the URL. Which element is the natural choice?\n\n- button\n- a without href\n- span\n- img\n\n**Answer:** button. Opening a dialog is an action in the current interface, so a button is appropriate.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)\n\n## Lesson recap\n\nYou have practised choose between buttons and links by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "A control opens a settings dialog without changing the URL. Which element is the natural choice?",
        "o": [
          "button",
          "a without href",
          "span",
          "img"
        ],
        "a": 0,
        "e": "Opening a dialog is an action in the current interface, so a button is appropriate."
      }
    ]
  },
  {
    "title": "Create a disclosure with details and summary",
    "slug": "native-disclosure",
    "summary": "Use the browser's built-in disclosure widget for content that visitors may choose to expand.",
    "minutes": 14,
    "content": "## Concept and context\n\ndetails creates a disclosure widget whose contents can be shown or hidden. summary supplies the visible label that toggles the disclosure and should be its first child. The open attribute makes the content initially expanded. Native behavior includes keyboard support and an exposed expanded/collapsed state, avoiding a custom JavaScript toggle for a simple disclosure. This is suitable for supplementary explanations or frequently asked questions, but do not hide information that visitors must see to complete a task.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<details>\n  <summary>Why does the page ask for an email address?</summary>\n  <p>We use it to send the requested course updates.\n     You can unsubscribe at any time.</p>\n</details>\n\n<details open>\n  <summary>Installation requirements</summary>\n  <p>A modern browser and a text editor are enough.</p>\n</details>\n```\n\n## Guided practice\n\nBuild three FAQ disclosures. Give each summary a concise question, place the answer inside its details element and test opening it with the keyboard. Decide whether one item should start open and justify that choice.\n\n## Debugging notes\n\nDo not put interactive controls such as buttons or links inside summary unless you have carefully considered the nested interaction. Avoid using disclosure for primary navigation or critical warnings that should not be hidden.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Which child provides the clickable label for a details disclosure?\n\n- summary\n- legend\n- caption\n- label\n\n**Answer:** summary. Summary is the visible label that toggles its parent details element.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details)\n\n## Lesson recap\n\nYou have practised create a disclosure with details and summary by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Which child provides the clickable label for a details disclosure?",
        "o": [
          "summary",
          "legend",
          "caption",
          "label"
        ],
        "a": 0,
        "e": "Summary is the visible label that toggles its parent details element."
      }
    ]
  },
  {
    "title": "Embed external content responsibly",
    "slug": "iframe-embedding",
    "summary": "Understand the security, accessibility and performance trade-offs of embedding another page inside your document.",
    "minutes": 15,
    "content": "## Concept and context\n\nAn iframe creates a nested browsing context. Its title should describe the embedded content so assistive-technology users can decide whether to enter it. The embedded document has its own URL, scripts and security context. sandbox can restrict capabilities; grant only the permissions the embed genuinely needs. loading=\"lazy\" can defer offscreen content. Embedding a third-party page also introduces privacy, tracking and availability considerations, so offer a direct link when the embedded content fails or is blocked.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<iframe\n  src=\"https://example.org/map\"\n  title=\"Map showing the community garden location\"\n  loading=\"lazy\"\n  sandbox=\"allow-scripts allow-same-origin\">\n</iframe>\n<p><a href=\"https://example.org/map\">Open the map separately</a></p>\n```\n\n## Guided practice\n\nAdd an embedded map or video to a mock event page. Give it a meaningful title, defer loading when appropriate and provide a direct link. Review the permissions required by the provider before adding sandbox tokens.\n\n## Debugging notes\n\nDo not assume sandbox is a harmless decoration: permissions change what the embedded page can do. Avoid allowing more capabilities than necessary, and do not omit the iframe title.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** Why should an iframe have a descriptive title?\n\n- To identify the embedded content to users of assistive technology\n- To set the iframe's CSS width\n- To provide its authentication password\n- To replace the src URL\n\n**Answer:** To identify the embedded content to users of assistive technology. A descriptive title lets users understand the purpose of the nested browsing context.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)\n\n## Lesson recap\n\nYou have practised embed external content responsibly by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "Why should an iframe have a descriptive title?",
        "o": [
          "To identify the embedded content to users of assistive technology",
          "To set the iframe's CSS width",
          "To provide its authentication password",
          "To replace the src URL"
        ],
        "a": 0,
        "e": "A descriptive title lets users understand the purpose of the nested browsing context."
      }
    ]
  },
  {
    "title": "Validate HTML and debug markup",
    "slug": "html-validation-workflow",
    "summary": "Use validation and browser inspection as complementary ways to find structural mistakes.",
    "minutes": 16,
    "content": "## Concept and context\n\nA validator checks markup against HTML conformance rules and can identify mismatched tags, invalid attributes, duplicate IDs and other problems. It cannot decide whether your content is well written, whether alternative text is meaningful or whether the page is easy to use. Browser developer tools reveal the parsed DOM, computed accessibility information and runtime behavior. A browser may repair invalid source automatically, so a page that appears to render is not proof that its markup is correct. Treat each diagnostic as evidence to investigate, not as a score to chase blindly.\n\n## Worked example\n\nRead the markup line by line. Identify which elements provide structure, which attributes provide relationships, and what native browser behavior the visitor receives.\n\n```html\n<!-- A common mistake: duplicate id values -->\n<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\">\n<label for=\"email\">Backup email</label>\n<input id=\"email\" name=\"backup-email\">\n\n<!-- Give the second control its own id and matching label. -->\n```\n\n## Guided practice\n\nRun a small page through the Nu HTML Checker. Fix one structural error and one accessibility issue, then inspect the browser DOM to verify that the corrected source produces the intended structure.\n\n## Debugging notes\n\nDo not silence a warning without understanding it. Some warnings are contextual, but duplicate IDs and broken label associations can cause real navigation and form problems.\n\nWhen checking your result, inspect both the source and the browser's parsed DOM. Try keyboard-only use and, where relevant, inspect the accessibility tree. A page that looks correct with a mouse can still have missing names, confusing relationships or an unexpected focus order.\n\n## Knowledge check\n\n**Question.** What is a limitation of an HTML validator?\n\n- It cannot judge whether alternative text is meaningful in context\n- It cannot detect mismatched tags\n- It cannot identify invalid attributes\n- It cannot report duplicate IDs\n\n**Answer:** It cannot judge whether alternative text is meaningful in context. Validation checks conformance but cannot judge the quality or contextual usefulness of content.\n\n**Apply the idea:** Explain how this choice would affect a visitor using a keyboard or assistive technology. Give one example from the page you built.\n\n## Further reading\n\n[MDN / W3C: topic reference](https://validator.w3.org/nu/)\n\n## Lesson recap\n\nYou have practised validate html and debug markup by connecting the HTML concept to browser behavior, testing it in a realistic context and identifying a failure mode to avoid.",
    "quiz": [
      {
        "q": "What is a limitation of an HTML validator?",
        "o": [
          "It cannot judge whether alternative text is meaningful in context",
          "It cannot detect mismatched tags",
          "It cannot identify invalid attributes",
          "It cannot report duplicate IDs"
        ],
        "a": 0,
        "e": "Validation checks conformance but cannot judge the quality or contextual usefulness of content."
      }
    ]
  }
];
