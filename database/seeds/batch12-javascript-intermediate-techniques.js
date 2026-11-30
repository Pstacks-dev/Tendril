export const javascriptIntermediateTechniquesBatch = [
  {
    "slug": "javascript-intermediate-techniques-01-lexical-scope-and-shadowing",
    "title": "Lexical scope and shadowing",
    "summary": "Understand lexical scope and shadowing through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nScope determines which parts of a program can read a binding. A block created by braces can introduce a new lexical environment; a nested function can read outer bindings, while an inner declaration can shadow an outer name. This is useful for keeping temporary values local and preventing unrelated code from changing them.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst region = \"west\";\nfunction describe() {\n  const region = \"north\"; // shadows the outer binding\n  return region;\n}\nconsole.log(describe(), region); // north west\n```\n\n## Put it to work\n\nCreate a checkout function with a local subtotal that does not alter a page-level subtotal. Rename the inner binding and observe how shadowing changes readability.\n\n## Debugging and design note\n\nAvoid reusing the same name at several nesting levels when the reader must constantly infer which binding is active. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why does the final outer value remain unchanged?**\n\nThe function declares a separate lexical binding; assignment or declaration inside it does not replace the outer binding.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)\n",
    "quiz": [
      {
        "q": "Why does the final outer value remain unchanged?",
        "o": [
          "The function declares a separate lexical binding; assignment or declaration inside it does not replace the outer binding.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The function declares a separate lexical binding; assignment or declaration inside it does not replace the outer binding."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-02-closures-and-captured-state",
    "title": "Closures and captured state",
    "summary": "Understand closures and captured state through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nA closure is a function together with access to the lexical environment in which it was created. The outer function may finish, yet the returned inner function can still access the bindings it captured. Closures are valuable for private counters, callbacks, factories and event handlers that need to retain a small amount of state between calls.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nfunction createCounter(start = 0) {\n  let count = start;\n  return () => ++count;\n}\nconst nextTicket = createCounter(40);\nconsole.log(nextTicket(), nextTicket()); // 41, 42\n```\n\n## Put it to work\n\nBuild independent counters for two course sections. Confirm that incrementing one section never changes the other.\n\n## Debugging and design note\n\nA closure preserves access to bindings, not a frozen snapshot of every value. Mutating a captured object remains observable. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What makes the counter private to its caller?**\n\nThe count binding is inside the factory scope and is only reachable through the returned function.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)\n",
    "quiz": [
      {
        "q": "What makes the counter private to its caller?",
        "o": [
          "The count binding is inside the factory scope and is only reachable through the returned function.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The count binding is inside the factory scope and is only reachable through the returned function."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-03-the-this-binding-in-call-contexts",
    "title": "The this binding in call contexts",
    "summary": "Understand the this binding in call contexts through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nThe value of this is determined by how a function is called, not simply where it is written. A method call such as learner.introduce() supplies learner as the receiver. Extracting the method into a variable loses that call-site receiver in strict mode. Use bind, call or apply when a function must retain or receive a particular context; arrow functions instead capture this from their surrounding scope.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst learner = {\n  name: \"Ada\",\n  introduce() { return `I am ${this.name}`; }\n};\nconst speak = learner.introduce.bind(learner);\nconsole.log(speak());\n```\n\n## Put it to work\n\nPass an object method to a timer or event callback. Compare the result before and after binding the intended receiver.\n\n## Debugging and design note\n\nDo not assume this points to the object whose property contains the function. Inspect the invocation form. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why is bind useful after extracting introduce?**\n\nIt creates a new function whose this value is fixed to learner.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)\n",
    "quiz": [
      {
        "q": "Why is bind useful after extracting introduce?",
        "o": [
          "It creates a new function whose this value is fixed to learner.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "It creates a new function whose this value is fixed to learner."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-04-destructuring-with-defaults-and-renaming",
    "title": "Destructuring with defaults and renaming",
    "summary": "Understand destructuring with defaults and renaming through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nDestructuring extracts selected properties or positions into local bindings. Object patterns can rename a property and provide defaults for missing or undefined values; array patterns are positional and can skip entries. This makes function parameters and API response handling concise, but defaults should not conceal malformed data that deserves explicit validation.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst profile = { display_name: \"Mina\", settings: { theme: \"dark\" } };\nconst { display_name: name, locale = \"en\", settings: { theme } } = profile;\nconsole.log(name, locale, theme);\n```\n\n## Put it to work\n\nRead a settings object and extract language, theme and notification preferences. Add a default only for genuinely optional settings.\n\n## Debugging and design note\n\nA default applies when a property is undefined, not when it is explicitly null. Nested destructuring can throw if the parent object is absent. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**When does locale receive the fallback value?**\n\nWhen profile.locale is undefined or missing; null is preserved.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)\n",
    "quiz": [
      {
        "q": "When does locale receive the fallback value?",
        "o": [
          "When profile.locale is undefined or missing; null is preserved.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "When profile.locale is undefined or missing; null is preserved."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-05-rest-parameters-and-variadic-functions",
    "title": "Rest parameters and variadic functions",
    "summary": "Understand rest parameters and variadic functions through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nA rest parameter gathers remaining arguments into a real array. It is useful when a function accepts a variable number of values, such as calculating a total or combining class names. The rest parameter must be last, and it differs from the spread syntax that expands an iterable at a call site.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nfunction average(label, ...scores) {\n  if (!scores.length) return `${label}: no scores`;\n  const total = scores.reduce((sum, score) => sum + score, 0);\n  return `${label}: ${total / scores.length}`;\n}\nconsole.log(average(\"Quiz\", 8, 9, 10));\n```\n\n## Put it to work\n\nWrite a summarizeGrades function that accepts a student name followed by any number of numeric grades. Handle an empty list.\n\n## Debugging and design note\n\nValidate the collected values when the function is part of a public API; JavaScript does not enforce parameter types. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What does the rest parameter contain inside average?**\n\nAn array containing every argument after label.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)\n",
    "quiz": [
      {
        "q": "What does the rest parameter contain inside average?",
        "o": [
          "An array containing every argument after label.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "An array containing every argument after label."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-06-spread-syntax-and-shallow-copies",
    "title": "Spread syntax and shallow copies",
    "summary": "Understand spread syntax and shallow copies through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nSpread syntax expands iterable values or enumerable object properties. It is a convenient way to create a new array with extra entries or a new object with selected overrides. These copies are shallow: nested arrays and objects remain shared references unless they are copied separately.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst original = { title: \"CSS\", meta: { level: 2 } };\nconst revised = { ...original, title: \"Advanced CSS\" };\nrevised.meta.level = 3;\nconsole.log(original.meta.level); // 3\n```\n\n## Put it to work\n\nCreate a modified task object without changing its top-level title field in the source. Then test a nested property and explain the shared reference.\n\n## Debugging and design note\n\nDo not describe object spread as a deep clone. Use deliberate nested copying or an appropriate structured-clone strategy when needed. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why does changing revised.meta.level also affect original?**\n\nBoth top-level objects still reference the same nested meta object.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)\n",
    "quiz": [
      {
        "q": "Why does changing revised.meta.level also affect original?",
        "o": [
          "Both top-level objects still reference the same nested meta object.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Both top-level objects still reference the same nested meta object."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-07-optional-chaining-and-nullish-coalescing",
    "title": "Optional chaining and nullish coalescing",
    "summary": "Understand optional chaining and nullish coalescing through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nOptional chaining stops a property or method access when the value immediately to its left is null or undefined. Nullish coalescing supplies a fallback only for null or undefined, unlike the logical OR operator which also replaces valid values such as 0, false and an empty string. Together they help read optional data without confusing absence with a meaningful falsy value.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst course = { instructor: null, seatsLeft: 0 };\nconst email = course.instructor?.email ?? \"Not assigned\";\nconst seats = course.seatsLeft ?? 10;\nconsole.log(email, seats); // Not assigned 0\n```\n\n## Put it to work\n\nRender an API response where rating may be absent but a rating of zero must remain visible.\n\n## Debugging and design note\n\nAvoid chaining through data that should be required; validate required structure near the boundary instead of hiding defects. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why does seats remain zero?**\n\nNullish coalescing only falls back for null or undefined, not for zero.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)\n",
    "quiz": [
      {
        "q": "Why does seats remain zero?",
        "o": [
          "Nullish coalescing only falls back for null or undefined, not for zero.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Nullish coalescing only falls back for null or undefined, not for zero."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-08-map-and-set-for-keyed-collections",
    "title": "Map and Set for keyed collections",
    "summary": "Understand map and set for keyed collections through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nMap stores key-value pairs and accepts keys of any type. Set stores unique values. They are useful when a collection is primarily about lookup, membership or de-duplication rather than positional rendering. Map preserves insertion order and exposes size; Set prevents duplicate entries according to SameValueZero equality.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst attendance = new Map();\nattendance.set(\"ST-14\", \"present\");\nattendance.set(\"ST-15\", \"late\");\nconst submitted = new Set([\"ST-14\", \"ST-14\", \"ST-15\"]);\nconsole.log(attendance.get(\"ST-15\"), submitted.size);\n```\n\n## Put it to work\n\nTrack attendance by student ID and maintain a set of learners who submitted an assignment. Add, query and remove entries.\n\n## Debugging and design note\n\nA plain object may be simpler for fixed string-keyed records. Choose Map when collection semantics and arbitrary keys matter. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**How many values are in submitted?**\n\nTwo, because Set keeps only unique values.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)\n",
    "quiz": [
      {
        "q": "How many values are in submitted?",
        "o": [
          "Two, because Set keeps only unique values.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Two, because Set keeps only unique values."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-09-iterators-and-generator-functions",
    "title": "Iterators and generator functions",
    "summary": "Understand iterators and generator functions through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nAn iterable provides an iterator that yields values one at a time. Arrays and strings are iterable; generator functions create iterators using yield. This model is useful for sequences that are computed lazily, custom traversal and potentially large data streams where building a complete array first would be wasteful.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nfunction* lessonSteps() {\n  yield \"Read\";\n  yield \"Practice\";\n  yield \"Review\";\n}\nfor (const step of lessonSteps()) console.log(step);\n```\n\n## Put it to work\n\nCreate a generator that yields page numbers for a paginated report. Stop early after the user has requested only the first three pages.\n\n## Debugging and design note\n\nCalling a generator function returns an iterator; it does not run the entire body immediately. Each next() resumes execution until the next yield. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What does yield do in a generator?**\n\nIt pauses the generator and makes the yielded value available to the iterator consumer.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators)\n",
    "quiz": [
      {
        "q": "What does yield do in a generator?",
        "o": [
          "It pauses the generator and makes the yielded value available to the iterator consumer.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "It pauses the generator and makes the yielded value available to the iterator consumer."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-10-es-modules-and-explicit-exports",
    "title": "ES modules and explicit exports",
    "summary": "Understand es modules and explicit exports through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nES modules define file-level boundaries. A module can export named values or one default value, and another module imports only what it needs. Module boundaries make dependencies visible and reduce accidental global state. In browser projects, use type=\"module\" or a build tool; in Node.js, configure the project for ESM or use the supported file extension.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\n// pricing.js\nexport const taxRate = 0.075;\nexport function withTax(amount) { return amount * (1 + taxRate); }\n\n// invoice.js\nimport { withTax } from \"./pricing.js\";\nconsole.log(withTax(200));\n```\n\n## Put it to work\n\nMove formatting, pricing and validation helpers into separate modules. Keep each module focused and avoid circular imports.\n\n## Debugging and design note\n\nA relative import path must resolve to the intended file. Browser-native ESM commonly requires the file extension. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What is the benefit of a named export?**\n\nConsumers can import the specific public binding by its declared name.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)\n",
    "quiz": [
      {
        "q": "What is the benefit of a named export?",
        "o": [
          "Consumers can import the specific public binding by its declared name.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Consumers can import the specific public binding by its declared name."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-11-promises-and-asynchronous-outcomes",
    "title": "Promises and asynchronous outcomes",
    "summary": "Understand promises and asynchronous outcomes through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nA Promise represents a result that may become available later. It can be pending, fulfilled or rejected. then() registers fulfillment work, catch() handles rejection, and finally() runs cleanup regardless of outcome. Returning a promise from then() chains asynchronous work and lets errors propagate through the chain.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nfetch(\"/api/courses\")\n  .then(response => {\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    return response.json();\n  })\n  .then(courses => console.log(courses.length))\n  .catch(error => console.error(\"Could not load courses\", error));\n```\n\n## Put it to work\n\nChain two asynchronous operations: load a course list, then request details for the selected course. Ensure one catch handles failures from either step.\n\n## Debugging and design note\n\nfetch rejects for network failures, not ordinary HTTP error statuses. Check response.ok explicitly. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why check response.ok before parsing the body?**\n\nAn HTTP 404 or 500 still produces a fulfilled fetch promise; the status must be handled by application code.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)\n",
    "quiz": [
      {
        "q": "Why check response.ok before parsing the body?",
        "o": [
          "An HTTP 404 or 500 still produces a fulfilled fetch promise; the status must be handled by application code.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "An HTTP 404 or 500 still produces a fulfilled fetch promise; the status must be handled by application code."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-12-async-functions-and-await-sequencing",
    "title": "Async functions and await sequencing",
    "summary": "Understand async functions and await sequencing through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nAn async function always returns a Promise. Await pauses that function until the awaited promise settles, allowing sequential-looking code without blocking the browser main thread. Use try/catch to handle failures and consider whether independent requests can run concurrently with Promise.all rather than waiting one after another.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nasync function loadDashboard() {\n  try {\n    const response = await fetch(\"/api/dashboard\");\n    if (!response.ok) throw new Error(\"Dashboard request failed\");\n    return await response.json();\n  } catch (error) {\n    console.error(error);\n    return null;\n  }\n}\n```\n\n## Put it to work\n\nConvert a promise chain into an async function. Add a visible loading state and restore it in a finally block.\n\n## Debugging and design note\n\nAwaiting independent requests sequentially can add unnecessary latency. Use Promise.all when both results are required and requests do not depend on each other. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Does await block the entire browser thread?**\n\nNo. It suspends the async function while other JavaScript and browser work can continue.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)\n",
    "quiz": [
      {
        "q": "Does await block the entire browser thread?",
        "o": [
          "No. It suspends the async function while other JavaScript and browser work can continue.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "No. It suspends the async function while other JavaScript and browser work can continue."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-13-promise.all,-allsettled-and-race",
    "title": "Promise.all, allSettled and race",
    "summary": "Understand promise.all, allsettled and race through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 14,
    "content": "## Why this technique matters\n\nPromise combinators coordinate multiple asynchronous tasks. Promise.all fulfills when every input fulfills and rejects as soon as one rejects. Promise.allSettled waits for every outcome, while Promise.race settles with the first settled input. Select based on whether every result is required, partial success is useful, or the earliest outcome matters.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst requests = [\"profile\", \"progress\", \"recommendations\"].map(name => fetch(`/api/${name}`));\nconst results = await Promise.allSettled(requests);\nfor (const result of results) console.log(result.status);\n```\n\n## Put it to work\n\nLoad three independent dashboard panels. Decide which panels can fail independently and represent rejected panels without discarding successful data.\n\n## Debugging and design note\n\nPromise.allSettled does not magically retry failed requests or cancel remaining work. Add explicit retry and cancellation policies when required. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Which combinator preserves both fulfilled and rejected outcomes?**\n\nPromise.allSettled returns an outcome record for every input promise.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)\n",
    "quiz": [
      {
        "q": "Which combinator preserves both fulfilled and rejected outcomes?",
        "o": [
          "Promise.allSettled returns an outcome record for every input promise.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Promise.allSettled returns an outcome record for every input promise."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-14-the-event-loop-and-task-queues",
    "title": "The event loop and task queues",
    "summary": "Understand the event loop and task queues through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 16,
    "content": "## Why this technique matters\n\nJavaScript runs a task to completion on its current thread. After a task finishes, the runtime drains the microtask queue before moving to another task such as a timer callback. Promise reactions are microtasks; setTimeout callbacks are tasks. Understanding this ordering explains why a promise callback may run before a timer even when the timer delay is zero.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"B\");\n// A, B, promise, timer\n```\n\n## Put it to work\n\nPredict the output order of a script mixing synchronous logs, a resolved promise and a timer. Then run it and explain each queue transition.\n\n## Debugging and design note\n\nA zero-millisecond timer is not immediate; it becomes eligible after the current task and scheduling constraints. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why does the promise callback run before the timer callback?**\n\nPromise reactions are queued as microtasks, which are processed before the next timer task.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop)\n",
    "quiz": [
      {
        "q": "Why does the promise callback run before the timer callback?",
        "o": [
          "Promise reactions are queued as microtasks, which are processed before the next timer task.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "Promise reactions are queued as microtasks, which are processed before the next timer task."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-15-error-types-and-intentional-throwing",
    "title": "Error types and intentional throwing",
    "summary": "Understand error types and intentional throwing through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 18,
    "content": "## Why this technique matters\n\nJavaScript provides Error and specialized subclasses such as TypeError and RangeError. Throwing an Error communicates that a function cannot complete its contract. Catch errors at a boundary where the program can recover, add useful context, and rethrow when the current layer cannot make a meaningful decision.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nfunction setPageSize(value) {\n  if (!Number.isInteger(value) || value < 1 || value > 100) {\n    throw new RangeError(\"Page size must be an integer from 1 to 100\");\n  }\n  return value;\n}\n```\n\n## Put it to work\n\nWrite a parser that rejects malformed user settings with a clear error message. Catch the error at the UI boundary and show a helpful correction.\n\n## Debugging and design note\n\nDo not catch an error only to log it and continue with invalid state. Either recover, translate it or let it propagate. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**Why throw RangeError for an out-of-range page size?**\n\nThe value has the right general type but falls outside the function’s accepted numeric range.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)\n",
    "quiz": [
      {
        "q": "Why throw RangeError for an out-of-range page size?",
        "o": [
          "The value has the right general type but falls outside the function’s accepted numeric range.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "The value has the right general type but falls outside the function’s accepted numeric range."
      }
    ]
  },
  {
    "slug": "javascript-intermediate-techniques-16-json-serialization-boundaries",
    "title": "JSON serialization boundaries",
    "summary": "Understand json serialization boundaries through a focused explanation, a worked JavaScript example and a practical implementation task.",
    "minutes": 12,
    "content": "## Why this technique matters\n\nJSON is a text format for exchanging data, not a complete snapshot of arbitrary JavaScript values. JSON.stringify omits or transforms some values, cannot represent cycles, and converts dates to strings. JSON.parse recreates plain data, so application code must validate the shape and restore richer types deliberately.\n\n## Read the example\n\nThe example isolates the main behavior. Trace the inputs, identify the binding or browser API responsible for the result, and predict the output before running it. Notice which values are local and which are shared with the caller.\n\n```js\nconst record = { title: \"Arrays\", publishedAt: new Date(\"2026-01-10\") };\nconst text = JSON.stringify(record);\nconst restored = JSON.parse(text);\nrestored.publishedAt = new Date(restored.publishedAt);\n```\n\n## Put it to work\n\nSave a draft to localStorage and restore it after refresh. Validate required fields and reconstruct the date value before displaying it.\n\n## Debugging and design note\n\nNever treat parsed storage or network JSON as trusted typed objects. Validate untrusted input at the boundary. When debugging, reduce the example to the smallest input that still reproduces the behavior. Inspect values at the boundary where data enters the function, and distinguish a programming error from an expected state such as an empty result or cancelled request.\n\n## Knowledge check\n\n**What type is publishedAt immediately after JSON.parse?**\n\nIt is a string, because JSON does not preserve JavaScript Date instances.\n\n## Further reading\n\n[MDN Web Docs — topic reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON)\n",
    "quiz": [
      {
        "q": "What type is publishedAt immediately after JSON.parse?",
        "o": [
          "It is a string, because JSON does not preserve JavaScript Date instances.",
          "It always changes the global object.",
          "It is handled automatically without code.",
          "It only works in Node.js."
        ],
        "a": 0,
        "e": "It is a string, because JSON does not preserve JavaScript Date instances."
      }
    ]
  }
];
