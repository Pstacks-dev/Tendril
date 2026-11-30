export const javascriptIntermediateProjectsBatch = [
  {
    "slug": "javascript-intermediate-projects-01-build-a-searchable-course-catalogue",
    "title": "Build a searchable course catalogue",
    "summary": "Understand build a searchable course catalogue through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nA searchable catalogue combines data transformation with user input. Keep the original course data separate from the current query, normalize text consistently, and derive the visible list from those two values. This avoids mutating the source dataset every time someone types. For larger catalogues, debounce expensive filtering or move search to the server.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst courses = [{title:\"CSS Grid\", level:\"intermediate\"},{title:\"HTML Forms\", level:\"beginner\"}];\nfunction searchCourses(query) {\n  const term = query.trim().toLowerCase();\n  return courses.filter(course => course.title.toLowerCase().includes(term));\n}\nconsole.log(searchCourses(\" css \"));\n```\n\n## Put it to work\n\nAdd a search field, a clear button, a result count and a no-results message. Test empty input, extra spaces and mixed capitalization.\n\n## Debugging and design note\n\nDo not overwrite the original array with filtered results; users should be able to clear the query and recover every course. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why normalize the query and title before comparing?**\n\nIt makes matching insensitive to surrounding spaces and letter case.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)\n",
    "quiz": [
      {
        "q": "Why normalize the query and title before comparing?",
        "o": [
          "It makes matching insensitive to surrounding spaces and letter case.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "It makes matching insensitive to surrounding spaces and letter case."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-02-create-a-paginated-results-view",
    "title": "Create a paginated results view",
    "summary": "Understand create a paginated results view through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nPagination divides a collection into predictable slices. The page number is usually one-based for people, while array indexes are zero-based. Calculate the start offset as (page - 1) * pageSize, clamp the page when the result count shrinks, and disable navigation at the boundaries.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nfunction pageItems(items, page, size) {\n  const start = (page - 1) * size;\n  return items.slice(start, start + size);\n}\n```\n\n## Put it to work\n\nDisplay ten lessons per page with previous and next controls. When a search reduces the result count, reset to page one or clamp to the last valid page.\n\n## Debugging and design note\n\nAn off-by-one error often comes from mixing human page numbers with array indexes. Keep the conversion in one function. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What is the start index for page 3 with 10 items per page?**\n\n20, because (3 - 1) * 10 equals 20.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)\n",
    "quiz": [
      {
        "q": "What is the start index for page 3 with 10 items per page?",
        "o": [
          "20, because (3 - 1) * 10 equals 20.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "20, because (3 - 1) * 10 equals 20."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-03-build-a-multi-step-form-state-model",
    "title": "Build a multi-step form state model",
    "summary": "Understand build a multi-step form state model through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nA multi-step form should separate collected values from the current step. Each step validates only the fields it owns, while final submission validates the complete payload again. Store values in one state object so moving backward does not erase earlier answers. Provide a progress indicator and announce validation errors clearly.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst formState = { step: 1, values: { name: \"\", email: \"\" }, errors: {} };\nfunction updateField(state, key, value) {\n  return { ...state, values: { ...state.values, [key]: value } };\n}\n```\n\n## Put it to work\n\nImplement identity, preferences and review steps. Preserve answers when navigating backward and prevent advancing while required fields are invalid.\n\n## Debugging and design note\n\nHiding a step is not the same as validating it. Validate data at each transition and again before sending it to the server. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why validate again at final submission?**\n\nEarlier client-side checks can be bypassed or data may have changed; the complete payload needs a final integrity check.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms)\n",
    "quiz": [
      {
        "q": "Why validate again at final submission?",
        "o": [
          "Earlier client-side checks can be bypassed or data may have changed; the complete payload needs a final integrity check.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Earlier client-side checks can be bypassed or data may have changed; the complete payload needs a final integrity check."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-04-implement-a-debounced-live-search",
    "title": "Implement a debounced live search",
    "summary": "Understand implement a debounced live search through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nDebouncing waits until input activity has paused before running an expensive operation. It is useful for remote search, filtering large lists and autosave. A debounced function needs a timer that is cleared and rescheduled on each call; provide a way to cancel pending work when the view is removed.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nfunction debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\nconst runSearch = debounce(query => console.log(\"search\", query), 250);\n```\n\n## Put it to work\n\nConnect a search input to a simulated API request. Type quickly and verify that only the final query triggers after the quiet period.\n\n## Debugging and design note\n\nDebouncing reduces how often work starts; it does not cancel a request that has already begun. Use AbortController for in-flight fetch cancellation. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What happens to the previous timer on each call?**\n\nclearTimeout cancels it so a new delay begins from the latest input.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/API/clearTimeout)\n",
    "quiz": [
      {
        "q": "What happens to the previous timer on each call?",
        "o": [
          "clearTimeout cancels it so a new delay begins from the latest input.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "clearTimeout cancels it so a new delay begins from the latest input."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-05-cancel-stale-network-requests",
    "title": "Cancel stale network requests",
    "summary": "Understand cancel stale network requests through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nA user may change a search query before an earlier request finishes. Without cancellation or request identity checks, an older response can overwrite newer results. AbortController provides a signal to fetch; aborting the controller rejects the request with an AbortError. Treat expected cancellation differently from genuine service failures.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nlet controller;\nasync function search(query) {\n  controller?.abort();\n  controller = new AbortController();\n  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal });\n  return response.json();\n}\n```\n\n## Put it to work\n\nIssue two searches in quick succession using a delayed mock endpoint. Ensure the first request cannot replace the second request’s results.\n\n## Debugging and design note\n\nDo not display an alarming error message when the user intentionally cancels an obsolete request. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Which API signal communicates cancellation to fetch?**\n\nThe AbortSignal supplied through the request options.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)\n",
    "quiz": [
      {
        "q": "Which API signal communicates cancellation to fetch?",
        "o": [
          "The AbortSignal supplied through the request options.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The AbortSignal supplied through the request options."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-06-persist-preferences-with-localstorage",
    "title": "Persist preferences with localStorage",
    "summary": "Understand persist preferences with localstorage through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nlocalStorage stores string values by origin and survives browser restarts. It is appropriate for small, non-sensitive preferences such as theme or dismissed tips. Convert structured values to JSON, handle parsing failures, and keep storage access behind a small adapter so application logic can be tested without depending on browser storage.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst key = \"trendril.preferences\";\nfunction savePreferences(value) { localStorage.setItem(key, JSON.stringify(value)); }\nfunction readPreferences() {\n  try { return JSON.parse(localStorage.getItem(key)) ?? {}; }\n  catch { return {}; }\n}\n```\n\n## Put it to work\n\nPersist a theme choice and preferred lesson font size. Test a missing key and deliberately malformed JSON.\n\n## Debugging and design note\n\nDo not store passwords, session secrets or sensitive personal data in localStorage. Any script running on the origin can read it. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why should readPreferences catch JSON.parse errors?**\n\nStored content can be malformed or manually edited, and parsing would otherwise interrupt startup.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)\n",
    "quiz": [
      {
        "q": "Why should readPreferences catch JSON.parse errors?",
        "o": [
          "Stored content can be malformed or manually edited, and parsing would otherwise interrupt startup.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Stored content can be malformed or manually edited, and parsing would otherwise interrupt startup."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-07-synchronize-state-with-the-url",
    "title": "Synchronize state with the URL",
    "summary": "Understand synchronize state with the url through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nThe URL can represent shareable application state such as a selected category, search query or page number. URLSearchParams safely reads and writes query parameters, while history.pushState adds a navigable history entry without reloading. Keep URL parsing and serialization in dedicated functions so browser navigation and UI state remain consistent.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst params = new URLSearchParams(location.search);\nconst page = Math.max(1, Number(params.get(\"page\") || 1));\nparams.set(\"page\", String(page + 1));\nhistory.pushState({}, \"\", `${location.pathname}?${params}`);\n```\n\n## Put it to work\n\nMake a filtered course list whose query and page survive refresh and can be shared with another learner. Handle the browser Back button.\n\n## Debugging and design note\n\nCalling pushState does not automatically fire popstate. Listen for popstate and restore the interface from the new URL. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Which event should restore state after Back navigation?**\n\nThe popstate event.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/API/History_API)\n",
    "quiz": [
      {
        "q": "Which event should restore state after Back navigation?",
        "o": [
          "The popstate event.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The popstate event."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-08-render-data-safely-with-textcontent",
    "title": "Render data safely with textContent",
    "summary": "Understand render data safely with textcontent through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nData from a user, API or URL is untrusted until validated. Assigning untrusted strings to innerHTML can interpret them as markup and create cross-site scripting vulnerabilities. textContent inserts text literally; createElement and explicit attributes provide a safer way to construct interface elements.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst message = document.createElement(\"p\");\nmessage.textContent = userSuppliedComment;\ncontainer.replaceChildren(message);\n```\n\n## Put it to work\n\nRender a comment containing angle brackets and a script-like string. Confirm it appears as text and does not create executable markup.\n\n## Debugging and design note\n\nEscaping one string manually is easy to get wrong. Prefer safe DOM APIs and sanitize only when rich HTML is a real requirement. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why is textContent safer than innerHTML for plain user text?**\n\nIt treats the value as text rather than parsing it as HTML markup.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)\n",
    "quiz": [
      {
        "q": "Why is textContent safer than innerHTML for plain user text?",
        "o": [
          "It treats the value as text rather than parsing it as HTML markup.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "It treats the value as text rather than parsing it as HTML markup."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-09-use-event-delegation-for-dynamic-lists",
    "title": "Use event delegation for dynamic lists",
    "summary": "Understand use event delegation for dynamic lists through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nEvent delegation attaches one listener to a stable ancestor and uses event.target or closest() to identify the activated child. It is especially useful when list items are added or removed after initial rendering. Check that the matched control belongs to the delegated container before acting, and use data attributes to identify the requested operation.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nlist.addEventListener(\"click\", event => {\n  const button = event.target.closest(\"button[data-action]\");\n  if (!button || !list.contains(button)) return;\n  if (button.dataset.action === \"remove\") button.closest(\"li\")?.remove();\n});\n```\n\n## Put it to work\n\nBuild a task list where users can add rows and remove any row. Use one listener on the list rather than one listener per button.\n\n## Debugging and design note\n\nA click may originate from an icon nested inside a button. closest() finds the actionable ancestor. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why does delegation work for rows added later?**\n\nThe listener is attached to the persistent parent, which receives bubbled click events from new descendants.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling)\n",
    "quiz": [
      {
        "q": "Why does delegation work for rows added later?",
        "o": [
          "The listener is attached to the persistent parent, which receives bubbled click events from new descendants.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The listener is attached to the persistent parent, which receives bubbled click events from new descendants."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-10-create-an-accessible-dialog-interaction",
    "title": "Create an accessible dialog interaction",
    "summary": "Understand create an accessible dialog interaction through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nA modal dialog changes the interaction context. The native dialog element and showModal() provide built-in modality, focus handling and Escape behavior in supported browsers. A complete interaction still needs a clear title, an accessible close control, sensible initial focus and a plan for returning focus to the element that opened it.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst dialog = document.querySelector(\"dialog\");\nconst opener = document.querySelector(\"#open\");\nopener.addEventListener(\"click\", () => dialog.showModal());\ndialog.querySelector(\"[data-close]\").addEventListener(\"click\", () => dialog.close());\n```\n\n## Put it to work\n\nCreate a confirmation dialog for deleting a saved snippet. Ensure the cancel path leaves the data unchanged and focus returns to the opener after closing.\n\n## Debugging and design note\n\nA visually centered div is not automatically a modal dialog. Modality includes keyboard and focus behavior, not appearance alone. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Which native method opens a dialog modally?**\n\nshowModal().\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)\n",
    "quiz": [
      {
        "q": "Which native method opens a dialog modally?",
        "o": [
          "showModal().",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "showModal()."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-11-build-an-optimistic-interaction-with-rollback",
    "title": "Build an optimistic interaction with rollback",
    "summary": "Understand build an optimistic interaction with rollback through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nOptimistic UI updates the interface immediately while a request is in flight. It can make an interaction feel responsive, but it needs a rollback path if the server rejects the change. Keep the previous value, mark the pending state, and reconcile with the authoritative response when it arrives.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nasync function toggleBookmark(item) {\n  const previous = item.bookmarked;\n  item.bookmarked = !previous;\n  try { await saveBookmark(item.id, item.bookmarked); }\n  catch (error) { item.bookmarked = previous; throw error; }\n}\n```\n\n## Put it to work\n\nAdd a bookmark toggle with a pending indicator. Simulate a server failure and verify that the icon and accessible label return to the previous state.\n\n## Debugging and design note\n\nDo not silently keep an optimistic value after a failed write; the UI would claim something the server did not save. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What value should be restored after a failed save?**\n\nThe previous authoritative value captured before the optimistic update.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)\n",
    "quiz": [
      {
        "q": "What value should be restored after a failed save?",
        "o": [
          "The previous authoritative value captured before the optimistic update.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The previous authoritative value captured before the optimistic update."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-12-test-pure-functions-with-edge-cases",
    "title": "Test pure functions with edge cases",
    "summary": "Understand test pure functions with edge cases through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nA pure function returns a result based only on its inputs and has no observable side effects. Such functions are straightforward to test because they do not require a browser, network or database. Tests should cover typical input, boundaries and invalid input, and should verify behavior rather than implementation details.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nexport function formatProgress(done, total) {\n  if (!Number.isFinite(done) || !Number.isFinite(total) || total <= 0) return 0;\n  return Math.round(Math.min(1, Math.max(0, done / total)) * 100);\n}\n```\n\n## Put it to work\n\nWrite tests for 0 of 8, 4 of 8, 10 of 8, and a zero total. Explain why the function clamps its output.\n\n## Debugging and design note\n\nA single happy-path test does not establish behavior at boundaries. Include empty, maximum and invalid cases. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What should formatProgress(4, 8) return?**\n\n50, because half of the completed work is represented as a percentage.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing)\n",
    "quiz": [
      {
        "q": "What should formatProgress(4, 8) return?",
        "o": [
          "50, because half of the completed work is represented as a percentage.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "50, because half of the completed work is represented as a percentage."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-13-structure-a-small-feature-into-modules",
    "title": "Structure a small feature into modules",
    "summary": "Understand structure a small feature into modules through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nA maintainable feature separates responsibilities without creating a file for every trivial expression. A useful split might include data access, domain rules and DOM rendering. Keep dependencies flowing in one direction where possible, export a small public API, and avoid modules that import each other in a cycle.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\n// progress.js\nexport function completion(done, total) { return total ? done / total : 0; }\n\n// view.js\nimport { completion } from \"./progress.js\";\nexport function renderProgress(node, done, total) { node.textContent = `${Math.round(completion(done,total)*100)}%`; }\n```\n\n## Put it to work\n\nRefactor a single-file progress widget into a calculation module and a rendering module. Test the calculation without creating a DOM.\n\n## Debugging and design note\n\nDo not split code purely by line count. A module boundary should represent a stable responsibility or dependency. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why is the calculation module easy to test alone?**\n\nIt has no DOM or network dependency and returns a value from explicit inputs.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)\n",
    "quiz": [
      {
        "q": "Why is the calculation module easy to test alone?",
        "o": [
          "It has no DOM or network dependency and returns a value from explicit inputs.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "It has no DOM or network dependency and returns a value from explicit inputs."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-14-profile-and-reduce-unnecessary-work",
    "title": "Profile and reduce unnecessary work",
    "summary": "Understand profile and reduce unnecessary work through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nPerformance work begins with measurement. Browser performance tools reveal long tasks, repeated rendering, expensive event handlers and network delays. Optimize the bottleneck that users actually experience; caching, batching DOM updates, reducing repeated computation and deferring noncritical work are possible strategies, but each adds complexity that should be justified by evidence.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst start = performance.now();\nconst result = expensiveTransform(records);\nconsole.log(`Transform: ${(performance.now() - start).toFixed(1)} ms`);\n```\n\n## Put it to work\n\nMeasure a large filtering or sorting operation before and after one targeted improvement. Record the dataset size and repeat the measurement to avoid relying on one noisy run.\n\n## Debugging and design note\n\nDo not assume a clever-looking rewrite is faster. Measure representative workloads and include the cost of maintaining the optimization. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What should guide the choice of optimization?**\n\nMeasured evidence about the actual bottleneck and its impact on users.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/API/Performance)\n",
    "quiz": [
      {
        "q": "What should guide the choice of optimization?",
        "o": [
          "Measured evidence about the actual bottleneck and its impact on users.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Measured evidence about the actual bottleneck and its impact on users."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-15-build-a-resilient-api-loading-state",
    "title": "Build a resilient API loading state",
    "summary": "Understand build a resilient api loading state through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nA robust data view distinguishes loading, success, empty and error states. These are separate interface states, not merely different messages around one array. Disable duplicate submissions where appropriate, preserve useful stale data when refreshing, and provide a retry action for recoverable failures.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nasync function loadCourses() {\n  state.status = \"loading\";\n  try {\n    const response = await fetch(\"/api/courses\");\n    if (!response.ok) throw new Error(\"Request failed\");\n    state.items = await response.json();\n    state.status = state.items.length ? \"success\" : \"empty\";\n  } catch { state.status = \"error\"; }\n}\n```\n\n## Put it to work\n\nCreate a course panel that can display all four states. Test it with delayed, empty, successful and failing mock responses.\n\n## Debugging and design note\n\nAn empty array is not necessarily an error, and an error should not be displayed as an empty catalogue. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Which state should represent a successful response containing zero courses?**\n\nThe empty state, because the request succeeded but returned no items.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)\n",
    "quiz": [
      {
        "q": "Which state should represent a successful response containing zero courses?",
        "o": [
          "The empty state, because the request succeeded but returned no items.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The empty state, because the request succeeded but returned no items."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-16-use-web-workers-for-cpu-heavy-tasks",
    "title": "Use Web Workers for CPU-heavy tasks",
    "summary": "Understand use web workers for cpu-heavy tasks through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nA Web Worker runs JavaScript in a separate worker context, allowing CPU-heavy calculations to avoid blocking the main UI thread. Workers communicate through messages and structured cloning; they do not directly manipulate the page DOM. Use them when profiling shows substantial computation, and consider startup and data-transfer costs before moving small tasks off-thread.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\n// main.js\nconst worker = new Worker(\"./worker.js\", { type: \"module\" });\nworker.postMessage({ values: [4, 8, 15, 16, 23, 42] });\nworker.onmessage = event => console.log(event.data);\n\n// worker.js\nself.onmessage = ({ data }) => self.postMessage(data.values.reduce((a,b)=>a+b,0));\n```\n\n## Put it to work\n\nMove a large numeric aggregation into a worker. Keep the DOM update in the main thread and handle worker errors and termination.\n\n## Debugging and design note\n\nA worker is not automatically faster for tiny tasks because messages and startup have overhead. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Can a dedicated worker update document.querySelector directly?**\n\nNo. Workers do not have access to the page DOM; they send messages to the main thread.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)\n",
    "quiz": [
      {
        "q": "Can a dedicated worker update document.querySelector directly?",
        "o": [
          "No. Workers do not have access to the page DOM; they send messages to the main thread.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "No. Workers do not have access to the page DOM; they send messages to the main thread."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-17-harden-browser-code-against-unsafe-inputs",
    "title": "Harden browser code against unsafe inputs",
    "summary": "Understand harden browser code against unsafe inputs through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nBrowser applications should treat URL parameters, storage, form values and server responses as untrusted. Validate types and ranges, encode values when placing them in URLs, avoid dynamic code execution, and render plain text with safe DOM APIs. Client validation improves usability but server-side validation remains mandatory for security.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst params = new URLSearchParams(location.search);\nconst rawPage = Number(params.get(\"page\"));\nconst page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;\n```\n\n## Put it to work\n\nReview a small feature that reads a query parameter and renders a comment. Remove unsafe HTML insertion and reject invalid page values.\n\n## Debugging and design note\n\nClient-side checks can be bypassed. Never rely on them as the only authorization or validation layer. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Where must security-critical validation also occur?**\n\nOn the server, because client-side code and requests can be modified or bypassed.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/Security)\n",
    "quiz": [
      {
        "q": "Where must security-critical validation also occur?",
        "o": [
          "On the server, because client-side code and requests can be modified or bypassed.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "On the server, because client-side code and requests can be modified or bypassed."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-projects-18-ship-a-complete-interactive-dashboard",
    "title": "Ship a complete interactive dashboard",
    "summary": "Understand ship a complete interactive dashboard through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nA production-style dashboard combines data loading, derived state, accessible controls, error handling and modular code. Define the user task first, then divide the interface into meaningful regions such as summary, filters, results and detail. Keep data transformations separate from DOM updates, expose loading and empty states, and verify keyboard use and small-screen behavior.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst summary = records.reduce((acc, record) => {\n  acc.total += 1;\n  if (record.completed) acc.completed += 1;\n  return acc;\n}, { total: 0, completed: 0 });\nconst percent = summary.total ? Math.round(summary.completed / summary.total * 100) : 0;\n```\n\n## Put it to work\n\nBuild a learning dashboard with completion summary, searchable course list, URL-persisted filter and retryable loading state. Test empty data, a failed request, keyboard-only operation and narrow screens.\n\n## Debugging and design note\n\nAvoid letting one large event handler own fetching, filtering, formatting and rendering. Separate responsibilities so each part can be tested. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why separate data transformation from rendering?**\n\nIt makes the business rules testable independently and keeps interface updates easier to reason about.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing)\n",
    "quiz": [
      {
        "q": "Why separate data transformation from rendering?",
        "o": [
          "It makes the business rules testable independently and keeps interface updates easier to reason about.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "It makes the business rules testable independently and keeps interface updates easier to reason about."
      }
    ]
  }
];
