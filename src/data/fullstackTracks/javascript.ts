import type { FullStackTrack } from "../fullstackTrackTypes";

export const javascriptTrack: FullStackTrack = {
  layoutTitle: "Core JavaScript & Browser Internals",
  layoutSubtitle: "Event Loop, Microtasks vs Macrotasks, Closures, 'this' Binding, Prototypes, Promises, Debounce/Throttle & Storage",
  accent: "amber",
  defaultSectionId: "js-runtime",
  sections: [
    {
      id: "js-runtime",
      title: "1. Runtime, Scope & Closures",
      icon: "⚙️",
      heroTitle: "⚙️ JS Engine, Event Loop & Closures",
      heroSubtitle: "Call Stack, Microtask vs Macrotask queues, lexical scope, closures, and hoisting",
      heroGradient: "from-amber-600 via-yellow-700 to-orange-800",
      concepts: [
        {
          id: "js1",
          number: 1,
          title: "Event Loop: Call Stack, Microtasks vs Macrotasks",
          priority: "🔥 Very High Priority",
          theory: {
            what: "JavaScript is single-threaded with one Call Stack. Asynchronous callbacks are scheduled via the Event Loop into two queues: the Microtask Queue (Promises, `queueMicrotask`, `MutationObserver`) and the Macrotask/Task Queue (`setTimeout`, `setInterval`, DOM events, I/O).",
            why: "Output-prediction questions mixing `console.log`, `setTimeout(..., 0)`, and `Promise.resolve().then(...)` are the #1 JavaScript screening question.",
            how: "Execution order: 1. Run all synchronous code on the Call Stack. 2. Drain the ENTIRE Microtask Queue. 3. Execute ONE Macrotask. 4. Drain Microtasks again and repeat.",
            keyPoints: [
              "Microtasks ALWAYS run before the next Macrotask (even `setTimeout(fn, 0)`)",
              "`async/await` is syntactic sugar over Promises: code after `await` runs as a Microtask",
              "Infinite microtasks starve the browser UI rendering and macrotask queue",
            ],
            interviewQuestions: [
              {
                question: "In what order do console.log, setTimeout(0), and Promise.resolve().then() execute?",
                answer: "Synchronous `console.log` runs first on the Call Stack. Next, the Event Loop drains all Microtasks (`Promise.then`). Finally, it picks up the Macrotask (`setTimeout(fn, 0)`).",
              },
            ],
          },
          codeExample: {
            title: "Event Loop Output Prediction",
            code: `console.log("1: sync start");

setTimeout(() => console.log("2: setTimeout (macrotask)"), 0);

Promise.resolve()
  .then(() => console.log("3: promise 1 (microtask)"))
  .then(() => console.log("4: promise 2 (microtask)"));

console.log("5: sync end");

// Output order:
// 1: sync start
// 5: sync end
// 3: promise 1 (microtask)
// 4: promise 2 (microtask)
// 2: setTimeout (macrotask)`,
          },
        },
        {
          id: "js2",
          number: 2,
          title: "Closures & Lexical Scope",
          priority: "🔥 Very High Priority",
          theory: {
            what: "A closure is formed when an inner function remembers and continues to access variables from its outer (lexical) scope even after the outer function has finished executing.",
            why: "Powers private state encapsulation, function factories, currying, React hooks, and debouncing/throttling.",
            how: "Return or pass an inner function that references variables declared in the enclosing function.",
            keyPoints: [
              "Lexical scope means scope is determined by where functions are written in source code, not where they are called",
              "Data privacy: Outer variables cannot be mutated directly from outside, only through returned methods",
              "Classic gotcha: `var` in a `for` loop shares one function-scoped variable; `let` creates a fresh block binding per iteration",
            ],
            interviewQuestions: [
              {
                question: "What is a closure in JavaScript and give a practical use case?",
                answer: "A closure is a function bundled with its lexical environment, allowing it to access outer function variables after the outer function returns. Practical uses include data encapsulation (private counters), memoization, and debounce/throttle wrappers.",
              },
            ],
          },
          codeExample: {
            title: "Closure Private Counter & Loop Gotcha",
            code: `function createCounter() {
  let count = 0; // Private variable via closure
  return {
    increment: () => ++count,
    getCount: () => count,
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2

// Classic loop gotcha:
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 10); // Logs 3, 3, 3
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 10); // Logs 0, 1, 2
}`,
          },
        },
        {
          id: "js3",
          number: 3,
          title: "`this` Binding, call(), apply(), and bind()",
          priority: "🔥 Very High Priority",
          theory: {
            what: "`this` is a dynamic execution-context reference whose value depends on HOW a function is invoked (not where it is defined—except for arrow functions).",
            why: "Losing `this` context when passing object methods as callbacks is a classic JS bug.",
            how: "Follow the 4 binding rules: `new` binding > Explicit (`call`/`apply`/`bind`) > Implicit (`obj.fn()`) > Default (`window`/`undefined` in strict mode). Arrow functions inherit `this` lexically.",
            keyPoints: [
              "`call(ctx, a, b)`: Invokes immediately with comma-separated arguments",
              "`apply(ctx, [a, b])`: Invokes immediately with an array of arguments",
              "`bind(ctx, a)`: Returns a NEW bound function without invoking it immediately",
              "Arrow functions have NO own `this`, `arguments`, or `new`—they capture `this` from enclosing lexical scope",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between call, apply, and bind?",
                answer: "`call` and `apply` invoke the function immediately with a specified `this` context (`call` takes individual args, `apply` takes an array). `bind` returns a new function permanently bound to that `this` context to be called later.",
              },
            ],
          },
        },
        {
          id: "js4",
          number: 4,
          title: "Prototypes & Prototypal Inheritance",
          priority: "🔥 High Priority",
          theory: {
            what: "Every JavaScript object has an internal `[[Prototype]]` link (`Object.getPrototypeOf(obj)`) pointing to another object. When a property isn't found on the object itself, JS walks up the prototype chain until `null`.",
            why: "ES6 `class` and `extends` are syntactic sugar over JavaScript's underlying prototypal inheritance.",
            how: "Share methods on `Constructor.prototype` or use ES6 `class` + `extends` + `super()`.",
            keyPoints: [
              "Prototype chain ends at `Object.prototype` -> `null`",
              "Methods on `prototype` are shared in memory across all instances",
              "`hasOwnProperty` / `Object.hasOwn(obj, key)` checks only own properties, not inherited ones",
            ],
            interviewQuestions: [
              {
                question: "How does prototypal inheritance work in JavaScript?",
                answer: "Objects inherit properties and methods from another object via their `[[Prototype]]` chain. If a property is not found on the object itself, JavaScript looks up the prototype chain until it finds it or reaches `null`.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "js-async-patterns",
      title: "2. Async, Performance & Browser",
      icon: "🌐",
      heroTitle: "🌐 Promises, Debounce/Throttle, DOM Events & Storage",
      heroSubtitle: "Promise combinators, debouncing vs throttling, event delegation, deep vs shallow copy, and browser storage",
      heroGradient: "from-blue-600 via-indigo-700 to-violet-800",
      concepts: [
        {
          id: "js5",
          number: 5,
          title: "Promises & Combinators (all, allSettled, race, any)",
          priority: "🔥 Very High Priority",
          theory: {
            what: "A Promise represents an eventual completion (fulfilled) or failure (rejected) of an asynchronous operation. Combinators coordinate multiple concurrent promises.",
            why: "Knowing which combinator to use prevents one failed API call from crashing an entire dashboard.",
            how: "Use `Promise.all` when all must succeed; `Promise.allSettled` when you want all outcomes regardless of failures.",
            keyPoints: [
              "`Promise.all`: Resolves when ALL succeed; rejects immediately on the FIRST failure (fail-fast)",
              "`Promise.allSettled`: Waits for ALL to settle and returns `{ status: 'fulfilled' | 'rejected', value | reason }`",
              "`Promise.race`: Settles as soon as the FIRST promise settles (whether fulfilled or rejected)",
              "`Promise.any`: Resolves with the FIRST fulfilled promise; rejects only if ALL reject (`AggregateError`)",
            ],
            interviewQuestions: [
              {
                question: "Compare Promise.all, Promise.allSettled, Promise.race, and Promise.any.",
                answer: "`Promise.all` fails fast if any promise rejects. `Promise.allSettled` waits for every promise and returns all results/errors. `Promise.race` returns the first settled promise (success or failure). `Promise.any` returns the first fulfilled promise and only rejects if all reject.",
              },
            ],
          },
        },
        {
          id: "js6",
          number: 6,
          title: "Debouncing vs Throttling",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Both rate-limit how often a function executes for rapid events (typing, scrolling, resizing). Debouncing waits until events STOP for X ms. Throttling executes at most once every X ms.",
            why: "Prevents firing 20 API calls while a user types a search query or lagging the browser on scroll.",
            how: "Debounce resets a `setTimeout` on each call; Throttle tracks a cooldown flag/timestamp.",
            keyPoints: [
              "Debounce: Search bar autocomplete, form validation, window resize end",
              "Throttle: Infinite scroll position check, button spam protection, mousemove tracking",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between debouncing and throttling, and where do you use each?",
                answer: "Debouncing delays execution until a pause of N ms after the last event (great for search input autocomplete). Throttling ensures a function runs at most once every N ms during continuous events (great for scroll or resize handlers).",
              },
            ],
          },
          codeExample: {
            title: "Debounce & Throttle Implementations",
            code: `function debounce<T extends (...args: any[]) => void>(fn: T, delay: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function throttle<T extends (...args: any[]) => void>(fn: T, limit: number) {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}`,
          },
        },
        {
          id: "js7",
          number: 7,
          title: "Event Bubbling, Capturing & Event Delegation",
          priority: "🔥 High Priority",
          theory: {
            what: "DOM events travel in two phases: Capturing (Window -> Target) and Bubbling (Target -> Window). Event Delegation attaches a single listener to a parent container to handle events on child elements via `event.target`.",
            why: "Attaching 1,000 listeners to 1,000 list items wastes memory and breaks on dynamically added items. Delegation uses 1 listener.",
            how: "Listen on parent `<ul>`, inspect `e.target.closest('li')`, and use `e.stopPropagation()` only when needed.",
            keyPoints: [
              "Capturing phase: `addEventListener('click', fn, true)` (top-down)",
              "Bubbling phase (default): `addEventListener('click', fn)` (bottom-up)",
              "`e.target` = actual clicked element; `e.currentTarget` = element with listener attached",
              "`e.preventDefault()` cancels default browser action; `e.stopPropagation()` stops bubbling",
            ],
            interviewQuestions: [
              {
                question: "What is Event Delegation and why is it beneficial?",
                answer: "Event Delegation attaches one event listener to a common parent instead of individual child elements, relying on event bubbling and `event.target`. It saves memory and automatically works for dynamically added child elements.",
              },
            ],
          },
        },
        {
          id: "js8",
          number: 8,
          title: "Shallow Copy vs Deep Copy & Browser Storage",
          priority: "🔥 High Priority",
          theory: {
            what: "Shallow copy duplicates only top-level properties (nested objects still share references). Deep copy recursively clones all nested levels. Browser storage options (`localStorage`, `sessionStorage`, `cookies`) differ in size, lifetime, and server transmission.",
            why: "Mutating nested state via shallow copy causes subtle React/Redux bugs; storing JWTs carelessly exposes them to XSS/CSRF.",
            how: "Use `structuredClone(obj)` for native deep cloning; choose `HttpOnly` cookies for sensitive auth tokens and `localStorage` for non-sensitive UI preferences.",
            keyPoints: [
              "Shallow copy: `{ ...obj }`, `Object.assign({}, obj)` (nested objects remain shared)",
              "Deep copy: `structuredClone(obj)` (handles Dates, Maps, Sets, circular refs) or `JSON.parse(JSON.stringify(obj))` (loses functions/undefined/Dates)",
              "`localStorage`: ~5–10MB, persists across browser restarts, JS-accessible",
              "`sessionStorage`: ~5MB, cleared when tab/window closes",
              "Cookies: ~4KB, sent automatically with HTTP requests, supports `HttpOnly`, `Secure`, `SameSite`",
            ],
            interviewQuestions: [
              {
                question: "Compare localStorage, sessionStorage, and cookies.",
                answer: "`localStorage` persists across sessions (~5–10MB, never sent to server). `sessionStorage` is scoped to a single tab and clears on tab close. Cookies are small (~4KB), automatically sent on matching HTTP requests, and support `HttpOnly` (hidden from JS) and `SameSite` flags for auth security.",
              },
            ],
          },
        },
      ],
    },
  ],
};
