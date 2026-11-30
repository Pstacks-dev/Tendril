// Batch 5: individually authored CSS Foundations lessons.
export const cssFoundationsBatch = [
  {
    "title": "What CSS does in a web page",
    "slug": "css-foundations-what-css-does-in-a-web-page",
    "summary": "Understand what css does in a web page and apply it in a practical CSS interface exercise.",
    "minutes": 12,
    "content": "## The problem this solves\n\nCSS describes how HTML content is presented. A browser combines the document tree with matching style rules, computes values through the cascade and inheritance, then lays out and paints the result. Keeping structure in HTML and presentation in CSS makes content easier to reuse and maintain.\n\n## A worked CSS example\n\n```css\nbody {\n  font-family: system-ui, sans-serif;\n  color: #263238;\n  line-height: 1.6;\n}\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nOpen a page in DevTools, disable its stylesheet, then re-enable it. Identify which information remains meaningful without presentation.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not use CSS to replace meaningful HTML. A styled div is not automatically a heading, button or navigation landmark.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — What CSS does in a web page](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS)\n\n## Lesson recap\n\nYou have studied what css does in a web page as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Attaching an external stylesheet",
    "slug": "css-foundations-attaching-an-external-stylesheet",
    "summary": "Understand attaching an external stylesheet and apply it in a practical CSS interface exercise.",
    "minutes": 13,
    "content": "## The problem this solves\n\nAn external stylesheet keeps presentation rules in a separate file that can be cached and shared across pages. A link element in the document head connects the file to the page. The href is resolved relative to the document URL, so folder structure matters. A missing stylesheet often comes from a wrong path, filename case or failed network request.\n\n## A worked CSS example\n\n```css\n<link rel=\"stylesheet\" href=\"/css/site.css\">\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nMove a stylesheet into a css folder and update the href. Use the Network panel to confirm a successful response and inspect the loaded rule in the Styles pane.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nA 404 stylesheet request is not fixed by changing CSS declarations. Check the actual request URL and server path first.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Attaching an external stylesheet](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link)\n\n## Lesson recap\n\nYou have studied attaching an external stylesheet as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Writing a CSS rule",
    "slug": "css-foundations-writing-a-css-rule",
    "summary": "Understand writing a css rule and apply it in a practical CSS interface exercise.",
    "minutes": 14,
    "content": "## The problem this solves\n\nA CSS rule combines a selector with a declaration block. The selector identifies elements; each declaration pairs a property with a value. A missing brace can cause later declarations to be ignored, while an unsupported property may be discarded without stopping the whole stylesheet. Consistent formatting makes the rule's scope easier to inspect.\n\n## A worked CSS example\n\n```css\n.notice {\n  padding: 1rem;\n  border-left: 4px solid #59734a;\n}\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nWrite three rules for a notice card: one for the card, one for its heading and one for its link. Break a brace intentionally and inspect how the browser parses the rest.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not confuse a property name with a selector. Properties belong inside the declaration block.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Writing a CSS rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Syntax)\n\n## Lesson recap\n\nYou have studied writing a css rule as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Element, class and ID selectors",
    "slug": "css-foundations-element-class-and-id-selectors",
    "summary": "Understand element, class and id selectors and apply it in a practical CSS interface exercise.",
    "minutes": 15,
    "content": "## The problem this solves\n\nSelectors express which elements receive a rule. Type selectors target all elements of a given name, class selectors target elements sharing a reusable class, and ID selectors target one element with a unique identifier. Classes are generally the best default for styling reusable components because they can be applied to multiple elements without creating unnecessary specificity.\n\n## A worked CSS example\n\n```css\narticle { max-width: 70ch; }\n.card { padding: 1rem; }\n#site-header { position: sticky; top: 0; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nStyle two cards with one class, then add a type selector for their paragraphs. Compare the specificity of the three selectors in DevTools.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nAvoid using IDs as your routine styling hook. Their high specificity makes later overrides harder.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Element, class and ID selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors)\n\n## Lesson recap\n\nYou have studied element, class and id selectors as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Combining selectors with intent",
    "slug": "css-foundations-combining-selectors-with-intent",
    "summary": "Understand combining selectors with intent and apply it in a practical CSS interface exercise.",
    "minutes": 16,
    "content": "## The problem this solves\n\nA descendant selector matches elements nested anywhere inside another element; a child combinator matches only direct children. A grouping selector applies the same declarations to several selector lists. Combinators can express component boundaries, but deeply nested selectors tie styling to markup structure and make refactoring brittle.\n\n## A worked CSS example\n\n```css\n.course-card > h2 { margin-block-start: 0; }\n.course-card a,\n.course-card button { font: inherit; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nCreate nested lists and compare .panel li with .panel > li. Add a grouped selector for headings and explain which elements match.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not add long chains of ancestors when a reusable class on the component would express the rule more clearly.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Combining selectors with intent](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors/Selectors_and_combinators)\n\n## Lesson recap\n\nYou have studied combining selectors with intent as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Understanding declarations and values",
    "slug": "css-foundations-understanding-declarations-and-values",
    "summary": "Understand understanding declarations and values and apply it in a practical CSS interface exercise.",
    "minutes": 12,
    "content": "## The problem this solves\n\nA declaration consists of a property, colon and value, ending with a semicolon. CSS properties have defined value grammars: width accepts sizing values, color accepts color values, and display accepts keywords such as grid or flex. Invalid values are ignored. Shorthand properties can set several related longhands at once, which is convenient but can reset values you did not intend to change.\n\n## A worked CSS example\n\n```css\n.panel {\n  margin: 1rem 0;\n  border: 1px solid #d7ded3;\n  background-color: white;\n}\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nTry valid and invalid values for width, color and display. Watch which declarations become inactive in DevTools and read the browser's warning.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nA declaration being present in the source does not mean it is valid or wins the cascade.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Understanding declarations and values](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade)\n\n## Lesson recap\n\nYou have studied understanding declarations and values as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "The cascade: origin and importance",
    "slug": "css-foundations-the-cascade-origin-and-importance",
    "summary": "Understand the cascade: origin and importance and apply it in a practical CSS interface exercise.",
    "minutes": 13,
    "content": "## The problem this solves\n\nWhen several declarations target the same property, the cascade resolves conflicts using origin, importance, cascade layer, specificity and source order. Browser defaults, author styles and user styles can all contribute. Important declarations are not simply a stronger version of good architecture; they change the conflict-resolution order and can make customization harder.\n\n## A worked CSS example\n\n```css\n.button { color: #263238; }\n.button { color: #385b2b; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nPlace two conflicting declarations in separate files and change their order. Then inspect the computed color and explain which declaration wins.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not reach for !important before identifying the competing rule and why it exists.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — The cascade: origin and importance](https://developer.mozilla.org/en-US/docs/Web/CSS/Cascade)\n\n## Lesson recap\n\nYou have studied the cascade: origin and importance as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Specificity as a comparison system",
    "slug": "css-foundations-specificity-as-a-comparison-system",
    "summary": "Understand specificity as a comparison system and apply it in a practical CSS interface exercise.",
    "minutes": 14,
    "content": "## The problem this solves\n\nSpecificity is a selector weight used after earlier cascade criteria. IDs contribute more than classes, attributes and pseudo-classes; those contribute more than type selectors and pseudo-elements. Specificity is compared as a tuple, not by counting every character. The :where() pseudo-class contributes zero specificity, which can help create easy-to-override defaults.\n\n## A worked CSS example\n\n```css\n:where(.course-card h2) { color: #31412b; }\n.course-card .title { color: #172018; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nInspect both selectors and predict the winner. Add an ID selector and observe how difficult it becomes for a class rule to override it.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nAvoid specificity escalation. A selector that is difficult to override becomes a maintenance cost for every later component.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Specificity as a comparison system](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity)\n\n## Lesson recap\n\nYou have studied specificity as a comparison system as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Inheritance and initial values",
    "slug": "css-foundations-inheritance-and-initial-values",
    "summary": "Understand inheritance and initial values and apply it in a practical CSS interface exercise.",
    "minutes": 15,
    "content": "## The problem this solves\n\nSome CSS properties, including color and font-family, commonly inherit from a parent. Others, such as margin and border, do not. The initial keyword resets a property to its defined initial value, inherit forces the parent's computed value, and unset chooses between inherited and initial behavior based on the property's default inheritance model.\n\n## A worked CSS example\n\n```css\nbody { color: #263238; font-family: system-ui; }\nbutton { font: inherit; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nSet a font on body and inspect a button. Remove font:inherit, then restore it and explain why form controls sometimes need explicit typography.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not assume every property inherits. Check the property's definition before relying on parent values.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Inheritance and initial values](https://developer.mozilla.org/en-US/docs/Web/CSS/inheritance)\n\n## Lesson recap\n\nYou have studied inheritance and initial values as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "The box model: content, padding and border",
    "slug": "css-foundations-the-box-model-content-padding-and-border",
    "summary": "Understand the box model: content, padding and border and apply it in a practical CSS interface exercise.",
    "minutes": 16,
    "content": "## The problem this solves\n\nEvery element generates boxes. In the content-box model, declared width applies to content, with padding and border added outside it. In border-box, the declared width includes content, padding and border. A predictable project-wide border-box rule makes component sizing easier because a 300px box remains 300px after padding is added.\n\n## A worked CSS example\n\n```css\n*, *::before, *::after { box-sizing: border-box; }\n.card { width: 20rem; padding: 1.5rem; border: 1px solid; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nCalculate the outer width of a content-box element, then switch it to border-box. Confirm the result using the computed box model panel.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not add padding to a fixed-width content-box element without accounting for its larger outer size.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — The box model: content, padding and border](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model)\n\n## Lesson recap\n\nYou have studied the box model: content, padding and border as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Margin, padding and border roles",
    "slug": "css-foundations-margin-padding-and-border-roles",
    "summary": "Understand margin, padding and border roles and apply it in a practical CSS interface exercise.",
    "minutes": 12,
    "content": "## The problem this solves\n\nPadding creates space inside an element's border; margin creates separation outside the border; border draws an edge between them. Vertical margins between block boxes can collapse under specific conditions, which surprises developers expecting simple addition. Gap on a flex or grid container is often a more predictable way to space sibling items.\n\n## A worked CSS example\n\n```css\n.card { padding: 1.25rem; border: 1px solid #d9dfd6; }\n.card + .card { margin-block-start: 1rem; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nBuild three stacked cards. Compare sibling margins with a parent grid using row-gap and note how spacing behaves when one card is removed.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not use large margins on every child when the parent layout can express consistent spacing with gap.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Margin, padding and border roles](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model)\n\n## Lesson recap\n\nYou have studied margin, padding and border roles as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Display values and formatting behavior",
    "slug": "css-foundations-display-values-and-formatting-behavior",
    "summary": "Understand display values and formatting behavior and apply it in a practical CSS interface exercise.",
    "minutes": 13,
    "content": "## The problem this solves\n\nThe display property determines an element's outer and inner display behavior. block elements generally start on a new line; inline elements participate in text flow; inline-block participates inline while accepting box dimensions; flex and grid establish layout contexts for children. Display changes layout behavior but does not change an element's semantic meaning in HTML.\n\n## A worked CSS example\n\n```css\nnav { display: flex; gap: 1rem; }\n.badge { display: inline-block; padding: .2em .6em; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nChange a list of links from block to flex and inspect line wrapping. Then compare inline and inline-block badges with padding.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not use display to make a semantically incorrect element become correct. CSS layout cannot replace HTML meaning.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Display values and formatting behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/display)\n\n## Lesson recap\n\nYou have studied display values and formatting behavior as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Normal flow and containing blocks",
    "slug": "css-foundations-normal-flow-and-containing-blocks",
    "summary": "Understand normal flow and containing blocks and apply it in a practical CSS interface exercise.",
    "minutes": 14,
    "content": "## The problem this solves\n\nNormal flow is the default way block and inline content is laid out. Positioned elements can be removed from normal flow or offset relative to a containing block. Understanding flow helps explain why later content moves when an element grows, while absolutely positioned elements may overlap surrounding content. A layout should usually use flex or grid before absolute positioning for primary structure.\n\n## A worked CSS example\n\n```css\n.hero { position: relative; }\n.hero__label { position: absolute; inset: 1rem auto auto 1rem; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nCreate a hero with normal-flow text and an absolutely positioned label. Increase the text length and observe which element affects the hero's height.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not absolutely position every child to recreate a layout. Content changes will cause overlap and clipping.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Normal flow and containing blocks](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_display/Flow_layout)\n\n## Lesson recap\n\nYou have studied normal flow and containing blocks as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "CSS comments and maintainable grouping",
    "slug": "css-foundations-css-comments-and-maintainable-grouping",
    "summary": "Understand css comments and maintainable grouping and apply it in a practical CSS interface exercise.",
    "minutes": 15,
    "content": "## The problem this solves\n\nComments explain why a rule exists, document a non-obvious constraint or divide a stylesheet into coherent sections. They are ignored by the browser and cannot replace useful naming. A stylesheet organized around components or layers is easier to maintain than one organized around arbitrary colors or the order in which rules were written.\n\n## A worked CSS example\n\n```css\n/* Keep the reading measure comfortable on wide screens. */\n.lesson-copy { max-width: 68ch; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nAdd comments to a small stylesheet explaining design decisions rather than restating each declaration. Remove comments that add no information.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nAvoid comments such as “make text red” above color:red. Explain intent or constraint, not the obvious code.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** Which approach best supports maintainability?\n\n- Use a focused rule that expresses the intended relationship\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** Use a focused rule that expresses the intended relationship. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — CSS comments and maintainable grouping](https://developer.mozilla.org/en-US/docs/Web/CSS/Comments)\n\n## Lesson recap\n\nYou have studied css comments and maintainable grouping as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
    "title": "Inspecting computed styles and rule origins",
    "slug": "css-foundations-inspecting-computed-styles-and-rule-origins",
    "summary": "Understand inspecting computed styles and rule origins and apply it in a practical CSS interface exercise.",
    "minutes": 16,
    "content": "## The problem this solves\n\nThe Styles panel shows matched declarations and crossed-out conflicts; the Computed panel shows the final resolved value. Browser tools can reveal whether a property comes from a stylesheet, an inherited rule, a user-agent default or an inline style. Inspecting computed values is often faster than randomly adding overrides.\n\n## A worked CSS example\n\n```css\n.lesson-title { font-size: 2rem; }\n.page .lesson-title { font-size: 2.25rem; }\n```\n\nRead the selector first: identify the element or state it matches. Then read each declaration as a property-value decision. Change one value at a time in DevTools so you can connect the source rule to the rendered result.\n\n## Guided practice\n\nSelect the heading in DevTools, find its computed font size, and trace the winning declaration back to its stylesheet and selector.\n\nAs you work, keep a short observation log: the starting behavior, the change you made, what the browser computed, and what you learned. Test at a narrow viewport and with keyboard interaction whenever the lesson affects an interface.\n\n## Troubleshooting and design judgement\n\nDo not debug by piling on new declarations without finding the existing rule. You may hide the symptom while increasing cascade complexity.\n\nIf the result differs from your expectation, inspect the selected element, matched rules, computed values and containing layout context. A browser tool can show which declaration won, but you still need to decide whether that rule expresses the right design intent.\n\n## Knowledge check\n\n**Question.** What should you inspect first when this technique behaves unexpectedly?\n\n- The matched rules and computed result\n- Add !important immediately\n- Rewrite the entire stylesheet\n- Ignore computed styles\n\n**Correct answer:** The matched rules and computed result. Inspecting the browser's actual matched and computed styles identifies the cause before you make another change.\n\n## Further reading\n\n[MDN — Inspecting computed styles and rule origins](https://developer.chrome.com/docs/devtools/css/overview)\n\n## Lesson recap\n\nYou have studied inspecting computed styles and rule origins as a practical styling decision. The important habit is to connect CSS syntax to the browser's computed behavior, test a realistic variation, and choose a rule that remains understandable when the interface grows.\n",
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
