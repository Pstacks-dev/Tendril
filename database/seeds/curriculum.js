import {reactTrack,reactCourse} from './reactCourse.js';
import {tailwindTrack,tailwindCourse} from './tailwindCourse.js';
export const tracks=[
  {
    "slug": "html",
    "title": "HTML",
    "description": "Give the browser a document worth understanding.",
    "tint": "#d8e4c4"
  },
  {
    "slug": "css",
    "title": "CSS",
    "description": "Turn structure into interfaces that feel considered.",
    "tint": "#e7d6b9"
  },
  {
    "slug": "javascript",
    "title": "JavaScript",
    "description": "Make the page respond to real people and real data.",
    "tint": "#e8e7b1"
  }
];
export const courses=[
  {
    "track": "html",
    "slug": "html-complete-path",
    "title": "HTML: Structure the Web",
    "description": "From your first semantic document to accessible, production-ready page structures.",
    "level": "Beginner to Advanced",
    "minutes": 298,
    "modules": [
      {
        "title": "Beginner",
        "description": "Build the foundations with guided examples and short practice tasks.",
        "lessons": [
          {
            "slug": "document-skeleton",
            "title": "The document skeleton",
            "summary": "Set up a page the browser can parse predictably.",
            "minutes": 9,
            "content": "A browser reads a document, not a screenshot. Start with the doctype, then declare the document language on the html element. The head contains metadata such as the character encoding, viewport and title; the body contains the content people interact with.\n\nThe doctype triggers standards mode. UTF-8 keeps punctuation and international characters consistent. The viewport meta tag tells mobile browsers to use the device width rather than shrinking a desktop-width page.\n\n```html\n<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Field Notes</title>\n</head>\n<body><h1>Field Notes</h1></body>\n</html>\n```\n\n**Try it:** remove the viewport tag in device emulation and observe the layout viewport. Restore it before continuing.",
            "quiz": [
              {
                "q": "What does the doctype tell the browser?",
                "o": [
                  "Use standards mode",
                  "Load a CSS file",
                  "Set the page language",
                  "Create the body"
                ],
                "a": 0,
                "e": "The doctype declaration triggers standards mode in modern browsers."
              },
              {
                "q": "Where does the title element belong?",
                "o": [
                  "Inside body",
                  "Inside head",
                  "Inside footer",
                  "Inside a paragraph"
                ],
                "a": 1,
                "e": "The title is document metadata and belongs in head."
              }
            ]
          },
          {
            "slug": "headings-outline",
            "title": "Headings describe structure",
            "summary": "Create a navigable outline instead of choosing tags by size.",
            "minutes": 8,
            "content": "Headings are navigation landmarks inside the document. A screen-reader user can list headings and jump to a section, so heading text should describe the content that follows. Start with a clear h1 for the page topic, use h2 for major sections and h3 for subsections. Do not skip levels just because the default font size looks better.\n\nUse CSS to change appearance; use heading elements to describe hierarchy. Paragraphs are for prose, not for vertical spacing. An ordered list implies sequence, while an unordered list groups items with no required order.\n\n**Try it:** outline a recipe with one h1, three h2 sections and an ordered list for the method. Read only the headings: does the structure still make sense?",
            "quiz": [
              {
                "q": "Why should heading levels follow a logical hierarchy?",
                "o": [
                  "To preserve a navigable outline",
                  "To force font sizes",
                  "To add margins",
                  "To load images"
                ],
                "a": 0,
                "e": "Heading levels communicate relationships and support section navigation."
              },
              {
                "q": "Which list suits numbered installation steps?",
                "o": [
                  "Unordered list",
                  "Description list",
                  "Ordered list",
                  "Navigation list"
                ],
                "a": 2,
                "e": "An ordered list expresses a sequence where order matters."
              }
            ]
          },
          {
            "slug": "links-that-work",
            "title": "Links that explain their destination",
            "summary": "Write useful anchors and understand relative URLs.",
            "minutes": 10,
            "content": "An anchor with href navigates to a resource. Its text should make sense when read out of context: “Read the accessibility checklist” is better than “click here”. A button performs an action in the current interface; an anchor takes someone somewhere. Choosing the right element gives keyboard users familiar behavior.\n\nRelative URLs resolve from the current document location. ../images/logo.svg moves up one directory; /courses starts at the site root. For a new tab, pair target=\"_blank\" with rel=\"noopener noreferrer\".\n\n**Try it:** create a “Jump to pricing” link using href=\"#pricing\" and an element whose id is pricing.",
            "quiz": [
              {
                "q": "Which element should open a dialog?",
                "o": [
                  "An anchor without href",
                  "A button",
                  "A span",
                  "A heading"
                ],
                "a": 1,
                "e": "Buttons represent actions; anchors represent navigation."
              },
              {
                "q": "What does ../ mean in a relative URL?",
                "o": [
                  "Go to site root",
                  "Go up one directory",
                  "Open another domain",
                  "Remove extension"
                ],
                "a": 1,
                "e": "The double-dot path segment refers to the parent directory."
              }
            ]
          },
          {
            "slug": "images-and-alt",
            "title": "Images with a purpose",
            "summary": "Write useful alternative text and reserve image space.",
            "minutes": 10,
            "content": "The alt attribute is a text alternative, not a caption. Describe the information an image contributes. If an image is purely decorative, use alt=\"\" so assistive technology can skip it. A chart needs a concise alternative plus the underlying data or a nearby detailed explanation.\n\nWidth and height attributes let the browser reserve the correct aspect ratio before the file downloads, reducing layout shift. Lazy-load below-the-fold images, but do not lazy-load the main hero image if it is likely to be the page’s largest contentful paint.\n\n```html\n<img src=\"market.jpg\" alt=\"A vendor arranging oranges\" width=\"1200\" height=\"800\">\n```\n\n**Try it:** decide whether a decorative texture needs alt text. What information would be lost if it disappeared?",
            "quiz": [
              {
                "q": "What is the right alt value for a decorative image?",
                "o": [
                  "alt=\"decorative image\"",
                  "No alt attribute",
                  "alt=\"\"",
                  "alt=\"photo\""
                ],
                "a": 2,
                "e": "An empty alt marks the image as decorative."
              },
              {
                "q": "Why specify image dimensions?",
                "o": [
                  "Change quality",
                  "Reserve layout space",
                  "Enable lazy loading",
                  "Add rounded corners"
                ],
                "a": 1,
                "e": "Known dimensions let the browser calculate aspect ratio before download."
              }
            ]
          },
          {
            "slug": "semantic-landmarks",
            "title": "Landmarks make pages easier to navigate",
            "summary": "Use main, nav, header and footer according to meaning.",
            "minutes": 11,
            "content": "Semantic elements describe the role of a region. header is introductory content for a page or section; nav groups major navigation; main contains the dominant page content; footer contains closing information. A page should generally have one visible main region.\n\nA section should usually have a heading and represent a thematic grouping. An article should make sense as a self-contained composition, such as a forum post or news story. Use a plain div when no semantic element fits. Semantic HTML is not a contest to use the most special tags.\n\n**Try it:** sketch the landmarks for a blog article with a related-posts sidebar.",
            "quiz": [
              {
                "q": "Which element contains the page’s dominant unique content?",
                "o": [
                  "main",
                  "aside",
                  "footer",
                  "summary"
                ],
                "a": 0,
                "e": "The main element identifies the dominant content of the document body."
              },
              {
                "q": "When is article a good choice?",
                "o": [
                  "Every layout wrapper",
                  "Self-contained content",
                  "Only blog homepages",
                  "Decorative images"
                ],
                "a": 1,
                "e": "An article is independently distributable or reusable content."
              }
            ]
          },
          {
            "slug": "metadata-basics",
            "title": "Metadata that describes a page",
            "summary": "Write titles, descriptions, language and viewport metadata.",
            "minutes": 9,
            "content": "Metadata helps browsers, search engines and link previews understand a page. The title appears in the browser tab and is often the first label in search results. A description is a concise summary, not a list of repeated keywords. Set the document language on the html element so assistive technology can choose pronunciation rules. The viewport declaration tells mobile browsers to use the device width. Metadata belongs in head because it describes the document rather than appearing as page content.\n\n```html\n<meta name=\"description\" content=\"A practical guide to urban gardening\">\n```\n\n**Try it:** build a lesson page with distinct title and description values. Compare the browser tab, search-preview text and visible page heading.",
            "quiz": [
              {
                "q": "Which element sets the browser-tab title?",
                "o": [
                  "meta",
                  "title",
                  "header",
                  "caption"
                ],
                "a": 1,
                "e": "The title element in head sets the document title."
              }
            ]
          },
          {
            "slug": "text-emphasis",
            "title": "Emphasis with meaning",
            "summary": "Choose strong and em based on meaning, not visual weight.",
            "minutes": 10,
            "content": "Use strong when the importance of a phrase matters and em when stress changes the meaning of a sentence. Browsers style these elements by default, but the semantic meaning is more important than their default appearance. Use CSS when you only need a visual weight or italic style. Avoid using bold and italic as a substitute for a real heading or a meaningful callout.\n\n\u00060\n<p><strong>Warning:</strong> save your work first.</p>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which element marks strong importance?",
                "o": [
                  "b",
                  "strong",
                  "small",
                  "mark"
                ],
                "a": 1,
                "e": "Strong conveys importance, seriousness or urgency."
              }
            ]
          },
          {
            "slug": "lists-and-description",
            "title": "Choose the right list",
            "summary": "Represent sequences, collections and term definitions.",
            "minutes": 11,
            "content": "An unordered list groups items when sequence does not matter. An ordered list communicates a sequence such as steps or rankings. A description list pairs terms with explanations and can be useful for glossaries or metadata. Do not use lists only to create indentation; choose them when the content itself is a collection. Nest lists only when a sub-list genuinely belongs to one parent item.\n\n\u00060\n<dl><dt>DOM</dt><dd>The browser document tree.</dd></dl>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which list is designed for term-and-definition pairs?",
                "o": [
                  "ol",
                  "ul",
                  "dl",
                  "menu"
                ],
                "a": 2,
                "e": "A description list uses dt terms and dd descriptions."
              }
            ]
          },
          {
            "slug": "file-paths",
            "title": "Understand file paths",
            "summary": "Link pages and assets with reliable relative and root paths.",
            "minutes": 9,
            "content": "A relative path is resolved from the current document URL. A path beginning with / starts at the site root. The segment ./ means the current directory and ../ means the parent directory. File names and letter casing matter on Linux hosting even when local development on another operating system appears forgiving. Keep assets in predictable folders and avoid fragile paths that depend on a page being opened from one specific nested route.\n\n\u00060\n<img src=\"assets/logo.svg\" alt=\"Trendril\">\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What does a leading slash mean in a URL path?",
                "o": [
                  "Current folder",
                  "Site root",
                  "Parent folder",
                  "External website"
                ],
                "a": 1,
                "e": "A leading slash makes the path root-relative."
              }
            ]
          },
          {
            "slug": "tables-for-data",
            "title": "Tables for tabular data",
            "summary": "Use table headers and captions to describe relationships.",
            "minutes": 10,
            "content": "Use a table when the relationship between row and column values matters. A caption identifies the table, while th marks a header cell. The scope attribute helps communicate whether a header applies to a row or column. Do not use tables for page layout: CSS Grid and Flexbox are designed for layout and adapt more reliably to different screens.\n\n\u00060\n<table><caption>Workshop schedule</caption><thead><tr><th scope=\"col\">Day</th><th scope=\"col\">Topic</th></tr></thead><tbody><tr><td>Mon</td><td>HTML</td></tr></tbody></table>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which element identifies a header cell?",
                "o": [
                  "td",
                  "th",
                  "tr",
                  "thead"
                ],
                "a": 1,
                "e": "The th element marks a table header cell."
              }
            ]
          }
        ]
      },
      {
        "title": "Intermediate",
        "description": "Apply core skills to real interface and browser problems.",
        "lessons": [
          {
            "slug": "labels-and-inputs",
            "title": "Labels and input purpose",
            "summary": "Connect every field to a visible, understandable label.",
            "minutes": 9,
            "content": "A label gives a form control its accessible name. The explicit pattern uses for on the label and a matching unique id on the input. Clicking the label focuses the field and enlarges the target on touch screens. Placeholder text is a hint, not a replacement: it disappears when someone types and often has weak contrast.\n\nChoose input types that match the data. email provides practical browser validation and a useful mobile keyboard; tel can expose a phone keypad; password masks entry. autocomplete tokens let browsers and password managers help.\n\n```html\n<label for=\"email\">Email address</label>\n<input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required>\n```\n\n**Try it:** make a sign-up form with name, email and password. Test that each label focuses its field.",
            "quiz": [
              {
                "q": "Why is placeholder text not a sufficient label?",
                "o": [
                  "It is not submitted",
                  "It disappears during entry",
                  "It disables autocomplete",
                  "It cannot contain spaces"
                ],
                "a": 1,
                "e": "A label remains visible and provides a persistent accessible name."
              },
              {
                "q": "Which attribute connects an explicit label to a control?",
                "o": [
                  "name",
                  "for",
                  "placeholder",
                  "autocomplete"
                ],
                "a": 1,
                "e": "The label for value matches the input id."
              }
            ]
          },
          {
            "slug": "native-validation",
            "title": "Let the browser help validate",
            "summary": "Use native constraints before writing custom validation.",
            "minutes": 9,
            "content": "Native constraints provide immediate feedback. required prevents empty submission; minlength and maxlength constrain text length; min and max constrain numeric or date values; pattern accepts a regular expression for text-like inputs. These checks improve usability but are not security controls. A client can bypass them, so the server must validate again.\n\nDo not build an elaborate email regular expression. type=\"email\" checks a practical format; email verification proves control of the address. When custom validation is needed, explain the expected format and associate error text with aria-describedby.\n\n**Try it:** add required and minlength=\"12\" to a password field. Submit it empty, then with a short value.",
            "quiz": [
              {
                "q": "Where must validation be repeated?",
                "o": [
                  "Only in CSS",
                  "On the server",
                  "Only in browser",
                  "In the title"
                ],
                "a": 1,
                "e": "Browser checks can be bypassed; server validation is mandatory."
              },
              {
                "q": "What does required do?",
                "o": [
                  "Encrypts value",
                  "Prevents empty submission",
                  "Checks email ownership",
                  "Creates a label"
                ],
                "a": 1,
                "e": "Required is a native constraint that rejects a missing value."
              }
            ]
          },
          {
            "slug": "grouping-fields",
            "title": "Group related fields clearly",
            "summary": "Use fieldset and legend for related controls.",
            "minutes": 8,
            "content": "A fieldset groups related controls, and its legend names the group. This is especially valuable for radio buttons and checkboxes where the question applies to every option. Individual controls still need labels. Do not use fieldsets as generic visual containers; they have a specific form meaning.\n\nFor a delivery form, a fieldset with legend “Where should we leave the parcel?” can contain “At the door” and “With reception”. A second fieldset might group contact preferences. The relationship is both visible and announced.\n\n**Try it:** group three radio buttons for a preferred contact method and label every option.",
            "quiz": [
              {
                "q": "What does legend name?",
                "o": [
                  "The website",
                  "A fieldset group",
                  "A submit button",
                  "A URL"
                ],
                "a": 1,
                "e": "Legend provides the caption for its parent fieldset."
              },
              {
                "q": "Do radio options need individual labels?",
                "o": [
                  "No",
                  "Only first",
                  "Yes",
                  "Only mobile"
                ],
                "a": 2,
                "e": "The legend names the group; each label names its option."
              }
            ]
          },
          {
            "slug": "buttons-and-submit",
            "title": "Buttons, submit and reset",
            "summary": "Choose button types so forms behave intentionally.",
            "minutes": 9,
            "content": "A button inside a form defaults to type=\"submit\" when no type is supplied. That surprises developers when they add a “show password” or “add another row” control. Declare type=\"button\" for actions that should not submit. Use type=\"submit\" for the form action. Reset buttons can erase work unexpectedly and are rarely appropriate in modern forms.\n\nThe name attribute determines the key sent with a successful control. Disabled controls are not submitted; readonly controls are submitted but cannot be edited. An unchecked checkbox is omitted from normal form submission, so account for that in server logic.\n\n**Try it:** add a password visibility button. Confirm it does not submit the form.",
            "quiz": [
              {
                "q": "What is the default type of a button inside a form?",
                "o": [
                  "button",
                  "reset",
                  "submit",
                  "menu"
                ],
                "a": 2,
                "e": "The default button type in a form is submit."
              },
              {
                "q": "Which control state excludes a field from submission?",
                "o": [
                  "readonly",
                  "disabled",
                  "required",
                  "autofocus"
                ],
                "a": 1,
                "e": "Disabled controls are omitted from form submission."
              }
            ]
          },
          {
            "slug": "accessible-errors",
            "title": "Errors that help someone recover",
            "summary": "Associate clear field errors and preserve entered values.",
            "minutes": 10,
            "content": "An error should identify the field, describe what went wrong and tell the person how to fix it. “Invalid input” is not enough. “Enter an email address in the format name@example.com” is actionable. Keep existing values after a failed submission; forcing someone to retype a long form is an avoidable penalty.\n\nAssociate inline error text with aria-describedby. Set aria-invalid=\"true\" when the value is invalid. A summary can link to each invalid field. Do not announce every keystroke as an error; validate at a useful moment such as blur or submit.\n\n**Try it:** submit an empty email field and connect the message to the input.",
            "quiz": [
              {
                "q": "Which attribute connects an input to its error text?",
                "o": [
                  "aria-describedby",
                  "aria-hidden",
                  "download",
                  "target"
                ],
                "a": 0,
                "e": "aria-describedby references descriptive text, including errors."
              },
              {
                "q": "What should a helpful error message include?",
                "o": [
                  "Only a red border",
                  "What failed and how to fix it",
                  "A stack trace",
                  "A generic apology"
                ],
                "a": 1,
                "e": "Specific, actionable guidance helps people recover."
              }
            ]
          },
          {
            "slug": "responsive-images",
            "title": "Serve responsive images",
            "summary": "Use srcset and sizes to avoid oversized downloads.",
            "minutes": 9,
            "content": "Responsive images let the browser choose a suitable file for the device and layout. The width descriptors in srcset describe each candidate file. The sizes attribute estimates the rendered slot width so the browser can choose a source before layout is fully painted. Use picture when you need art direction, such as a tighter crop on mobile. Always provide useful alt text and reserve intrinsic dimensions to prevent layout shift.\n\n\u00060\n<img src=\"small.jpg\" srcset=\"small.jpg 480w, large.jpg 1200w\" sizes=\"(max-width: 600px) 100vw, 60vw\" alt=\"Students in a workshop\">\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What does a 1200w descriptor describe?",
                "o": [
                  "Rendered CSS width",
                  "The source image width in pixels",
                  "The image file size",
                  "The screen width"
                ],
                "a": 1,
                "e": "The w descriptor communicates the intrinsic pixel width of a candidate image."
              }
            ]
          },
          {
            "slug": "accessible-navigation",
            "title": "Build accessible navigation",
            "summary": "Use landmarks, descriptive labels and current-page state.",
            "minutes": 10,
            "content": "A nav landmark helps people jump directly to important navigation groups. If a page contains more than one nav, give each a distinct accessible label such as Primary or Footer. Mark the current destination with aria-current=\"page\". Keep link text descriptive and make focus styles visible. Avoid using generic clickable divs: anchors already support keyboard navigation, context menus and opening in a new tab.\n\n\u00060\n<nav aria-label=\"Primary\"><a href=\"/courses\" aria-current=\"page\">Courses</a></nav>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which attribute identifies the current page link?",
                "o": [
                  "aria-current",
                  "aria-label",
                  "role",
                  "tabindex"
                ],
                "a": 0,
                "e": "aria-current=\"page\" communicates the current destination."
              }
            ]
          },
          {
            "slug": "forms-fieldsets",
            "title": "Group form controls",
            "summary": "Use fieldset and legend for related choices.",
            "minutes": 11,
            "content": "Fieldset groups related controls and legend gives the group a name. This is especially useful for radio buttons where one choice must be selected from a set. Each control still needs its own label. Keep instructions close to the control and associate extra help with aria-describedby. Grouping is semantic: it helps people understand which controls belong together without relying on visual proximity alone.\n\n\u00060\n<fieldset><legend>Preferred contact</legend><label><input type=\"radio\" name=\"contact\" value=\"email\"> Email</label></fieldset>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What names a fieldset group?",
                "o": [
                  "caption",
                  "legend",
                  "summary",
                  "label"
                ],
                "a": 1,
                "e": "Legend provides the caption for a fieldset."
              }
            ]
          },
          {
            "slug": "html-validation",
            "title": "Validate HTML structure",
            "summary": "Use the validator to catch nesting and attribute mistakes.",
            "minutes": 9,
            "content": "Browsers are forgiving and often repair malformed markup, which can hide mistakes during development. A validator can catch duplicate IDs, invalid nesting, missing required attributes and obsolete markup. Treat validation output as a debugging aid, not a replacement for testing with keyboard navigation and assistive technology. Fix the first structural error, validate again, then inspect the rendered page because one mistake can trigger several follow-on warnings.\n\n\u00060\n<!-- Validate your page, then fix one reported issue at a time. -->\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Why validate HTML if browsers still render it?",
                "o": [
                  "Browsers reject all errors",
                  "Invalid markup can create inconsistent structure",
                  "It automatically improves SEO ranking",
                  "It compresses HTML"
                ],
                "a": 1,
                "e": "Validation reveals structural problems that browsers may silently repair."
              }
            ]
          },
          {
            "slug": "web-components-intro",
            "title": "Reusable content patterns",
            "summary": "Create repeatable page sections with clear semantic boundaries.",
            "minutes": 10,
            "content": "Reusable patterns begin with good structure. An article is suitable for a self-contained item such as a course update, while a section groups a thematic part of a larger page. Use a component framework only when it solves a real problem; semantic HTML remains the foundation. Repeated structures should have consistent heading levels and meaningful link labels so the page remains navigable when content grows.\n\n\u00060\n<article><h2>Course update</h2><p>New lessons are available.</p></article>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which element suits a self-contained course announcement?",
                "o": [
                  "article",
                  "span",
                  "br",
                  "i"
                ],
                "a": 0,
                "e": "An article can stand alone as a reusable content item."
              }
            ]
          },
          {
            "slug": "html-capstone-portfolio",
            "title": "Project: semantic portfolio",
            "summary": "Plan and build a portfolio with accessible structure.",
            "minutes": 11,
            "content": "A portfolio is a useful test of document structure. Start by sketching the information hierarchy: introduction, projects, skills and contact. Choose landmarks before styling. Give every page a unique title, every meaningful image useful alternative text and every form control a visible label. Test the page at a narrow width and navigate it using only the keyboard. A project is complete when the structure is understandable without its visual design.\n\n\u00060\n<main><section aria-labelledby=\"projects\"><h2 id=\"projects\">Projects</h2><article><h3>Weather app</h3><p>A small forecast interface.</p></article></section></main>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What should guide the heading hierarchy?",
                "o": [
                  "Default font size",
                  "The content outline",
                  "The number of sections",
                  "The CSS framework"
                ],
                "a": 1,
                "e": "Headings should reflect the information hierarchy."
              }
            ]
          }
        ]
      },
      {
        "title": "Advanced",
        "description": "Design, evaluate and build complete features with professional workflows.",
        "lessons": [
          {
            "slug": "tables-for-data",
            "title": "Tables are for data, not layout",
            "summary": "Mark up genuine row-and-column relationships.",
            "minutes": 9,
            "content": "Use a table when information is naturally a matrix: a timetable, price comparison or measurement log. Use caption to name the table, th for header cells and scope=\"col\" or scope=\"row\" to make relationships explicit. A table is not a convenient way to align a page; CSS Grid and Flexbox are designed for layout.\n\nA wide data table may need a horizontally scrollable wrapper on a small screen. Keep the table semantically intact and do not hide columns without another way to access the information.\n\n**Try it:** make a two-column table of course names and lesson counts with a caption and column headers.",
            "quiz": [
              {
                "q": "Which element names a table?",
                "o": [
                  "caption",
                  "summary",
                  "legend",
                  "label"
                ],
                "a": 0,
                "e": "Caption provides the table title and context."
              },
              {
                "q": "What should be used for page layout?",
                "o": [
                  "Nested tables",
                  "CSS Grid or Flexbox",
                  "pre element",
                  "fieldset"
                ],
                "a": 1,
                "e": "CSS layout systems avoid false tabular semantics."
              }
            ]
          },
          {
            "slug": "audio-video",
            "title": "Audio and video with controls",
            "summary": "Provide native controls and alternatives for media.",
            "minutes": 9,
            "content": "The audio and video elements expose native playback controls with the controls attribute. Video with spoken content needs captions so people who cannot hear it can follow along. A transcript provides a searchable text alternative. If visual information is not spoken aloud, audio description or a descriptive transcript may also be needed.\n\nUse multiple source elements for alternate formats. Autoplay with sound is disruptive and often blocked. Do not treat fallback text as the only accessible alternative.\n\n**Try it:** add a video with controls, captions using track and a link to a transcript.",
            "quiz": [
              {
                "q": "What do captions provide?",
                "o": [
                  "A smaller file",
                  "A text alternative for spoken audio",
                  "Automatic translation",
                  "A poster image"
                ],
                "a": 1,
                "e": "Captions make spoken dialogue and meaningful sounds available as text."
              },
              {
                "q": "Which attribute displays native media controls?",
                "o": [
                  "controls",
                  "autoplay",
                  "muted",
                  "preload"
                ],
                "a": 0,
                "e": "The controls attribute asks the browser to provide playback controls."
              }
            ]
          },
          {
            "slug": "metadata-sharing",
            "title": "Metadata for search and sharing",
            "summary": "Write a useful title, description and social preview.",
            "minutes": 9,
            "content": "The document title appears in browser tabs, history and often search results. Make it specific to the page, not just the brand. A meta description summarizes the page for search snippets; it is not a direct ranking switch, but a clear description helps someone decide whether to visit.\n\nOpen Graph metadata controls many link previews. og:title, og:description and og:image should describe the actual page. Use an absolute image URL that can be fetched without authentication.\n\n**Try it:** write a title and description for a page teaching CSS Grid. Would the snippet make sense without seeing the page?",
            "quiz": [
              {
                "q": "Which metadata commonly supplies a link-preview image?",
                "o": [
                  "og:image",
                  "charset",
                  "viewport",
                  "robots"
                ],
                "a": 0,
                "e": "Open Graph og:image identifies the preview image."
              },
              {
                "q": "Where does the document title appear?",
                "o": [
                  "Only footer",
                  "Browser tabs and history",
                  "Every paragraph",
                  "URL path"
                ],
                "a": 1,
                "e": "The title is browser-level document metadata."
              }
            ]
          },
          {
            "slug": "details-dialogs",
            "title": "Native disclosure with details",
            "summary": "Use details and summary for simple expandable content.",
            "minutes": 8,
            "content": "The details element creates a disclosure widget. Its first summary child is the visible control. Browsers provide keyboard behavior and expose expanded state without custom JavaScript. This makes it useful for FAQs and optional supporting information. Keep the summary concise and tell visitors what will be revealed.\n\nFor a complex modal workflow, use dialog and showModal(), then manage focus and closing behavior carefully. A disclosure is not a modal: it does not block the rest of the page.\n\n**Try it:** build an FAQ answer with details and summary. Test it with Tab and Enter.",
            "quiz": [
              {
                "q": "Which element is the visible disclosure label?",
                "o": [
                  "summary",
                  "legend",
                  "caption",
                  "output"
                ],
                "a": 0,
                "e": "Summary is the interactive label for details."
              },
              {
                "q": "Does details block interaction with the rest of the page?",
                "o": [
                  "Yes always",
                  "No",
                  "Only desktop",
                  "Only styled"
                ],
                "a": 1,
                "e": "Details expands inline; it is not a modal dialog."
              }
            ]
          },
          {
            "slug": "html-capstone",
            "title": "Project: a useful workshop landing page",
            "summary": "Combine landmarks, content, links, media and a form.",
            "minutes": 12,
            "content": "Build a workshop page for “Build a responsive navbar”. Include a header with a brand link, primary navigation, one main heading, learning outcomes, a schedule table and a registration form. Add an FAQ disclosure and a speaker profile.\n\nBefore styling, inspect the document as a tree. Is there one main region? Are heading levels meaningful? Does every form control have a label? Is the schedule a real table with headers? Can a keyboard user reach every link and control?\n\n**Acceptance checklist**\n- A valid HTML document with language and viewport metadata.\n- Semantic landmarks and descriptive links.\n- A labeled form with native constraints.\n- A table caption and header cells.\n- No elements used only for visual spacing.\n\nKeep CSS simple until the markup reads well.",
            "quiz": [
              {
                "q": "What should be checked before visual polish?",
                "o": [
                  "Only color palette",
                  "Structure and control labels",
                  "Animation timing",
                  "Image compression"
                ],
                "a": 1,
                "e": "A sound semantic structure is the foundation for styling and interaction."
              }
            ]
          },
          {
            "slug": "custom-data-attributes",
            "title": "Use data attributes responsibly",
            "summary": "Attach small pieces of application-specific metadata.",
            "minutes": 9,
            "content": "Data attributes store custom information on an element using names that begin with data-. JavaScript reads them through dataset, where kebab-case names become camelCase properties. They are useful for associating a button with an item identifier, but they are not a secure storage mechanism. Never place secrets or authorization decisions in markup: users can inspect and edit the DOM. Keep behavior in JavaScript and meaning in semantic HTML.\n\n\u00060\n<button data-course-id=\"html-101\">Open course</button>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "How is data-course-id read from an element dataset?",
                "o": [
                  "dataset.courseId",
                  "dataset[\"course-id\"] only",
                  "getData.courseId",
                  "data.courseId"
                ],
                "a": 0,
                "e": "The dataset API maps data-course-id to dataset.courseId."
              }
            ]
          },
          {
            "slug": "dialog-element",
            "title": "Use the native dialog element",
            "summary": "Build modal and non-modal dialogs with correct browser behavior.",
            "minutes": 10,
            "content": "The dialog element provides built-in modal behavior when opened with showModal(). The browser places a modal dialog in the top layer and makes the rest of the document inert. Add a clear title, a close control and a sensible focus strategy. Use the close method to dismiss it. For custom overlays, you must recreate focus management and background interaction handling, so prefer the native element when its behavior fits.\n\n\u00060\n<dialog id=\"notice\"><p>Saved successfully.</p><button>Close</button></dialog>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which method opens a modal dialog?",
                "o": [
                  "open()",
                  "showModal()",
                  "display()",
                  "focusModal()"
                ],
                "a": 1,
                "e": "showModal opens the dialog in modal mode."
              }
            ]
          },
          {
            "slug": "template-element",
            "title": "Render repeated markup with template",
            "summary": "Use template content as inert markup for repeated UI.",
            "minutes": 11,
            "content": "A template element stores HTML that is not rendered until JavaScript clones its content. This is useful for repeated structures where you want the browser to parse markup rather than concatenate complex strings. Query the template, clone its content, fill textContent and append it. Use textContent for untrusted text so content is not interpreted as HTML.\n\n\u00060\n<template id=\"card\"><article class=\"card\"><h2></h2></article></template>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Why use textContent for user-provided titles?",
                "o": [
                  "It runs scripts faster",
                  "It avoids interpreting the text as HTML",
                  "It changes CSS",
                  "It sanitizes URLs"
                ],
                "a": 1,
                "e": "textContent inserts text rather than parsing markup."
              }
            ]
          },
          {
            "slug": "microdata-jsonld",
            "title": "Add structured data carefully",
            "summary": "Understand metadata formats without confusing them with visible content.",
            "minutes": 9,
            "content": "Structured data provides machine-readable descriptions of page content. JSON-LD is commonly placed in a script element with type application/ld+json. It does not replace visible content and should accurately describe what people can see on the page. Do not add ratings, prices or course details that are not genuinely present. Search engines decide whether and how structured data is used; valid markup does not guarantee a rich result.\n\n\u00060\n<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Course\",\"name\":\"HTML Foundations\"}</script>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Does structured data replace visible page content?",
                "o": [
                  "Yes",
                  "No",
                  "Only on mobile",
                  "Only for courses"
                ],
                "a": 1,
                "e": "Structured data supplements visible content; it does not replace it."
              }
            ]
          },
          {
            "slug": "html-audit-project",
            "title": "Project: audit an existing page",
            "summary": "Review semantics, accessibility and maintainability.",
            "minutes": 10,
            "content": "A professional HTML review checks meaning as well as syntax. Inspect landmarks and heading order, verify that links describe destinations, confirm form labels and errors, and decide whether every image needs alternative text. Check unique IDs and valid nesting. Test keyboard access and a screen reader outline. Write down the most important three issues and fix them in order of user impact rather than cosmetic preference.\n\n\u00060\n<!-- Audit: landmarks, headings, labels, links, images and tables. -->\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What should be prioritized in an accessibility audit?",
                "o": [
                  "Cosmetic details first",
                  "Issues that block understanding or operation",
                  "Shorter class names",
                  "More div elements"
                ],
                "a": 1,
                "e": "Prioritize barriers that prevent people from understanding or using the page."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "track": "css",
    "slug": "css-complete-path",
    "title": "CSS: Design the Experience",
    "description": "From the box model to responsive systems, interaction states and polished interfaces.",
    "level": "Beginner to Advanced",
    "minutes": 290,
    "modules": [
      {
        "title": "Beginner",
        "description": "Build the foundations with guided examples and short practice tasks.",
        "lessons": [
          {
            "slug": "css-rules",
            "title": "How CSS rules reach an element",
            "summary": "Understand selectors, declarations and the cascade.",
            "minutes": 10,
            "content": "A CSS rule contains a selector and a declaration block. Each declaration pairs a property with a value. The browser matches selectors against the DOM, then resolves competing declarations through origin, importance, cascade layer, specificity and source order. Specificity is not the only factor.\n\nAvoid escalating selectors every time a rule loses. A class such as .course-card__title is easier to reason about than main section div h2. Keep component styles local and use custom properties for shared decisions.\n\n**Try it:** create two rules for one heading and inspect the Styles panel to see which declaration wins.",
            "quiz": [
              {
                "q": "Which is considered before specificity?",
                "o": [
                  "Source order",
                  "Origin and importance",
                  "Alphabetical property order",
                  "Element width"
                ],
                "a": 1,
                "e": "The cascade evaluates origin and importance, then layers and specificity."
              },
              {
                "q": "What does a selector do?",
                "o": [
                  "Creates HTML",
                  "Matches elements in the DOM",
                  "Sends requests",
                  "Changes database rows"
                ],
                "a": 1,
                "e": "Selectors determine which elements receive a rule."
              }
            ]
          },
          {
            "slug": "box-model",
            "title": "The box model without surprises",
            "summary": "Control content, padding, border and margin deliberately.",
            "minutes": 9,
            "content": "With content-box, declared width applies to the content area, then padding and border are added. With border-box, declared width includes content, padding and border. Most interface work is easier with box-sizing: border-box globally.\n\nMargin is outside the border; padding is inside it. Vertical margins can collapse in normal block flow. A flex or grid layout changes that behavior; gap is usually the cleanest way to space its children.\n\n```css\n*, *::before, *::after { box-sizing: border-box; }\n.card { padding: 1.25rem; border: 1px solid #d9d0c2; }\n```\n\n**Try it:** set a card to 300px wide with 24px padding and compare content-box with border-box.",
            "quiz": [
              {
                "q": "With border-box, what does width include?",
                "o": [
                  "Only content",
                  "Content, padding and border",
                  "Margin only",
                  "Content and margin"
                ],
                "a": 1,
                "e": "Border-box includes padding and border within the declared dimension."
              },
              {
                "q": "Which spacing is inside the border?",
                "o": [
                  "Margin",
                  "Padding",
                  "Outline",
                  "Gap only"
                ],
                "a": 1,
                "e": "Padding sits between content and border."
              }
            ]
          },
          {
            "slug": "specificity",
            "title": "Specificity is not a styling strategy",
            "summary": "Use predictable classes instead of selector escalation.",
            "minutes": 9,
            "content": "Specificity is compared as a tuple: ID selectors, class/attribute/pseudo-class selectors, then type/pseudo-element selectors. Inline styles and important declarations have separate cascade behavior. A selector with more IDs is not “better”; it is simply harder to override.\n\nThe :where() pseudo-class contributes zero specificity, which is useful for low-friction defaults. :is() takes the specificity of its most specific argument. Keep everyday selectors simple.\n\n**Try it:** compare .panel h2 with #app .panel h2. Which is easier to override in a reusable component library?",
            "quiz": [
              {
                "q": "What specificity does :where() contribute?",
                "o": [
                  "One class",
                  "One ID",
                  "Zero",
                  "One type"
                ],
                "a": 2,
                "e": ":where() and its arguments contribute zero specificity."
              },
              {
                "q": "What is a maintainable default selector?",
                "o": [
                  "A deep chain of tags",
                  "A clear component class",
                  "Many IDs",
                  "A universal important rule"
                ],
                "a": 1,
                "e": "Simple component classes reduce hidden coupling."
              }
            ]
          },
          {
            "slug": "custom-properties",
            "title": "Design tokens with custom properties",
            "summary": "Centralize colors, spacing and type decisions.",
            "minutes": 9,
            "content": "Custom properties name design decisions instead of repeating raw values. Declare tokens on :root and reference them with var(). A fallback can be supplied as the second argument. Custom properties inherit, so a theme can override a small set of values on a container.\n\n```css\n:root { --paper:#efe6d8; --ink:#161512; --space-4:1rem; }\n[data-theme=\"dark\"] { --paper:#1d1c18; --ink:#f7f1e6; }\nbody { color:var(--ink); background:var(--paper); }\n```\n\nTokens make global refinements safe: one radius change can update cards without hunting through every stylesheet.\n\n**Try it:** add a --radius-card token and use it on two components.",
            "quiz": [
              {
                "q": "Where are global design tokens commonly declared?",
                "o": [
                  ":root",
                  "::after",
                  "@font-face",
                  "@keyframes"
                ],
                "a": 0,
                "e": ":root matches the document root and is a common home for global tokens."
              },
              {
                "q": "What does var() read?",
                "o": [
                  "An HTML id",
                  "A CSS custom property",
                  "A URL fragment",
                  "A media query"
                ],
                "a": 1,
                "e": "var() substitutes the value of a custom property."
              }
            ]
          },
          {
            "slug": "units-fluid-type",
            "title": "Choose units that fit the job",
            "summary": "Use rem, percentages, viewport units and clamp intentionally.",
            "minutes": 10,
            "content": "Use rem for values that should respond to the user’s root font size, such as type and spacing. Use percentages when a dimension relates to its containing block. Viewport units relate to the viewport, but mobile browser chrome makes dynamic viewport units useful for full-height interfaces.\n\nclamp(min, preferred, max) creates fluid values with safe bounds. It is useful for a headline that scales between phone and desktop without a sudden breakpoint. Do not shrink body text just to fit a layout.\n\n```css\nh1 { font-size: clamp(2rem, 5vw, 4.5rem); }\n```\n\n**Try it:** resize the browser gradually and observe how the heading changes.",
            "quiz": [
              {
                "q": "What does clamp() provide?",
                "o": [
                  "A fixed value",
                  "A value bounded by min and max",
                  "A media query",
                  "A font file"
                ],
                "a": 1,
                "e": "Clamp returns the preferred value within its lower and upper bounds."
              },
              {
                "q": "Which unit follows the root font size?",
                "o": [
                  "px",
                  "rem",
                  "vw",
                  "deg"
                ],
                "a": 1,
                "e": "Rem is relative to the root element font size."
              }
            ]
          },
          {
            "slug": "cascade-specificity",
            "title": "Understand cascade and specificity",
            "summary": "Predict which declaration wins before adding !important.",
            "minutes": 9,
            "content": "The cascade considers origin, importance, cascade layers, specificity and source order. Specificity compares selector weight; an ID selector generally outweighs a class selector, which outweighs an element selector. Source order matters when declarations otherwise tie. Avoid escalating every conflict with !important because it makes later maintenance harder. Prefer simple component classes and a deliberate token system.\n\n\u00060\n<style>p.note { color: olive; } .note { color: teal; }</style>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which selector is more specific?",
                "o": [
                  ".note",
                  "p",
                  "#notice",
                  "*"
                ],
                "a": 2,
                "e": "An ID selector has greater specificity than a class or element selector."
              }
            ]
          },
          {
            "slug": "box-model-extension",
            "title": "Control the box model",
            "summary": "Use box-sizing to make dimensions predictable.",
            "minutes": 10,
            "content": "The content-box model adds padding and border outside the declared width. With border-box, the declared width includes content, padding and border, which makes layout calculations easier. Margin remains outside the box. A global border-box reset is a common foundation. Remember that width constraints interact with min-width and max-width, especially inside flex and grid layouts.\n\n\u00060\n* { box-sizing: border-box; } .card { width: 320px; padding: 24px; border: 1px solid; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "With border-box, does width include padding?",
                "o": [
                  "Yes",
                  "No",
                  "Only vertical padding",
                  "Only on mobile"
                ],
                "a": 0,
                "e": "Border-box includes content, padding and border in the declared size."
              }
            ]
          },
          {
            "slug": "typography-scale",
            "title": "Build a readable type scale",
            "summary": "Set hierarchy with fluid sizes and comfortable line length.",
            "minutes": 11,
            "content": "A type scale gives headings, body copy and labels a consistent relationship. Use clamp() when a value should grow with the viewport but remain within useful bounds. Line-height controls vertical rhythm; paragraphs often need more generous line-height than large headings. Keep text measure readable: very long lines make it harder to track from one line to the next. Use relative units so users can zoom and adjust text preferences.\n\n\u00060\nh1 { font-size: clamp(2.4rem, 6vw, 5rem); line-height: 1.02; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What does clamp() provide?",
                "o": [
                  "A minimum, fluid preferred value and maximum",
                  "Only a fixed size",
                  "A media query file",
                  "A font download"
                ],
                "a": 0,
                "e": "clamp() constrains a fluid value between a minimum and maximum."
              }
            ]
          },
          {
            "slug": "color-contrast",
            "title": "Choose accessible color contrast",
            "summary": "Check text contrast and avoid color-only meaning.",
            "minutes": 9,
            "content": "Contrast is the difference between foreground and background luminance. Small normal text generally needs a ratio of at least 4.5:1 under WCAG AA, while large text needs 3:1. Color should not be the only way to convey errors or selected states; pair it with text, icons or shape. Test hover, focus, disabled and dark theme states, not just the default page.\n\n\u00060\n:root { --ink: #202018; --paper: #f7f4ed; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What is the WCAG AA contrast target for normal text?",
                "o": [
                  "2:1",
                  "3:1",
                  "4.5:1",
                  "7:1"
                ],
                "a": 2,
                "e": "Normal text needs at least 4.5:1 for WCAG AA."
              }
            ]
          },
          {
            "slug": "css-custom-properties",
            "title": "Create a design token system",
            "summary": "Use custom properties for consistent colors and spacing.",
            "minutes": 10,
            "content": "Custom properties let components share decisions such as spacing, color, radii and shadows. Define global tokens on :root and override them inside a theme or component scope when needed. var() can include a fallback value. Tokens make redesigns safer because a color can be changed in one place rather than hunting through dozens of declarations.\n\n\u00060\n :root { --space-3: 1rem; --surface: #fffdf8; --ink: #202018; } .panel { padding: var(--space-3); background: var(--surface); color: var(--ink); }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Where are global custom properties commonly declared?",
                "o": [
                  ":root",
                  "@keyframes",
                  "body::after only",
                  "A script tag"
                ],
                "a": 0,
                "e": "The :root selector makes tokens available throughout the document."
              }
            ]
          }
        ]
      },
      {
        "title": "Intermediate",
        "description": "Apply core skills to real interface and browser problems.",
        "lessons": [
          {
            "slug": "flexbox",
            "title": "Flexbox for one-dimensional layouts",
            "summary": "Align navigation, toolbars and card internals.",
            "minutes": 10,
            "content": "Flexbox lays items along a main axis and a cross axis. justify-content distributes along the main axis; align-items aligns along the cross axis. The main axis changes when flex-direction changes. gap creates consistent space between items without margin arithmetic.\n\nA navbar is a classic flex layout: brand at one side, links grouped at the other. margin-inline-start:auto can push a group away. Allow wrapping when the viewport becomes narrow instead of forcing every item onto one line.\n\n**Try it:** build a toolbar with a title, flexible spacer and two actions. Make it wrap below 420px.",
            "quiz": [
              {
                "q": "Which property aligns items on the cross axis?",
                "o": [
                  "justify-content",
                  "align-items",
                  "flex-basis",
                  "order"
                ],
                "a": 1,
                "e": "Align-items controls alignment on the cross axis."
              },
              {
                "q": "Which property creates space between flex items?",
                "o": [
                  "gap",
                  "z-index",
                  "overflow",
                  "float"
                ],
                "a": 0,
                "e": "Gap creates consistent spacing between flex and grid children."
              }
            ]
          },
          {
            "slug": "grid",
            "title": "Grid for two-dimensional composition",
            "summary": "Create robust page columns and card layouts.",
            "minutes": 10,
            "content": "Grid is designed for rows and columns together. repeat(3, 1fr) creates three equal tracks. minmax() sets a safe range, while auto-fit and auto-fill let a grid respond to available width.\n\nA resilient card grid can use repeat(auto-fit, minmax(min(100%, 16rem), 1fr)) to create as many columns as fit without overflowing tiny screens. Use named grid areas when a page has distinct regions such as sidebar, main and rail.\n\n**Try it:** create a course grid that fits one, two or three cards without writing three media queries.",
            "quiz": [
              {
                "q": "What does 1fr represent?",
                "o": [
                  "One fixed pixel",
                  "A fraction of available space",
                  "One font size",
                  "A viewport unit"
                ],
                "a": 1,
                "e": "Fr distributes a share of leftover grid space."
              },
              {
                "q": "Which function sets a track’s minimum and maximum?",
                "o": [
                  "clamp",
                  "minmax",
                  "calc",
                  "repeat"
                ],
                "a": 1,
                "e": "minmax defines a track’s minimum and maximum sizing function."
              }
            ]
          },
          {
            "slug": "positioning",
            "title": "Positioning without brittle offsets",
            "summary": "Use sticky, fixed and absolute for the right reasons.",
            "minutes": 9,
            "content": "Static positioning is normal flow. Relative positioning keeps an element in flow but establishes a containing block for positioned descendants. Absolute positioning removes an element from normal flow and positions it relative to its nearest positioned ancestor. Fixed is viewport-relative; sticky behaves like relative until it reaches a scroll threshold.\n\nA badge attached to a card can be absolutely positioned inside a position:relative card. A persistent course sidebar may use sticky, but check ancestor overflow and available height. Avoid using absolute positioning for the entire page layout.\n\n**Try it:** position a “New” badge at the top-right of a card without moving its content.",
            "quiz": [
              {
                "q": "What commonly establishes an absolute child’s containing block?",
                "o": [
                  "A positioned ancestor",
                  "Nearest paragraph",
                  "Browser tab",
                  "Sibling"
                ],
                "a": 0,
                "e": "A positioned ancestor provides the containing block."
              },
              {
                "q": "Which position can stick after reaching a scroll threshold?",
                "o": [
                  "static",
                  "sticky",
                  "absolute",
                  "inherit"
                ],
                "a": 1,
                "e": "Sticky positioning combines normal flow with a scroll threshold."
              }
            ]
          },
          {
            "slug": "responsive-breakpoints",
            "title": "Breakpoints from the content outward",
            "summary": "Add media queries when the layout actually needs help.",
            "minutes": 10,
            "content": "A breakpoint should respond to content pressure, not a fashionable device width. Start with a narrow layout, then widen the viewport until the design needs another column or a different navigation treatment. Use min-width queries to progressively enhance a simple base layout.\n\nPrefer container queries when a component’s available width matters more than the viewport. A card can switch its internal layout when placed in a wide sidebar or narrow column. Test at 320–360px, intermediate widths and with zoom.\n\n**Try it:** let a profile summary become horizontal only when its container is at least 34rem wide.",
            "quiz": [
              {
                "q": "When are container queries useful?",
                "o": [
                  "Component layout depends on container width",
                  "Changing metadata",
                  "Loading fonts",
                  "Writing alt text"
                ],
                "a": 0,
                "e": "Container queries respond to a component’s containing block."
              },
              {
                "q": "What should trigger a breakpoint?",
                "o": [
                  "A device brand",
                  "The layout no longer fits its content",
                  "A fixed trend",
                  "The font family"
                ],
                "a": 1,
                "e": "Breakpoints should respond to content pressure."
              }
            ]
          },
          {
            "slug": "overflow-stacking",
            "title": "Overflow and stacking contexts",
            "summary": "Diagnose clipping, scroll containers and z-index.",
            "minutes": 10,
            "content": "overflow controls what happens when content exceeds a box. hidden clips; auto creates scrolling when needed; clip clips without creating a scroll container. Sticky can behave unexpectedly inside an ancestor that establishes a scrolling mechanism.\n\nz-index works within stacking contexts. Transforms, opacity below one and positioned elements with z-index can create new contexts. A child with z-index:9999 cannot escape its parent stacking context. Inspect ancestors instead of adding larger numbers.\n\n**Try it:** create a card with a clipped image and badge. Add a transform to a parent and observe stacking.",
            "quiz": [
              {
                "q": "Can a child z-index escape its parent stacking context?",
                "o": [
                  "Always",
                  "No",
                  "Only with 9999",
                  "Only desktop"
                ],
                "a": 1,
                "e": "Stacking contexts are atomic relative to siblings."
              },
              {
                "q": "Which property can create a stacking context?",
                "o": [
                  "transform",
                  "font-family",
                  "text-align",
                  "line-height"
                ],
                "a": 0,
                "e": "A transform other than none creates a stacking context."
              }
            ]
          },
          {
            "slug": "flexbox-layout",
            "title": "Compose layouts with Flexbox",
            "summary": "Use main-axis and cross-axis alignment intentionally.",
            "minutes": 9,
            "content": "Flexbox is designed for arranging items along one dimension. flex-direction sets the main axis, justify-content distributes space along it, and align-items aligns items on the cross axis. Use gap for consistent spacing instead of margins on every child. Remember that flex items can shrink; min-width: 0 is often necessary when a child contains long text.\n\n\u00060\n.toolbar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which property aligns items on the cross axis?",
                "o": [
                  "justify-content",
                  "align-items",
                  "flex-basis",
                  "order"
                ],
                "a": 1,
                "e": "align-items controls alignment on the cross axis."
              }
            ]
          },
          {
            "slug": "grid-layout",
            "title": "Build two-dimensional layouts with Grid",
            "summary": "Define columns, gaps and responsive track sizing.",
            "minutes": 10,
            "content": "CSS Grid controls rows and columns together. minmax() sets a lower and upper track size, while repeat() avoids repeating declarations. auto-fit and auto-fill both create repeated tracks; auto-fit collapses empty tracks so existing items can expand. Grid is especially useful for card collections and editorial page compositions where both axes matter.\n\n\u00060\n.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What does minmax(220px, 1fr) mean?",
                "o": [
                  "Always exactly 220px",
                  "At least 220px and may grow",
                  "At most 220px",
                  "A fixed row height"
                ],
                "a": 1,
                "e": "The track has a 220px minimum and can expand to a fraction of free space."
              }
            ]
          },
          {
            "slug": "responsive-breakpoints-extension",
            "title": "Choose breakpoints from content",
            "summary": "Let layout constraints determine when a breakpoint is needed.",
            "minutes": 11,
            "content": "A breakpoint should be introduced when the content no longer fits comfortably, not because a device model has a particular width. Start with a flexible layout, then add a media query when columns become cramped or navigation wraps. Test at widths between common device presets because real screens and browser zoom vary. Prefer a small number of purposeful breakpoints over a long list of device-specific overrides.\n\n\u00060\n@media (max-width: 48rem) { .layout { grid-template-columns: 1fr; } }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What should determine a breakpoint?",
                "o": [
                  "A specific phone model",
                  "When the content layout stops working well",
                  "The browser brand",
                  "The image file size"
                ],
                "a": 1,
                "e": "Breakpoints should respond to content and layout constraints."
              }
            ]
          },
          {
            "slug": "positioning-stacking",
            "title": "Understand positioning and stacking",
            "summary": "Use containing blocks and stacking contexts deliberately.",
            "minutes": 9,
            "content": "Absolute positioning removes an element from normal flow and positions it relative to its nearest positioned ancestor. Fixed positioning is usually relative to the viewport. z-index works within stacking contexts, and properties such as transform, opacity and isolation can create new contexts. If a z-index seems ignored, inspect the ancestor stacking contexts rather than increasing the number without limit.\n\n\u00060\n.card { position: relative; } .badge { position: absolute; top: 1rem; right: 1rem; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What establishes the containing block for an absolute child in this example?",
                "o": [
                  "The nearest positioned ancestor",
                  "The footer",
                  "The largest element",
                  "The browser tab"
                ],
                "a": 0,
                "e": "A positioned ancestor establishes the reference box for the absolute child."
              }
            ]
          },
          {
            "slug": "responsive-layout-lab",
            "title": "Lab: responsive course dashboard",
            "summary": "Combine Grid, Flexbox and fluid spacing.",
            "minutes": 10,
            "content": "Build a dashboard that works from narrow phones to wide desktop screens. Use Grid for the overall sidebar/content relationship and Flexbox for toolbars inside each region. Let card columns auto-fit and use minmax() so they wrap naturally. Check long course names, zoom to 200%, and verify that focus indicators are visible. A responsive layout is successful when content remains readable and operable, not simply when it fits the viewport.\n\n\u00060\n<div class=\"dashboard\"><aside>Navigation</aside><main>Course cards</main></div>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which tool is best for a two-dimensional dashboard shell?",
                "o": [
                  "Grid",
                  "text-align",
                  "float",
                  "letter-spacing"
                ],
                "a": 0,
                "e": "Grid is designed for two-dimensional row and column layouts."
              }
            ]
          }
        ]
      },
      {
        "title": "Advanced",
        "description": "Design, evaluate and build complete features with professional workflows.",
        "lessons": [
          {
            "slug": "typography-systems",
            "title": "Build a readable type scale",
            "summary": "Set measure, hierarchy and line-height deliberately.",
            "minutes": 9,
            "content": "A type system needs more than a list of font sizes. Set a body size and line-height that support comfortable reading, then define a small scale for headings, labels and supporting text. Limit long-form line length to roughly 60–75 characters; very wide paragraphs are harder to track.\n\nUse weight to establish hierarchy, not only size. Tighten tracking slightly on large headlines and keep body copy open. A font stack should include system fallbacks so the page remains usable if a web font fails.\n\n**Try it:** set lesson notes to a readable measure, 1.65 line-height and a heading scale using custom properties.",
            "quiz": [
              {
                "q": "Why limit long-form text measure?",
                "o": [
                  "Reduce HTML size",
                  "Help readers track lines",
                  "Improve image quality",
                  "Increase specificity"
                ],
                "a": 1,
                "e": "Moderate line length helps readers move from one line to the next."
              },
              {
                "q": "What is a sensible body line-height starting point?",
                "o": [
                  "0.8",
                  "Around 1.5–1.7",
                  "3.5",
                  "10"
                ],
                "a": 1,
                "e": "A line-height around 1.5–1.7 is a useful starting point for body copy."
              }
            ]
          },
          {
            "slug": "color-contrast",
            "title": "Contrast that survives real use",
            "summary": "Check text and controls against WCAG contrast requirements.",
            "minutes": 10,
            "content": "For WCAG AA, normal text generally needs a contrast ratio of at least 4.5:1. Large text can use 3:1. Meaningful UI boundaries and graphical objects also need sufficient contrast against adjacent colors. Do not rely on color alone to communicate error, selection or completion.\n\nA warm muted palette can still be accessible, but beige text on cream often fails. Keep muted tones for large decorative surfaces and use darker ink for important copy. Test hover, focus, disabled and dark theme states, not only the default.\n\n**Try it:** compare muted text against the card background with a contrast checker and darken it until it passes.",
            "quiz": [
              {
                "q": "What is the usual WCAG AA minimum for normal text?",
                "o": [
                  "2:1",
                  "3:1",
                  "4.5:1",
                  "7:1"
                ],
                "a": 2,
                "e": "Normal text requires at least 4.5:1 for WCAG AA."
              },
              {
                "q": "Can color alone communicate an error?",
                "o": [
                  "Yes",
                  "No",
                  "Only on desktop",
                  "Only for icons"
                ],
                "a": 1,
                "e": "Use text or another visual cue in addition to color."
              }
            ]
          },
          {
            "slug": "focus-states",
            "title": "Visible focus is a feature",
            "summary": "Style keyboard focus without hiding the browser indicator.",
            "minutes": 8,
            "content": "Keyboard users need to know where they are. Use :focus-visible to provide a strong focus ring when keyboard interaction is likely. Never remove outlines without replacing them. A useful ring has contrast against both the control and its surrounding surface, and it should not be clipped by overflow.\n\nFocus order should follow visual and DOM order. Avoid positive tabindex values; they create a second ordering system that becomes difficult to maintain. Use native interactive elements so focus behavior is predictable.\n\n**Try it:** navigate the page with Tab and Shift+Tab. Ensure every link, button and field has a visible indicator.",
            "quiz": [
              {
                "q": "What should replace an outline if removed?",
                "o": [
                  "Nothing",
                  "A visible focus indicator",
                  "A hover animation",
                  "A shadow everywhere"
                ],
                "a": 1,
                "e": "Removing the default outline requires an equally visible focus treatment."
              },
              {
                "q": "Why avoid positive tabindex values?",
                "o": [
                  "They change font size",
                  "They create a separate focus order",
                  "They disable links",
                  "They improve contrast"
                ],
                "a": 1,
                "e": "Positive tabindex creates an artificial order that is hard to maintain."
              }
            ]
          },
          {
            "slug": "transitions-motion",
            "title": "Motion that respects preferences",
            "summary": "Animate meaningful state changes and support reduced motion.",
            "minutes": 8,
            "content": "Motion can help someone understand that a sidebar opened or a progress ring changed. It should not delay access to content or animate every section. Prefer transitions on specific properties rather than transition:all, which can animate unintended changes.\n\nRespect prefers-reduced-motion:reduce. In that mode, remove non-essential movement and keep state changes immediate. Do not communicate information only through animation; the final state must remain clear.\n\n**Try it:** animate a progress bar width, then remove the transition under reduced motion.",
            "quiz": [
              {
                "q": "What should reduced-motion mode do?",
                "o": [
                  "Hide all content",
                  "Remove non-essential movement",
                  "Disable keyboard input",
                  "Change colors"
                ],
                "a": 1,
                "e": "Reduced motion preserves the interface while removing non-essential animation."
              },
              {
                "q": "Why avoid transition:all?",
                "o": [
                  "It is invalid CSS",
                  "It can animate unintended properties",
                  "It disables focus",
                  "It breaks grid"
                ],
                "a": 1,
                "e": "Specific transitions avoid unexpected motion when unrelated properties change."
              }
            ]
          },
          {
            "slug": "css-capstone",
            "title": "Project: a responsive course card system",
            "summary": "Combine tokens, grid, type and accessible interaction states.",
            "minutes": 12,
            "content": "Build a three-track catalogue with HTML, CSS and JavaScript cards. Use the warm Trendril palette: paper #efe6d8, card #f7f1e6, ink #161512, lime #e6f53b and muted #9a9183. Use lime sparingly for progress and primary highlights, not as a large text background.\n\nThe catalogue should use an auto-fitting grid, consistent padding, a clear title scale and visible focus. At 360px, no card should create horizontal page scrolling. At wide widths, let the layout breathe rather than stretching text across the screen.\n\n**Definition of done**\n- Shared tokens for color, spacing and radius.\n- Normal text contrast meets AA.\n- Keyboard focus is visible.\n- Reduced-motion preference is respected.\n- Cards remain useful when content wraps.",
            "quiz": [
              {
                "q": "What is a strong layout tool for a responsive catalogue?",
                "o": [
                  "Absolute positioning",
                  "CSS Grid with flexible tracks",
                  "A table",
                  "Fixed pixel columns"
                ],
                "a": 1,
                "e": "Grid provides two-dimensional layout and flexible tracks."
              }
            ]
          },
          {
            "slug": "transitions-motion-extension",
            "title": "Use motion with restraint",
            "summary": "Animate meaningful state changes and respect reduced motion.",
            "minutes": 9,
            "content": "Transitions interpolate property changes over time. Keep motion short and focused on properties that do not cause unnecessary layout recalculation, such as opacity and transform. Avoid animating large distances or flashing content. The prefers-reduced-motion media query lets you reduce non-essential motion for people who request it in their operating system settings.\n\n\u00060\n.button { transition: transform .18s ease, background-color .18s ease; } @media (prefers-reduced-motion: reduce) { * { scroll-behavior: auto; } }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which properties are generally efficient to animate?",
                "o": [
                  "width and height",
                  "top and left",
                  "transform and opacity",
                  "margin and padding"
                ],
                "a": 2,
                "e": "Transform and opacity are commonly composited efficiently."
              }
            ]
          },
          {
            "slug": "pseudo-elements",
            "title": "Use pseudo-elements for decoration",
            "summary": "Add decorative details without extra markup.",
            "minutes": 10,
            "content": "Pseudo-elements such as ::before and ::after create generated content associated with an element. They are useful for decorative dots, separators and visual accents. Do not put essential text or interactive controls in generated content because it is not a reliable substitute for real DOM content. The content property is required for generated pseudo-element boxes to appear.\n\n\u00060\n.label::before { content: \"\"; display: inline-block; width: .45rem; height: .45rem; border-radius: 50%; background: currentColor; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Should essential instructions live only in ::before content?",
                "o": [
                  "Yes",
                  "No",
                  "Only in forms",
                  "Only on desktop"
                ],
                "a": 1,
                "e": "Essential information belongs in the document content, not generated decoration."
              }
            ]
          },
          {
            "slug": "container-queries",
            "title": "Adapt components with container queries",
            "summary": "Make a component respond to its own available space.",
            "minutes": 11,
            "content": "Media queries respond to the viewport. Container queries respond to the size of a containing element, which makes reusable components more adaptable when placed in different layouts. Declare a query container with container-type and write @container rules for the component. This is useful for cards, sidebars and embedded widgets that can appear in many contexts.\n\n\u00060\n.card-wrap { container-type: inline-size; } @container (max-width: 28rem) { .course-card { grid-template-columns: 1fr; } }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What does a container query respond to?",
                "o": [
                  "Viewport width only",
                  "The size of a query container",
                  "Network speed",
                  "Font loading state"
                ],
                "a": 1,
                "e": "Container queries use the dimensions of a designated ancestor container."
              }
            ]
          },
          {
            "slug": "css-architecture",
            "title": "Organize CSS for maintainability",
            "summary": "Use naming, layers and component boundaries to control complexity.",
            "minutes": 9,
            "content": "A stylesheet becomes difficult to change when global selectors, one-off overrides and specificity battles accumulate. Use component classes that describe purpose, keep selectors shallow and separate reset, base, component and utility rules. Cascade layers establish an explicit priority order between groups of rules. Document exceptions and remove obsolete styles rather than appending another override every time a visual issue appears.\n\n\u00060\n@layer reset, base, components, utilities;\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What do cascade layers help organize?",
                "o": [
                  "HTML semantics",
                  "Priority between groups of CSS rules",
                  "Image compression",
                  "JavaScript imports"
                ],
                "a": 1,
                "e": "Cascade layers define an explicit order between rule groups."
              }
            ]
          },
          {
            "slug": "glass-ui-project",
            "title": "Project: build an accessible glass interface",
            "summary": "Create a layered interface without sacrificing legibility.",
            "minutes": 10,
            "content": "A glass surface depends on contrast, not blur alone. Start with a translucent surface, a subtle border and a restrained shadow. Add backdrop-filter only as progressive enhancement and ensure text remains readable when the background is busy or the effect is unsupported. Provide a solid or nearly opaque fallback. Check focus outlines, high contrast mode and reduced transparency preferences.\n\n\u00060\n<div class=\"glass-card\"><h2>Learning progress</h2><p>4 lessons completed</p></div>\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What matters most when designing glass UI?",
                "o": [
                  "Maximum blur",
                  "Readable contrast and clear hierarchy",
                  "More layers on every element",
                  "Hiding borders"
                ],
                "a": 1,
                "e": "Glass is decorative; legibility and hierarchy must remain strong."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "track": "javascript",
    "slug": "javascript-complete-path",
    "title": "JavaScript: Make the Web Interactive",
    "description": "From language fundamentals to robust browser applications and asynchronous data.",
    "level": "Beginner to Advanced",
    "minutes": 293,
    "modules": [
      {
        "title": "Beginner",
        "description": "Build the foundations with guided examples and short practice tasks.",
        "lessons": [
          {
            "slug": "values-variables",
            "title": "Values, variables and const",
            "summary": "Name data clearly and choose bindings deliberately.",
            "minutes": 10,
            "content": "JavaScript values include strings, numbers, booleans, null, undefined, objects and symbols. Use const when a binding will not be reassigned; use let when reassignment is part of the algorithm. const does not freeze an object—it prevents rebinding the variable.\n\nChoose names that describe a value’s role: remainingLessons is clearer than x. Avoid var in new code because its function-scoped behavior and hoisting rules differ from let and const.\n\n```js\nconst courseTitle = \"CSS layout fundamentals\";\nlet completedLessons = 0;\ncompletedLessons += 1;\n```\n\n**Try it:** model a learner’s name, selected track and completed lesson count.",
            "quiz": [
              {
                "q": "Does const make an object immutable?",
                "o": [
                  "Yes, deeply",
                  "No, it prevents rebinding only",
                  "Only strict mode",
                  "Only browsers"
                ],
                "a": 1,
                "e": "Const prevents reassignment; object properties can still change."
              },
              {
                "q": "Which binding allows reassignment?",
                "o": [
                  "const",
                  "let",
                  "both",
                  "neither"
                ],
                "a": 1,
                "e": "Let declares a reassignable block-scoped binding."
              }
            ]
          },
          {
            "slug": "types-coercion",
            "title": "Types and coercion",
            "summary": "Predict how JavaScript converts values in expressions.",
            "minutes": 9,
            "content": "JavaScript is dynamically typed. typeof is useful, but typeof null returns \"object\" for historical reasons. Use Array.isArray() to distinguish arrays from ordinary objects.\n\nThe + operator can add numbers or concatenate strings. Convert deliberately with Number(), String() or Boolean() when input is not already typed. Strict equality === avoids many implicit-conversion surprises that come with ==.\n\n**Try it:** inspect \"5\" + 2, Number(\"5\") + 2 and \"5\" === 5 in the console.",
            "quiz": [
              {
                "q": "What does typeof null return?",
                "o": [
                  "null",
                  "undefined",
                  "object",
                  "number"
                ],
                "a": 2,
                "e": "It returns object due to a long-standing JavaScript behavior."
              },
              {
                "q": "Which operator checks strict equality?",
                "o": [
                  "=",
                  "==",
                  "===",
                  "!="
                ],
                "a": 2,
                "e": "Triple equals compares without the usual type coercion."
              }
            ]
          },
          {
            "slug": "conditionals",
            "title": "Branch on real conditions",
            "summary": "Use if, else and switch to express decisions.",
            "minutes": 9,
            "content": "An if statement evaluates a condition and runs its block when the result is truthy. 0, an empty string, null, undefined and NaN are falsy; most other values are truthy, including empty arrays and empty objects. Do not assume an empty array means false.\n\nUse switch when comparing one expression against several discrete cases. Add a default branch for unexpected values. A conditional expression can be concise, but nested ternaries quickly become hard to read.\n\n**Try it:** show a different message for beginner, intermediate and advanced course levels, and handle unknown levels.",
            "quiz": [
              {
                "q": "Which value is truthy?",
                "o": [
                  "0",
                  "\"\"",
                  "[]",
                  "null"
                ],
                "a": 2,
                "e": "Arrays are objects and all objects are truthy, even empty arrays."
              },
              {
                "q": "What does default handle in switch?",
                "o": [
                  "Only first case",
                  "Unmatched values",
                  "Function return",
                  "Loop exit"
                ],
                "a": 1,
                "e": "Default provides a branch when no case matches."
              }
            ]
          },
          {
            "slug": "functions",
            "title": "Functions with inputs and outputs",
            "summary": "Write small functions that do one clear job.",
            "minutes": 10,
            "content": "A function packages behavior behind a name. Parameters are local inputs; return sends a result back to the caller. If a function reaches its end without returning, its result is undefined. Keep side effects visible: a function that updates the DOM or sends a request should make that responsibility clear.\n\nArrow functions capture this from their surrounding scope. They are useful for callbacks, but are not interchangeable with every function declaration, especially when a method needs its own this or a constructor is required.\n\n```js\nfunction completionRate(done, total) {\n  if (total === 0) return 0;\n  return Math.round((done / total) * 100);\n}\n```\n\n**Try it:** write a function that returns a quiz percentage without dividing by zero.",
            "quiz": [
              {
                "q": "What does a function return without explicit return?",
                "o": [
                  "0",
                  "null",
                  "undefined",
                  "false"
                ],
                "a": 2,
                "e": "A function without an explicit return produces undefined."
              },
              {
                "q": "What is a parameter?",
                "o": [
                  "A function input name",
                  "A CSS class",
                  "A DOM node",
                  "A network status"
                ],
                "a": 0,
                "e": "Parameters name the values a caller passes to a function."
              }
            ]
          },
          {
            "slug": "arrays",
            "title": "Arrays and useful iteration",
            "summary": "Transform lists without mutating them accidentally.",
            "minutes": 10,
            "content": "Arrays are ordered collections. map transforms each item into a new array; filter keeps items that pass a test; reduce combines items into one result. These methods make data transformations easier to test.\n\nforEach runs a callback but does not build a transformed result. Array sort() mutates the original array, so copy first when the original order matters.\n\n**Try it:** given lesson objects with completed booleans, filter incomplete lessons and map them to their titles.",
            "quiz": [
              {
                "q": "Which method transforms every item into a new array?",
                "o": [
                  "forEach",
                  "map",
                  "find",
                  "push"
                ],
                "a": 1,
                "e": "Map returns a new array containing each callback result."
              },
              {
                "q": "Which method keeps only matching items?",
                "o": [
                  "filter",
                  "map",
                  "join",
                  "pop"
                ],
                "a": 0,
                "e": "Filter creates an array containing items that pass the predicate."
              }
            ]
          },
          {
            "slug": "values-and-types",
            "title": "Work with values and types",
            "summary": "Recognize strings, numbers, booleans, null and undefined.",
            "minutes": 9,
            "content": "JavaScript values have types. Strings represent text, numbers represent numeric values, booleans represent true or false, null represents an intentional absence and undefined commonly means a value has not been assigned. typeof can inspect many values, though null is a historical special case that reports object. Prefer const when a binding will not be reassigned and let when it will.\n\n\u00060\nconst courseName = \"JavaScript\"; const lessonCount = 30; const isPublished = true;\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which value represents an intentional absence?",
                "o": [
                  "undefined",
                  "null",
                  "false",
                  "0"
                ],
                "a": 1,
                "e": "null is commonly used to represent an intentional empty value."
              }
            ]
          },
          {
            "slug": "operators-and-comparison",
            "title": "Compare values safely",
            "summary": "Use strict equality and understand logical operators.",
            "minutes": 10,
            "content": "Strict equality (===) compares without coercing different types. Logical AND returns a truthy or falsy operand based on evaluation order, and short-circuiting means the right side is evaluated only when needed. Use clear parentheses for complex conditions and avoid relying on loose equality unless you specifically need its coercion behavior.\n\n\u00060\nconst canContinue = isLoggedIn && hasAccess;\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which operator avoids type coercion?",
                "o": [
                  "==",
                  "===",
                  "=",
                  "!="
                ],
                "a": 1,
                "e": "Strict equality compares both type and value."
              }
            ]
          },
          {
            "slug": "arrays-basics",
            "title": "Store ordered data in arrays",
            "summary": "Create, read and update collections of values.",
            "minutes": 11,
            "content": "Arrays store ordered collections. Indexes begin at zero, length reports the number of elements and push adds an item to the end. Use const for the array binding even when you intend to update its contents; const prevents reassignment of the variable, not mutation of the array. Choose methods such as map, filter and find to express transformations clearly.\n\n\u00060\nconst topics = [\"HTML\", \"CSS\", \"JavaScript\"]; topics.push(\"Accessibility\");\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What is the index of the first array item?",
                "o": [
                  "1",
                  "0",
                  "-1",
                  "length"
                ],
                "a": 1,
                "e": "JavaScript arrays are zero-indexed."
              }
            ]
          },
          {
            "slug": "functions-basics",
            "title": "Write reusable functions",
            "summary": "Use parameters, return values and clear function names.",
            "minutes": 9,
            "content": "A function packages behavior so it can be called with different inputs. Parameters are local names for the supplied arguments. return sends a value back to the caller and stops the current function. A function that only changes external state is harder to test than one that receives inputs and returns a result. Use names that describe the action or result.\n\n\u00060\nfunction formatName(first, last) { return `${first} ${last}`.trim(); }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What does return do?",
                "o": [
                  "Repeats the function",
                  "Sends a value back to the caller",
                  "Creates a loop",
                  "Declares a variable"
                ],
                "a": 1,
                "e": "return ends the function and provides its result."
              }
            ]
          },
          {
            "slug": "control-flow",
            "title": "Make decisions with control flow",
            "summary": "Use if, else and switch to express branching.",
            "minutes": 10,
            "content": "Conditional statements select which code runs based on a condition. Use if and else for ranges or compound conditions. switch can be clearer when one value is compared against several exact cases. Always consider the default path so unexpected values do not silently produce an invalid result. Keep conditions readable by naming complicated checks.\n\n\u00060\nif (score >= 80) { result = \"Strong\"; } else { result = \"Keep practising\"; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What runs when an if condition is false and an else branch exists?",
                "o": [
                  "Both branches",
                  "The else branch",
                  "Neither branch ever",
                  "The function restarts"
                ],
                "a": 1,
                "e": "The else branch runs when the if condition evaluates to false."
              }
            ]
          }
        ]
      },
      {
        "title": "Intermediate",
        "description": "Apply core skills to real interface and browser problems.",
        "lessons": [
          {
            "slug": "dom-selectors",
            "title": "Find elements in the DOM",
            "summary": "Select the exact interface nodes you need to update.",
            "minutes": 9,
            "content": "The DOM is a tree of nodes representing the parsed document. querySelector() returns the first element matching a CSS selector; querySelectorAll() returns a static NodeList. A missing querySelector match returns null, so check before using the result.\n\nPrefer stable IDs for unique targets and data attributes for behavior hooks. Avoid selectors that depend on deep visual structure.\n\n**Try it:** select a button with data-action=\"save\" and change its text after a successful save.",
            "quiz": [
              {
                "q": "What does querySelector return when nothing matches?",
                "o": [
                  "An empty array",
                  "null",
                  "undefined",
                  "false"
                ],
                "a": 1,
                "e": "querySelector returns null when no element matches."
              },
              {
                "q": "What does querySelectorAll return?",
                "o": [
                  "A live HTMLCollection",
                  "A static NodeList",
                  "A string",
                  "A promise"
                ],
                "a": 1,
                "e": "querySelectorAll returns a static NodeList."
              }
            ]
          },
          {
            "slug": "dom-events",
            "title": "Events and the event object",
            "summary": "Respond to clicks, input and submit without inline handlers.",
            "minutes": 10,
            "content": "Use addEventListener() to attach behavior. The event object describes what happened, including target and currentTarget. target is the originating node; currentTarget is the node whose listener is running. This distinction matters when using event delegation.\n\nFor a form, listen to submit, call preventDefault() when handling the request with JavaScript, and read values from the form. Do not listen only for button clicks: a user can submit with Enter or assistive technology.\n\n**Try it:** attach a submit listener to a search form and log the trimmed query. Test with Enter.",
            "quiz": [
              {
                "q": "Which event should a form handler usually listen for?",
                "o": [
                  "click on button",
                  "submit on form",
                  "mouseover on input",
                  "keydown on body"
                ],
                "a": 1,
                "e": "Submit covers button activation and other valid submission methods."
              },
              {
                "q": "What is currentTarget?",
                "o": [
                  "The original clicked node",
                  "The node whose listener is running",
                  "The page URL",
                  "The event name"
                ],
                "a": 1,
                "e": "CurrentTarget identifies the element with the active listener."
              }
            ]
          },
          {
            "slug": "dom-forms",
            "title": "Read and validate form data",
            "summary": "Use FormData and show errors close to their fields.",
            "minutes": 10,
            "content": "FormData reads successful controls from a form. It handles repeated names and files more naturally than manually querying every input. Client-side validation improves feedback, but the server must still validate all submitted data. Never trust a hidden field merely because the browser generated it.\n\nTrim text where whitespace is not meaningful, but do not blindly trim passwords. Preserve entered values after an error. Use setCustomValidity() only for a genuine custom rule and clear the message when the value becomes valid.\n\n**Try it:** collect a form with FormData and show a helpful inline message when email is empty.",
            "quiz": [
              {
                "q": "Does client-side validation replace server validation?",
                "o": [
                  "Yes",
                  "No",
                  "Only email",
                  "Only HTTPS"
                ],
                "a": 1,
                "e": "A client can bypass browser checks; the server validates independently."
              },
              {
                "q": "Which API reads a form’s successful controls?",
                "o": [
                  "FormData",
                  "localStorage",
                  "IntersectionObserver",
                  "URLSearchParams only"
                ],
                "a": 0,
                "e": "FormData constructs a key/value collection from form controls."
              }
            ]
          },
          {
            "slug": "dom-accessibility",
            "title": "Update dynamic content accessibly",
            "summary": "Keep focus and announcements sensible after UI changes.",
            "minutes": 9,
            "content": "When JavaScript inserts a toast, sighted users may notice it while screen-reader users do not. A polite live region can announce non-urgent updates. Use assertive announcements sparingly because they interrupt. Do not move focus to every toast.\n\nWhen opening a dialog or drawer, move focus into it, keep keyboard navigation inside a modal dialog, and return focus to the trigger when it closes. When marking a lesson complete, announce the result without moving the learner away from the content.\n\n**Try it:** add a status region that announces “Lesson marked complete” after a successful action.",
            "quiz": [
              {
                "q": "Which live region suits a non-urgent completion toast?",
                "o": [
                  "aria-live=\"off\"",
                  "aria-live=\"polite\"",
                  "aria-live=\"assertive\" always",
                  "aria-hidden=\"true\""
                ],
                "a": 1,
                "e": "Polite regions announce updates at an appropriate pause."
              },
              {
                "q": "Where should focus return after a modal closes?",
                "o": [
                  "The page title always",
                  "The control that opened it",
                  "The footer",
                  "The browser address bar"
                ],
                "a": 1,
                "e": "Returning focus to the trigger preserves the interaction context."
              }
            ]
          },
          {
            "slug": "js-modules",
            "title": "Split browser code into modules",
            "summary": "Use imports and exports to create clear boundaries.",
            "minutes": 10,
            "content": "ES modules let each file own a focused responsibility. Export named functions and import them where needed. A module runs in strict mode and its top-level declarations do not become window properties. The browser loads modules with deferred behavior and normally needs an HTTP server; opening a module file directly with file:// often fails due to origin rules.\n\nKeep API calls in one module, page rendering in another and shared UI behavior in components. Avoid circular dependencies because they make initialization order difficult to reason about.\n\n**Try it:** export formatDuration() from utils.js and import it into a course card module.",
            "quiz": [
              {
                "q": "What attribute enables browser ES modules?",
                "o": [
                  "async-module",
                  "type=\"module\"",
                  "defer=\"module\"",
                  "rel=\"module\""
                ],
                "a": 1,
                "e": "Script elements use type=\"module\" to load JavaScript modules."
              },
              {
                "q": "Do module top-level variables become window properties?",
                "o": [
                  "Yes always",
                  "No",
                  "Only const",
                  "Only in Chrome"
                ],
                "a": 1,
                "e": "Module scope is separate from the global window object."
              }
            ]
          },
          {
            "slug": "dom-selection",
            "title": "Select and update DOM elements",
            "summary": "Find elements with querySelector and change their content.",
            "minutes": 9,
            "content": "The DOM is the browser representation of a document. querySelector returns the first matching element or null, so check that an element exists before using it when the selector may not match. textContent updates text safely without parsing it as HTML. Use classList to add or remove state classes rather than rewriting an element’s entire class attribute.\n\n\u00060\nconst heading = document.querySelector(\"h1\"); heading.textContent = \"Welcome back\";\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which method selects the first matching element?",
                "o": [
                  "querySelector",
                  "querySelectorAll only",
                  "getStyle",
                  "selectNode"
                ],
                "a": 0,
                "e": "querySelector returns the first element matching a CSS selector."
              }
            ]
          },
          {
            "slug": "event-listeners",
            "title": "Respond to user events",
            "summary": "Register listeners and inspect event objects.",
            "minutes": 10,
            "content": "Event listeners connect user actions to application behavior. addEventListener accepts an event type and a callback. event.target is the original element where the event began, while currentTarget is the element whose listener is running. Use currentTarget when a listener is attached to a parent and you need to know which parent owns the handler.\n\n\u00060\nbutton.addEventListener(\"click\", event => { console.log(event.currentTarget); });\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What does event.currentTarget reference?",
                "o": [
                  "The original click target always",
                  "The element with the listener",
                  "The browser window only",
                  "The previous focused element"
                ],
                "a": 1,
                "e": "currentTarget is the element to which the listener is attached."
              }
            ]
          },
          {
            "slug": "array-methods",
            "title": "Transform data with array methods",
            "summary": "Use map, filter and find to express common data operations.",
            "minutes": 11,
            "content": "map creates a new array by transforming each item. filter creates a new array containing items that pass a test. find returns the first matching item or undefined. These methods do not mutate the original array. Choose the method that matches the question rather than building a manual loop for every transformation.\n\n\u00060\nconst active = users.filter(user => user.active);\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which method returns the first matching item?",
                "o": [
                  "map",
                  "filter",
                  "find",
                  "forEach"
                ],
                "a": 2,
                "e": "find returns the first element that satisfies its callback."
              }
            ]
          },
          {
            "slug": "forms-events",
            "title": "Handle forms without page reloads",
            "summary": "Use submit events and FormData to read controls.",
            "minutes": 9,
            "content": "Listen for the form submit event rather than only a button click. This supports keyboard submission and other submit controls. preventDefault stops the browser navigation when your code needs to handle the form. FormData collects successful controls by name. Validate on the client for feedback and validate again on the server for security.\n\n\u00060\nform.addEventListener(\"submit\", event => { event.preventDefault(); const data = new FormData(form); });\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which event should handle form submission?",
                "o": [
                  "click on every input",
                  "submit on the form",
                  "hover on the button",
                  "load on the window"
                ],
                "a": 1,
                "e": "The submit event covers keyboard and button-based form submission."
              }
            ]
          },
          {
            "slug": "debugging-browser",
            "title": "Debug JavaScript in browser tools",
            "summary": "Use the console, breakpoints and network panel.",
            "minutes": 10,
            "content": "Browser developer tools help you inspect runtime behavior. The console reveals errors and lets you inspect values. Breakpoints pause execution so you can inspect scope and step through code. The network panel shows requests, status codes and response timing. Debug the first meaningful error rather than changing unrelated code in response to a cascade of symptoms.\n\n\u00060\nconsole.table([{lesson:\"HTML\",done:true},{lesson:\"CSS\",done:false}]);\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which tool pauses execution at a chosen line?",
                "o": [
                  "Elements panel",
                  "Breakpoint in Sources",
                  "Responsive mode",
                  "Application manifest"
                ],
                "a": 1,
                "e": "A breakpoint pauses the script so you can inspect execution state."
              }
            ]
          }
        ]
      },
      {
        "title": "Advanced",
        "description": "Design, evaluate and build complete features with professional workflows.",
        "lessons": [
          {
            "slug": "fetch-api",
            "title": "Fetch data from an API",
            "summary": "Handle HTTP status, JSON and network failure separately.",
            "minutes": 10,
            "content": "fetch() returns a promise that resolves when a response is available. It does not reject just because the server returned 404 or 500. Check response.ok before treating the result as successful, then parse the body. A network failure rejects the promise; an HTTP error is a response with a status.\n\nUse try/catch around asynchronous work and show a recovery path. A useful error tells the learner what failed and whether retrying makes sense. Do not display raw server stack traces or silently replace a failed request with fake data.\n\n**Try it:** request JSON, check ok, parse the body and render a clear error state for non-2xx responses.",
            "quiz": [
              {
                "q": "Does fetch reject automatically on HTTP 404?",
                "o": [
                  "Yes",
                  "No",
                  "Only JSON",
                  "Only Chrome"
                ],
                "a": 1,
                "e": "Fetch resolves with a Response for HTTP errors; inspect ok or status."
              },
              {
                "q": "Which property indicates an HTTP success status?",
                "o": [
                  "response.ok",
                  "response.bodyUsed",
                  "response.type",
                  "response.url"
                ],
                "a": 0,
                "e": "The ok property is true for successful 2xx statuses."
              }
            ]
          },
          {
            "slug": "async-await",
            "title": "Read asynchronous code with async and await",
            "summary": "Sequence promise-based work without blocking the browser.",
            "minutes": 9,
            "content": "An async function always returns a promise. await pauses that function until a promise settles; it does not block the browser’s main thread. Use try/catch for rejections and finally to clean up loading state regardless of outcome.\n\nDo not await independent requests one after another if they can run concurrently. Use Promise.all() when every result is required, or Promise.allSettled() when each outcome matters even if some fail.\n\n**Try it:** load a course and learner progress concurrently, then render when both are ready.",
            "quiz": [
              {
                "q": "What does an async function always return?",
                "o": [
                  "A string",
                  "A promise",
                  "A DOM node",
                  "A callback"
                ],
                "a": 1,
                "e": "Async functions wrap their return value in a promise."
              },
              {
                "q": "Which method waits for all promises to settle, even if some reject?",
                "o": [
                  "Promise.race",
                  "Promise.allSettled",
                  "Promise.resolve",
                  "Array.map"
                ],
                "a": 1,
                "e": "allSettled reports each promise outcome after every one settles."
              }
            ]
          },
          {
            "slug": "local-state",
            "title": "Keep interface state explicit",
            "summary": "Represent loading, success, empty and error states.",
            "minutes": 9,
            "content": "A page is not simply loaded or not loaded. A course list can be loading, loaded with courses, loaded but empty, or failed. Represent these states explicitly so the interface can show the right message and action. Avoid one boolean for several unrelated processes.\n\nKeep state as the source of truth and render the UI from it. If the selected lesson changes, derive the current lesson from its selected ID rather than maintaining two values that can drift apart.\n\n**Try it:** model a request with idle, loading, success and error statuses plus a data value.",
            "quiz": [
              {
                "q": "Why represent empty and error as different states?",
                "o": [
                  "They need different recovery actions",
                  "They look identical",
                  "It saves JavaScript",
                  "They cannot occur"
                ],
                "a": 0,
                "e": "An empty result may be normal; an error needs recovery such as retry."
              },
              {
                "q": "What should drive rendering?",
                "o": [
                  "Random DOM mutations",
                  "Explicit application state",
                  "CSS class order",
                  "The URL fragment only"
                ],
                "a": 1,
                "e": "Rendering from a source of truth keeps the interface consistent."
              }
            ]
          },
          {
            "slug": "storage-security",
            "title": "Browser storage and sensitive data",
            "summary": "Choose storage based on lifetime and threat model.",
            "minutes": 10,
            "content": "localStorage persists across sessions and is readable by JavaScript. That makes it inappropriate for session identifiers or sensitive secrets: an XSS vulnerability can read it. HttpOnly session cookies are a safer pattern for session identifiers because client-side JavaScript cannot read them.\n\nsessionStorage is scoped to a tab session, but it is still JavaScript-readable. Use localStorage for non-sensitive preferences such as a theme when appropriate. Validate data read from storage because users and extensions can change it.\n\n**Try it:** store a theme preference locally, but keep authentication state in a server-managed HttpOnly cookie.",
            "quiz": [
              {
                "q": "Why should session tokens not be stored in localStorage?",
                "o": [
                  "It expires too quickly",
                  "JavaScript can read it",
                  "It stores only numbers",
                  "It is not persistent"
                ],
                "a": 1,
                "e": "Injected scripts can read localStorage; HttpOnly cookies prevent script access to the session identifier."
              },
              {
                "q": "Which is a reasonable localStorage value?",
                "o": [
                  "A session secret",
                  "A theme preference",
                  "A password hash",
                  "A reset token"
                ],
                "a": 1,
                "e": "Non-sensitive preferences are suitable for local storage."
              }
            ]
          },
          {
            "slug": "javascript-capstone",
            "title": "Project: an interactive lesson checklist",
            "summary": "Build a small app with state, events and persistent preferences.",
            "minutes": 12,
            "content": "Create a lesson checklist with add, complete and remove actions. Use a form submit listener, not inline event attributes. Keep the task array as your source of truth and render from it. Give each item a stable ID rather than using its current array index as identity.\n\nPersist the checklist in localStorage because it is non-sensitive preference data. Validate the parsed value before trusting it; malformed JSON should not crash the page. Add a visible empty state and a useful message when storage cannot be read.\n\n**Definition of done**\n- Enter submits the form.\n- Empty task names are rejected.\n- Completion state is visible and announced.\n- Refresh preserves the list.\n- No authentication secrets are stored in browser storage.",
            "quiz": [
              {
                "q": "Which value should identify a task across reordering?",
                "o": [
                  "Its array index",
                  "A stable unique ID",
                  "Its display text only",
                  "Its CSS class"
                ],
                "a": 1,
                "e": "Stable identifiers persist when list order changes."
              }
            ]
          },
          {
            "slug": "promises",
            "title": "Understand promises",
            "summary": "Model asynchronous success and failure.",
            "minutes": 9,
            "content": "A promise represents work that may finish later. It can be pending, fulfilled or rejected. then handles a fulfilled result, catch handles a rejection and finally runs after either outcome. Return promises from callbacks when you want the chain to wait for the next operation. A promise does not make CPU-heavy synchronous code run in the background.\n\n\u00060\nfetch(\"/api/courses\").then(response => response.json()).catch(showError);\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "How many states can a promise have?",
                "o": [
                  "Two",
                  "Three",
                  "Four",
                  "Five"
                ],
                "a": 1,
                "e": "A promise can be pending, fulfilled or rejected."
              }
            ]
          },
          {
            "slug": "modules-import-export",
            "title": "Organize code with modules",
            "summary": "Split behavior into files using import and export.",
            "minutes": 10,
            "content": "Modules let files expose a small public interface and keep implementation details private. Use named exports for several utilities and default export when a module has one primary value. Imports are statically analyzed and module scope does not leak top-level declarations onto window. Keep dependencies flowing in a clear direction to avoid circular imports.\n\n\u00060\nexport function formatMinutes(value) { return `${value} min`; }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which keyword exposes a named function from a module?",
                "o": [
                  "publish",
                  "export",
                  "public",
                  "global"
                ],
                "a": 1,
                "e": "export makes a binding available to other modules."
              }
            ]
          },
          {
            "slug": "error-handling",
            "title": "Handle failures deliberately",
            "summary": "Use try/catch/finally and actionable error states.",
            "minutes": 11,
            "content": "Failures are normal in networked applications. A try block contains work that may throw, catch handles the error and finally performs cleanup regardless of success. Give people a useful message and a recovery action. Log technical details for debugging without exposing secrets or stack traces to end users. Do not catch an error and silently pretend the operation succeeded.\n\n\u00060\ntry { await saveLesson(); } catch (error) { showMessage(\"Could not save. Try again.\"); } finally { setBusy(false); }\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "When does finally run?",
                "o": [
                  "Only after success",
                  "Only after failure",
                  "After either outcome",
                  "Before try"
                ],
                "a": 2,
                "e": "finally runs after the try/catch flow regardless of outcome."
              }
            ]
          },
          {
            "slug": "performance-observer",
            "title": "Measure before optimizing",
            "summary": "Use browser performance tools to find real bottlenecks.",
            "minutes": 9,
            "content": "Performance work starts with measurement. The Performance panel helps identify long tasks, layout shifts and expensive rendering. Performance marks and measures can time specific operations. Avoid premature micro-optimization: first identify whether the bottleneck is JavaScript, network transfer, image decoding, layout or paint. Optimize the largest user-visible cost and measure again.\n\n\u00060\nperformance.mark(\"render-start\"); renderCourse(); performance.mark(\"render-end\"); performance.measure(\"course-render\", \"render-start\", \"render-end\");\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "What is the first step in performance optimization?",
                "o": [
                  "Rewrite everything",
                  "Measure the bottleneck",
                  "Minify all code",
                  "Add more caching"
                ],
                "a": 1,
                "e": "Measure first so effort targets the actual bottleneck."
              }
            ]
          },
          {
            "slug": "js-capstone-course-search",
            "title": "Project: searchable course catalogue",
            "summary": "Combine arrays, events, state and accessible feedback.",
            "minutes": 10,
            "content": "Build a course catalogue that filters as the learner types. Keep the original dataset unchanged and derive the visible list from the search query. Handle an empty query and a no-results state. Announce the result count in a polite status region. Keep the search input labeled and make each course link keyboard accessible. Test mixed capitalization, whitespace and an empty result.\n\n\u00060\nconst visible = courses.filter(course => course.title.toLowerCase().includes(query.toLowerCase()));\n\u00060\n\n**Try it:** adapt this example to a small feature in your own project. Explain what changes when you alter one value, then test an edge case.",
            "quiz": [
              {
                "q": "Which method best derives a filtered list without mutating the original?",
                "o": [
                  "sort",
                  "filter",
                  "push",
                  "splice"
                ],
                "a": 1,
                "e": "filter returns a new array containing only matching items."
              }
            ]
          }
        ]
      }
    ]
  }
];
tracks.push(reactTrack,tailwindTrack);
courses.push(reactCourse,tailwindCourse);

export const achievements=[
  [
    "first_enrollment",
    "First step",
    "You joined your first course.",
    "enrollments",
    1
  ],
  [
    "first_lesson",
    "First lesson",
    "You completed your first lesson.",
    "lessons",
    1
  ],
  [
    "lessons_10",
    "Ten lessons in",
    "You have finished ten lessons.",
    "lessons",
    10
  ],
  [
    "lessons_50",
    "Fifty lessons deep",
    "You have finished fifty lessons.",
    "lessons",
    50
  ],
  [
    "streak_3",
    "Three-day rhythm",
    "You learned on three consecutive days.",
    "streak",
    3
  ],
  [
    "streak_7",
    "A full week",
    "You learned on seven consecutive days.",
    "streak",
    7
  ],
  [
    "streak_30",
    "Thirty-day practice",
    "You built a month of learning consistency.",
    "streak",
    30
  ],
  [
    "perfect_quiz",
    "Perfect score",
    "You answered every question correctly.",
    "perfect",
    1
  ],
  [
    "playground_first_run",
    "First run",
    "You saved your first playground experiment.",
    "playground",
    1
  ],
  [
    "html_course_finished",
    "HTML course finished",
    "You completed an HTML course.",
    "course",
    1,
    "html"
  ],
  [
    "css_course_finished",
    "CSS course finished",
    "You completed a CSS course.",
    "course",
    1,
    "css"
  ],
  [
    "javascript_course_finished",
    "JavaScript course finished",
    "You completed a JavaScript course.",
    "course",
    1,
    "javascript"
  ],
  [
    "html_complete",
    "HTML track complete",
    "You completed every HTML course.",
    "track",
    1,
    "html"
  ],
  [
    "css_complete",
    "CSS track complete",
    "You completed every CSS course.",
    "track",
    1,
    "css"
  ],
  [
    "javascript_complete",
    "JavaScript track complete",
    "You completed every JavaScript course.",
    "track",
    1,
    "javascript"
  ]
];
