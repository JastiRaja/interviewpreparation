/**
 * Deepens interview answers and adds scenario/trade-off follow-ups so drill mode has 3+ questions per concept.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const tracks = ["react", "typescript", "nodejs", "git", "nextjs", "tailwind", "java"];

/** @type {Record<string, Record<string, string>>} */
const answerUpgrades = {
  java: {
    "What does && short-circuit?": `Logical AND (&&) evaluates left-to-right and stops as soon as the result is determined: if the left operand is false, the right operand is not evaluated. This prevents null-pointer calls (user != null && user.isActive()), avoids division by zero, and skips expensive checks when prerequisites fail. In interviews, mention that || short-circuits the opposite way—true skips the right side.`,
    "Class vs object?": `A class is the blueprint (fields, methods, constructors, invariants); an object is a runtime instance allocated on the heap with its own field values. One class can produce many objects. Interviewers often follow up with static vs instance members, constructors initializing invariants, and how equals/hashCode relate to identity (==) versus value equality.`,
    "Is Java pass-by-reference?": `Java is always pass-by-value. For primitives you copy the number/boolean; for objects you copy the reference value (a pointer), not the object itself. Reassigning a parameter inside a method does not change the caller's variable, but mutating the object's fields through that reference is visible to the caller. Contrast with languages that have true pass-by-reference.`,
    "If equals is true, what about hashCode?": `If two objects are equal according to equals(), they must have the same hashCode() so hash-based collections (HashMap, HashSet) behave correctly. The converse is not required: unequal objects may collide (hash bucket chaining handles this). Violating the contract causes "lost" entries in maps/sets—classic interview trap.`,
    "finally when return in try?": `finally always runs before control actually returns from the method—even when try has return. If finally also returns or throws, it overrides/supersedes the try return value. This is why returning from finally is discouraged; it hides exceptions and confuses control flow.`,
    "HashSet contains complexity?": `HashSet contains is average O(1) because it hashes the element, jumps to a bucket, then compares equals in that bucket. Worst case O(n) if hash function degrades (many collisions) or poor hashCode on keys. Mention load factor, resizing, and why immutable keys with stable hashCode matter.`,
    "Why private fields?": `Private fields enforce encapsulation: external code cannot bypass your invariants (negative balance, invalid state). You expose intentional APIs (getters, domain methods) so internal representation can change without breaking callers. In interviews tie this to maintainability, thread-safety boundaries, and beans versus rich domain models.`,
    "Can static methods be overridden?": `Static methods are not overridden—they are hidden (resolved at compile time based on reference type). Instance methods use dynamic dispatch (virtual). Interview follow-up: why static factory methods exist, and when polymorphism requires instance methods/interfaces.`,
    "Remove in a for-each loop?": `Enhanced for-each uses an internal iterator; calling Collection.remove() during iteration causes ConcurrentModificationException. Use Iterator.remove(), removeIf, or build a new collection. In streams, prefer filter to a new list rather than mutating while iterating.`,
    "Predicate vs Function?": `java.util.function.Predicate<T> tests a condition and returns boolean (filter/find). Function<T,R> maps T to R (map). Both are functional interfaces for lambdas. Mention method references, composition (and/or), and how they align with Stream API stages.`,
    "What is a functional interface?": `A functional interface has exactly one abstract method (SAM), enabling lambda expressions and method references. @FunctionalInterface is optional but documents intent; the compiler rejects extra abstract methods. Common examples: Runnable, Callable, Comparator, Predicate, Supplier.`,
    "Why connection pooling?": `Opening a DB connection is expensive (TCP + TLS + auth). A pool reuses warm connections, caps concurrency to protect the database, and provides timeouts/health checks. Interviewers want metrics (pool size, wait time) and failure modes (pool exhaustion under traffic spikes).`,
    "Why avoid scriptlets?": `JSP scriptlets mix Java logic with presentation—hard to test, reuse, and secure (XSS risk). Modern apps use servlets/controllers for logic and JSP/EL for view, or replace JSP entirely with template engines/SPA. Mention MVC separation and front-controller pattern.`,
    "When buffering?": `Use buffered readers/writers when doing many small read/write syscalls—buffering batches I/O for throughput. Files.newBufferedReader/Writer and BufferedInputStream are typical. Trade-off: memory footprint and flush semantics; always use try-with-resources.`,
    "Idempotent HTTP methods?": `GET, HEAD, PUT, DELETE are idempotent (repeating the request does not change server state beyond the first successful application). POST is not idempotent (creates new resources/side effects). Important for retries, webhooks, and designing safe client libraries.`,
  },
};

function expandAnswer(concept, q) {
  const upgraded = answerUpgrades.java?.[q.question.trim()];
  if (upgraded) return { ...q, answer: upgraded };

  if ((q.answer || "").length >= 200) return q;

  const t = concept.theory || {};
  const kps = (t.keyPoints || []).filter(Boolean);
  const tail = kps.length
    ? ` Interview tip: anchor your answer with ${kps.slice(0, 3).join("; ")}.`
    : "";

  if ((q.answer || "").length < 120 && t.why) {
    return { ...q, answer: `${q.answer} ${t.why}${tail}`.replace(/\s+/g, " ").trim() };
  }
  if (tail) {
    return { ...q, answer: `${q.answer}${tail}`.trim() };
  }
  return q;
}

function followUpQuestions(concept) {
  const t = concept.theory || {};
  const title = concept.title;
  const kps = (t.keyPoints || []).slice(0, 4);
  const kpLine = kps.length ? ` Touch on: ${kps.join("; ")}.` : "";

  return [
    {
      question: `What trade-offs and pitfalls should you mention for ${title} in a senior interview?`,
      answer: `${t.why || "Explain when the technique helps versus when it adds complexity."} State explicit trade-offs (performance, complexity, operability) and name a failure mode you have seen or would guard against with tests and monitoring.${kpLine}`,
    },
    {
      question: `Describe a practical scenario where ${title} mattered on a real project.`,
      answer: `Briefly set context (team, scale, constraint), the decision you made using ${title}, and the measurable outcome (latency, error rate, ship time). ${t.how || t.what || ""} Close with what you would do differently or how you'd teach this to a junior engineer.${kpLine}`,
    },
  ];
}

function dedupeQuestions(list) {
  const seen = new Set();
  return list.filter((q) => {
    const key = q.question.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

let totalAdded = 0;
let totalExpanded = 0;

for (const track of tracks) {
  const rel = `src/data/fullstackTracks/${track}/sections.json`;
  const filePath = path.join(root, rel);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  for (const sec of data) {
    for (const c of sec.concepts) {
      const theory = c.theory;
      if (!theory?.interviewQuestions) continue;

      theory.interviewQuestions = theory.interviewQuestions.map((q) => {
        const next = expandAnswer(c, q);
        if (next.answer !== q.answer) totalExpanded++;
        return next;
      });

      const before = theory.interviewQuestions.length;
      if (before < 3) {
        const extras = followUpQuestions(c);
        theory.interviewQuestions = dedupeQuestions([
          ...theory.interviewQuestions,
          ...extras.slice(0, 3 - before),
        ]);
        totalAdded += theory.interviewQuestions.length - before;
      }
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n");
  console.log(`Enriched ${track}`);
}

console.log(`\nExpanded ~${totalExpanded} answers; added ${totalAdded} follow-up questions.`);