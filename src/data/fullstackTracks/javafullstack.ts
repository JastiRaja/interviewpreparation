import type { FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";

export const javaFullStackTrack: FullStackTrack = {
  layoutTitle: "Java Full Stack Developer (2+ Years Experience)",
  layoutSubtitle: "Comprehensive 75 Interview Q&As covering React, MUI, Axios, Java OOP, Spring Boot, PostgreSQL, Nginx, Scenarios & HR",
  accent: "orange",
  defaultSectionId: "react-js",
  sections: enrichSectionsInterview([
    {
      id: "react-js",
      title: "1. React.js & JavaScript",
      icon: "⚛️",
      heroTitle: "⚛️ Frontend Engineering: React.js & Modern JavaScript",
      heroSubtitle: "Components, Virtual DOM, Hooks, State vs Props, Scoping, and Lazy Loading",
      heroGradient: "from-blue-600 via-indigo-700 to-cyan-800",
      concepts: [
        {
          id: "q1",
          number: 1,
          title: "What is React.js?",
          priority: "🔥 High Priority",
          theory: {
            what: "React.js is a declarative, component-based JavaScript library designed by Meta for building user interfaces. It organizes applications into modular, reusable components and manages view rendering efficiently using a Virtual DOM.",
            why: "Direct DOM manipulation is slow and error-prone. React abstracts DOM manipulation, minimizes reflows/repaints, and enforces predictable one-way data flow.",
            how: "Build functional components that receive props, maintain internal state with hooks, and return JSX representing the UI tree.",
            keyPoints: [
              "Component-based architecture: Modular, encapsulated UI components that compose into complex views",
              "Virtual DOM: In-memory tree representation used for high-speed reconciliation and batched DOM updates",
              "One-way data binding: Data flows downward from parent to child via props, making data state predictable",
              "Hooks: Functions enabling state, lifecycle, and context access in functional components",
              "Reusable UI components: DRY frontend development with uniform styling and behavior",
            ],
            interviewQuestions: [
              {
                question: "What is React.js and what are its core architectural features?",
                answer: "React.js is a component-based JavaScript library used to build interactive UIs. Its key features include component-based architecture, Virtual DOM reconciliation, unidirectional data flow, functional hooks, and reusable UI components.",
              },
            ],
          },
          codeExample: {
            title: "Functional Component in React (TypeScript/JSX)",
            code: `import React from "react";

interface WelcomeProps {
  name: string;
}

export const WelcomeCard: React.FC<WelcomeProps> = ({ name }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-gray-800">Welcome, {name}!</h2>
      <p className="text-gray-600">Built with reusable React functional components.</p>
    </div>
  );
};`,
          },
        },
        {
          id: "q2",
          number: 2,
          title: "Difference Between Props and State",
          priority: "🔥 High Priority",
          theory: {
            what: "Props (short for properties) are read-only inputs passed from a parent component down to a child. State is mutable data managed locally within the component that can change over time based on user interactions or API events.",
            why: "Clear separation between immutable external configuration (props) and reactive internal data (state) ensures predictable component rendering and simple unit testing.",
            how: "Pass props like HTML attributes (`<Child title=\"Data\" />`); initialize state using `useState` or `useReducer` and update it using setter functions.",
            keyPoints: [
              "Props are immutable: A component must never mutate its own props (pure function rule)",
              "State is local & reactive: Calling setState triggers component re-rendering and Virtual DOM diffing",
              "Props pass data downward; state manages dynamic changes inside a component",
            ],
            interviewQuestions: [
              {
                question: "What is the key difference between props and state in React?",
                answer: "Props are read-only inputs passed from parent to child to configure components. State is local, mutable data owned and managed inside the component that triggers re-renders when updated.",
              },
            ],
          },
          codeExample: {
            title: "Props vs State Comparison",
            code: `/*
=========================================================
PROPS vs STATE COMPARISON
=========================================================
Feature       | Props                       | State
--------------+-----------------------------+---------------------------
Source        | Passed from parent to child | Managed inside component
Mutability    | Read-only (immutable)       | Can be updated via setter
Purpose       | Pass configuration & data   | Manage dynamic interactive data
Re-render     | Parent changes trigger it   | Calling setState triggers it
*/

import { useState } from "react";

// Child receives 'initialCount' as immutable PROP
function CounterDisplay({ initialCount }: { initialCount: number }) {
  // Local mutable STATE initialized from prop
  const [count, setCount] = useState(initialCount);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`,
          },
        },
        {
          id: "q3",
          number: 3,
          title: "What are React Hooks?",
          priority: "🔥 High Priority",
          theory: {
            what: "Hooks are built-in functions introduced in React 16.8 that allow functional components to attach state, lifecycle behaviors, context, refs, and memoization without writing ES6 class components.",
            why: "Class components suffered from complex lifecycle methods (componentDidMount, componentDidUpdate), verbose boilerplate, and difficult logic sharing across components (HOCs/render props hell).",
            how: "Call hooks at the top level of functional components or custom hooks. Never call hooks inside loops, conditions, or nested functions (Rules of Hooks).",
            keyPoints: [
              "useState: Maintains reactive local component state",
              "useEffect: Executes side effects (API calls, subscriptions, event listeners)",
              "useContext: Consumes context values without prop drilling",
              "useRef: Preserves mutable values across renders without re-rendering, and accesses DOM elements",
              "useMemo: Memoizes the result of expensive calculations across re-renders",
              "useCallback: Memoizes function instances to avoid re-triggering child re-renders",
            ],
            interviewQuestions: [
              {
                question: "What are React Hooks and what are the most common ones?",
                answer: "Hooks are functions that allow functional components to use React features like state and lifecycles. Common hooks include useState (state), useEffect (side effects), useContext (global context), useRef (DOM/mutable ref), useMemo (cached calculation), and useCallback (cached function).",
              },
            ],
          },
        },
        {
          id: "q4",
          number: 4,
          title: "Explain useState with an Example",
          priority: "🔥 High Priority",
          theory: {
            what: "useState is the fundamental hook for declaring a state variable in a functional component. It returns a tuple containing the current state value and an updater function.",
            why: "Standard JavaScript variables reset on every function re-execution. useState instructs React to persist the value across renders and schedule a re-render when the updater is called.",
            how: "const [state, setState] = useState(initialValue); For state that depends on previous state, use the updater pattern: `setCount(prev => prev + 1)`.",
            keyPoints: [
              "Tuple destructuring: [value, setter] = useState(initial)",
              "Asynchronous batching: State updates are batched by React for performance",
              "Functional updater pattern: Guarantees correct state when multiple updates queue concurrently",
            ],
            interviewQuestions: [
              {
                question: "How does useState work and why should you use functional state updates?",
                answer: "useState initializes a state variable and returns a pair: the current value and a setter function. When state updates depend on previous values (like incrementing counters), pass a callback function `prev => prev + 1` to ensure stale state closures don't cause lost updates.",
              },
            ],
          },
          codeExample: {
            title: "useState Counter Implementation",
            code: `import { useState } from "react";

function Counter() {
  // count = current state, setCount = update function, 0 = initial value
  const [count, setCount] = useState(0);

  return (
    <div className="space-y-2 p-4 border rounded">
      <h2 className="text-2xl font-bold">Current count: {count}</h2>
      <button 
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Increment
      </button>
    </div>
  );
}`,
          },
        },
        {
          id: "q5",
          number: 5,
          title: "What is useEffect?",
          priority: "🔥 High Priority",
          theory: {
            what: "useEffect lets you synchronize a component with external systems by performing side effects like HTTP requests, timer setup, direct DOM manipulation, and event listeners.",
            why: "Functional components must remain pure during the render phase. Side effects must happen after React has updated the DOM.",
            how: "Pass an effect callback and a dependency array. An empty dependency array `[]` runs once after initial mount. Specifying `[id]` runs whenever `id` changes. Returning a function executes cleanup before unmount or re-execution.",
            keyPoints: [
              "No dependency array: Runs after every single render",
              "Empty array []: Runs once after initial component mount",
              "Array with dependencies [a, b]: Runs on mount and whenever 'a' or 'b' change by reference/value",
              "Cleanup function: Return () => { ... } to cancel subscriptions, abort fetch requests, or clear timeouts",
            ],
            interviewQuestions: [
              {
                question: "What is useEffect and what does an empty dependency array signify?",
                answer: "useEffect handles side effects like fetching data or setting event listeners. An empty dependency array `[]` tells React that the effect has no dependencies on props or state, so it executes only once after the component mounts.",
              },
            ],
          },
          codeExample: {
            title: "useEffect API Fetching and Cleanup Pattern",
            code: `import { useState, useEffect } from "react";
import axios from "axios";

export function UserList() {
  const [users, setUsers] = useState<string[]>([]);

  useEffect(() => {
    let isSubscribed = true;

    async function fetchUsers() {
      try {
        const res = await axios.get("/api/users");
        if (isSubscribed) setUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    }

    fetchUsers();

    // Cleanup prevents memory leaks on rapid unmount
    return () => {
      isSubscribed = false;
    };
  }, []); // Runs once on component mount

  return <ul>{users.map((u, i) => <li key={i}>{u}</li>)}</ul>;
}`,
          },
        },
        {
          id: "q6",
          number: 6,
          title: "What is the Virtual DOM?",
          priority: "🔥 High Priority",
          theory: {
            what: "The Virtual DOM (VDOM) is a lightweight, in-memory JavaScript representation of the actual browser DOM elements created by React.",
            why: "Direct browser DOM operations trigger layout recalculations and repaints, which are computationally expensive. VDOM computes batch differences in memory first.",
            how: "When component state changes: 1. React creates a new updated VDOM tree. 2. React diffs it against the previous VDOM snapshot (Reconciliation algorithm). 3. It computes the minimum delta (patch). 4. It updates only the specific changed nodes in the real DOM.",
            keyPoints: [
              "Step 1: State or prop update triggers new Virtual DOM generation",
              "Step 2: React runs diffing algorithm comparing old vs new VDOM tree",
              "Step 3: React identifies exact nodes with modifications",
              "Step 4: React batches and updates only the necessary elements in actual browser DOM",
            ],
            interviewQuestions: [
              {
                question: "How does React's Virtual DOM improve application performance?",
                answer: "Virtual DOM isolates DOM manipulation into in-memory operations. React compares the previous and newly rendered Virtual DOM trees using a fast diffing algorithm, identifies the exact differences, and batches updates to the real DOM, avoiding full-page re-renders and costly layout thrashing.",
              },
            ],
          },
        },
        {
          id: "q7",
          number: 7,
          title: "Controlled vs Uncontrolled Components",
          priority: "🔥 High Priority",
          theory: {
            what: "Controlled components have their form data controlled by React component state (`value` + `onChange`). Uncontrolled components maintain their internal state within the browser DOM itself and are queried using `useRef`.",
            why: "Controlled components enable real-time validation, dynamic field enabling/disabling, and predictable state. Uncontrolled components offer faster integration with legacy libraries or simple non-reactive forms.",
            how: "Controlled: `<input value={name} onChange={e => setName(e.target.value)} />`. Uncontrolled: `<input ref={inputRef} />` and access `inputRef.current.value` on submit.",
            keyPoints: [
              "Controlled: React state is the single source of truth; re-renders on keystroke",
              "Uncontrolled: Browser DOM is the source of truth; zero re-renders while typing",
              "React Hook Form utilizes uncontrolled inputs with ref registration for performance",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between controlled and uncontrolled components in React?",
                answer: "In controlled components, form input values are driven directly by React state via `value` and `onChange`. In uncontrolled components, form values are handled by the browser DOM itself and read when needed using React refs.",
              },
            ],
          },
        },
        {
          id: "q8",
          number: 8,
          title: "Difference Between var, let, and const",
          priority: "🔥 High Priority",
          theory: {
            what: "var, let, and const are keywords used to declare variables in JavaScript. var is ES5 function-scoped, whereas let and const are ES6 block-scoped with Temporal Dead Zone (TDZ) behavior.",
            why: "Block scoping prevents variable leakage across loop iterations and if blocks, eliminating common closure bugs.",
            how: "Use const by default for immutability of bindings; use let only when reassignment is explicitly required; avoid var in modern codebases.",
            keyPoints: [
              "var: Function scoped, can be redeclared and reassigned, hoisted and initialized to undefined",
              "let: Block scoped ({}), cannot be redeclared in same scope, can be reassigned, hoisted to TDZ",
              "const: Block scoped ({}), cannot be redeclared or reassigned (immutable reference), hoisted to TDZ",
            ],
            interviewQuestions: [
              {
                question: "Compare var, let, and const regarding scope, reassignment, and hoisting.",
                answer: "`var` is function-scoped, can be redeclared, and is hoisted with `undefined`. `let` and `const` are block-scoped, cannot be redeclared in the same scope, and live in the Temporal Dead Zone until declared. `const` also forbids reassignment.",
              },
            ],
          },
          codeExample: {
            title: "Comparison Matrix (var vs let vs const)",
            code: `/*
========================================================================
FEATURE           | var            | let             | const
==================+================+=================+==================
Scope             | Function scope | Block scope {}  | Block scope {}
Reassignment      | Yes            | Yes             | No
Redeclaration     | Yes            | No              | No
Hoisting & TDZ    | Hoisted (undef)| Hoisted in TDZ  | Hoisted in TDZ
========================================================================
*/

// TDZ demonstration
// console.log(a); // Throws ReferenceError: Cannot access 'a' before initialization
let a = 10;

const user = { name: "Raja" };
user.name = "Alex"; // Valid: mutating property of const object reference
// user = {};        // TypeError: Assignment to constant variable.`,
          },
        },
        {
          id: "q9",
          number: 9,
          title: "Difference Between == and ===",
          priority: "🔥 High Priority",
          theory: {
            what: "== is the loose/abstract equality operator that performs type coercion before comparison. === is the strict equality operator that compares both value and data type without coercion.",
            why: "Type coercion rules in JavaScript are complex and cause unexpected falsy/truthy bugs. Strict equality guarantees accurate comparisons.",
            how: "Always use === and !== in modern TypeScript and JavaScript code.",
            keyPoints: [
              "== (Loose equality): Converts operands to common type before evaluating",
              "=== (Strict equality): Returns false if types differ; checks identity",
              "5 == '5' returns true; 5 === '5' returns false",
              "null == undefined is true; null === undefined is false",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between == and === in JavaScript?",
                answer: "`==` performs type coercion before comparing values, while `===` checks both value and data type without coercion. For example, `5 == '5'` is true, but `5 === '5'` is false.",
              },
            ],
          },
          codeExample: {
            title: "Equality Comparison Demonstrations",
            code: `console.log(5 == "5");           // true (string "5" coerced to number 5)
console.log(5 === "5");          // false (number !== string)

console.log(0 == false);         // true (both coerce to 0)
console.log(0 === false);        // false (number !== boolean)

console.log(null == undefined);  // true
console.log(null === undefined); // false`,
          },
        },
        {
          id: "q10",
          number: 10,
          title: "What is Lazy Loading in React?",
          priority: "🔥 High Priority",
          theory: {
            what: "Lazy loading is an optimization technique that defers loading of non-critical components or modules until they are actually rendered on screen, using React.lazy() and React.Suspense.",
            why: "Without lazy loading, bundlers produce large monolithic JavaScript chunks that delay initial page load (FCP and LCP metrics).",
            how: "Import components dynamically with `const Component = lazy(() => import('./Component'))` and wrap them inside `<Suspense fallback={<Spinner />}>`.",
            keyPoints: [
              "Code splitting: Webpack/Vite splits dynamic imports into independent chunk files",
              "Suspense boundary: Renders a fallback UI (spinner, skeleton) while the chunk downloads over network",
              "Improves initial load performance and drastically reduces initial bundle payload",
            ],
            interviewQuestions: [
              {
                question: "What is lazy loading and how is it implemented in React?",
                answer: "Lazy loading loads components on demand rather than in the initial bundle. It is implemented using `React.lazy()` for dynamic imports combined with `<Suspense fallback={...}>` to display a loading indicator while the chunk is fetched.",
              },
            ],
          },
          codeExample: {
            title: "React.lazy and Suspense Route Splitting",
            code: `import { lazy, Suspense } from "react";

// Dynamic chunk loaded only when rendered
const Dashboard = lazy(() => import("./Dashboard"));
const Settings = lazy(() => import("./Settings"));

export function App() {
  return (
    <div className="container mx-auto p-4">
      <Suspense fallback={<p className="text-gray-500">Loading module...</p>}>
        <Dashboard />
      </Suspense>
    </div>
  );
}`,
          },
        },
      ],
    },
    {
      id: "mui-forms",
      title: "2. Material UI, React Hook Form & Yup",
      icon: "📋",
      heroTitle: "📋 Modern Form Architecture & UI Component Systems",
      heroSubtitle: "Material Design components, performant uncontrolled forms, and schema validation with Yup",
      heroGradient: "from-indigo-600 via-purple-700 to-pink-800",
      concepts: [
        {
          id: "q11",
          number: 11,
          title: "What is Material UI (MUI)?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Material UI (MUI) is a comprehensive React UI component library implementing Google's Material Design system.",
            why: "Building accessible, styled, responsive components (dialogs, menus, tables, buttons) from scratch takes significant engineering time. MUI provides production-ready, themed components.",
            how: "Install `@mui/material` and `@emotion/react`. Import pre-styled components like Button, TextField, DataGrid, and AppBar, and customize them via ThemeProvider.",
            keyPoints: [
              "Ready-made components: Button, TextField, Dialog, DataGrid, AppBar, Select, Drawer",
              "Customizable theme engine: Palettes, typography, breakpoints, and component overrides",
              "Built-in accessibility (ARIA) and keyboard navigation compliance",
            ],
            interviewQuestions: [
              {
                question: "What is Material UI and what components have you used?",
                answer: "Material UI is a Google Material Design-based React component library. In full-stack apps, I regularly use Button, TextField, Select, Dialog (modals), AppBar (navbars), and DataGrid for paginated enterprise tables.",
              },
            ],
          },
        },
        {
          id: "q12",
          number: 12,
          title: "What is React Hook Form?",
          priority: "🔥 High Priority",
          theory: {
            what: "React Hook Form is a lightweight, performant form management library that leverages uncontrolled components via refs to minimize re-renders during form state updates.",
            why: "Traditional controlled forms (e.g., in Formik or standard useState) re-render the entire form on every single keystroke. React Hook Form isolates re-renders to only the component that needs it.",
            how: "Invoke `const { register, handleSubmit, formState: { errors } } = useForm()` and spread `register('fieldName')` onto inputs.",
            keyPoints: [
              "Performance: Substantially fewer re-renders than controlled forms",
              "Clean API: Intuitive hook-based registration and error propagation",
              "Built-in validation rules and seamless integration with schema resolvers like Yup and Zod",
            ],
            interviewQuestions: [
              {
                question: "Why use React Hook Form over traditional controlled form state?",
                answer: "React Hook Form uses uncontrolled components and refs, which eliminates unnecessary re-renders when the user types into input fields, vastly improving performance on large forms while providing simple validation and error handling.",
              },
            ],
          },
          codeExample: {
            title: "React Hook Form Basic Registration",
            code: `import { useForm } from "react-hook-form";

interface FormInputs {
  name: string;
}

export function UserForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>();

  const onSubmit = (data: FormInputs) => {
    console.log("Submitted payload:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <input 
          {...register("name", { required: "Name is required" })} 
          className="border p-2 rounded" 
          placeholder="Enter name"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Submit
      </button>
    </form>
  );
}`,
          },
        },
        {
          id: "q13",
          number: 13,
          title: "What is Yup?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Yup is a JavaScript schema builder for value parsing and validation. It allows developers to define expressive validation rules for complex objects, arrays, and primitives.",
            why: "Writing manual conditional validation logic (`if (!email || !email.includes('@')) ...`) is tedious and leads to bugs. Yup decouples validation logic into declarative schemas.",
            how: "Define schemas with `yup.object({ field: yup.string().required().email() })` and validate asynchronously via `schema.validate(data)` or integrate with form libraries.",
            keyPoints: [
              "Declarative schema definition with custom error messages",
              "Supports conditional validations, regular expressions, and transformations",
              "TypeScript type inference via `yup.InferType<typeof schema>`",
            ],
            interviewQuestions: [
              {
                question: "What is Yup and how is it used for validation?",
                answer: "Yup is a schema validation library used to declare input validation rules (e.g. required, email, string length, regex) cleanly in a single schema object.",
              },
            ],
          },
          codeExample: {
            title: "Yup Schema Declaration",
            code: `import * as yup from "yup";

export const userRegistrationSchema = yup.object({
  name: yup
    .string()
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters"),
  email: yup
    .string()
    .email("Must be a valid email address")
    .required("Email is required"),
  age: yup
    .number()
    .positive("Age must be positive")
    .integer("Age must be a whole number")
    .required("Age is required"),
});`,
          },
        },
        {
          id: "q14",
          number: 14,
          title: "How Do React Hook Form and Yup Work Together?",
          priority: "🔥 High Priority",
          theory: {
            what: "React Hook Form manages the form lifecycle and input DOM bindings, while Yup acts as the external validation engine. They connect seamlessly using the `@hookform/resolvers/yup` resolver.",
            why: "This separates UI management from business validation logic: React Hook Form keeps input rendering lightning-fast, and Yup centralizes validation rules.",
            how: "Pass `resolver: yupResolver(schema)` to the `useForm` options object. When `handleSubmit` is triggered, it automatically validates through the Yup schema and populates `formState.errors` if checks fail.",
            keyPoints: [
              "Integration package: `@hookform/resolvers/yup`",
              "Automatic error mapping: Yup validation errors map directly into `errors.<fieldName>.message`",
              "Type safety: Inferred TypeScript types align schema and form data",
            ],
            interviewQuestions: [
              {
                question: "How do you integrate React Hook Form with Yup?",
                answer: "You connect them using `yupResolver(schema)` inside the `useForm({ resolver: yupResolver(schema) })` hook configuration. React Hook Form executes the schema validation on submit and automatically maps Yup validation failures into the form's `errors` object.",
              },
            ],
          },
          codeExample: {
            title: "React Hook Form + Yup Integration via yupResolver",
            code: `import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Name is mandatory"),
  email: yup.string().email("Invalid email").required("Email is mandatory"),
});

type FormData = yup.InferType<typeof schema>;

export function ValidatedForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Validated data ready for backend API:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} placeholder="Name" />
      {errors.name && <p className="text-red-500">{errors.name.message}</p>}

      <input {...register("email")} placeholder="Email" />
      {errors.email && <p className="text-red-500">{errors.email.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        Submit
      </button>
    </form>
  );
}`,
          },
        },
      ],
    },
    {
      id: "axios-query",
      title: "3. Axios & TanStack React Query",
      icon: "🔄",
      heroTitle: "🔄 API Communication & Server State Management",
      heroSubtitle: "Promise-based HTTP client, request/response interceptors, and TanStack caching & mutations",
      heroGradient: "from-cyan-600 via-teal-700 to-blue-900",
      concepts: [
        {
          id: "q15",
          number: 15,
          title: "What is Axios?",
          priority: "🔥 High Priority",
          theory: {
            what: "Axios is a popular, promise-based HTTP client library for JavaScript and TypeScript that runs in both the browser and Node.js.",
            why: "It simplifies asynchronous HTTP communication by providing automated JSON serialization/deserialization, request/response interceptors, request cancellation with AbortController, and automated error transformation.",
            how: "Create API instances with `axios.create({ baseURL })` and invoke methods like `axios.get()`, `axios.post()`, `axios.put()`, and `axios.delete()`.",
            keyPoints: [
              "Promise-based: Uses modern async/await syntax",
              "Automatic JSON transform: Server response payload is parsed directly onto `response.data`",
              "Cross-environment: Works identically in browser and Node.js environments",
            ],
            interviewQuestions: [
              {
                question: "What is Axios and why do developers prefer it for REST API calls?",
                answer: "Axios is a promise-based HTTP client. It is preferred because it automatically parses JSON responses into `response.data`, provides request and response interceptors, allows setting a default base URL, and handles HTTP error statuses cleanly.",
              },
            ],
          },
          codeExample: {
            title: "Axios GET Request Example",
            code: `import axios from "axios";

export interface User {
  id: number;
  name: string;
  email: string;
}

export const getUsers = async (): Promise<User[]> => {
  // Axios automatically parses JSON response into response.data
  const response = await axios.get<User[]>("http://localhost:8080/api/users");
  return response.data;
};`,
          },
        },
        {
          id: "q16",
          number: 16,
          title: "Difference Between Axios and Fetch",
          priority: "🔥 High Priority",
          theory: {
            what: "Axios is an external NPM library offering a rich developer API, while Fetch is a native web API built directly into modern browsers and Node 18+.",
            why: "Fetch requires manual JSON parsing steps and manual error status checking (`response.ok`), whereas Axios automates JSON parsing and rejects promises for 4xx/5xx status codes out of the box.",
            how: "Choose Fetch for zero-dependency lightweight scripts; choose Axios in enterprise apps needing global interceptors, automatic JWT injection, and timeout management.",
            keyPoints: [
              "JSON Parsing: Axios parses automatically via `response.data`; Fetch requires calling `await response.json()`",
              "Interceptors: Axios has built-in request/response interceptors; Fetch lacks native interceptors",
              "Error Handling: Axios rejects the promise on HTTP 4xx/5xx; Fetch only rejects on network failure (not HTTP 404/500)",
              "Installation: Axios is a third-party npm package; Fetch is native to browsers",
            ],
            interviewQuestions: [
              {
                question: "What are the major differences between Axios and native Fetch?",
                answer: "Axios automatically parses JSON into `response.data`, rejects promises on HTTP error codes (404, 500), supports request/response interceptors, and provides easy cancellation. Fetch is built-in, but requires manual `res.json()` calls, does not reject on 4xx/5xx, and has no native interceptor support.",
              },
            ],
          },
          codeExample: {
            title: "Axios vs Fetch Comparison Table",
            code: `/*
=============================================================================
AXIOS vs FETCH API
=============================================================================
Feature               | Axios                           | Fetch API
----------------------+---------------------------------+--------------------
Package               | External npm library            | Native to browser
JSON Parsing          | Automatic (res.data)            | Manual (res.json())
Interceptors          | Built-in (request & response)   | No built-in support
HTTP Error Handling   | Rejects promise on 4xx/5xx      | Resolves (check res.ok)
Timeouts              | Built-in timeout config         | Needs AbortSignal
=============================================================================
*/`,
          },
        },
        {
          id: "q17",
          number: 17,
          title: "What are Axios Interceptors?",
          priority: "🔥 High Priority",
          theory: {
            what: "Axios interceptors are middleware functions that intercept HTTP requests before they are sent to the network, or intercept HTTP responses before they reach component `then` or `catch` blocks.",
            why: "They eliminate boilerplate code by centralizing cross-cutting concerns: attaching JWT Authorization tokens, refreshing expired tokens on 401 Unauthorized, logging requests, and showing global error notifications.",
            how: "Use `axios.interceptors.request.use(config => ...)` and `axios.interceptors.response.use(response => ..., error => ...)`.",
            keyPoints: [
              "Request interceptor: Ideal for reading tokens from localStorage/cookies and attaching `Authorization: Bearer <token>`",
              "Response interceptor: Ideal for centralizing 401 Unauthorized redirection or 500 alert modals",
              "Multiple interceptors can be chained together or ejected when unneeded",
            ],
            interviewQuestions: [
              {
                question: "What are Axios interceptors and how do you use them for JWT authentication?",
                answer: "Interceptors are hooks that execute before a request leaves or after a response arrives. In request interceptors, we read the JWT token from storage and attach it to the `Authorization: Bearer` header on every outgoing API call.",
              },
            ],
          },
          codeExample: {
            title: "Axios Request Interceptor for JWT Header Injection",
            code: `import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api",
});

// Attach JWT token to every outgoing request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Global response handler for 401 Unauthorized
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;`,
          },
        },
        {
          id: "q18",
          number: 18,
          title: "What is TanStack React Query?",
          priority: "🔥 High Priority",
          theory: {
            what: "TanStack React Query is a robust server-state management library for React applications that automates fetching, caching, synchronizing, and updating asynchronous server data.",
            why: "Client state (modals, selected tabs) is fundamentally different from Server state (remote, shared, asynchronous, potentially out of date). Managing server state manually with `useEffect` + `useState` requires dozens of lines of loading/error flags and causes stale UI data.",
            how: "Wrap your application in `<QueryClientProvider client={queryClient}>`, and consume queries using `useQuery` and mutations with `useMutation`.",
            keyPoints: [
              "Automatic caching & background refetching (stale-while-revalidate pattern)",
              "Built-in loading, error, and success states",
              "Deduplication of identical concurrent network requests",
              "Pagination, infinite scroll, and query invalidation support",
            ],
            interviewQuestions: [
              {
                question: "What problem does TanStack React Query solve in React apps?",
                answer: "It manages server-side state by automating data fetching, background caching, garbage collection, loading/error states, and query invalidation, eliminating the need to manually store API data in Redux or useEffect/useState.",
              },
            ],
          },
        },
        {
          id: "q19",
          number: 19,
          title: "Difference Between useQuery and useMutation",
          priority: "🔥 High Priority",
          theory: {
            what: "useQuery is used for fetching and reading server data (idempotent GET operations). useMutation is used for creating, updating, or deleting server data (side-effect POST/PUT/PATCH/DELETE operations).",
            why: "Queries run automatically on component mount and window refocus based on keys; mutations are executed imperatively (e.g. on form submission button click).",
            how: "useQuery takes a `queryKey` array and a `queryFn`. useMutation takes a `mutationFn` and returns a `mutate` function and callbacks like `onSuccess` and `onError`.",
            keyPoints: [
              "useQuery: Declarative, auto-triggered, cached by queryKey, used for GET endpoints",
              "useMutation: Imperative, triggered via `mutate(data)`, not cached, used for POST/PUT/DELETE",
              "Mutations typically invalidate queries upon success to refresh the UI",
            ],
            interviewQuestions: [
              {
                question: "When do you use useQuery vs useMutation in TanStack Query?",
                answer: "`useQuery` is used for fetching and caching read-only data from the server. `useMutation` is used to create, update, or delete server data (side effects) and provides a `mutate` function to trigger the operation imperatively.",
              },
            ],
          },
          codeExample: {
            title: "useQuery and useMutation Usage",
            code: `import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

// Fetch users (useQuery)
export function UsersComponent() {
  const { data: users, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: async () => (await axios.get("/api/users")).data,
  });

  if (isLoading) return <p>Loading users...</p>;
  if (error) return <p>Error loading users</p>;

  return (
    <ul>
      {users.map((u: any) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}`,
          },
        },
        {
          id: "q20",
          number: 20,
          title: "What is Query Invalidation?",
          priority: "🔥 High Priority",
          theory: {
            what: "Query invalidation is the process of marking existing cached query data as stale so that TanStack Query immediately refetches fresh data from the server in the background.",
            why: "When a mutation adds, modifies, or deletes a record (e.g., creating a new user), the cached list in memory becomes stale. Invalidating the query key triggers an automatic re-fetch to ensure the UI mirrors the backend database.",
            how: "Call `queryClient.invalidateQueries({ queryKey: ['users'] })` inside the mutation's `onSuccess` callback.",
            keyPoints: [
              "Marks cached query entries as stale",
              "Triggers automatic background refetch for active components viewing that data",
              "Crucial for keeping client state synchronized after write operations",
            ],
            interviewQuestions: [
              {
                question: "What is query invalidation and why is it important?",
                answer: "Query invalidation marks cached data as stale using `queryClient.invalidateQueries({ queryKey })`. It is typically called in mutation `onSuccess` callbacks so React Query automatically refetches the latest data from the backend.",
              },
            ],
          },
          codeExample: {
            title: "Query Invalidation on Mutation Success",
            code: `import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useAddUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newUser: { name: string; email: string }) => {
      const res = await axios.post("/api/users", newUser);
      return res.data;
    },
    onSuccess: () => {
      // Invalidate the 'users' cache key so the user list refetches automatically
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
}`,
          },
        },
      ],
    },
    {
      id: "java-oop",
      title: "4. Java & OOP Concepts",
      icon: "☕",
      heroTitle: "☕ Core Java & Object-Oriented Programming",
      heroSubtitle: "Four pillars of OOP, collections, exception hierarchies, HashMap internals, and Stream API",
      heroGradient: "from-amber-600 via-orange-700 to-red-800",
      concepts: [
        {
          id: "q21",
          number: 21,
          title: "What are the Four Pillars of OOP?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "The four fundamental principles of Object-Oriented Programming in Java are Encapsulation, Inheritance, Polymorphism, and Abstraction.",
            why: "They foster code reusability, modularity, security, and loose coupling, forming the foundation of enterprise Java architectures.",
            how: "Encapsulation via private fields and getters/setters; Inheritance via `extends`; Polymorphism via method overloading and overriding; Abstraction via interfaces and abstract classes.",
            keyPoints: [
              "1. Encapsulation: Bundling data (variables) and methods into a single class while restricting direct access via private fields and public accessors",
              "2. Inheritance: Mechanism where a child class acquires the properties and methods of a parent class (`extends`) to maximize code reuse",
              "3. Polymorphism: Ability of an entity or method to take many forms (Compile-time overloading vs Runtime overriding)",
              "4. Abstraction: Hiding internal implementation complexities and exposing only essential interfaces to the client",
            ],
            interviewQuestions: [
              {
                question: "Name and briefly define the four pillars of OOP in Java.",
                answer: "1. Encapsulation: Wrapping data and methods into a class and restricting direct field access. 2. Inheritance: Reusing parent class properties and behaviors in child classes. 3. Polymorphism: Allowing methods to perform different tasks based on arguments (overloading) or the calling object (overriding). 4. Abstraction: Hiding internal logic details using abstract classes and interfaces.",
              },
            ],
          },
        },
        {
          id: "q22",
          number: 22,
          title: "Difference Between Interface and Abstract Class",
          priority: "🔥 Very High Priority",
          theory: {
            what: "An interface defines a contract of behavior that classes must implement. An abstract class is an incomplete class designed to serve as a base class in an inheritance hierarchy.",
            why: "Java supports multiple interface inheritance but only single class inheritance. Abstract classes allow sharing state (instance fields) and constructors, whereas interfaces focus on decoupled contracts.",
            how: "Use `interface Shape` and `implements`; use `abstract class BaseEntity` and `extends`.",
            keyPoints: [
              "Inheritance: A class can implement multiple interfaces, but extend only one abstract class",
              "Fields: Interfaces only have `public static final` constants; abstract classes can have mutable instance variables",
              "Constructors: Interfaces cannot have constructors; abstract classes have constructors called by subclasses",
              "Methods: Interfaces support abstract, default, and static methods (Java 8+); abstract classes support any method visibility",
            ],
            interviewQuestions: [
              {
                question: "When would you choose an abstract class over an interface in Java?",
                answer: "Choose an abstract class when you need to share non-static state (instance fields), provide constructor logic, or share common base code between closely related classes. Choose an interface when defining a capability contract across unrelated classes or when multiple inheritance of behavior is needed.",
              },
            ],
          },
          codeExample: {
            title: "Interface vs Abstract Class Comparison Table",
            code: `/*
=============================================================================
INTERFACE vs ABSTRACT CLASS
=============================================================================
Feature               | Interface                       | Abstract Class
----------------------+---------------------------------+--------------------
Keyword               | 'implements'                    | 'extends'
Multiple Inheritance  | Yes (implements A, B)           | No (single class extends)
Instance Variables    | None (only public static final) | Yes (can have any field)
Constructors          | No constructors                 | Can define constructors
Default Methods       | Yes (via 'default' keyword)     | Any concrete methods
=============================================================================
*/`,
          },
        },
        {
          id: "q23",
          number: 23,
          title: "Method Overloading vs Method Overriding",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Overloading occurs when two or more methods in the same class share the same name with different parameter signatures (compile-time polymorphism). Overriding occurs when a subclass provides a specific implementation of a method defined in its superclass (runtime polymorphism).",
            why: "Overloading increases code readability for operations that handle different input types. Overriding allows subclasses to tailor inherited behavior dynamically.",
            how: "Overloading: change parameter types, count, or order. Overriding: use identical signature, identical/covariant return type, and annotate with `@Override`.",
            keyPoints: [
              "Overloading: Compile-time (static) binding, same class, differing parameters",
              "Overriding: Runtime (dynamic) binding, parent-child relationship, identical method signature",
              "Private, static, and final methods cannot be overridden in Java",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between method overloading and overriding in Java?",
                answer: "Overloading is compile-time polymorphism where methods in the same class share the same name but have different parameter lists. Overriding is runtime polymorphism where a subclass provides its own implementation of an inherited parent method using the `@Override` annotation.",
              },
            ],
          },
          codeExample: {
            title: "Overloading and Overriding Examples",
            code: `// Method Overloading (Compile-time)
class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }
}

// Method Overriding (Runtime)
class Animal {
    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}`,
          },
        },
        {
          id: "q24",
          number: 24,
          title: "Difference Between == and equals() in Java",
          priority: "🔥 Very High Priority",
          theory: {
            what: "`==` is a binary operator comparing memory addresses for object references (or primitive values). `equals()` is a method defined in `java.lang.Object` intended to compare logical or state equivalence.",
            why: "Two distinct String objects on the heap can contain the exact same characters. Using `==` checks whether they are the same memory instance, while `equals()` checks character content.",
            how: "Always use `equals()` for object and String content comparisons: `\"test\".equals(str)`. Override both `equals()` and `hashCode()` in custom domain classes.",
            keyPoints: [
              "`==` operator: Compares primitive values directly; for objects, checks reference identity (same memory address)",
              "`equals()` method: Evaluates logical content equality when overridden by classes like String, Integer, etc.",
              "If two objects are equal according to `equals()`, they MUST produce the same `hashCode()`",
            ],
            interviewQuestions: [
              {
                question: "Why should you never compare Strings using == in Java?",
                answer: "In Java, `==` compares reference memory locations. Two Strings with identical text can be stored at different memory addresses. Therefore, always use `.equals()` to compare string character content.",
              },
            ],
          },
        },
        {
          id: "q25",
          number: 25,
          title: "Difference Between String, StringBuilder, and StringBuffer",
          priority: "🔥 Very High Priority",
          theory: {
            what: "String is an immutable sequence of characters. StringBuilder and StringBuffer are mutable sequences of characters for building and modifying strings efficiently.",
            why: "Concatenating Strings in loops creates multiple garbage collection objects because Strings cannot be altered. StringBuilder avoids allocations by modifying an internal buffer.",
            how: "Use String for literals and fixed text; use StringBuilder for single-threaded string concatenation; use StringBuffer only when thread-safety across concurrent threads is required.",
            keyPoints: [
              "String: Immutable, cached in the String Constant Pool, thread-safe by immutability",
              "StringBuilder: Mutable, not synchronized, fastest performance for string modifications",
              "StringBuffer: Mutable, synchronized methods, thread-safe but incurs synchronization overhead",
            ],
            interviewQuestions: [
              {
                question: "Compare String, StringBuilder, and StringBuffer.",
                answer: "String is immutable and creates a new object on every concatenation. StringBuilder is mutable and not synchronized, making it the most efficient choice for single-threaded operations. StringBuffer is mutable and thread-safe because its methods are synchronized, which introduces a slight performance overhead.",
              },
            ],
          },
          codeExample: {
            title: "String vs StringBuilder vs StringBuffer",
            code: `/*
=============================================================================
STRING vs STRINGBUILDER vs STRINGBUFFER
=============================================================================
Property       | String               | StringBuilder        | StringBuffer
---------------+----------------------+----------------------+---------------
Mutability     | Immutable            | Mutable              | Mutable
Thread Safety  | Yes (by immutability)| No (not thread-safe) | Yes (synchronized)
Performance    | Slower for changes   | Fastest              | Slower than SB
Storage        | String Constant Pool | Heap memory          | Heap memory
=============================================================================
*/

// StringBuilder usage inside loops
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 100; i++) {
    sb.append("Item ").append(i).append("\\n");
}
String result = sb.toString();`,
          },
        },
        {
          id: "q26",
          number: 26,
          title: "Exception Handling in Java",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Exception handling is a mechanism in Java that manages runtime errors gracefully without terminating normal program execution.",
            why: "Uncaught exceptions crash JVM threads. Structured exception handling separates error-recovery logic from business logic.",
            how: "Use `try` to enclose risky code, `catch` to handle specific exceptions, `finally` for guaranteed cleanup, `throw` to trigger an exception, and `throws` in method signatures.",
            keyPoints: [
              "try: Encloses statements that may throw an exception",
              "catch: Block that handles a specific exception type",
              "finally: Block that always executes, regardless of whether an exception occurred or was caught",
              "throw: Explicitly throws an exception instance",
              "throws: Declares exceptions that a method might propagate to its caller",
            ],
            interviewQuestions: [
              {
                question: "Explain the try-catch-finally block in Java and when finally executes.",
                answer: "The `try` block wraps code that may throw an error. The `catch` block catches and recovers from the exception. The `finally` block always executes—even if an exception was thrown or return was encountered—making it ideal for closing connections or streams.",
              },
            ],
          },
          codeExample: {
            title: "Try-Catch-Finally Block",
            code: `public class ExceptionDemo {
    public static void main(String[] args) {
        try {
            int result = 10 / 0; // Throws ArithmeticException
            System.out.println("Result: " + result);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero: " + e.getMessage());
        } finally {
            // Guaranteed cleanup block
            System.out.println("Execution completed and resources cleaned");
        }
    }
}`,
          },
        },
        {
          id: "q27",
          number: 27,
          title: "Checked vs Unchecked Exceptions",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Checked exceptions inherit from `java.lang.Exception` (excluding RuntimeException) and are verified at compile-time. Unchecked exceptions inherit from `java.lang.RuntimeException` and occur during runtime.",
            why: "Checked exceptions represent recoverable external conditions (e.g. missing file, network drop) where the compiler enforces handling. Unchecked exceptions represent programming bugs (null pointer, index out of bounds).",
            how: "Handle checked exceptions with `try-catch` or declare them with `throws`. Fix the code logic for unchecked exceptions.",
            keyPoints: [
              "Checked Exceptions: Verified at compile-time; compiler enforces try-catch or throws (e.g., IOException, SQLException)",
              "Unchecked Exceptions: Subclasses of RuntimeException; verified at runtime; handling is optional (e.g., NullPointerException, ArithmeticException)",
              "Errors: Subclasses of `java.lang.Error` representing fatal system issues (OutOfMemoryError, StackOverflowError)",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between checked and unchecked exceptions?",
                answer: "Checked exceptions are checked by the compiler at compile-time, requiring a try-catch block or throws declaration (e.g., IOException, SQLException). Unchecked exceptions extend RuntimeException and occur at runtime due to code bugs (e.g., NullPointerException), requiring no mandatory throws clause.",
              },
            ],
          },
        },
        {
          id: "q28",
          number: 28,
          title: "What is the Java Collection Framework?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "The Java Collection Framework (JCF) is a unified architecture in `java.util` containing interfaces, implementation classes, and algorithms to store, retrieve, and manipulate groups of objects.",
            why: "Provides standardized, high-performance data structures so developers do not have to write custom linked lists, dynamic arrays, or hash tables from scratch.",
            how: "Program to interfaces: `List<String> list = new ArrayList<>()`, `Map<String, User> map = new HashMap<>()`.",
            keyPoints: [
              "List (ordered, allows duplicates): ArrayList, LinkedList, Vector",
              "Set (unordered, unique elements only): HashSet, LinkedHashSet, TreeSet (sorted)",
              "Queue (FIFO / processing order): PriorityQueue, ArrayDeque",
              "Map (key-value pairs, unique keys): HashMap, LinkedHashMap, TreeMap (sorted keys), ConcurrentHashMap",
            ],
            interviewQuestions: [
              {
                question: "What are the primary core interfaces in the Java Collections Framework?",
                answer: "The primary interfaces are `List` (ordered collection with duplicates), `Set` (collection of unique elements), `Queue` (FIFO collection for processing), and `Map` (key-value pairs mapping unique keys to values).",
              },
            ],
          },
        },
        {
          id: "q29",
          number: 29,
          title: "Difference Between ArrayList and LinkedList",
          priority: "🔥 Very High Priority",
          theory: {
            what: "ArrayList is implemented as a dynamically resizing array. LinkedList is implemented as a doubly linked list where each node contains pointers to previous and next elements.",
            why: "ArrayList provides instant O(1) random access by index. LinkedList avoids contiguous memory shifts when inserting or deleting elements.",
            how: "Use ArrayList for almost all general-purpose business collections; use LinkedList only when frequent insertions/removals at the beginning or middle dominate.",
            keyPoints: [
              "Data structure: ArrayList = Dynamic array; LinkedList = Doubly linked list",
              "Random access: ArrayList is fast O(1); LinkedList is slow O(n) because it must traverse nodes",
              "Insertions/Deletions: ArrayList may require element shifting O(n); LinkedList only requires updating node pointers O(1) once at the position",
              "Memory overhead: LinkedList consumes significantly more memory due to pointer references (prev/next) on each node",
            ],
            interviewQuestions: [
              {
                question: "When should you choose ArrayList over LinkedList in Java?",
                answer: "In almost all real-world scenarios, choose ArrayList because modern CPU cache lines favor contiguous memory, and indexing is O(1). LinkedList is only better when you perform frequent additions and removals at the head or middle and do not require indexed lookup.",
              },
            ],
          },
          codeExample: {
            title: "ArrayList vs LinkedList Comparison Table",
            code: `/*
=============================================================================
ARRAYLIST vs LINKEDLIST
=============================================================================
Feature             | ArrayList                      | LinkedList
--------------------+--------------------------------+-----------------------
Underlying Structure| Dynamic array                  | Doubly linked list
Random Access (get) | Fast O(1)                      | Slower O(n)
Insertion / Deletion| O(n) due to array shifting     | O(1) pointer updates (once reached)
Memory Overhead     | Low (contiguous array buffer)  | High (extra pointer per node)
Cache Friendliness  | High (contiguous memory)       | Low (scattered heap nodes)
=============================================================================
*/`,
          },
        },
        {
          id: "q30",
          number: 30,
          title: "How Does HashMap Work Internally in Java?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "HashMap stores key-value pairs in an array of Node buckets (Node<K,V>[]). It uses hashing and bucket indexing to achieve O(1) average lookup and insertion time.",
            why: "Understanding HashMap internals is one of the most frequently asked Java interview topics to evaluate a candidate's grasp of hashing, collisions, and complexity.",
            how: "1. Calculates `hash(key)`. 2. Computes bucket index `index = hash & (n - 1)`. 3. Stores the node. 4. Handles collisions using linked lists, and converts buckets to Red-Black balanced trees (TreeNodes) once collisions exceed 8 (TREEIFY_THRESHOLD in Java 8+).",
            keyPoints: [
              "Step 1: Calls `key.hashCode()` and applies an internal spread hash function",
              "Step 2: Calculates bucket index using bitwise AND: `hash & (capacity - 1)`",
              "Step 3: If bucket is empty, inserts new Node directly",
              "Step 4: Collision handling: If bucket has nodes, checks `equals()`. If key matches, replaces value; otherwise appends to linked list",
              "Java 8+ Treeification: When a bucket's linked list reaches 8 nodes and capacity >= 64, it converts to a Red-Black tree (O(log n) worst-case)",
            ],
            interviewQuestions: [
              {
                question: "Explain the internal working of HashMap in Java and how collisions are resolved.",
                answer: "HashMap computes the hash of the key to find the bucket index in its underlying array. If a collision occurs, entries are stored in a linked list. In Java 8+, if the number of items in a bucket exceeds 8 and the table capacity is at least 64, the linked list transforms into a Red-Black tree to improve worst-case lookup from O(n) to O(log n).",
              },
            ],
          },
        },
        {
          id: "q31",
          number: 31,
          title: "Difference Between final, finally, and finalize",
          priority: "⭐ Core Concept",
          theory: {
            what: "`final` is a keyword restriction modifier. `finally` is a control flow block in exception handling. `finalize()` is a deprecated lifecycle method on `Object`.",
            why: "Interviewers test this classic triad to verify syntax precision and modern JVM understanding.",
            how: "Apply `final` to variables, methods, or classes; use `finally` after try-catch; avoid `finalize()` completely in modern code.",
            keyPoints: [
              "final: Variable cannot be reassigned; method cannot be overridden; class cannot be inherited",
              "finally: Clean-up block following try/catch that is guaranteed to execute",
              "finalize(): Legacy garbage collector callback method; deprecated since Java 9 and removed in newer versions",
            ],
            interviewQuestions: [
              {
                question: "Distinguish between final, finally, and finalize in Java.",
                answer: "`final` is a keyword that makes variables constant, methods non-overridable, and classes non-inheritable. `finally` is a block tied to try-catch that always executes for resource cleanup. `finalize()` is a deprecated method formerly called by the garbage collector before reclaiming an object.",
              },
            ],
          },
        },
        {
          id: "q32",
          number: 32,
          title: "What is the Java Stream API?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Introduced in Java 8, the Stream API (`java.util.stream`) provides a functional, declarative pipeline for processing sequences of collection elements.",
            why: "Replaces verbose, mutable iterative for-loops with concise, readable, and composable functional transformations (map, filter, reduce) that can also run concurrently via parallel streams.",
            how: "Obtain a stream via `collection.stream()`, chain intermediate operations (`filter`, `map`, `sorted`), and terminate with a terminal operation (`collect`, `forEach`, `reduce`, `count`).",
            keyPoints: [
              "Intermediate operations: Lazy evaluation; return a new Stream (filter, map, sorted, distinct, limit)",
              "Terminal operations: Eager evaluation; produce a result or side-effect and close the stream (collect, forEach, reduce, findFirst)",
              "Non-mutating: Streams do not alter the underlying collection",
            ],
            interviewQuestions: [
              {
                question: "What is the Java Stream API and what is the difference between intermediate and terminal operations?",
                answer: "The Stream API allows declarative data processing using functional pipelines. Intermediate operations (like `filter()` and `map()`) are lazy and return another stream. Terminal operations (like `collect()` and `forEach()`) trigger execution, produce a result or side effect, and consume the stream.",
              },
            ],
          },
          codeExample: {
            title: "Java Stream API Pipeline Example",
            code: `import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class StreamDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(10, 20, 30, 40, 50);

        // Filter numbers > 20 and collect into a new List
        List<Integer> result = numbers.stream()
            .filter(n -> n > 20)
            .collect(Collectors.toList());

        System.out.println(result); // Output: [30, 40, 50]
    }
}`,
          },
        },
      ],
    },
    {
      id: "springboot-security",
      title: "5. Spring Boot, Security & Hibernate",
      icon: "🍃",
      heroTitle: "🍃 Enterprise Backend: Spring Boot, Spring Security & Hibernate",
      heroSubtitle: "Inversion of Control, annotations, 3-tier architecture, Spring Data JPA, JWT stateless auth, and ORM caching",
      heroGradient: "from-emerald-600 via-teal-700 to-green-900",
      concepts: [
        {
          id: "q33",
          number: 33,
          title: "What is Spring Boot?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Spring Boot is an opinionated extension of the Spring Framework designed to simplify Java enterprise application development through convention-over-configuration, starter dependencies, and embedded servers.",
            why: "Standard Spring required extensive, cumbersome XML/Java configuration and separate web server deployments (WAR in standalone Tomcat). Spring Boot delivers production-ready applications with minimal setup.",
            how: "Create a project with Spring Initializr, define a `@SpringBootApplication` main class, and execute `mvn spring-boot:run`.",
            keyPoints: [
              "Auto-configuration: Automatically configures beans based on classpath JARs (e.g., auto-configures DataSource when PostgreSQL driver is present)",
              "Embedded Servlet Container: Bundles Tomcat, Jetty, or Undertow directly into the executable JAR",
              "Starter dependencies: Pre-packaged Maven/Gradle dependency bundles (`spring-boot-starter-web`, `spring-boot-starter-data-jpa`)",
              "Actuator: Production-ready health checks, metrics, and application monitoring endpoints",
            ],
            interviewQuestions: [
              {
                question: "What is Spring Boot and what are its key advantages?",
                answer: "Spring Boot is an opinionated framework built on top of Spring that eliminates boilerplate setup. Key advantages include auto-configuration, embedded application servers (like Tomcat), curated starter dependencies, and production monitoring via Actuator.",
              },
            ],
          },
        },
        {
          id: "q34",
          number: 34,
          title: "Difference Between Spring and Spring Boot",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Spring is a comprehensive dependency injection and enterprise application framework. Spring Boot is an opinionated layer built on top of Spring to remove boilerplate configuration.",
            why: "Spring gives maximum granular control but requires extensive manual setup; Spring Boot provides sensible defaults that let developers build microservices in minutes.",
            how: "Migrate traditional Spring apps to Spring Boot by replacing XML configurations with starter POMs and auto-configuration annotations.",
            keyPoints: [
              "Configuration: Spring requires manual XML or `@Configuration` beans; Spring Boot auto-configures based on classpath",
              "Server: Spring apps traditionally deploy as WARs to external Tomcat; Spring Boot bundles an embedded server into an executable JAR",
              "Dependency management: Spring requires declaring individual libraries; Spring Boot uses curated starter POMs",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Spring and Spring Boot?",
                answer: "Spring is a full enterprise framework that requires manual configuration of beans and external server deployment. Spring Boot builds on Spring by adding auto-configuration, starter dependencies, and embedded servers to build self-contained production apps quickly.",
              },
            ],
          },
          codeExample: {
            title: "Spring vs Spring Boot Comparison Matrix",
            code: `/*
=============================================================================
SPRING vs SPRING BOOT
=============================================================================
Aspect                 | Spring Framework               | Spring Boot
-----------------------+--------------------------------+--------------------
Configuration          | Manual XML or Java Config      | Auto-configuration
Embedded Server        | No (requires external server)  | Yes (embedded Tomcat/Jetty)
Dependencies           | Specify every library manually | Starter POMs manage versions
Bootstrapping Speed    | High setup time                | Fast, production-ready
Production Monitoring  | Requires custom setup          | Spring Boot Actuator out-of-the-box
=============================================================================
*/`,
          },
        },
        {
          id: "q35",
          number: 35,
          title: "Important Spring Boot Annotations",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Annotations in Spring Boot are declarative metadata that tell the IoC container how to configure components, map HTTP endpoints, and manage database transactions.",
            why: "Eliminates XML configuration files and keeps architecture declarative directly within Java classes.",
            how: "Annotate classes with stereotypes (`@RestController`, `@Service`, `@Repository`), methods with mappings (`@GetMapping`, `@PostMapping`), and transactions with `@Transactional`.",
            keyPoints: [
              "@SpringBootApplication: Combines @Configuration, @EnableAutoConfiguration, and @ComponentScan",
              "@RestController: Convenience annotation combining @Controller and @ResponseBody for REST APIs",
              "@GetMapping / @PostMapping / @PutMapping / @DeleteMapping: Maps HTTP requests to controller methods",
              "@Service / @Repository: Stereotype annotations marking business service and persistence layers",
              "@Autowired: Injects dependent Spring beans into classes",
              "@Entity / @Table / @Id: JPA annotations mapping classes to database tables and primary keys",
              "@Transactional: Wraps method execution in database transaction boundaries",
            ],
            interviewQuestions: [
              {
                question: "What are the most commonly used Spring Boot annotations in REST API development?",
                answer: "Core annotations include `@SpringBootApplication`, `@RestController` (creates REST endpoints), `@RequestMapping` with HTTP verb mappings (`@GetMapping`, `@PostMapping`, etc.), `@Service` and `@Repository` for layering, and `@Transactional` for managing database consistency.",
              },
            ],
          },
          codeExample: {
            title: "Common Spring Boot Annotations Summary",
            code: `/*
=============================================================================
SPRING BOOT CORE ANNOTATIONS CHEAT SHEET
=============================================================================
Annotation              | Purpose
------------------------+---------------------------------------------------
@SpringBootApplication  | Bootstrap entry point (@Configuration + @EnableAutoConfiguration + @ComponentScan)
@RestController         | Marks class as REST controller returning JSON/XML
@RequestMapping         | Base path URI mapping
@GetMapping             | Handles HTTP GET requests
@PostMapping            | Handles HTTP POST requests
@PutMapping             | Handles HTTP PUT requests
@DeleteMapping          | Handles HTTP DELETE requests
@Service                | Marks business logic layer bean
@Repository             | Marks DAO / database access layer bean
@Autowired              | Injects dependency automatically (field or constructor)
@Entity                 | Marks JPA persistent database entity
@Transactional          | Enforces database transaction boundaries (commit/rollback)
=============================================================================
*/`,
          },
        },
        {
          id: "q36",
          number: 36,
          title: "Spring Boot Application Architecture (3-Tier Layering)",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Spring Boot web applications follow a clean three-tier architecture: Controller Layer (API endpoints) -> Service Layer (business logic) -> Repository Layer (data persistence) -> PostgreSQL Database.",
            why: "Enforces Separation of Concerns (SoC), enhances testability (mocking layers independently), and improves long-term maintainability.",
            how: "Controller receives HTTP request and DTO -> delegates to Service -> Service executes validation and calls Repository -> Repository queries Database via Spring Data JPA -> Result returns back through Service to Controller as JSON.",
            keyPoints: [
              "Controller Layer: Receives HTTP requests, validates request bodies, and returns HTTP responses",
              "Service Layer: Contains core business logic, orchestrates workflows, and manages transaction boundaries",
              "Repository Layer: Interfaces with PostgreSQL using Spring Data JPA / Hibernate",
              "Database: Relational PostgreSQL database storing persistent relational tables",
            ],
            interviewQuestions: [
              {
                question: "Explain the standard architecture and request flow of a Spring Boot application.",
                answer: "A client HTTP request hits the Controller layer, which deserializes input. The Controller invokes the Service layer where business logic and transaction boundaries live. The Service communicates with the Repository (Spring Data JPA) to perform queries against PostgreSQL. The result flows back as a JSON response with an appropriate HTTP status code.",
              },
            ],
          },
        },
        {
          id: "q37",
          number: 37,
          title: "What is Dependency Injection (DI) & IoC?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Inversion of Control (IoC) is a design principle where the control of object creation and lifecycle is inverted to a container. Dependency Injection (DI) is the pattern used to inject dependent objects into a class rather than the class creating them with `new`.",
            why: "Hardcoding `new UserRepositoryImpl()` couples classes tightly, making unit testing impossible without live databases. DI enables loose coupling and easy mocking.",
            how: "Prefer constructor injection over field injection (`@Autowired`) because it guarantees immutability (`final` fields) and prevents NullPointerExceptions during unit tests.",
            keyPoints: [
              "IoC Container: Spring's ApplicationContext that instantiates, configures, and manages bean lifecycles",
              "Constructor Injection: Recommended best practice (allows final fields, facilitates unit testing without Spring context)",
              "Field Injection: Uses `@Autowired` directly on private fields; discouraged because it hides dependencies and makes testing harder",
            ],
            interviewQuestions: [
              {
                question: "Why is constructor injection preferred over field injection in Spring Boot?",
                answer: "Constructor injection enforces that required dependencies cannot be null, allows dependencies to be declared as `final` for immutability, and makes unit testing straightforward because dependencies can be passed manually without spinning up a Spring context.",
              },
            ],
          },
          codeExample: {
            title: "Constructor Dependency Injection Pattern",
            code: `import org.springframework.stereotype.Service;

@Service
public class UserService {

    // Final dependency ensures immutability
    private final UserRepository repository;

    // Constructor injection (Spring automatically injects bean without @Autowired)
    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public List<User> getAllUsers() {
        return repository.findAll();
    }
}`,
          },
        },
        {
          id: "q38",
          number: 38,
          title: "What is Spring Data JPA?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Spring Data JPA is a framework that reduces database boilerplate code by providing generic repository interfaces (`JpaRepository`, `CrudRepository`) with automatic query generation.",
            why: "Without it, developers had to write repetitive DAO implementations and boilerplate JDBC/Hibernate queries for basic CRUD operations.",
            how: "Declare an interface extending `JpaRepository<Entity, IdType>`. Spring generates implementation classes at runtime with methods like `save()`, `findById()`, and derived query methods like `findByEmail()`.",
            keyPoints: [
              "Built-in CRUD: `save()`, `findById()`, `findAll()`, `deleteById()`, `existsById()`",
              "Derived query methods: Generates SQL from method names (e.g., `findByStatusAndCreatedDateAfter`)",
              "Pagination & Sorting: Built-in support via `Pageable` and `Sort` parameters",
              "@Query annotation: Allows custom JPQL or native SQL queries when needed",
            ],
            interviewQuestions: [
              {
                question: "What is Spring Data JPA and how does JpaRepository simplify data access?",
                answer: "Spring Data JPA provides high-level repository abstractions. By extending `JpaRepository<T, ID>`, Spring automatically provides complete implementations for CRUD operations, pagination, sorting, and derived query methods without writing any SQL or DAO implementation classes.",
              },
            ],
          },
          codeExample: {
            title: "Spring Data JpaRepository Definition",
            code: `import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Automatic derived query: SELECT * FROM users WHERE email = ?
    Optional<User> findByEmail(String email);

    // Automatic boolean check: SELECT COUNT(*) > 0 FROM users WHERE email = ?
    boolean existsByEmail(String email);
}`,
          },
        },
        {
          id: "q39",
          number: 39,
          title: "What is Hibernate?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Hibernate is an Object-Relational Mapping (ORM) framework for Java that maps Java domain classes to relational database tables and Java data types to SQL data types.",
            why: "Eliminates tedious manual JDBC code, connection handling, and SQL mapping. Provides automatic dirty checking, caching levels, and database dialect portability.",
            how: "Annotate domain model classes with `@Entity`, `@Table`, and `@Id`, and let Hibernate handle table schema mapping and SQL generation.",
            keyPoints: [
              "ORM Mapping: Transparently persists Java objects into SQL database rows",
              "Database Independence: Generates optimized SQL dialect for PostgreSQL, MySQL, Oracle, etc.",
              "Caching: Level 1 (Session cache) and optional Level 2 (shared across sessions)",
            ],
            interviewQuestions: [
              {
                question: "What is Hibernate and what role does it play in a Java application?",
                answer: "Hibernate is an ORM framework that implements the JPA specification. It bridges object-oriented Java code and relational databases by mapping Java entities to database tables, handling SQL query generation and result mapping automatically.",
              },
            ],
          },
          codeExample: {
            title: "Hibernate JPA Entity Mapping",
            code: `import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    // Default constructor required by Hibernate
    public User() {}

    // Getters and Setters...
}`,
          },
        },
        {
          id: "q40",
          number: 40,
          title: "Difference Between JPA and Hibernate",
          priority: "⭐ Core Concept",
          theory: {
            what: "JPA (Java Persistence API / Jakarta Persistence) is an official Java specification that defines standards for ORM. Hibernate is a concrete implementation of that specification.",
            why: "Programming against the JPA specification prevents vendor lock-in. You can swap Hibernate for EclipseLink or OpenJPA without altering entity annotations.",
            how: "Use standard `jakarta.persistence.*` annotations; configure Hibernate as the underlying JPA provider in `application.properties`.",
            keyPoints: [
              "JPA: Specification / interface (`jakarta.persistence.*`), contains no operational code",
              "Hibernate: Implementation / library (`org.hibernate.*`) containing the actual query engine and ORM logic",
              "Spring Boot uses Hibernate as its default JPA implementation provider",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between JPA and Hibernate?",
                answer: "JPA is a specification that defines standards and interfaces for Object-Relational Mapping in Java. Hibernate is a library that implements the JPA specification with concrete code and extra proprietary features.",
              },
            ],
          },
        },
        {
          id: "q41",
          number: 41,
          title: "Difference Between @OneToOne, @OneToMany, and @ManyToMany",
          priority: "🔥 Very High Priority",
          theory: {
            what: "These JPA annotations model relational database cardinality associations between entity classes.",
            why: "Accurately represents database foreign keys and join tables directly in object-oriented domain models.",
            how: "Use `@ManyToOne` with foreign key column; use `@OneToMany(mappedBy = \"...\")` on collection side; use `@ManyToMany` with `@JoinTable`.",
            keyPoints: [
              "@OneToOne: One row in Table A maps to exactly one row in Table B (e.g. User <-> UserProfile)",
              "@OneToMany: One row in Table A maps to multiple rows in Table B (e.g. Department <-> Employees)",
              "@ManyToOne: Multiple rows in Table A point to a single row in Table B (most common child-to-parent mapping)",
              "@ManyToMany: Multiple rows in Table A relate to multiple rows in Table B via a join table (e.g. Student <-> Course)",
            ],
            interviewQuestions: [
              {
                question: "Explain the entity relationship annotations in JPA and how they map to database keys.",
                answer: "`@OneToOne` maps 1:1 records using a foreign key. `@ManyToOne` and `@OneToMany` model 1:N hierarchies, where the `@ManyToOne` side typically owns the foreign key column. `@ManyToMany` models N:N associations and requires an intermediary join table.",
              },
            ],
          },
        },
        {
          id: "q42",
          number: 42,
          title: "What is Spring Security?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Spring Security is an enterprise framework providing authentication, authorization, and protection against common web vulnerabilities (CSRF, session fixation, clickjacking) for Spring applications.",
            why: "Security vulnerabilities and improper permission checks are critical risks. Spring Security provides a standardized security filter chain architecture.",
            how: "Configure a `SecurityFilterChain` bean defining public vs protected routes, stateless session management, password encoders (`BCryptPasswordEncoder`), and custom JWT filters.",
            keyPoints: [
              "Authentication: Verifying user identity",
              "Authorization: Granting permissions based on Roles and Authorities",
              "SecurityFilterChain: Servlet filters executing before requests reach DispatcherServlet",
              "Password Hashing: Uses BCrypt or Argon2 with salt to hash passwords safely",
            ],
            interviewQuestions: [
              {
                question: "What is Spring Security and what core capabilities does it provide?",
                answer: "Spring Security is a comprehensive security framework for Spring applications. It provides authentication, role-based authorization (RBAC), password hashing via BCrypt, protection against CSRF/session attacks, and custom filter chain integration for JWT validation.",
              },
            ],
          },
        },
        {
          id: "q43",
          number: 43,
          title: "Authentication vs Authorization",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Authentication is the process of verifying who a user is (identity verification). Authorization is the process of determining what an authenticated user has permission to access or perform.",
            why: "Mixing up authentication and authorization leads to broken access control (OWASP #1 vulnerability).",
            how: "Authenticate users during login using credentials or JWT; authorize endpoints using `@PreAuthorize(\"hasRole('ADMIN')\")` or `requestMatchers().hasRole()`.",
            keyPoints: [
              "Authentication (AuthN): 'Who are you?' (e.g., verifying username/password or token validity)",
              "Authorization (AuthZ): 'What are you allowed to do?' (e.g., checking if user has ADMIN role to delete a record)",
              "Authentication always precedes Authorization",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between authentication and authorization? Give an example.",
                answer: "Authentication verifies who the user is (e.g. logging in with email and password). Authorization determines what resources the authenticated user is permitted to access (e.g. only users with the `ADMIN` role can access `/api/admin/users`).",
              },
            ],
          },
        },
        {
          id: "q44",
          number: 44,
          title: "What is JWT Authentication?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "JSON Web Token (JWT) is an open standard (RFC 7519) that defines a compact, self-contained way to securely transmit identity claims between parties as a digitally signed JSON object.",
            why: "Traditional session cookies require server-side session stores (memory/Redis) that complicate horizontal scaling. JWTs enable stateless authentication because the token contains verified user claims directly.",
            how: "Client sends credentials -> Server validates & signs JWT -> Client stores token -> Client sends token in `Authorization: Bearer <token>` header -> Server filter verifies signature and extracts user authorities.",
            keyPoints: [
              "JWT Structure: Header.Payload.Signature",
              "Stateless: Server does not store session state in memory; any server instance can validate the signature",
              "Transported via HTTP header: `Authorization: Bearer <token>`",
            ],
            interviewQuestions: [
              {
                question: "Explain the workflow of JWT authentication in a React + Spring Boot application.",
                answer: "1. React sends credentials to `/api/auth/login`. 2. Spring Boot validates credentials, generates a signed JWT containing username and roles, and returns it. 3. React stores the token. 4. React includes `Authorization: Bearer <token>` on subsequent requests. 5. A Spring Security filter validates the token signature and sets the Authentication in SecurityContext.",
              },
            ],
          },
          codeExample: {
            title: "JWT Authentication Architecture Flow",
            code: `/*
=============================================================================
JWT AUTHENTICATION WORKFLOW
=============================================================================
[Client (React)]                                [Backend (Spring Boot)]
       |                                                    |
       | 1. POST /api/auth/login {user, pass}               |
       |--------------------------------------------------->|
       |                                                    | 2. Verify DB creds
       |                                                    | 3. Generate signed JWT
       | 4. Return { token: "eyJhbGciOi..." }               |
       |<---------------------------------------------------|
       |                                                    |
       | 5. GET /api/protected (Header: Bearer eyJhbGci...) |
       |--------------------------------------------------->|
       |                                                    | 6. JwtFilter verifies signature
       |                                                    | 7. Set SecurityContext
       | 8. 200 OK + Protected JSON payload                 |
       |<---------------------------------------------------|
=============================================================================
*/`,
          },
        },
        {
          id: "q45",
          number: 45,
          title: "Lazy Loading vs Eager Loading in Hibernate",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Lazy Loading (`FetchType.LAZY`) defers fetching associated relationship data until it is explicitly accessed via getter methods. Eager Loading (`FetchType.EAGER`) fetches associated relationships immediately in the initial database query using joins.",
            why: "Eager loading can unintentionally pull entire database graphs into memory, causing severe performance degradation and the infamous N+1 query problem.",
            how: "Use `FetchType.LAZY` by default on all `@OneToMany`, `@ManyToOne`, and `@ManyToMany` mappings. Use JOIN FETCH in JPQL when child entities are specifically needed.",
            keyPoints: [
              "FetchType.LAZY: Fetches child data only when accessed; creates Hibernate proxy objects",
              "FetchType.EAGER: Fetches child data immediately with parent; default for @ManyToOne and @OneToOne in JPA",
              "Best practice: Always configure relationships as LAZY to avoid pulling unnecessary data",
              "Caveat: LazyInitializationException occurs if lazy entities are accessed outside an open persistence context",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Lazy and Eager loading in Hibernate and which is preferred?",
                answer: "Lazy loading fetches associated child entities on demand when their getter is invoked, while Eager loading fetches them immediately with the parent query. Lazy loading is strongly preferred in enterprise applications to optimize memory and query performance, though care must be taken to avoid the N+1 problem by using `JOIN FETCH`.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "rest-postgres",
      title: "6. REST APIs & PostgreSQL",
      icon: "🗄️",
      heroTitle: "🗄️ REST API Design, HTTP Semantics & PostgreSQL",
      heroSubtitle: "RESTful verbs, status codes, CORS, ACID transactions, relational indexing, and normalization",
      heroGradient: "from-blue-700 via-indigo-800 to-slate-900",
      concepts: [
        {
          id: "q46",
          number: 46,
          title: "What is a REST API?",
          priority: "🔥 High Priority",
          theory: {
            what: "REST (Representational State Transfer) is an architectural style for designing networked web services that communicate statelessly over HTTP using standardized methods and resources.",
            why: "Standardizes client-server communication so any frontend or external service can interact predictably with backend services.",
            how: "Model resources as nouns (e.g. `/api/users`), and use standard HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) to perform operations.",
            keyPoints: [
              "GET: Retrieve data (idempotent & safe)",
              "POST: Create a new resource",
              "PUT: Replace an entire resource representation (idempotent)",
              "PATCH: Partially update specific fields of a resource",
              "DELETE: Remove a resource (idempotent)",
              "Stateless: Every request must carry all required authentication and context",
            ],
            interviewQuestions: [
              {
                question: "What is a REST API and what are the main HTTP methods used?",
                answer: "A REST API is an architectural style for web services using HTTP. Main methods include GET (retrieve resource), POST (create resource), PUT (replace entire resource), PATCH (partial update), and DELETE (remove resource).",
              },
            ],
          },
        },
        {
          id: "q47",
          number: 47,
          title: "Common HTTP Status Codes",
          priority: "🔥 High Priority",
          theory: {
            what: "HTTP status codes are standardized three-digit integers returned by the server to inform the client of the request's outcome.",
            why: "Enables frontend apps (Axios, React Query) to interpret success, validation errors, auth failures, and server crashes programmatically.",
            how: "Return appropriate `ResponseEntity.status(HttpStatus.CREATED)` in Spring Boot controllers.",
            keyPoints: [
              "200 OK: Request succeeded and payload returned",
              "201 Created: New resource successfully created (POST)",
              "204 No Content: Request succeeded with no body returned (DELETE/PUT)",
              "400 Bad Request: Malformed payload or validation failure",
              "401 Unauthorized: Authentication missing or invalid (no token)",
              "403 Forbidden: Authenticated user lacks permission for this resource",
              "404 Not Found: Requested resource does not exist",
              "409 Conflict: Request conflicts with current database state (e.g. duplicate unique key)",
              "500 Internal Server Error: Unhandled backend server exception",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between HTTP 401 Unauthorized and 403 Forbidden?",
                answer: "HTTP 401 Unauthorized means the user is not authenticated (missing or invalid credentials/token). HTTP 403 Forbidden means the user is authenticated, but lacks the necessary permissions or role to access the resource.",
              },
            ],
          },
        },
        {
          id: "q48",
          number: 48,
          title: "Difference Between PUT and PATCH",
          priority: "🔥 High Priority",
          theory: {
            what: "PUT is designed for full replacement of a resource. PATCH is designed for partial modification of specific fields within a resource.",
            why: "Using PUT to update a single property (e.g. updating user email) requires sending the entire user object; omitting fields might unintentionally reset them to null. PATCH modifies only specified fields.",
            how: "Use PUT for idempotent full updates; use PATCH for targeted partial updates.",
            keyPoints: [
              "PUT: Complete resource replacement; idempotent (calling it multiple times produces identical state)",
              "PATCH: Partial modification of specific fields; modifies only keys provided in request payload",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between PUT and PATCH in REST APIs?",
                answer: "`PUT` replaces the entire target resource with the uploaded payload. `PATCH` applies partial updates, modifying only the fields included in the request body while leaving remaining properties unchanged.",
              },
            ],
          },
        },
        {
          id: "q49",
          number: 49,
          title: "What is CORS (Cross-Origin Resource Sharing)?",
          priority: "🔥 High Priority",
          theory: {
            what: "CORS is a browser security mechanism that restricts web pages from making AJAX requests to a different domain, port, or protocol than the one that served the web page.",
            why: "Prevents malicious websites from issuing unauthorized requests to sensitive internal APIs using stolen credentials.",
            how: "Configure allowed origins, headers, and methods on the backend using Spring Boot's `@CrossOrigin` or a `WebMvcConfigurer` bean.",
            keyPoints: [
              "Browser restriction: CORS is enforced by browsers, not by command-line tools or Postman",
              "Preflight request: Browser issues an `OPTIONS` request first to verify allowed origins and methods",
              "Spring Boot solution: Configure `CorsRegistry` to allow requests from React (e.g., `http://localhost:3000`)",
            ],
            interviewQuestions: [
              {
                question: "What is CORS and how do you resolve CORS errors in Spring Boot for a React frontend?",
                answer: "CORS is a browser security policy preventing cross-origin HTTP requests. To fix CORS in Spring Boot, add `@CrossOrigin(origins = \"http://localhost:3000\")` on controllers or implement a global `WebMvcConfigurer` bean specifying `allowedOrigins(\"*\")` and `allowedMethods(\"GET\", \"POST\", \"PUT\", \"DELETE\")`.",
              },
            ],
          },
          codeExample: {
            title: "Spring Boot Global CORS Configuration",
            code: `import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:3000", "http://localhost:5173")
            .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
            .allowedHeaders("*")
            .allowCredentials(true);
    }
}`,
          },
        },
        {
          id: "q50",
          number: 50,
          title: "What is PostgreSQL?",
          priority: "⭐ Core Concept",
          theory: {
            what: "PostgreSQL is a powerful, open-source object-relational database management system (ORDBMS) known for proven architecture, reliability, data integrity, and robust SQL feature support.",
            why: "Standard choice for enterprise full-stack applications due to full ACID compliance, advanced indexing (B-Tree, GIN, GiST), JSONB support for semi-structured data, and strong concurrency controls.",
            how: "Connect via Spring Data JPA by configuring `spring.datasource.url=jdbc:postgresql://localhost:5432/mydb`.",
            keyPoints: [
              "Full ACID compliance guaranteeing transactional reliability",
              "Rich data types including native JSON and JSONB indexing",
              "MVCC (Multi-Version Concurrency Control) for high-performance concurrent reads and writes",
              "Foreign keys, complex joins, stored procedures, and triggers",
            ],
            interviewQuestions: [
              {
                question: "What makes PostgreSQL a preferred relational database for full-stack enterprise applications?",
                answer: "PostgreSQL offers strict ACID compliance, robust foreign key and relational integrity, advanced indexing options, multi-version concurrency control (MVCC) that prevents read-write blocking, and native JSONB support for semi-structured data.",
              },
            ],
          },
        },
        {
          id: "q51",
          number: 51,
          title: "Primary Key vs Foreign Key",
          priority: "⭐ Core Concept",
          theory: {
            what: "A Primary Key uniquely identifies each row in a database table. A Foreign Key is a field in one table that points to the Primary Key of another table, establishing a relationship.",
            why: "Enforces relational integrity, prevents orphan child rows, and enables efficient join operations.",
            how: "Define `id BIGSERIAL PRIMARY KEY` in parent table; define `user_id BIGINT REFERENCES users(id)` in child table.",
            keyPoints: [
              "Primary Key: Unique, cannot contain NULL values, only one primary key per table",
              "Foreign Key: Refers to primary key in another table, can contain duplicate or NULL values (unless NOT NULL is specified)",
              "Foreign keys maintain referential integrity (e.g. `ON DELETE CASCADE`)",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between a Primary Key and a Foreign Key?",
                answer: "A Primary Key uniquely identifies each record in a table and cannot be null. A Foreign Key refers to the Primary Key in another table to establish a relationship and enforce referential integrity between tables.",
              },
            ],
          },
        },
        {
          id: "q52",
          number: 52,
          title: "What is Database Normalization?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Normalization is the process of organizing database schema tables to minimize data redundancy and prevent update, insertion, and deletion anomalies.",
            why: "Redundant data wastes storage space and causes data inconsistency when a value is updated in one place but forgotten in another.",
            how: "Decompose tables through successive normal forms: 1NF -> 2NF -> 3NF.",
            keyPoints: [
              "1NF (First Normal Form): Column values must be atomic (no arrays or multi-value lists); each row uniquely identifiable",
              "2NF (Second Normal Form): Must be in 1NF + no partial dependency (every non-key attribute must depend on the whole primary key)",
              "3NF (Third Normal Form): Must be in 2NF + no transitive dependency (non-key attributes must not depend on other non-key attributes)",
            ],
            interviewQuestions: [
              {
                question: "Explain 1NF, 2NF, and 3NF database normalization forms.",
                answer: "1NF requires atomic values in each column and unique rows. 2NF requires 1NF plus eliminating partial dependencies on composite keys. 3NF requires 2NF plus removing transitive dependencies so that non-key columns depend only on the primary key.",
              },
            ],
          },
        },
        {
          id: "q53",
          number: 53,
          title: "What is an Index in PostgreSQL?",
          priority: "🔥 High Priority",
          theory: {
            what: "An index is a separate data structure (typically a balanced B-Tree) that PostgreSQL uses to locate rows quickly without scanning the entire table.",
            why: "Full table scans on millions of rows take seconds. Indexes reduce search complexity from O(n) to O(log n), speeding up queries significantly.",
            how: "`CREATE INDEX idx_users_email ON users(email);`",
            keyPoints: [
              "Accelerates `WHERE`, `JOIN`, and `ORDER BY` operations",
              "Trade-off: Consumes additional disk space and adds overhead to `INSERT`, `UPDATE`, and `DELETE` operations because the index must be updated",
              "Default index type in PostgreSQL is B-Tree; GIN indexes are used for JSONB and full-text search",
            ],
            interviewQuestions: [
              {
                question: "How do indexes improve query speed and what are the trade-offs of creating too many indexes?",
                answer: "Indexes allow PostgreSQL to locate matching rows in O(log n) time using B-Trees instead of scanning every table row. However, indexes consume extra storage and slow down write operations (INSERT, UPDATE, DELETE) because every index must be modified on each write.",
              },
            ],
          },
        },
        {
          id: "q54",
          number: 54,
          title: "Difference Between DELETE, TRUNCATE, and DROP",
          priority: "🔥 High Priority",
          theory: {
            what: "DELETE removes specific or all rows using DML. TRUNCATE removes all rows using DDL. DROP removes the entire table structure and data permanently from the database.",
            why: "TRUNCATE is much faster than DELETE for wiping a table because it does not scan individual rows or generate row-level redo logs.",
            how: "Use `DELETE FROM table WHERE id = 1` for selective row removal; use `TRUNCATE TABLE table` for fast wipe; use `DROP TABLE table` to delete the table schema.",
            keyPoints: [
              "DELETE: DML command, supports WHERE clause, removes rows one-by-one, fires row triggers, slower",
              "TRUNCATE: DDL command, does not support WHERE, deallocates table pages quickly, cannot fire row-level triggers",
              "DROP: DDL command, completely removes the table schema, indexes, and data from the database",
            ],
            interviewQuestions: [
              {
                question: "Compare DELETE, TRUNCATE, and DROP in SQL.",
                answer: "`DELETE` is a DML command that removes specific rows matching a WHERE clause and can be rolled back. `TRUNCATE` is a DDL command that quickly removes all rows by deallocating data pages without logging individual row deletions. `DROP` removes both the table data and its schema structure entirely.",
              },
            ],
          },
          codeExample: {
            title: "DELETE vs TRUNCATE vs DROP",
            code: `/*
=============================================================================
DELETE vs TRUNCATE vs DROP
=============================================================================
Command   | Type | WHERE Clause | Fires Row Triggers | Table Structure
----------+------+--------------+--------------------+-----------------------
DELETE    | DML  | Yes          | Yes                | Remains intact
TRUNCATE  | DDL  | No           | No                 | Remains intact (empty)
DROP      | DDL  | No           | No                 | Completely removed
=============================================================================
*/`,
          },
        },
        {
          id: "q55",
          number: 55,
          title: "What are ACID Properties in Databases?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "ACID is an acronym representing the four key properties that guarantee database transactions are processed reliably: Atomicity, Consistency, Isolation, and Durability.",
            why: "Essential in financial, e-commerce, and enterprise applications to ensure data integrity during concurrent transactions and system crashes.",
            how: "Guaranteed by relational database engines like PostgreSQL and managed in Spring using `@Transactional`.",
            keyPoints: [
              "Atomicity: 'All or nothing'. Either all database operations in a transaction succeed and commit, or all fail and roll back",
              "Consistency: Transactions take the database from one valid state to another, preserving all schema constraints and foreign keys",
              "Isolation: Concurrent transactions execute without interfering with one another, controlled by transaction isolation levels",
              "Durability: Once a transaction commits, the recorded changes persist permanently even in the event of a power outage or crash",
            ],
            interviewQuestions: [
              {
                question: "Explain the ACID properties of a relational database like PostgreSQL.",
                answer: "Atomicity ensures all operations in a transaction succeed together or are rolled back. Consistency ensures database constraints are upheld. Isolation guarantees concurrent transactions execute without cross-interference. Durability guarantees committed data is permanently saved to disk.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "deployment-tools",
      title: "7. Deployment, Nginx, SSL & Dev Tools",
      icon: "🚀",
      heroTitle: "🚀 Production Deployment, Reverse Proxies & Tooling",
      heroSubtitle: "Nginx reverse proxy, SSL/TLS termination, Maven build lifecycle, Swagger API docs, Postman, and Git",
      heroGradient: "from-slate-700 via-zinc-800 to-indigo-950",
      concepts: [
        {
          id: "q56",
          number: 56,
          title: "What is Nginx?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Nginx is a high-performance, event-driven, asynchronous web server that also functions as a reverse proxy, load balancer, HTTP cache, and SSL terminator.",
            why: "Spring Boot's embedded Tomcat is optimized for running Java servlet code, not for serving high-volume static assets or handling public SSL termination. Nginx acts as the performant edge gateway.",
            how: "Deploy Nginx in front of Spring Boot: serve built React static files (`/dist`) directly from Nginx and reverse-proxy `/api` requests to Spring Boot running on port 8080.",
            keyPoints: [
              "High concurrency: Event-driven architecture handles tens of thousands of connections with minimal RAM",
              "Reverse Proxy: Routes browser traffic to backend services",
              "Static file server: Serves React HTML/JS/CSS bundles with gzip/brotli compression",
              "SSL/TLS Termination: Decrypts HTTPS requests before forwarding to internal Spring Boot port",
            ],
            interviewQuestions: [
              {
                question: "What is Nginx and why is it used in front of a Spring Boot application?",
                answer: "Nginx is a high-performance web server and reverse proxy. In a full-stack deployment, Nginx serves React static assets, terminates SSL/TLS certificates, provides load balancing, and forwards `/api` requests to Spring Boot on port 8080.",
              },
            ],
          },
        },
        {
          id: "q57",
          number: 57,
          title: "What is a Reverse Proxy?",
          priority: "⭐ Core Concept",
          theory: {
            what: "A reverse proxy is an intermediary server that sits between internet clients and internal backend servers, receiving client requests and routing them to appropriate upstream services.",
            why: "Prevents direct exposure of backend servers to the public internet, enables SSL offloading, unifies frontend and backend behind a single domain (eliminating CORS issues), and provides load balancing.",
            how: "Configure Nginx with `proxy_pass http://localhost:8080;` inside a `location /api/` block.",
            keyPoints: [
              "Forward Proxy: Protects clients (client -> forward proxy -> internet)",
              "Reverse Proxy: Protects backend servers (client -> internet -> reverse proxy -> backend servers)",
              "Solves CORS completely in production by hosting React and Spring Boot APIs under the same domain",
            ],
            interviewQuestions: [
              {
                question: "How does a reverse proxy work and how does it prevent CORS issues in production?",
                answer: "A reverse proxy accepts client requests and forwards them to internal servers. By configuring Nginx to serve the React frontend at `/` and proxy API calls at `/api` to Spring Boot, both frontend and backend share the exact same origin, which eliminates CORS restrictions entirely.",
              },
            ],
          },
          codeExample: {
            title: "Nginx Reverse Proxy Architecture & Configuration",
            code: `/*
=============================================================================
PRODUCTION REVERSE PROXY TOPOLOGY
=============================================================================
Browser (HTTPS on Port 443)
       |
       v
Nginx (Reverse Proxy & SSL Termination)
       |---> /         -> Serves static React files (/var/www/html)
       |---> /api/     -> proxy_pass to Spring Boot (http://127.0.0.1:8080)
=============================================================================
*/

server {
    listen 80;
    server_name myapp.com;

    # Serve React static assets
    location / {
        root /var/www/myapp/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Proxy API requests to Spring Boot backend
    location /api/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}`,
          },
        },
        {
          id: "q58",
          number: 58,
          title: "What is SSL/TLS and HTTPS?",
          priority: "⭐ Core Concept",
          theory: {
            what: "SSL (Secure Sockets Layer) and its modern successor TLS (Transport Layer Security) are cryptographic protocols that provide encrypted, authenticated communication over computer networks.",
            why: "Standard HTTP transmits data in clear plaintext, making it vulnerable to packet sniffing, credential theft, and man-in-the-middle (MITM) tampering. HTTPS encrypts all transmitted data.",
            how: "Obtain a TLS certificate (e.g., free via Let's Encrypt / Certbot) and configure it on Nginx port 443 with automatic HTTP-to-HTTPS redirection.",
            keyPoints: [
              "Encryption: Protects sensitive user data (passwords, JWTs, personal data) in transit",
              "Integrity: Detects if data has been modified or forged during transmission",
              "Authentication: Digital certificates verify server authenticity to the client browser",
            ],
            interviewQuestions: [
              {
                question: "What is SSL/TLS and why is HTTPS mandatory for production web applications?",
                answer: "SSL/TLS provides encrypted data transmission between the browser and server. HTTPS prevents man-in-the-middle attacks, eavesdropping, and data tampering, ensuring sensitive authentication tokens and payloads remain confidential.",
              },
            ],
          },
        },
        {
          id: "q59",
          number: 59,
          title: "What is Maven?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Apache Maven is a popular build automation and dependency management tool used primarily for Java projects. It relies on a Project Object Model file (`pom.xml`).",
            why: "Manages third-party library versions, downloads transitive dependencies automatically from Maven Central, standardizes project folder layouts, and automates testing and packaging.",
            how: "Define dependencies inside `pom.xml` and run build lifecycle phases like `mvn clean`, `mvn test`, and `mvn package`.",
            keyPoints: [
              "pom.xml: Central configuration file for dependencies, plugins, and build profiles",
              "mvn clean: Deletes the `target/` directory to remove previously compiled artifacts",
              "mvn compile: Compiles Java source files into bytecode `.class` files",
              "mvn test: Executes unit tests using JUnit and Mockito",
              "mvn package: Packages compiled code into an executable JAR file",
              "mvn spring-boot:run: Compiles and runs the Spring Boot application locally",
            ],
            interviewQuestions: [
              {
                question: "What is Maven and what are the standard build lifecycle phases you use?",
                answer: "Maven is a Java build and dependency management tool driven by `pom.xml`. Common commands I use include `mvn clean` (removes old target artifacts), `mvn test` (runs unit tests), `mvn package` (creates the executable JAR), and `mvn spring-boot:run` (starts the local development server).",
              },
            ],
          },
        },
        {
          id: "q60",
          number: 60,
          title: "What is Swagger / OpenAPI?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Swagger (now standardized under OpenAPI Specification) is a suite of tools for documenting, visualizing, and consuming REST APIs.",
            why: "Manual API documentation in Word or Confluence quickly gets out of date. Swagger generates interactive documentation directly from Spring Boot controller code and annotations.",
            how: "Add `springdoc-openapi-starter-webmvc-ui` dependency to `pom.xml`. Visit `http://localhost:8080/swagger-ui.html` to explore and test endpoints in the browser.",
            keyPoints: [
              "Interactive UI: Developers and QA can test endpoints directly from the browser",
              "Auto-generated: Reflects real-time controller routes, DTO request schemas, and responses",
              "Standardized: OpenAPI JSON/YAML specs can generate client SDKs automatically",
            ],
            interviewQuestions: [
              {
                question: "What is Swagger / OpenAPI and how do you integrate it with Spring Boot?",
                answer: "Swagger/OpenAPI generates interactive API documentation. In Spring Boot, we add the `springdoc-openapi-starter-webmvc-ui` dependency, which automatically discovers controller endpoints and serves an interactive testing UI at `/swagger-ui.html`.",
              },
            ],
          },
        },
        {
          id: "q61",
          number: 61,
          title: "What is Postman?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Postman is an API platform and GUI tool used by developers to design, test, debug, and document RESTful HTTP APIs.",
            why: "Allows backend developers to test Spring Boot endpoints independently before the React frontend is built or integrated.",
            how: "Create HTTP requests (GET, POST, PUT, DELETE), configure headers (`Authorization: Bearer <token>`), attach JSON payloads, set up environment variables, and verify response statuses.",
            keyPoints: [
              "Supports all HTTP verbs, headers, queries, and request bodies",
              "Environment variables: Switch between local, staging, and production URLs effortlessly",
              "Test scripts: Automate assertions on response statuses and JSON payloads",
            ],
            interviewQuestions: [
              {
                question: "How do you use Postman during full-stack feature development?",
                answer: "I use Postman to test backend REST endpoints before connecting the frontend. I verify status codes (200, 201, 400, 404), inspect response JSON payloads, test validation failures, and set up environment variables to test authenticated endpoints with JWT tokens.",
              },
            ],
          },
        },
        {
          id: "q62",
          number: 62,
          title: "What is Git?",
          priority: "⭐ Core Concept",
          theory: {
            what: "Git is a distributed version control system (DVCS) that tracks changes in source code files during software development, allowing multiple developers to collaborate without overwriting work.",
            why: "Enables branching, pull request code reviews, rollback to previous commits, and integration with CI/CD deployment pipelines.",
            how: "Initialize with `git init` or `git clone`; stage changes with `git add`; commit with `git commit`; publish with `git push`.",
            keyPoints: [
              "git init / git clone: Create a new repository or clone an existing remote repository",
              "git add . / git commit -m: Stage and record snapshots of code changes",
              "git branch / git checkout -b / git switch: Create and switch feature branches",
              "git pull / git push: Synchronize local commits with remote repositories (GitHub/GitLab)",
              "git merge: Combine changes from feature branches into main",
            ],
            interviewQuestions: [
              {
                question: "What Git commands do you use in your daily development workflow?",
                answer: "My daily workflow involves `git pull` to update the main branch, `git checkout -b <branch>` to create feature branches, `git status` and `git diff` to review changes, `git add .` and `git commit -m` to commit work, and `git push` to publish branches for pull request review.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "practical-scenarios",
      title: "8. Practical Scenario-Based Questions",
      icon: "💡",
      heroTitle: "💡 Scenario-Based Engineering Questions (2+ YOE)",
      heroSubtitle: "Real-world debugging, duplicate submission prevention, table pagination, React performance, and transactions",
      heroGradient: "from-amber-700 via-rose-800 to-purple-950",
      concepts: [
        {
          id: "q63",
          number: 63,
          title: "Connecting React Frontend to Spring Boot Backend",
          priority: "🔥 High Priority",
          theory: {
            what: "How full-stack communication is architected end-to-end between a client browser and Java backend.",
            why: "Interviewers evaluate if you understand the complete request-response cycle and distributed separation of concerns.",
            how: "1. Spring Boot exposes REST endpoints via `@RestController`. 2. React triggers HTTP requests using Axios or TanStack Query. 3. Spring Boot processes requests, queries PostgreSQL via JPA, and returns JSON. 4. React consumes JSON and renders UI.",
            keyPoints: [
              "Backend: Define `@CrossOrigin` or Nginx reverse proxy to handle origins",
              "Frontend: Centralized Axios instance with base URL and JWT auth headers",
              "Data exchange format: JSON payloads over HTTP/HTTPS",
            ],
            interviewQuestions: [
              {
                question: "How do you connect a React frontend to a Spring Boot backend in a real project?",
                answer: "I create REST APIs in Spring Boot using `@RestController` classes that interact with PostgreSQL through Spring Data JPA. In the React app, I use a configured Axios client (often wrapped in TanStack Query) to send asynchronous HTTP requests. The backend returns JSON responses, which React stores in state to render dynamic UI components.",
              },
            ],
          },
        },
        {
          id: "q64",
          number: 64,
          title: "Debugging a 500 Internal Server Error",
          priority: "🔥 High Priority",
          theory: {
            what: "A systematic 6-step troubleshooting methodology for diagnosing unexpected server-side crashes.",
            why: "Demonstrates practical production maturity rather than theoretical memorization.",
            how: "Follow the 6-step sequence: Network Tab -> Request Payload -> Server Logs -> Stack Trace Analysis -> Database Check -> Postman Verification.",
            keyPoints: [
              "Step 1: Check browser Network tab to view the failed request URL and response body",
              "Step 2: Verify the request headers and JSON payload sent by the frontend",
              "Step 3: Check Spring Boot application logs (console or Logback/Loki files)",
              "Step 4: Identify the exact Java exception (e.g., NullPointerException, DataIntegrityViolationException)",
              "Step 5: Check database connectivity and SQL constraints in PostgreSQL",
              "Step 6: Reproduce and fix the issue, validating the fix in Postman before redeploying",
            ],
            interviewQuestions: [
              {
                question: "Suppose an API returns a 500 Internal Server Error. How do you debug it?",
                answer: "1. Check the browser Network tab for request payload and error details. 2. Inspect Spring Boot application logs to locate the exact exception and stack trace. 3. Identify if the root cause is a null reference, data parsing error, or database constraint violation. 4. Inspect the PostgreSQL database and query execution. 5. Reproduce and test the fix using Postman before updating the code.",
              },
            ],
          },
        },
        {
          id: "q65",
          number: 65,
          title: "Handling API Errors in React",
          priority: "🔥 High Priority",
          theory: {
            what: "Techniques for intercepting and displaying network, validation, and server error states gracefully to users.",
            why: "Uncaught API errors crash React component trees or leave buttons stuck in infinite loading spinners.",
            how: "Wrap Axios calls in `try/catch`, inspect `error.response`, display user-friendly toast notifications, and set component error states.",
            keyPoints: [
              "Inspect `error.response`: Contains server status (400, 401, 404, 500) and backend error message DTO",
              "Inspect `error.request`: Request was made but no response was received (network failure or CORS)",
              "Global error boundaries: Prevent entire page crashes from unhandled rendering errors",
            ],
            interviewQuestions: [
              {
                question: "How do you handle API errors in React using Axios?",
                answer: "I wrap API requests in try/catch blocks. Inside the catch block, I check `error.response` for server-returned validation or status errors (e.g. 400 or 401), or check `error.request` for network disconnection. I then update state to show helpful error feedback to the user via toast alerts or inline messages.",
              },
            ],
          },
          codeExample: {
            title: "Axios Try-Catch Error Handling Pattern",
            code: `import axios from "axios";
import { useState } from "react";

export function UserProfile() {
  const [users, setUsers] = useState([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadUsers = async () => {
    try {
      setErrorMessage(null);
      const response = await axios.get("/api/users");
      setUsers(response.data);
    } catch (error: any) {
      if (error.response) {
        // Server responded with a status code outside 2xx
        console.error("Status:", error.response.status);
        console.error("Data:", error.response.data);
        setErrorMessage(error.response.data.message || "Failed to fetch users");
      } else if (error.request) {
        // Request made but no response received (network down)
        setErrorMessage("Network error: Server is unreachable");
      } else {
        setErrorMessage("An unexpected error occurred");
      }
    }
  };

  return <div>{errorMessage && <p className="text-red-500">{errorMessage}</p>}</div>;
}`,
          },
        },
        {
          id: "q66",
          number: 66,
          title: "Preventing Duplicate Form Submissions",
          priority: "🔥 High Priority",
          theory: {
            what: "Mechanisms to ensure a user clicking 'Submit' repeatedly does not create duplicate database records or charge payment cards multiple times.",
            why: "Network latency causes users to click submit buttons multiple times. High-concurrency duplicate writes corrupt database integrity.",
            how: "Frontend: Disable button on click and maintain an `isSubmitting` loading state. Backend: Implement database UNIQUE constraints, idempotent requests, and idempotency keys.",
            keyPoints: [
              "Frontend defense: Disable submit button immediately and display a spinner while request is pending",
              "Debouncing: Debounce rapid click events",
              "Backend defense: Add PostgreSQL `UNIQUE` constraints (e.g. unique invoice number or email)",
              "Distributed defense: Idempotency keys stored in Redis with short TTL to reject duplicate incoming requests",
            ],
            interviewQuestions: [
              {
                question: "How do you prevent duplicate form submissions across frontend and backend?",
                answer: "On the frontend, I disable the submit button immediately upon click and manage a loading/submitting state. On the backend, I enforce database `UNIQUE` constraints and implement idempotency keys in Redis so identical concurrent requests are deduplicated safely.",
              },
            ],
          },
        },
        {
          id: "q67",
          number: 67,
          title: "Improving React Application Performance",
          priority: "🔥 High Priority",
          theory: {
            what: "Holistic strategies for minimizing re-renders, shrinking bundle sizes, and speeding up client-side page load times.",
            why: "Sluggish web apps suffer from poor conversion rates, high bounce rates, and degraded Core Web Vitals.",
            how: "Apply lazy loading, memoization (`useMemo`, `useCallback`, `React.memo`), TanStack Query caching, and pagination.",
            keyPoints: [
              "Code Splitting: Use `React.lazy` and `Suspense` for route-based and heavy component chunking",
              "Memoization: Use `React.memo` to skip re-rendering child components when props have not changed",
              "Hook optimization: Use `useMemo` for heavy calculations and `useCallback` to stabilize function references",
              "Server state caching: TanStack Query avoids redundant network calls with stale-while-revalidate",
              "Pagination / Virtualization: Virtualize long lists (react-window) and paginate large API tables",
            ],
            interviewQuestions: [
              {
                question: "What techniques do you use to improve performance in a React application?",
                answer: "1. Route-based code splitting using `React.lazy()` and `Suspense`. 2. Memoization using `React.memo`, `useMemo`, and `useCallback` to prevent unnecessary re-renders. 3. Server-state caching via TanStack Query. 4. Server-side pagination and virtualized lists for large datasets. 5. Optimizing asset sizes and eliminating unnecessary component state.",
              },
            ],
          },
        },
        {
          id: "q68",
          number: 68,
          title: "Handling Large Datasets in a React Table",
          priority: "🔥 High Priority",
          theory: {
            what: "Designing scalable table interfaces when querying datasets containing tens of thousands or millions of records.",
            why: "Loading 100,000 rows into the browser DOM in one API call will freeze the browser, consume hundreds of megabytes of RAM, and overload database bandwidth.",
            how: "Implement server-side pagination, sorting, and filtering using Spring Data JPA's `Pageable` and `Page<T>` abstractions, combined with table components like MUI DataGrid.",
            keyPoints: [
              "Server-side pagination: Frontend sends `?page=0&size=20&sort=name,asc`",
              "Spring Data JPA: Controller accepts `Pageable pageable` and returns `Page<UserDto>`",
              "SQL efficiency: Generates optimized `LIMIT` and `OFFSET` queries in PostgreSQL",
              "Virtualization: If thousands of rows must be shown in DOM, use virtualized windowing (react-window)",
            ],
            interviewQuestions: [
              {
                question: "How do you handle displaying large amounts of data in a React table efficiently?",
                answer: "I avoid fetching all data at once. Instead, I implement server-side pagination, sorting, and filtering. The React table (like MUI DataGrid) passes current page index and page size to Spring Boot, which uses Spring Data JPA's `Pageable` interface to execute optimized `LIMIT` and `OFFSET` queries in PostgreSQL.",
              },
            ],
          },
          codeExample: {
            title: "Spring Data JPA Server-Side Pagination Example",
            code: `// Spring Boot Controller
@GetMapping("/users")
public ResponseEntity<Page<User>> getUsers(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "10") int size,
    @RequestParam(defaultValue = "id") String sortBy
) {
    Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy));
    Page<User> userPage = userRepository.findAll(pageable);
    return ResponseEntity.ok(userPage);
}`,
          },
        },
        {
          id: "q69",
          number: 69,
          title: "Securing REST APIs in Spring Boot",
          priority: "🔥 High Priority",
          theory: {
            what: "Defense-in-depth security architecture to protect endpoints from unauthorized access, injection attacks, and data leakage.",
            why: "APIs exposed to the web are constantly probed by automated scanners and malicious actors.",
            how: "Enforce HTTPS, implement Spring Security with stateless JWT validation, apply role-based access control (RBAC), hash passwords with BCrypt, and validate input payloads.",
            keyPoints: [
              "Stateless JWT Authentication: Reject unauthenticated requests with HTTP 401",
              "Role-Based Authorization (RBAC): Use `@PreAuthorize(\"hasRole('ADMIN')\")` to restrict sensitive endpoints",
              "Password Hashing: Always use BCryptPasswordEncoder with salt; never store raw passwords",
              "Input Validation: Use Hibernate Validator (`@Valid`, `@NotNull`, `@Size`) to reject malicious inputs",
              "CORS & CSRF: Configure strict CORS origins and disable CSRF for stateless token APIs",
            ],
            interviewQuestions: [
              {
                question: "What steps do you take to secure REST APIs in a Spring Boot application?",
                answer: "I implement Spring Security with JWT for stateless authentication and RBAC (`@PreAuthorize`) for endpoint authorization. Passwords are encrypted using BCrypt. All input payloads are validated with Jakarta validation annotations. Finally, HTTPS is enforced, CORS is restricted to trusted domains, and sensitive stack traces are suppressed in production.",
              },
            ],
          },
        },
        {
          id: "q70",
          number: 70,
          title: "Handling Database Transactions in Spring Boot",
          priority: "🔥 High Priority",
          theory: {
            what: "Managing database transaction boundaries to maintain ACID compliance across multiple repository operations.",
            why: "If a workflow updates a bank balance and creates an audit log entry, and the audit log fails, the balance update must roll back. Without transactions, data is corrupted.",
            how: "Annotate business service methods with `@Transactional`. If any runtime exception (`RuntimeException`) occurs, Spring rolls back all database modifications automatically.",
            keyPoints: [
              "@Transactional: Manages transaction commit and rollback automatically",
              "Rollback rules: By default, rolls back on unchecked exceptions (`RuntimeException` and `Error`); configure `rollbackFor = Exception.class` for checked exceptions",
              "Propagation: Controls how transactions behave when calling other transactional methods (`REQUIRED`, `REQUIRES_NEW`)",
              "Isolation levels: Configurable isolation (`READ_COMMITTED`, `REPEATABLE_READ`, `SERIALIZABLE`)",
            ],
            interviewQuestions: [
              {
                question: "How do you handle database transactions in Spring Boot and when does rollback happen?",
                answer: "I use Spring's `@Transactional` annotation on service methods. Spring opens a transaction and commits it when the method finishes successfully. If a `RuntimeException` or `Error` is thrown, Spring automatically triggers a rollback. For checked exceptions, we specify `@Transactional(rollbackFor = Exception.class)`.",
              },
            ],
          },
          codeExample: {
            title: "@Transactional Service Method Implementation",
            code: `import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private final OrderRepository orderRepo;
    private final InventoryService inventoryService;

    public OrderService(OrderRepository orderRepo, InventoryService inventoryService) {
        this.orderRepo = orderRepo;
        this.inventoryService = inventoryService;
    }

    @Transactional(rollbackFor = Exception.class)
    public void placeOrder(Order order) {
        // 1. Deduct stock from inventory
        inventoryService.deductStock(order.getProductId(), order.getQuantity());

        // 2. Save order to database
        orderRepo.save(order);

        // If any step throws an exception, all changes in this method roll back
    }
}`,
          },
        },
      ],
    },
    {
      id: "hr-projects",
      title: "9. HR & Project-Related Questions",
      icon: "👔",
      heroTitle: "👔 HR & Behavioral Interview Preparation (2+ YOE)",
      heroSubtitle: "Self-introduction, architecture communication, technical transitions, challenges, and continuous learning",
      heroGradient: "from-purple-800 via-indigo-900 to-slate-950",
      concepts: [
        {
          id: "q71",
          number: 71,
          title: "Tell Me About Yourself (2+ YOE Developer Pitch)",
          priority: "🔥 Very High Priority",
          theory: {
            what: "A concise 90-second professional elevator pitch summarizing your experience, primary tech stack, accomplishments, and career aspirations.",
            why: "Sets the tone for the entire interview and establishes credibility as a capable full-stack engineer.",
            how: "Structure: 1. Present role & overall experience. 2. Frontend expertise (React, TypeScript). 3. Backend capabilities (Java, Spring Boot, PostgreSQL). 4. Motivation for this role.",
            keyPoints: [
              "Keep answer between 60 to 90 seconds",
              "Highlight practical 2+ years experience building web applications",
              "Bridge JavaScript/React frontend experience with Java/Spring Boot backend skills",
            ],
            interviewQuestions: [
              {
                question: "Tell me about yourself.",
                answer: "\"I am a Full Stack Developer with around 2 years of experience in web application development. I have worked extensively with JavaScript technologies including React.js, Next.js, Node.js, and TypeScript, developing responsive user interfaces, integrating APIs, and working with SQL databases.\\n\\nI have also been working with Java, Spring Boot, Spring Data JPA, and PostgreSQL to strengthen my enterprise backend development capabilities. I enjoy building practical, scalable applications, solving technical challenges, and continuously learning. I am looking for an opportunity where I can contribute to full-stack development and grow as a Java Full Stack Developer.\"",
              },
            ],
          },
        },
        {
          id: "q72",
          number: 72,
          title: "Explain Your Project Architecture",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Articulating the high-level and component architecture of applications you have built or contributed to.",
            why: "Interviewers want to confirm you understand the broader system architecture and not just isolated functions.",
            how: "Break down into: Client layer -> API Gateway/Proxy -> Backend application services -> Persistence & Database -> Version control.",
            keyPoints: [
              "Frontend: React.js / Next.js with state management and responsive styling",
              "Communication: RESTful APIs with JSON payloads over HTTPS",
              "Backend: Spring Boot layered into Controller, Service, and Repository layers",
              "Database: PostgreSQL relational database with normalization and indexing",
              "DevOps & Collaboration: Git version control and CI/CD pipelines",
            ],
            interviewQuestions: [
              {
                question: "Explain the architecture of a project you worked on.",
                answer: "\"My applications follow a decoupled frontend and backend architecture. The frontend is built using React with modular components, consuming backend services through REST APIs. The backend is built with Spring Boot following a three-tier architecture: Controllers receive requests, Services execute business rules, and Repositories interface with PostgreSQL via Spring Data JPA. We use Git for version control and Nginx as a reverse proxy for production deployment.\"",
              },
            ],
          },
        },
        {
          id: "q73",
          number: 73,
          title: "Why Java + Spring Boot When You Have React Experience?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Explaining the strategic career motivation for expanding from frontend JavaScript into enterprise Java backend systems.",
            why: "Interviewers want to see genuine engineering curiosity and ambition rather than someone who learned a keyword for a job description.",
            how: "Frame it around end-to-end full-stack ownership: React gave you deep frontend mastery; Java and Spring Boot provide enterprise-grade reliability, typing, and backend architecture.",
            keyPoints: [
              "Desire for full-stack ownership across the complete request-response lifecycle",
              "Appreciation for Java's strong typing, multithreading, and enterprise ecosystem",
              "Ability to bridge frontend user experience with resilient backend data processing",
            ],
            interviewQuestions: [
              {
                question: "Why do you want to work with Java and Spring Boot when your background is in React?",
                answer: "\"I am passionate about full-stack engineering rather than limiting myself to the frontend. React gave me a solid grasp of component lifecycles, user experience, and API consumption. Learning Java and Spring Boot allows me to build complete, robust applications—handling business logic, relational databases, security, and high-performance REST APIs end-to-end.\"",
              },
            ],
          },
        },
        {
          id: "q74",
          number: 74,
          title: "What is Your Biggest Technical Challenge?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Demonstrating problem-solving methodology, resilience, and debugging skills under technical difficulty.",
            why: "Validates authentic engineering experience and reveals how you handle blockers and uncertainty.",
            how: "Describe a realistic challenge: managing asynchronous API lifecycles, handling complex error states, or diagnosing unexpected data mismatches.",
            keyPoints: [
              "State the problem clearly (e.g. race conditions in async API calls or handling 401 token refreshes)",
              "Detail the steps you took to isolate and diagnose the issue",
              "Conclude with the lasting engineering lesson or pattern you adopted",
            ],
            interviewQuestions: [
              {
                question: "What is the biggest technical challenge you faced and how did you resolve it?",
                answer: "\"One major challenge was integrating frontend applications with backend APIs and handling different response states—such as intermittent network drops, token expiration, and race conditions in concurrent data fetching. I solved this by implementing centralized Axios interceptors for automatic JWT injection and error redirection, and adopted TanStack Query for robust caching and query invalidation. This deepened my understanding of the complete asynchronous HTTP lifecycle.\"",
              },
            ],
          },
        },
        {
          id: "q75",
          number: 75,
          title: "What Do You Do When You Don't Know a Particular Technology?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Demonstrating your learning agility, research discipline, and resourcefulness as a software engineer.",
            why: "Technologies change rapidly. Interviewers value self-starters who learn methodically over developers who require hand-holding.",
            how: "1. Understand the core problem and requirement. 2. Study official documentation and architectural guides. 3. Build a small Proof-of-Concept (PoC). 4. Discuss trade-offs with senior team members.",
            keyPoints: [
              "Step 1: Clarify the technical requirements and underlying principles",
              "Step 2: Read official documentation rather than copying random snippets",
              "Step 3: Build a small, isolated prototype or test project",
              "Step 4: Collaborate with senior colleagues to validate best practices",
            ],
            interviewQuestions: [
              {
                question: "What do you do when assigned a task involving a technology you don't know?",
                answer: "\"I first understand the requirement, read the official documentation, and build a small practical prototype to grasp the fundamentals rather than blindly copying code. I focus on understanding underlying concepts like data flow and lifecycle. If necessary, I discuss my proposed approach and best practices with experienced team members to ensure the solution aligns with project architecture.\"",
              },
            ],
          },
        },
      ],
    },
  ], "javafullstack"),
};
