// Individually authored JavaScript curriculum batch.
export const javascriptPracticeBatch = [
  {
    "title": "Array iteration with for...of",
    "slug": "javascript-beginner-practice-01-array-iteration-with-for-of",
    "summary": "Understand array iteration with for...of and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 13,
    "content": "## Why this concept matters\n\nfor...of iterates over values from an iterable such as an array. It is often clearer than a counter loop when the index is not needed. If you need both index and value, entries() supplies pairs. Avoid modifying the collection in ways that make the iteration order confusing.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst topics = [\"variables\", \"functions\", \"arrays\"];\nfor (const topic of topics) {\n  console.log(`Review: ${topic}`);\n}\nfor (const [index, topic] of topics.entries()) {\n  console.log(index + 1, topic);\n}\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nIterate through a list of assignment names and print a reminder for each. Then use entries() to include a human-friendly number.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** When is for...of preferable to a traditional indexed loop?\n\n**Answer:** When you need each value and do not need to manage the index manually.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Array iteration with for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)\n\n## Lesson recap\n\nYou have studied array iteration with for...of in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "When is for...of preferable to a traditional indexed loop?",
        "o": [
          "When you need each value and do not need to manage the index manually.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "When you need each value and do not need to manage the index manually."
      }
    ]
  },
  {
    "title": "Array map for transforming data",
    "slug": "javascript-beginner-practice-02-array-map-for-transforming-data",
    "summary": "Understand array map for transforming data and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 14,
    "content": "## Why this concept matters\n\nmap creates a new array by applying a callback to each element. The returned array has the same number of positions as the source. It is suited to transformations such as converting raw lesson records into display labels. If the callback does not return a value, the resulting entries will be undefined.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst minutes = [8, 12, 15];\nconst labels = minutes.map(value => `${value} min`);\nconsole.log(labels);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nGiven an array of lesson objects, produce a new array containing only their titles in uppercase. Confirm that the original objects remain unchanged.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What does map return?\n\n**Answer:** A new array containing the callback result for each source element.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Array map for transforming data](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)\n\n## Lesson recap\n\nYou have studied array map for transforming data in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What does map return?",
        "o": [
          "A new array containing the callback result for each source element.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "A new array containing the callback result for each source element."
      }
    ]
  },
  {
    "title": "Array filter for selecting records",
    "slug": "javascript-beginner-practice-03-array-filter-for-selecting-records",
    "summary": "Understand array filter for selecting records and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 15,
    "content": "## Why this concept matters\n\nfilter returns a new array containing only elements whose callback result is truthy. The source array is not changed. The predicate should express one selection rule clearly. An empty result is valid and should be handled as a normal state in the interface.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst lessons = [\n  { title: \"Variables\", minutes: 8 },\n  { title: \"Functions\", minutes: 14 },\n  { title: \"Arrays\", minutes: 10 }\n];\nconst shortLessons = lessons.filter(item => item.minutes <= 10);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nFilter a list of course modules to show only those with at least 10 lessons. Add a separate message for when no module matches.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Does filter modify the original array?\n\n**Answer:** No. It returns a new array containing the elements that pass the predicate.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Array filter for selecting records](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)\n\n## Lesson recap\n\nYou have studied array filter for selecting records in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Does filter modify the original array?",
        "o": [
          "No. It returns a new array containing the elements that pass the predicate.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "No. It returns a new array containing the elements that pass the predicate."
      }
    ]
  },
  {
    "title": "Array reduce for totals and summaries",
    "slug": "javascript-beginner-practice-04-array-reduce-for-totals-and-summaries",
    "summary": "Understand array reduce for totals and summaries and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 16,
    "content": "## Why this concept matters\n\nreduce combines an array into one accumulated result. The callback receives the accumulator and current element; an initial value defines the accumulator’s starting shape. Always choose an initial value deliberately, especially for empty arrays and when the result is an object rather than a number.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst attempts = [2, 4, 3];\nconst totalAttempts = attempts.reduce((sum, count) => sum + count, 0);\nconsole.log(totalAttempts);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nUse reduce to total the number of completed lessons across several learner records. Test the empty-array case and ensure the result is zero rather than an exception.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why is an initial accumulator value important?\n\n**Answer:** It defines the result type and makes the operation work predictably for an empty array.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Array reduce for totals and summaries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)\n\n## Lesson recap\n\nYou have studied array reduce for totals and summaries in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why is an initial accumulator value important?",
        "o": [
          "It defines the result type and makes the operation work predictably for an empty array.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It defines the result type and makes the operation work predictably for an empty array."
      }
    ]
  },
  {
    "title": "Arrow functions and callback syntax",
    "slug": "javascript-beginner-practice-05-arrow-functions-and-callback-syntax",
    "summary": "Understand arrow functions and callback syntax and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 12,
    "content": "## Why this concept matters\n\nArrow functions provide concise function expressions and capture this from their surrounding scope. They are common for short callbacks passed to map, filter and event APIs. They do not have their own arguments object and cannot be used as constructors, so a traditional function is sometimes more appropriate.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst double = value => value * 2;\nconst scores = [40, 55, 70];\nconst boosted = scores.map(score => score + 5);\nconsole.log(double(9), boosted);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nRewrite a small named function as an arrow function, then pass an arrow callback to map. Keep braces and an explicit return when the callback needs multiple statements.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Do arrow functions create their own this value?\n\n**Answer:** No. They capture this lexically from the surrounding scope.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Arrow functions and callback syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)\n\n## Lesson recap\n\nYou have studied arrow functions and callback syntax in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Do arrow functions create their own this value?",
        "o": [
          "No. They capture this lexically from the surrounding scope.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "No. They capture this lexically from the surrounding scope."
      }
    ]
  },
  {
    "title": "Default parameters and defensive inputs",
    "slug": "javascript-beginner-practice-06-default-parameters-and-defensive-inputs",
    "summary": "Understand default parameters and defensive inputs and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 13,
    "content": "## Why this concept matters\n\nDefault parameters provide a value when an argument is omitted or explicitly undefined. They do not replace validation: null, an empty string or an invalid number may still need handling. Normalize input at the boundary so the rest of the function can rely on a clear contract.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nfunction greet(name = \"Learner\") {\n  const cleanName = name.trim();\n  return `Hello, ${cleanName || \"Learner\"}`;\n}\nconsole.log(greet());\nconsole.log(greet(\"  Tobi  \"));\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nWrite a function that formats a course card. Use a default level of Beginner, trim a supplied title and handle an empty title with a sensible fallback.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** When is a default parameter applied?\n\n**Answer:** When the argument is omitted or its value is undefined, not when it is null or an empty string.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Default parameters and defensive inputs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)\n\n## Lesson recap\n\nYou have studied default parameters and defensive inputs in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "When is a default parameter applied?",
        "o": [
          "When the argument is omitted or its value is undefined, not when it is null or an empty string.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "When the argument is omitted or its value is undefined, not when it is null or an empty string."
      }
    ]
  },
  {
    "title": "Destructuring arrays and objects",
    "slug": "javascript-beginner-practice-07-destructuring-arrays-and-objects",
    "summary": "Understand destructuring arrays and objects and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 14,
    "content": "## Why this concept matters\n\nDestructuring assigns parts of an array or object to local variables. Object destructuring uses property names; array destructuring uses positions. Defaults can handle missing properties, while renaming makes long or conflicting property names easier to work with. Destructuring does not deep-clone nested objects.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst course = { title: \"JavaScript\", level: \"Beginner\", lessons: 15 };\nconst { title, level: difficulty, lessons = 0 } = course;\nconsole.log(title, difficulty, lessons);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nReceive a learner record and destructure name and email. Rename email to contactAddress, provide a default for missing name, and destructure the first two items from a course list.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Does destructuring create a deep copy of an object?\n\n**Answer:** No. Nested object values are still references to the original nested objects.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Destructuring arrays and objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)\n\n## Lesson recap\n\nYou have studied destructuring arrays and objects in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Does destructuring create a deep copy of an object?",
        "o": [
          "No. Nested object values are still references to the original nested objects.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "No. Nested object values are still references to the original nested objects."
      }
    ]
  },
  {
    "title": "Spread syntax for copying and combining",
    "slug": "javascript-beginner-practice-08-spread-syntax-for-copying-and-combining",
    "summary": "Understand spread syntax for copying and combining and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 15,
    "content": "## Why this concept matters\n\nSpread syntax expands iterable values or enumerable object properties. It is useful for creating shallow copies and combining arrays or objects without mutating the original container. Later object properties override earlier ones with the same key. Nested objects remain shared references.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst defaults = { theme: \"light\", fontSize: 16 };\nconst preferences = { ...defaults, theme: \"dark\" };\nconst allModules = [...[\"HTML\", \"CSS\"], \"JavaScript\"];\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate a new learner settings object that overrides only the theme. Combine two arrays of course tags without changing either source array.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What happens when two spread objects contain the same property?\n\n**Answer:** The property from the later object in the literal wins.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Spread syntax for copying and combining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)\n\n## Lesson recap\n\nYou have studied spread syntax for copying and combining in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What happens when two spread objects contain the same property?",
        "o": [
          "The property from the later object in the literal wins.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "The property from the later object in the literal wins."
      }
    ]
  },
  {
    "title": "Rest parameters for flexible functions",
    "slug": "javascript-beginner-practice-09-rest-parameters-for-flexible-functions",
    "summary": "Understand rest parameters for flexible functions and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 16,
    "content": "## Why this concept matters\n\nRest parameters collect remaining arguments into a real array. They are useful when a function accepts a variable number of values, such as a total calculator. Rest parameters must be last in the parameter list. Do not confuse rest syntax in a function signature with spread syntax at a call site.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nfunction totalScores(label, ...scores) {\n  const total = scores.reduce((sum, score) => sum + score, 0);\n  return `${label}: ${total}`;\n}\nconsole.log(totalScores(\"Class total\", 12, 15, 18));\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nWrite a function that accepts a category label followed by any number of prices and returns their sum. Test it with zero, one and several prices.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What data type is the rest parameter inside the function?\n\n**Answer:** An array containing the remaining arguments.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Rest parameters for flexible functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)\n\n## Lesson recap\n\nYou have studied rest parameters for flexible functions in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What data type is the rest parameter inside the function?",
        "o": [
          "An array containing the remaining arguments.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "An array containing the remaining arguments."
      }
    ]
  },
  {
    "title": "DOM selection with querySelector",
    "slug": "javascript-beginner-practice-10-dom-selection-with-queryselector",
    "summary": "Understand dom selection with queryselector and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 12,
    "content": "## Why this concept matters\n\nThe DOM represents the page as objects that scripts can inspect and update. querySelector returns the first element matching a CSS selector, or null when none exists. querySelectorAll returns a static NodeList of all matches. Check that a selection exists before using its properties.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst heading = document.querySelector(\".course-title\");\nif (heading) {\n  console.log(heading.textContent);\n}\nconst cards = document.querySelectorAll(\".course-card\");\nconsole.log(`Cards: ${cards.length}`);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate a small HTML page with a heading and three course cards. Select the heading and all cards, then log the heading text and card count.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What does querySelector return when no element matches?\n\n**Answer:** It returns null.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — DOM selection with querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)\n\n## Lesson recap\n\nYou have studied dom selection with queryselector in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What does querySelector return when no element matches?",
        "o": [
          "It returns null.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It returns null."
      }
    ]
  },
  {
    "title": "Updating text and attributes safely",
    "slug": "javascript-beginner-practice-11-updating-text-and-attributes-safely",
    "summary": "Understand updating text and attributes safely and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 13,
    "content": "## Why this concept matters\n\ntextContent writes plain text and avoids parsing it as HTML. setAttribute updates an attribute such as aria-label or data-state. innerHTML parses markup and can create injection vulnerabilities when given untrusted input. Prefer textContent for user-generated text and build elements through DOM APIs when structure is needed.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst status = document.querySelector(\"#status\");\nif (status) {\n  status.textContent = \"Your progress is saved\";\n  status.setAttribute(\"role\", \"status\");\n}\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nAdd a status paragraph to a page and update it from a simulated save action. Try a string containing HTML characters and verify the browser displays it as text.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why is textContent safer than assigning untrusted text to innerHTML?\n\n**Answer:** textContent treats the value as text rather than parsing it into executable or active markup.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Updating text and attributes safely](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)\n\n## Lesson recap\n\nYou have studied updating text and attributes safely in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why is textContent safer than assigning untrusted text to innerHTML?",
        "o": [
          "textContent treats the value as text rather than parsing it into executable or active markup.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "textContent treats the value as text rather than parsing it into executable or active markup."
      }
    ]
  },
  {
    "title": "Creating and appending DOM elements",
    "slug": "javascript-beginner-practice-12-creating-and-appending-dom-elements",
    "summary": "Understand creating and appending dom elements and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 14,
    "content": "## Why this concept matters\n\ncreateElement constructs a new element that is not yet in the document. Set its text and attributes, then append it to a parent. Building nodes this way keeps data separate from markup and avoids assembling HTML strings. For repeated items, a DocumentFragment can reduce repeated attachment work.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst list = document.querySelector(\"#module-list\");\nconst item = document.createElement(\"li\");\nitem.textContent = \"JavaScript fundamentals\";\nif (list) list.append(item);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nBuild a list of three course modules from an array. Create each li with createElement and textContent, then append it to the existing ul.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why should you use textContent for a title taken from a user form?\n\n**Answer:** It inserts the title as text and does not interpret it as HTML markup.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Creating and appending DOM elements](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement)\n\n## Lesson recap\n\nYou have studied creating and appending dom elements in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why should you use textContent for a title taken from a user form?",
        "o": [
          "It inserts the title as text and does not interpret it as HTML markup.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It inserts the title as text and does not interpret it as HTML markup."
      }
    ]
  },
  {
    "title": "Events and event listeners",
    "slug": "javascript-beginner-practice-13-events-and-event-listeners",
    "summary": "Understand events and event listeners and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 15,
    "content": "## Why this concept matters\n\nAn event represents something that happens, such as a click, input or form submission. addEventListener attaches a callback without overwriting other listeners. The event object provides details about the interaction. Keep handlers small: read the event, validate what is needed, then call a function that performs the task.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst button = document.querySelector(\"#start\");\nbutton?.addEventListener(\"click\", event => {\n  event.currentTarget.textContent = \"Started\";\n});\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nAdd a button that changes its label when clicked. Add a second listener that logs the event type and explain why currentTarget refers to the element holding the listener.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why is addEventListener generally preferable to assigning onclick?\n\n**Answer:** It allows multiple listeners and supports options such as once, capture and passive.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Events and event listeners](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)\n\n## Lesson recap\n\nYou have studied events and event listeners in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why is addEventListener generally preferable to assigning onclick?",
        "o": [
          "It allows multiple listeners and supports options such as once, capture and passive.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It allows multiple listeners and supports options such as once, capture and passive."
      }
    ]
  },
  {
    "title": "Forms, submit events and FormData",
    "slug": "javascript-beginner-practice-14-forms-submit-events-and-formdata",
    "summary": "Understand forms, submit events and formdata and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 16,
    "content": "## Why this concept matters\n\nA form submit event fires for button activation and Enter-key submission. Prevent the default navigation only when JavaScript is intentionally handling the form. FormData reads named controls into a convenient data structure. Use labels and native input types so the form remains understandable and usable.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst form = document.querySelector(\"#signup\");\nform?.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log(data.get(\"email\"));\n});\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nBuild a signup form with name and email fields. Read both values through FormData on submit, and test submitting with the keyboard as well as the button.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why must controls have name attributes for FormData to include them?\n\n**Answer:** FormData uses the successful controls’ name/value pairs; unnamed controls are not represented by a field name.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Forms, submit events and FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData)\n\n## Lesson recap\n\nYou have studied forms, submit events and formdata in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why must controls have name attributes for FormData to include them?",
        "o": [
          "FormData uses the successful controls’ name/value pairs; unnamed controls are not represented by a field name.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "FormData uses the successful controls’ name/value pairs; unnamed controls are not represented by a field name."
      }
    ]
  },
  {
    "title": "A small interactive DOM project",
    "slug": "javascript-beginner-practice-15-a-small-interactive-dom-project",
    "summary": "Understand a small interactive dom project and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 12,
    "content": "## Why this concept matters\n\nA useful browser interaction has a clear state, a user action and visible feedback. A counter is a compact exercise in connecting state to an event. Keep the current count in JavaScript, update it through one handler, and render the new value. Decide whether negative values are allowed and communicate the rule.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nlet count = 0;\nconst output = document.querySelector(\"#count\");\ndocument.querySelector(\"#increment\")?.addEventListener(\"click\", () => {\n  count += 1;\n  if (output) output.textContent = String(count);\n});\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate a counter with increment, decrement and reset buttons. Prevent the count from dropping below zero and make the current value available to assistive technology with an appropriate live region.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What is the key relationship in this interaction?\n\n**Answer:** The event handler updates the program state and then renders that state into the visible interface.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — A small interactive DOM project](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting)\n\n## Lesson recap\n\nYou have studied a small interactive dom project in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What is the key relationship in this interaction?",
        "o": [
          "The event handler updates the program state and then renders that state into the visible interface.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "The event handler updates the program state and then renders that state into the visible interface."
      }
    ]
  }
];
