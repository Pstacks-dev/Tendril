// Individually authored JavaScript curriculum batch.
export const javascriptFoundationsBatch = [
  {
    "title": "Values and primitive types",
    "slug": "javascript-foundations-01-values-and-primitive-types",
    "summary": "Understand values and primitive types and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 13,
    "content": "## Why this concept matters\n\nA value is the information a program works with. JavaScript primitives include string, number, bigint, boolean, undefined, symbol and null. They are immutable values; operations produce new values rather than changing a primitive in place. Objects and functions are different: they are reference values.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst courseName = \"JavaScript\";\nconst lessonCount = 15;\nconst isPublished = false;\nconst missingTeacher = null;\n\nconsole.log(typeof courseName); // \"string\"\nconsole.log(typeof lessonCount); // \"number\"\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate a profile summary from a name, completed-lesson count and active flag. Log each value and its type. Include a null value for a field that has not been assigned yet.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why is null not the same as undefined?\n\n**Answer:** null is an intentional empty value chosen by the program; undefined commonly means a value has not been assigned or returned.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Values and primitive types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures)\n\n## Lesson recap\n\nYou have studied values and primitive types in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why is null not the same as undefined?",
        "o": [
          "null is an intentional empty value chosen by the program; undefined commonly means a value has not been assigned or returned.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "null is an intentional empty value chosen by the program; undefined commonly means a value has not been assigned or returned."
      }
    ]
  },
  {
    "title": "Variables with let, const and var",
    "slug": "javascript-foundations-02-variables-with-let-const-and-var",
    "summary": "Understand variables with let, const and var and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 14,
    "content": "## Why this concept matters\n\nA variable name gives a readable handle to a value. Prefer const when the binding will not be reassigned; use let when reassignment is part of the algorithm. var is function-scoped and has older hoisting behavior, so it is usually avoided in modern code. const prevents rebinding, not mutation of an object.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst taxRate = 0.075;\nlet subtotal = 12000;\nsubtotal += 2500;\nconst total = subtotal + subtotal * taxRate;\nconsole.log(total);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nWrite a checkout calculation. Keep the tax rate and product name constant, but use let for a running subtotal that changes as two item prices are added.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Can a const object have one of its properties updated?\n\n**Answer:** Yes. const prevents assigning a different object to the variable; it does not freeze the object itself.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Variables with let, const and var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)\n\n## Lesson recap\n\nYou have studied variables with let, const and var in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Can a const object have one of its properties updated?",
        "o": [
          "Yes. const prevents assigning a different object to the variable; it does not freeze the object itself.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "Yes. const prevents assigning a different object to the variable; it does not freeze the object itself."
      }
    ]
  },
  {
    "title": "Operators and expressions",
    "slug": "javascript-foundations-03-operators-and-expressions",
    "summary": "Understand operators and expressions and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 15,
    "content": "## Why this concept matters\n\nOperators combine values into expressions. Arithmetic operators calculate, comparison operators produce booleans, logical operators combine conditions, and assignment operators update bindings. Strict equality (===) avoids many surprising conversions associated with ==. Operator precedence determines grouping, but parentheses make intent easier to review.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst price = 4800;\nconst quantity = 3;\nconst hasVoucher = true;\nconst subtotal = price * quantity;\nconst payable = hasVoucher ? subtotal - 500 : subtotal;\nconsole.log(payable);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCalculate the total for a cart with three items and a delivery fee. Apply a discount only when a boolean voucher flag is true. Add parentheses where they make the calculation clearer.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What does === check that == may not?\n\n**Answer:** Strict equality compares without converting operands to a common type first.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Operators and expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators)\n\n## Lesson recap\n\nYou have studied operators and expressions in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What does === check that == may not?",
        "o": [
          "Strict equality compares without converting operands to a common type first.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "Strict equality compares without converting operands to a common type first."
      }
    ]
  },
  {
    "title": "Strings and template literals",
    "slug": "javascript-foundations-04-strings-and-template-literals",
    "summary": "Understand strings and template literals and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 16,
    "content": "## Why this concept matters\n\nStrings represent text. Quotes create ordinary strings, while template literals use backticks and can interpolate expressions with ${...}. String methods such as trim, includes, slice and toLowerCase return new strings; they do not mutate the original. Treat user-provided text as data, not executable markup.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst firstName = \"Ada\";\nconst track = \"Frontend\";\nconst greeting = `Welcome, ${firstName}. Your track is ${track}.`;\nconsole.log(greeting);\nconsole.log(\"  Ada  \".trim());\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nGenerate a welcome message from a learner name and selected course. Also normalize a search term by trimming whitespace and converting it to lowercase.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why is a template literal useful when a message contains several variables?\n\n**Answer:** It embeds expressions directly in a readable string without repeated concatenation.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Strings and template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)\n\n## Lesson recap\n\nYou have studied strings and template literals in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why is a template literal useful when a message contains several variables?",
        "o": [
          "It embeds expressions directly in a readable string without repeated concatenation.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It embeds expressions directly in a readable string without repeated concatenation."
      }
    ]
  },
  {
    "title": "Boolean values and truthiness",
    "slug": "javascript-foundations-05-boolean-values-and-truthiness",
    "summary": "Understand boolean values and truthiness and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 12,
    "content": "## Why this concept matters\n\nA boolean is explicitly true or false. Conditions also convert other values to truthy or falsy behavior. Values such as 0, empty string, null, undefined and NaN are falsy; most objects and non-empty strings are truthy. Use explicit comparisons when the distinction between missing, zero and empty text matters.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst searchText = \"css\";\nconst hasQuery = Boolean(searchText.trim());\nconst resultCount = 0;\nif (hasQuery && resultCount === 0) {\n  console.log(\"No matching lessons\");\n}\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nTest a search form with an empty query, a query containing only spaces and a real search term. Show a different message for each meaningful state.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Is an empty array falsy in JavaScript?\n\n**Answer:** No. Arrays are objects, and all objects are truthy, even when the array has no items.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Boolean values and truthiness](https://developer.mozilla.org/en-US/docs/Glossary/Truthy)\n\n## Lesson recap\n\nYou have studied boolean values and truthiness in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Is an empty array falsy in JavaScript?",
        "o": [
          "No. Arrays are objects, and all objects are truthy, even when the array has no items.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "No. Arrays are objects, and all objects are truthy, even when the array has no items."
      }
    ]
  },
  {
    "title": "Conditional branching with if and else",
    "slug": "javascript-foundations-06-conditional-branching-with-if-and-else",
    "summary": "Understand conditional branching with if and else and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 13,
    "content": "## Why this concept matters\n\nConditional statements select a path based on a boolean condition. Use if/else for readable branching and else if when there are several mutually exclusive ranges. Order ranges carefully: an earlier broad condition can make a later branch unreachable. Keep each branch focused on one outcome.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst score = 76;\nlet grade;\nif (score >= 80) grade = \"A\";\nelse if (score >= 70) grade = \"B\";\nelse if (score >= 60) grade = \"C\";\nelse grade = \"Needs revision\";\nconsole.log(grade);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nBuild a grade classifier for scores from 0 to 100. Test the exact boundary values 59, 60, 69, 70, 79 and 80, plus an invalid score.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why should the highest score range be checked first?\n\n**Answer:** Because a broad lower threshold checked first can capture values that should belong to a higher grade.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Conditional branching with if and else](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else)\n\n## Lesson recap\n\nYou have studied conditional branching with if and else in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why should the highest score range be checked first?",
        "o": [
          "Because a broad lower threshold checked first can capture values that should belong to a higher grade.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "Because a broad lower threshold checked first can capture values that should belong to a higher grade."
      }
    ]
  },
  {
    "title": "Switch statements for fixed choices",
    "slug": "javascript-foundations-07-switch-statements-for-fixed-choices",
    "summary": "Understand switch statements for fixed choices and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 14,
    "content": "## Why this concept matters\n\nswitch is useful when one expression is compared with several fixed cases. Each case uses strict comparison semantics. break prevents execution from falling through into the next case. A default branch handles values not listed. For small boolean conditions, if/else may be clearer.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst paymentStatus = \"pending\";\nswitch (paymentStatus) {\n  case \"paid\": console.log(\"Receipt ready\"); break;\n  case \"pending\": console.log(\"Awaiting confirmation\"); break;\n  case \"failed\": console.log(\"Try another method\"); break;\n  default: console.log(\"Unknown status\");\n}\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate a support-ticket status message for open, assigned, resolved and unknown statuses. Make sure each case produces exactly one message.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What is the role of break in a switch case?\n\n**Answer:** It exits the switch so the next case body does not run unintentionally.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Switch statements for fixed choices](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch)\n\n## Lesson recap\n\nYou have studied switch statements for fixed choices in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What is the role of break in a switch case?",
        "o": [
          "It exits the switch so the next case body does not run unintentionally.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It exits the switch so the next case body does not run unintentionally."
      }
    ]
  },
  {
    "title": "For loops and counted repetition",
    "slug": "javascript-foundations-08-for-loops-and-counted-repetition",
    "summary": "Understand for loops and counted repetition and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 15,
    "content": "## Why this concept matters\n\nA for loop combines initialization, a continuation condition and an update expression. It is useful when you know the counter or index progression. The condition is checked before each iteration, so an incorrect boundary can skip an item or create an infinite loop.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst lessons = [\"HTML\", \"CSS\", \"JavaScript\"];\nfor (let index = 0; index < lessons.length; index++) {\n  console.log(`${index + 1}. ${lessons[index]}`);\n}\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nPrint a numbered list of five module names. Then change the loop to count backwards and explain how the starting value, condition and update change.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why is index < array.length safer than index <= array.length?\n\n**Answer:** The last valid array index is length - 1; using <= accesses one position beyond the end.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — For loops and counted repetition](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration)\n\n## Lesson recap\n\nYou have studied for loops and counted repetition in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why is index < array.length safer than index <= array.length?",
        "o": [
          "The last valid array index is length - 1; using <= accesses one position beyond the end.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "The last valid array index is length - 1; using <= accesses one position beyond the end."
      }
    ]
  },
  {
    "title": "While and do...while loops",
    "slug": "javascript-foundations-09-while-and-do-while-loops",
    "summary": "Understand while and do...while loops and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 16,
    "content": "## Why this concept matters\n\nA while loop repeats while its condition remains true. It suits work where the number of repetitions is not known in advance, such as reading attempts until a valid value arrives. A do...while loop checks after its first run, guaranteeing one execution. Always ensure the loop can make progress toward termination.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nlet attempts = 0;\nlet codeAccepted = false;\nwhile (attempts < 3 && !codeAccepted) {\n  attempts++;\n  codeAccepted = attempts === 2;\n}\nconsole.log({ attempts, codeAccepted });\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nSimulate a learner getting up to three attempts to enter a correct access code. Stop immediately after success and report how many attempts were used.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What causes an accidental infinite while loop?\n\n**Answer:** The condition never becomes false, often because the loop fails to update a value used by that condition.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — While and do...while loops](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration)\n\n## Lesson recap\n\nYou have studied while and do...while loops in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What causes an accidental infinite while loop?",
        "o": [
          "The condition never becomes false, often because the loop fails to update a value used by that condition.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "The condition never becomes false, often because the loop fails to update a value used by that condition."
      }
    ]
  },
  {
    "title": "Functions and parameters",
    "slug": "javascript-foundations-10-functions-and-parameters",
    "summary": "Understand functions and parameters and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 12,
    "content": "## Why this concept matters\n\nA function packages a reusable operation. Parameters name the inputs; arguments are the values supplied when it is called. Return values let callers use the result in another expression. Prefer functions that do one clear job and make required inputs explicit rather than relying on hidden global state.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nfunction calculateCourseProgress(completed, total) {\n  if (total <= 0) return 0;\n  return Math.round((completed / total) * 100);\n}\nconsole.log(calculateCourseProgress(6, 15));\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nWrite a function that converts a lesson duration in minutes to a readable label. Call it with 5, 60 and 95, and decide how invalid negative input should be handled.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What is the difference between a parameter and an argument?\n\n**Answer:** A parameter is the local name in the function definition; an argument is the actual value passed at the call site.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Functions and parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)\n\n## Lesson recap\n\nYou have studied functions and parameters in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What is the difference between a parameter and an argument?",
        "o": [
          "A parameter is the local name in the function definition; an argument is the actual value passed at the call site.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "A parameter is the local name in the function definition; an argument is the actual value passed at the call site."
      }
    ]
  },
  {
    "title": "Return values versus console output",
    "slug": "javascript-foundations-11-return-values-versus-console-output",
    "summary": "Understand return values versus console output and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 13,
    "content": "## Why this concept matters\n\nconsole.log displays information for a developer; return sends a value back to the caller. A function that logs a result but returns nothing evaluates to undefined when used in an expression. Returning values makes functions easier to compose, test and reuse in different interfaces.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nfunction formatPrice(amount) {\n  return `₦${amount.toLocaleString(\"en-NG\")}`;\n}\nconst label = formatPrice(12500);\nconsole.log(label);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate a function that returns a learner display name from first and last names. Use the returned string in a second function that builds a greeting; do not log inside the formatter.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What does a function return when it reaches its end without a return statement?\n\n**Answer:** It returns undefined.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Return values versus console output](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return)\n\n## Lesson recap\n\nYou have studied return values versus console output in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What does a function return when it reaches its end without a return statement?",
        "o": [
          "It returns undefined.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It returns undefined."
      }
    ]
  },
  {
    "title": "Arrays and indexed collections",
    "slug": "javascript-foundations-12-arrays-and-indexed-collections",
    "summary": "Understand arrays and indexed collections and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 14,
    "content": "## Why this concept matters\n\nAn array stores an ordered collection. Indexes begin at zero, length counts elements, and methods such as push and pop modify the array. Other methods such as slice create a shallow copy. Choose mutation or copying intentionally, especially when data is shared with other parts of an application.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst modules = [\"HTML\", \"CSS\"];\nmodules.push(\"JavaScript\");\nconst firstTwo = modules.slice(0, 2);\nconsole.log(modules.length, firstTwo);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate an array of four course names. Add a fifth, remove the last item, and make a separate copy containing only the first two courses.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What is the index of the first array element?\n\n**Answer:** Zero.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Arrays and indexed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)\n\n## Lesson recap\n\nYou have studied arrays and indexed collections in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What is the index of the first array element?",
        "o": [
          "Zero.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "Zero."
      }
    ]
  },
  {
    "title": "Objects and property access",
    "slug": "javascript-foundations-13-objects-and-property-access",
    "summary": "Understand objects and property access and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 15,
    "content": "## Why this concept matters\n\nObjects group related data under named properties. Dot notation is clear for known property names; bracket notation supports dynamic keys or names containing spaces. A missing property evaluates to undefined. Use optional chaining when a nested object may be absent, and validate data received from outside your program.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst learner = { name: \"Mina\", track: \"JavaScript\", progress: 40 };\nconsole.log(learner.name);\nconst field = \"progress\";\nconsole.log(learner[field]);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nRepresent a course with title, instructor and lesson count. Read one property with dot notation and another with a variable key. Safely read an optional instructor profile field.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** When is bracket notation especially useful?\n\n**Answer:** When the property name is stored in a variable or is not a valid dot-notation identifier.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Objects and property access](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects)\n\n## Lesson recap\n\nYou have studied objects and property access in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "When is bracket notation especially useful?",
        "o": [
          "When the property name is stored in a variable or is not a valid dot-notation identifier.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "When the property name is stored in a variable or is not a valid dot-notation identifier."
      }
    ]
  },
  {
    "title": "Scope and block boundaries",
    "slug": "javascript-foundations-14-scope-and-block-boundaries",
    "summary": "Understand scope and block boundaries and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 16,
    "content": "## Why this concept matters\n\nScope determines where a name can be accessed. let and const are block-scoped; var is function-scoped. A variable declared inside a function is not available outside it. Narrow scope reduces accidental interference and makes dependencies easier to understand.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst course = \"JS\";\nif (course) {\n  const message = `Studying ${course}`;\n  console.log(message);\n}\n// message is not available here\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nCreate a function that calculates a discounted total. Keep the temporary discount amount inside the function and verify that it cannot be read from outside.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** Why is block scope helpful in a larger program?\n\n**Answer:** It limits where a variable can be accessed, reducing naming collisions and unintended changes.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — Scope and block boundaries](https://developer.mozilla.org/en-US/docs/Glossary/Scope)\n\n## Lesson recap\n\nYou have studied scope and block boundaries in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "Why is block scope helpful in a larger program?",
        "o": [
          "It limits where a variable can be accessed, reducing naming collisions and unintended changes.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "It limits where a variable can be accessed, reducing naming collisions and unintended changes."
      }
    ]
  },
  {
    "title": "The browser console and first debugging steps",
    "slug": "javascript-foundations-15-the-browser-console-and-first-debugging-steps",
    "summary": "Understand the browser console and first debugging steps and use it in a focused JavaScript task for a browser-based learning application.",
    "minutes": 12,
    "content": "## Why this concept matters\n\nThe console is a diagnostic tool, not a substitute for understanding the program. Read the first error, note its file and line, inspect relevant values, then reduce the problem to a small reproducible case. console.table is useful for arrays of objects; console.error distinguishes failures from ordinary output.\n\nIn a real learning platform, this skill appears in course navigation, progress summaries, search, forms and interactive lesson views. Understanding the browser and language behavior underneath the interface helps you choose a solution that is predictable rather than merely making a demo appear to work.\n\n## Read the example\n\n```js\nconst learners = [\n  { name: \"Ayo\", score: 82 },\n  { name: \"Mira\", score: 91 }\n];\nconsole.table(learners);\nconsole.log(\"Average:\", learners.reduce((sum, item) => sum + item.score, 0) / learners.length);\n```\n\nStart by identifying the inputs and the value or visible effect the code produces. Trace the example in execution order. Pay attention to whether an operation returns a value, changes an existing value, or creates a new one. Those distinctions become important when functions are combined or data is shared.\n\n## Guided practice\n\nIntroduce a deliberate typo in a property name, observe the wrong output, then correct it. Use console.table to inspect a list of learner records.\n\nWork in small steps: make the simplest version run, inspect the result, then add one realistic variation. Record the input you tested and the output you expected. Compare that expectation with what the browser actually produced.\n\n## Debugging and design judgement\n\nA common beginner mistake is to change several parts of a program at once. Instead, isolate the smallest failing case and inspect the exact value involved. Check spelling, capitalization, types and boundary conditions. If the browser reports an error, read the first relevant message and locate the source line before editing.\n\nAlso consider maintainability: choose names that explain the data, keep each function focused, and avoid hidden dependencies. Code should be understandable to the next person who has to change it, including you a week later.\n\n## Knowledge check\n\n**Question:** What should you do before randomly changing several lines after an error?\n\n**Answer:** Read the error and inspect the relevant values and source location so the cause can be isolated.\n\n**Apply your understanding:** Change one input in the example and predict the result before running it. Explain why the result follows from the language or browser behavior described above.\n\n## Further reading\n\n[MDN Web Docs — The browser console and first debugging steps](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Debugging)\n\n## Lesson recap\n\nYou have studied the browser console and first debugging steps in the context of practical browser development. The key habit is to understand the behavior, test a meaningful variation, and make the result explicit and easy to verify.\n",
    "quiz": [
      {
        "q": "What should you do before randomly changing several lines after an error?",
        "o": [
          "Read the error and inspect the relevant values and source location so the cause can be isolated.",
          "It is always safer to ignore the input",
          "It requires changing unrelated code",
          "It works only after reloading the page"
        ],
        "a": 0,
        "e": "Read the error and inspect the relevant values and source location so the cause can be isolated."
      }
    ]
  }
];
