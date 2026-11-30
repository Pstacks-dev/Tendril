// Batch 6: individually authored CSS Beginner Practice lessons.
export const cssPracticeBatch = [
  {
    "title": "Color values: keywords, hex and RGB",
    "slug": "css-practice-color-values-keywords-hex-and-rgb",
    "summary": "Understand color values: keywords, hex and rgb and apply it in a practical CSS interface exercise.",
    "minutes": 12,
    "content": "## The problem this solves\n\nCSS supports named colors, hexadecimal notation, rgb()/rgba() and other modern color functions. Choose a notation that is readable and consistent with the project's design tokens. Hex is compact for fixed palette values; rgb() can make channels and alpha explicit. Color is not only decoration: verify foreground/background contrast and avoid communicating status by hue alone.\n\n## A worked CSS example\n\n```css\n.status { color: rgb(35 75 45); background: #e8f1e5; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nRecreate a small status palette using hex and rgb. Check normal text contrast and add a non-color cue such as an icon or label.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not choose text colors by appearance alone. Contrast can fail on a real display or in a different theme.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Color values: keywords, hex and RGB](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value)\n\n## Lesson recap\n\nYou have studied color values: keywords, hex and rgb as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Alpha transparency and layered surfaces",
    "slug": "css-practice-alpha-transparency-and-layered-surfaces",
    "summary": "Understand alpha transparency and layered surfaces and apply it in a practical CSS interface exercise.",
    "minutes": 13,
    "content": "## The problem this solves\n\nAlpha controls opacity for a color or an entire element. An alpha channel in a color changes the paint of that color while preserving the opacity of child content; opacity on an element makes the whole rendered subtree translucent and creates a stacking context. For overlays and glass-like surfaces, translucent backgrounds are often preferable to reducing the opacity of the whole card.\n\n## A worked CSS example\n\n```css\n.glass-panel { background: rgb(255 255 255 / 82%); }\n.disabled { opacity: .55; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nPlace text inside a translucent panel over an image. Compare an alpha background with opacity on the parent and observe the text readability difference.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not reduce opacity on a parent when its text must remain fully legible. Check contrast against the actual background image.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Alpha transparency and layered surfaces](https://developer.mozilla.org/en-US/docs/Web/CSS/opacity)\n\n## Lesson recap\n\nYou have studied alpha transparency and layered surfaces as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "Which approach best supports maintainability?",
        "o": [
          "Use a focused rule that expresses the intended relationship",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "CSS units: px, rem and em",
    "slug": "css-practice-css-units-px-rem-and-em",
    "summary": "Understand css units: px, rem and em and apply it in a practical CSS interface exercise.",
    "minutes": 14,
    "content": "## The problem this solves\n\nCSS units express dimensions relative to different references. Pixels are CSS reference pixels, rem is relative to the root font size, and em is relative to the computed font size of the element (or parent in some properties). Relative units support user text preferences and consistent scaling. Choose units based on the relationship you want, not a blanket rule that one unit is always correct.\n\n## A worked CSS example\n\n```css\nhtml { font-size: 100%; }\n.card { padding: 1.5rem; }\n.card__note { font-size: .875em; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nChange the root font size and compare rem-based spacing with px. Then increase the card font size and observe the em-based note.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nNested em values can compound. Use rem when you want a value anchored to the root size rather than the local text size.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — CSS units: px, rem and em](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units)\n\n## Lesson recap\n\nYou have studied css units: px, rem and em as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Percentages and intrinsic sizing",
    "slug": "css-practice-percentages-and-intrinsic-sizing",
    "summary": "Understand percentages and intrinsic sizing and apply it in a practical CSS interface exercise.",
    "minutes": 15,
    "content": "## The problem this solves\n\nPercentages resolve against a property's reference size, which depends on the property and layout context. Width percentages commonly refer to the containing block's width, while height percentages need a definite containing-block height to resolve as expected. Intrinsic sizing keywords such as min-content, max-content and fit-content let content participate in sizing rather than forcing arbitrary dimensions.\n\n## A worked CSS example\n\n```css\n.reading-column { width: min(100%, 68ch); margin-inline: auto; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nPlace a reading column inside a narrow and a wide parent. Compare width:100%, max-width and min(). Explain which containing block controls the result.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nA percentage height may not behave as expected when ancestor heights are auto. Check the containing block before changing the value repeatedly.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Percentages and intrinsic sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/width)\n\n## Lesson recap\n\nYou have studied percentages and intrinsic sizing as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "Which approach best supports maintainability?",
        "o": [
          "Use a focused rule that expresses the intended relationship",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Viewport units and mobile browser chrome",
    "slug": "css-practice-viewport-units-and-mobile-browser-chrome",
    "summary": "Understand viewport units and mobile browser chrome and apply it in a practical CSS interface exercise.",
    "minutes": 16,
    "content": "## The problem this solves\n\nViewport units relate dimensions to the viewport. The classic vh unit has historically interacted awkwardly with mobile browser toolbars; newer small, large and dynamic viewport units can better express different viewport states. Use min-height or min-block-size rather than a fixed height when content may grow. Test on real mobile browsers where browser chrome changes the available area.\n\n## A worked CSS example\n\n```css\n.hero { min-height: 100svh; }\n@supports (min-height: 100dvh) {\n  .hero { min-height: 100dvh; }\n}\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nBuild a full-height welcome section and test while showing and hiding the mobile browser toolbar. Ensure content remains scrollable when it exceeds the viewport.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not force height:100vh on content-heavy pages. A fixed height can clip text when viewport dimensions change.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Viewport units and mobile browser chrome](https://developer.mozilla.org/en-US/docs/Web/CSS/length)\n\n## Lesson recap\n\nYou have studied viewport units and mobile browser chrome as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Font stacks and system fonts",
    "slug": "css-practice-font-stacks-and-system-fonts",
    "summary": "Understand font stacks and system fonts and apply it in a practical CSS interface exercise.",
    "minutes": 12,
    "content": "## The problem this solves\n\nA font-family declaration can list preferred fonts followed by fallbacks. Generic families such as sans-serif and serif provide a final category rather than a specific face. System UI fonts can make interfaces feel native and avoid an external font request. Choose a stack that supports the languages and glyphs your content needs, and inspect line wrapping when the fallback differs.\n\n## A worked CSS example\n\n```css\nbody { font-family: Inter, system-ui, -apple-system, sans-serif; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nSet a multi-font stack and temporarily block the first font. Observe line wrapping, weight and character support with the fallback.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not end a font stack with a specific font only. A generic family gives the browser a sensible fallback category.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Font stacks and system fonts](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family)\n\n## Lesson recap\n\nYou have studied font stacks and system fonts as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "Which approach best supports maintainability?",
        "o": [
          "Use a focused rule that expresses the intended relationship",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Font size, weight and readable measure",
    "slug": "css-practice-font-size-weight-and-readable-measure",
    "summary": "Understand font size, weight and readable measure and apply it in a practical CSS interface exercise.",
    "minutes": 13,
    "content": "## The problem this solves\n\nTypography is a system of relationships: size, weight, line height, measure and spacing work together. Very long line lengths make reading difficult, while narrow measures can create excessive scrolling. Use max-width with a character-based measure for prose and choose a line height that supports the chosen font size. Avoid relying on weight alone to establish hierarchy.\n\n## A worked CSS example\n\n```css\n.article-copy { max-width: 68ch; font-size: 1rem; line-height: 1.7; }\n.article-title { font-size: clamp(2rem, 5vw, 4rem); }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nCreate a title and long paragraph. Compare 45ch, 68ch and 100ch measures at desktop width and inspect line length on mobile.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not set a large font size without checking line height and wrapping. A visually impressive title can become difficult to scan.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Font size, weight and readable measure](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_text/Wrapping_breaking_text)\n\n## Lesson recap\n\nYou have studied font size, weight and readable measure as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Line height and vertical rhythm",
    "slug": "css-practice-line-height-and-vertical-rhythm",
    "summary": "Understand line height and vertical rhythm and apply it in a practical CSS interface exercise.",
    "minutes": 14,
    "content": "## The problem this solves\n\nThe line-height property controls the height of a line box. Unitless values scale with the element's font size and are usually a flexible default for text. A consistent spacing scale helps headings, paragraphs and lists feel related without assigning arbitrary margins to every element. Vertical rhythm should adapt when text wraps or users enlarge fonts.\n\n## A worked CSS example\n\n```css\nbody { line-height: 1.6; }\nh1, h2 { line-height: 1.15; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nCompare unitless line-height with a fixed pixel value while changing font size. Build a page with headings, paragraphs and lists and tune the rhythm.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nA fixed line-height can become cramped when text size changes. Unitless values generally adapt more naturally to inherited typography.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Line height and vertical rhythm](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height)\n\n## Lesson recap\n\nYou have studied line height and vertical rhythm as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "Which approach best supports maintainability?",
        "o": [
          "Use a focused rule that expresses the intended relationship",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Text alignment and writing direction",
    "slug": "css-practice-text-alignment-and-writing-direction",
    "summary": "Understand text alignment and writing direction and apply it in a practical CSS interface exercise.",
    "minutes": 15,
    "content": "## The problem this solves\n\ntext-align controls inline content alignment within a line box. Logical alignment values such as start and end respect the writing direction, unlike left and right which are physical directions. This matters for internationalized interfaces. Use text-align for the text's alignment, not to position an entire component in the page.\n\n## A worked CSS example\n\n```css\n.article { text-align: start; }\n.article__meta { text-align: end; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nSwitch the document direction between left-to-right and right-to-left. Check whether start and end keep the intended reading alignment.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nHard-coded left/right alignment can become incorrect in right-to-left languages. Prefer logical values when the intent follows reading direction.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Text alignment and writing direction](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align)\n\n## Lesson recap\n\nYou have studied text alignment and writing direction as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Borders, outlines and focus rings",
    "slug": "css-practice-borders-outlines-and-focus-rings",
    "summary": "Understand borders, outlines and focus rings and apply it in a practical CSS interface exercise.",
    "minutes": 16,
    "content": "## The problem this solves\n\nBorders occupy space in the box model and can communicate component boundaries. Outlines are drawn outside the border and do not take up layout space; they are useful for keyboard focus indicators. box-shadow can add depth but should not be the only signal for focus or error. Ensure focused controls have a visible indicator with sufficient contrast against adjacent colors.\n\n## A worked CSS example\n\n```css\n.field:focus-visible { outline: 3px solid #315d9a; outline-offset: 3px; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nTab through a form and inspect focus visibility. Compare border changes with outline and test on both light and dark surfaces.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nNever remove the browser focus outline without providing a clear replacement. Pointer hover is not a substitute for keyboard focus.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Borders, outlines and focus rings](https://developer.mozilla.org/en-US/docs/Web/CSS/outline)\n\n## Lesson recap\n\nYou have studied borders, outlines and focus rings as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "Which approach best supports maintainability?",
        "o": [
          "Use a focused rule that expresses the intended relationship",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Background images and layering",
    "slug": "css-practice-background-images-and-layering",
    "summary": "Understand background images and layering and apply it in a practical CSS interface exercise.",
    "minutes": 12,
    "content": "## The problem this solves\n\nBackground images decorate an element but do not expose alternative text to assistive technology. Use a real img when the image conveys information; use background-image for decorative treatment. Multiple backgrounds are layered in order, with the first listed image painted closest to the user. Pair text over images with a reliable contrast layer or surface.\n\n## A worked CSS example\n\n```css\n.hero { background: linear-gradient(rgb(0 0 0 / .35), rgb(0 0 0 / .35)), url('/images/campus.jpg') center / cover; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nCreate a hero with a decorative photo and gradient. Then decide whether the same photo should instead be an img with alternative text based on its purpose.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not put essential instructions or information only in a CSS background. Background images have no alt attribute.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Background images and layering](https://developer.mozilla.org/en-US/docs/Web/CSS/background)\n\n## Lesson recap\n\nYou have studied background images and layering as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Pseudo-classes for interactive states",
    "slug": "css-practice-pseudo-classes-for-interactive-states",
    "summary": "Understand pseudo-classes for interactive states and apply it in a practical CSS interface exercise.",
    "minutes": 13,
    "content": "## The problem this solves\n\nPseudo-classes select elements based on state or position, such as :hover, :focus-visible, :checked, :disabled and :first-child. Interactive styling should cover keyboard focus as well as pointer hover. Avoid making a control's only label or essential information appear on hover, because touch and keyboard users may not trigger that state.\n\n## A worked CSS example\n\n```css\n.button:hover { background: #29472b; }\n.button:focus-visible { outline: 3px solid #9bce72; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nBuild a button with hover, focus-visible, active and disabled styles. Test it using only the keyboard and explain why each state is distinct.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not style :hover alone. Keyboard users need a visible focus state and touch users may not have hover.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Pseudo-classes for interactive states](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)\n\n## Lesson recap\n\nYou have studied pseudo-classes for interactive states as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "Which approach best supports maintainability?",
        "o": [
          "Use a focused rule that expresses the intended relationship",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Pseudo-elements for decorative details",
    "slug": "css-practice-pseudo-elements-for-decorative-details",
    "summary": "Understand pseudo-elements for decorative details and apply it in a practical CSS interface exercise.",
    "minutes": 14,
    "content": "## The problem this solves\n\nPseudo-elements such as ::before and ::after create generated boxes associated with an element. They can add decorative marks, icons from a controlled icon font or visual separators without extra markup. Generated content is not a reliable place for essential text or interactive controls. The originating element must establish the context and often needs position:relative when the decoration is positioned.\n\n## A worked CSS example\n\n```css\n.section-title::after { content: ''; display: block; width: 3rem; height: .2rem; background: #86a66d; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nAdd a decorative underline after section headings using ::after. Disable styles and confirm the heading still communicates the full meaning.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not insert critical instructions with generated content. Some assistive technology may not expose it consistently, and users cannot select it like normal text.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Pseudo-elements for decorative details](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements)\n\n## Lesson recap\n\nYou have studied pseudo-elements for decorative details as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Attribute selectors for state and metadata",
    "slug": "css-practice-attribute-selectors-for-state-and-metadata",
    "summary": "Understand attribute selectors for state and metadata and apply it in a practical CSS interface exercise.",
    "minutes": 15,
    "content": "## The problem this solves\n\nAttribute selectors match elements based on whether an attribute exists or has a value. They can be useful for styling external links, form states or data attributes without adding extra classes. Exact, prefix, suffix and substring matching are available, but selectors should reflect a stable contract rather than accidental text patterns.\n\n## A worked CSS example\n\n```css\na[target='_blank']::after { content: ' ↗'; }\ninput[aria-invalid='true'] { border-color: #b42318; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nCreate links with target and rel attributes and style them using an attribute selector. Then add aria-invalid to a field and observe the matched rule.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not use a substring selector on arbitrary content when a semantic class or state attribute would be more explicit.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Attribute selectors for state and metadata](https://developer.mozilla.org/en-US/docs/Web/CSS/Attribute_selectors)\n\n## Lesson recap\n\nYou have studied attribute selectors for state and metadata as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "Which approach best supports maintainability?",
        "o": [
          "Use a focused rule that expresses the intended relationship",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  },
  {
    "title": "Debugging selector matches and overridden rules",
    "slug": "css-practice-debugging-selector-matches-and-overridden-rules",
    "summary": "Understand debugging selector matches and overridden rules and apply it in a practical CSS interface exercise.",
    "minutes": 16,
    "content": "## The problem this solves\n\nA selector can be syntactically valid yet match no elements, or match an element whose property is later overridden. DevTools distinguishes matched declarations from computed values. Start by selecting the exact element, checking whether the selector appears, then identifying crossed-out declarations and the winning rule. This is more reliable than repeatedly increasing specificity or adding !important.\n\n## A worked CSS example\n\n```css\n.card .title { color: #334; }\n.featured .title { color: #273f24; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nInspect a title inside a featured card. Disable each matching declaration one at a time and record why the final computed color changes.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nA crossed-out rule is not necessarily invalid; it may simply lose the cascade. Fix the source of the conflict rather than hiding it with another override.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Debugging selector matches and overridden rules](https://developer.chrome.com/docs/devtools/css/overview)\n\n## Lesson recap\n\nYou have studied debugging selector matches and overridden rules as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
    "quiz": [
      {
        "q": "What should you inspect first when this technique behaves unexpectedly?",
        "o": [
          "The matched rules and computed result",
          "Add !important immediately",
          "Rewrite the entire stylesheet",
          "Ignore computed styles"
        ],
        "a": 0,
        "e": "Inspect the matched rules and computed result before changing the implementation."
      }
    ]
  }
];
