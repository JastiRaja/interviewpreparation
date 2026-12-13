import type { FullStackSection } from "../fullstackTrackTypes";
import { SENIOR_INTERVIEW_EXTRAS } from "./seniorInterviewExtras";

type QA = { question: string; answer: string };

const JAVA_ANSWER_UPGRADES: Record<string, string> = {
  "What does && short-circuit?":
    "Logical AND (&&) evaluates left-to-right and stops as soon as the result is known: if the left operand is false, the right is not evaluated. This avoids null checks blowing up (user != null && user.isActive()), skips expensive work, and prevents divide-by-zero. || short-circuits the other way when the left is true.",
  "Class vs object?":
    "A class is the blueprint (fields, methods, constructors); an object is a runtime instance on the heap with its own state. One class, many objects. Follow-ups: static vs instance, constructors establishing invariants, and == versus equals() for identity vs value.",
  "Is Java pass-by-reference?":
    "Java is always pass-by-value. Primitives copy the value; objects copy the reference value—not the object. Reassigning a parameter does not affect the caller's variable; mutating fields through the reference does.",
  "If equals is true, what about hashCode?":
    "Equal objects must share the same hashCode() so HashMap/HashSet work. The converse is not required (collisions are OK with chaining). Breaking the contract loses entries in hash collections—a common interview trap.",
  "finally when return in try?":
    "finally runs before the method actually returns, even when try returns. A return/throw in finally overrides the try outcome—avoid returning from finally.",
  "HashSet contains complexity?":
    "Average O(1) via hash + equals in bucket; worst O(n) with poor hash distribution. Mention load factor, resizing, and stable hashCode on immutable keys.",
  "Why private fields?":
    "Encapsulation preserves invariants and hides representation. Callers use intentional APIs so you can refactor internals. Tie to testing, threading boundaries, and rich domain models vs anemic DTOs.",
  "Can static methods be overridden?":
    "No—static methods are hidden (compile-time dispatch), not overridden. Instance methods use virtual dispatch; interfaces enable polymorphism.",
  "Remove in a for-each loop?":
    "Illegal on the collection during enhanced for—use Iterator.remove(), removeIf, or copy-then-filter. Explains ConcurrentModificationException.",
  "Predicate vs Function?":
    "Predicate<T> returns boolean (filter/test); Function<T,R> maps values (map). Both are functional interfaces used heavily in the Stream API.",
  "What is a functional interface?":
    "Exactly one abstract method (SAM), so lambdas/method references apply. @FunctionalInterface documents intent; compiler blocks extra abstract methods.",
  "Why connection pooling?":
    "Connections are expensive to open; pools reuse warm connections, cap load on the DB, and expose timeouts. Discuss pool exhaustion and monitoring wait time.",
  "Why avoid scriptlets?":
    "Mixes logic and view—untestable and XSS-prone. Prefer controllers + templates/SPA with clear MVC separation.",
  "When buffering?":
    "When many small I/O operations dominate—buffered streams batch syscalls. Use try-with-resources and mind flush semantics.",
  "Idempotent HTTP methods?":
    "GET/HEAD/PUT/DELETE are idempotent for safe retries; POST typically is not (creates new side effects each time).",
};

/** Track-specific extra questions (appended after auto follow-ups). */
const CURATED_EXTRAS: Record<string, Record<string, QA[]>> = {
  react: {
    "8": [
      {
        question: "Why does React batch setState updates in event handlers?",
        answer:
          "Batching merges multiple setState calls in the same event tick into one re-render for performance and predictable UI. React 18 extends batching to promises, timeouts, and native handlers via automatic batching. Mention that flushSync opts out when you need synchronous DOM reads.",
      },
    ],
    "14": [
      {
        question: "When would you choose useMemo versus React.memo?",
        answer:
          "React.memo prevents child re-renders when props are shallow-equal—good for expensive pure children. useMemo caches a computed value inside a component. useMemo does not stop child renders by itself; combine memo + stable props (useCallback) for list items.",
      },
    ],
    "18": [
      {
        question: "Explain the dependency array rules for useEffect in interviews.",
        answer:
          "Include every reactive value from the effect body (props, state, functions). Empty [] runs once on mount. Omitting the array runs every render (rare). ESLint react-hooks/exhaustive-deps catches stale closures—mention cleanup functions for subscriptions and race-safe fetch with abort flags.",
      },
    ],
  },
  git: {
    "12": [
      {
        question: "When do you rebase versus merge in a team workflow?",
        answer:
          "Merge preserves true history and is safer on shared branches (main). Rebase rewrites commits for a linear feature history before merge—never rebase commits already pushed that others use. Many teams rebase locally on feature branches, merge with --no-ff or squash-merge via PR policy.",
      },
    ],
    "13": [
      {
        question: "Walk through resolving a messy merge conflict under time pressure.",
        answer:
          "git status → open conflicted files → choose ours/theirs or manual merge → git add → run tests → commit. Communicate on the PR; use git mergetool if needed. For release branches, prefer merging main into the branch (not rebase) to avoid rewriting shared history.",
      },
    ],
  },
  nextjs: {
    "16": [
      {
        question: "How do you decide Server vs Client Component boundaries?",
        answer:
          "Default to Server Components for data fetching, secrets, and smaller JS bundles. Add 'use client' only for hooks, browser APIs, and interactivity. Push client islands down the tree; pass serializable props from server to client children.",
      },
    ],
  },
};

function extrasForConcept(trackId: string | undefined, conceptId: string): QA[] {
  if (!trackId) return [];
  return [
    ...(CURATED_EXTRAS[trackId]?.[conceptId] ?? []),
    ...(SENIOR_INTERVIEW_EXTRAS[trackId]?.[conceptId] ?? []),
  ];
}

function expandAnswer(trackId: string | undefined, concept: { theory?: { keyPoints?: string[]; why?: string } }, q: QA): QA {
  const upgraded = trackId === "java" ? JAVA_ANSWER_UPGRADES[q.question.trim()] : undefined;
  if (upgraded) return { ...q, answer: upgraded };

  if ((q.answer || "").length >= 200) return q;

  const t = concept.theory || {};
  const kps = (t.keyPoints || []).filter(Boolean);
  const tail = kps.length ? ` Interview tip: ${kps.slice(0, 3).join("; ")}.` : "";

  if ((q.answer || "").length < 120 && t.why) {
    return { ...q, answer: `${q.answer} ${t.why}${tail}`.replace(/\s+/g, " ").trim() };
  }
  if (tail) return { ...q, answer: `${q.answer}${tail}`.trim() };
  return q;
}

function followUpQuestions(concept: { title: string; theory?: { what?: string; why?: string; how?: string; keyPoints?: string[] } }): QA[] {
  const t = concept.theory || {};
  const title = concept.title;
  const kps = (t.keyPoints || []).slice(0, 4);
  const kpLine = kps.length ? ` Mention: ${kps.join("; ")}.` : "";

  return [
    {
      question: `What trade-offs and pitfalls should you discuss for ${title} in a senior interview?`,
      answer: `${t.why || "Explain when the technique helps versus when it adds complexity."} Name trade-offs (performance, complexity, operability) and one failure mode you'd guard with tests or monitoring.${kpLine}`,
    },
    {
      question: `Describe a practical scenario where ${title} mattered on a real project.`,
      answer: `Set context (team, scale, constraint), the decision using ${title}, and outcome (latency, errors, delivery). ${t.how || t.what || ""} Close with a lesson you'd teach a junior engineer.${kpLine}`,
    },
  ];
}

function dedupeQuestions(list: QA[]): QA[] {
  const seen = new Set<string>();
  return list.filter((q) => {
    const key = q.question.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Deepen answers and ensure ≥3 drill questions per concept. */
export function enrichSectionsInterview(
  sections: FullStackSection[],
  trackId?: string
): FullStackSection[] {
  return sections.map((sec) => ({
    ...sec,
    concepts: sec.concepts.map((c) => {
      const theory = c.theory;
      if (!theory.interviewQuestions?.length) return c;

      let questions = theory.interviewQuestions.map((q) => expandAnswer(trackId, c, q));

      if (questions.length < 3) {
        questions = dedupeQuestions([...questions, ...followUpQuestions(c).slice(0, 3 - questions.length)]);
      }

      const extra = extrasForConcept(trackId, c.id);
      if (extra.length) {
        questions = dedupeQuestions([...questions, ...extra]);
      }

      return { ...c, theory: { ...theory, interviewQuestions: questions } };
    }),
  }));
}