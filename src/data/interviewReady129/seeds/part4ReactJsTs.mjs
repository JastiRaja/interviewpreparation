/** @type {import('../makeConcept.ts').InterviewReadyEntry[]} */
export const PART4_REACT_JS_TS = [
  {
    num: 61,
    title: "What is React?",
    summary: "Library for building UIs with components, virtual DOM, and one-way data flow.",
    answer:
      "React is a JavaScript library for interactive UIs. Features: component model, virtual DOM diffing, declarative JSX, hooks for state/effects, reusable composition. Used in SPAs and with frameworks like Next.js.",
    keyPoints: ["Components", "Virtual DOM", "Hooks", "One-way data flow"],
  },
  {
    num: 62,
    title: "What are functional components?",
    summary: "Functions returning JSX; hooks provide state and side effects.",
    answer:
      "Functional components are functions (or arrow functions) that return JSX describing UI. With hooks they replace most class component needs for state, context, and lifecycle-like effects.",
    keyPoints: ["JSX return", "Hooks for state"],
  },
  {
    num: 63,
    title: "What are React Hooks?",
    summary: "Functions to use state, effects, context, refs, memoization in function components.",
    answer:
      "Hooks let functional components use React features. Common: useState (state), useEffect (side effects/sync), useContext (shared data), useRef (mutable ref), useMemo/useCallback (performance). Rules: only call at top level of React functions.",
    keyPoints: ["useState useEffect", "Rules of hooks", "useMemo/useCallback"],
  },
  {
    num: 64,
    title: "Explain useState and useEffect.",
    summary: "useState holds component state; useEffect runs side effects after render with dependency control.",
    answer:
      "useState returns state and setter; updates schedule re-render. useEffect runs after paint to sync with external systems (fetch, subscriptions). Dependency array controls when it re-runs; return cleanup on unmount. Strict Mode may double-invoke effects in development.",
    keyPoints: ["State triggers render", "Effect deps", "Cleanup"],
  },
  {
    num: 65,
    title: "Difference between props and state.",
    summary: "Props from parent (read-only); state local and mutable via setState.",
    answer:
      "Props pass data down from parent; child should not mutate props. State is owned by the component and updated with setters, causing re-render. Use props for configuration/data; state for UI interaction and local data.",
    keyPoints: ["Props read-only", "State local", "Lift state when shared"],
  },
  {
    num: 66,
    title: "What is prop drilling?",
    summary: "Passing props through many layers; solve with context, composition, or state libs.",
    answer:
      "Prop drilling passes data through intermediate components that do not need it. Alternatives: React Context for cross-cutting data (auth, theme), component composition (children slots), or state management (Zustand/Redux) for large apps.",
    keyPoints: ["Context", "Composition", "State libraries"],
  },
  {
    num: 67,
    title: "What is Context API?",
    summary: "Provider/Consumer pattern to share values without prop drilling.",
    answer:
      "createContext + Provider supplies a value tree-wide; useContext reads it in descendants. Good for auth role, locale, theme. Avoid putting fast-changing data in context without splitting contexts (causes wide re-renders).",
    keyPoints: ["Provider value", "useContext", "Split contexts"],
  },
  {
    num: 68,
    title: "What is React Router?",
    summary: "Client-side routing mapping URLs to components without full page reload.",
    answer:
      "React Router declaratively maps paths to elements (<Routes><Route path='/employees' element={...} /></Routes>), enabling SPA navigation, protected routes, and URL-driven state.",
    keyPoints: ["SPA navigation", "Route elements", "Protected routes"],
  },
  {
    num: 69,
    title: "What is lazy loading (React)?",
    summary: "React.lazy + Suspense loads components on demand to shrink initial bundle.",
    answer:
      "lazy(() => import('./Dashboard')) code-splits the component. Wrap with <Suspense fallback={...}> to show loading UI. Improves initial load; use route-based splitting in production apps.",
    keyPoints: ["React.lazy", "Suspense", "Code splitting"],
  },
  {
    num: 70,
    title: "How do you optimize React application performance?",
    summary: "Memoization, splitting, stable props, virtualization, profiling production builds.",
    answer:
      "React.memo for expensive pure children; useMemo/useCallback when profiling shows benefit; lazy routes; avoid unnecessary state; virtualize long lists; optimize assets; measure with React DevTools Profiler; ship production builds.",
    keyPoints: ["Profile first", "memo/useMemo", "Virtualize lists"],
  },
  {
    num: 71,
    title: "Difference between var, let and const.",
    summary: "var function-scoped and hoisted; let/const block-scoped; const no rebinding.",
    answer:
      "var is function-scoped, hoisted as undefined, allows redeclaration. let/const are block-scoped with temporal dead zone until initialized. const prevents reassignment (object contents can still mutate). Prefer const default, let when reassigned.",
    keyPoints: ["Block scope", "TDZ", "const default"],
  },
  {
    num: 72,
    title: "Difference between == and ===.",
    summary: "== coerces types; === strict without coercion — prefer ===.",
    answer:
      "== performs type coercion (10 == '10' true). === compares type and value without coercion. Use === to avoid subtle bugs; exceptions are rare (null checks).",
    keyPoints: ["Strict equality", "Avoid coercion surprises"],
  },
  {
    num: 73,
    title: "What is closure?",
    summary: "Inner function retains access to outer lexical variables after outer returns.",
    answer:
      "A closure is when a function remembers variables from its enclosing scope. Used for private state, factories, and event handlers. Example: counter() returns increment that closes over count.",
    keyPoints: ["Lexical scope", "Private state", "Callbacks"],
  },
  {
    num: 74,
    title: "What is hoisting?",
    summary: "Declarations processed before execution; var hoists undefined, let/const in TDZ.",
    answer:
      "JS hoists declarations. var logs undefined before assignment. let/const hoisted but inaccessible until declared (ReferenceError). Functions declarations hoisted wholly; const fn = () => {} not hoisted like function declarations.",
    keyPoints: ["var undefined", "TDZ let/const", "function declarations"],
  },
  {
    num: 75,
    title: "Explain Promises and async/await.",
    summary: "Promise models async result; async/await syntactic sugar with try/catch.",
    answer:
      "Promises: pending → fulfilled/rejected; chain with then/catch. async functions return promises; await pauses within async function until promise settles. Always handle errors (try/catch or .catch) and check response.ok for fetch.",
    keyPoints: ["then/catch", "async/await", "Error handling"],
  },
  {
    num: 76,
    title: "Difference between map(), filter() and reduce().",
    summary: "map transforms each; filter selects; reduce accumulates to one value.",
    answer:
      "map applies function to each element (same length). filter keeps elements matching predicate. reduce folds array into single value (sum, group). Immutable style vs mutating for loops.",
    keyPoints: ["map transform", "filter select", "reduce aggregate"],
  },
  {
    num: 77,
    title: "What is event bubbling?",
    summary: "Event travels from target up the DOM tree; stopPropagation halts upward phase.",
    answer:
      "Click on child fires handlers on child then ancestors (bubbling). event.stopPropagation() prevents parent handlers. Use event delegation on parent for dynamic lists carefully.",
    keyPoints: ["Bubble phase", "stopPropagation", "Delegation"],
  },
  {
    num: 78,
    title: "Difference between synchronous and asynchronous programming.",
    summary: "Sync blocks until done; async starts work and continues, completing later via callbacks/promises.",
    answer:
      "Synchronous code runs line-by-line. Asynchronous operations (fetch, timers) schedule callbacks; other work continues. async/await makes async code readable; UI stays responsive while I/O pending.",
    keyPoints: ["Non-blocking I/O", "Promises", "Event loop basics"],
  },
  {
    num: 79,
    title: "Difference between interface and type (TypeScript).",
    summary: "Both describe shapes; interface merge/extend; type aliases unions and primitives.",
    answer:
      "Interfaces extend and support declaration merging. Type aliases can express unions, intersections, tuples, mapped types. For object props both work; use type for unions (ApiResult | Error).",
    keyPoints: ["interface merge", "type unions", "Pick same uses"],
  },
  {
    num: 80,
    title: "What are generics?",
    summary: "Type parameters for reusable type-safe APIs.",
    answer:
      "Generics parameterize types: identity<T>(value: T): T. ApiResponse<T> wraps typed data. Enables reuse without any while keeping compile-time checks.",
    keyPoints: ["<T>", "ApiResponse<T>", "keyof constraints"],
  },
  {
    num: 81,
    title: "What is type inference?",
    summary: "TS infers types from initializers without explicit annotations.",
    answer:
      "let name = 'Raja' infers string. Inference flows through expressions and return types. Explicit annotations when boundaries need clarity (public APIs).",
    keyPoints: ["Inferred locals", "Annotate public APIs"],
  },
  {
    num: 82,
    title: "Difference between any and unknown.",
    summary: "any disables checking; unknown forces narrowing before use — prefer unknown.",
    answer:
      "any allows any operation without checks — escape hatch. unknown accepts any value but requires typeof/guards before use — safer for external JSON. Avoid any in application code when possible.",
    keyPoints: ["unknown safe", "any unsafe", "Narrow with guards"],
  },
];