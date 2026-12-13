/**
 * Checks whether canonical ~2YOE interview questions appear in app Q&A (fuzzy match).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/** Questions an interviewer typically asks a ~2 YOE Java full-stack candidate */
const INTERVIEWER_BANK = [
  { id: "java-oop-equals", topic: "Java", question: "difference between == and equals for strings and objects" },
  { id: "java-pass-by", topic: "Java", question: "pass by value or reference in Java" },
  { id: "java-hashcode", topic: "Java", question: "equals and hashCode contract" },
  { id: "java-arraylist-linkedlist", topic: "Java", question: "ArrayList vs LinkedList when to use" },
  { id: "java-hashmap", topic: "Java", question: "how HashMap works internally" },
  { id: "java-concurrentmod", topic: "Java", question: "ConcurrentModificationException for-each remove" },
  { id: "java-solid", topic: "Java", question: "SOLID principles example" },
  { id: "spring-boot-vs", topic: "Spring", question: "Spring Boot vs Spring Framework" },
  { id: "spring-di", topic: "Spring", question: "dependency injection constructor injection" },
  { id: "spring-rest", topic: "Spring", question: "RestController vs Controller" },
  { id: "spring-jpa-n1", topic: "Spring/JPA", question: "N+1 problem JPA Hibernate" },
  { id: "spring-transactional", topic: "Spring", question: "Transactional annotation how it works" },
  { id: "spring-jpa-n1-explicit", topic: "Spring/JPA", question: "JPA N+1 problem and how do you fix" },
  { id: "spring-security-jwt", topic: "Security", question: "JWT authentication Spring Security flow" },
  { id: "spring-rbac", topic: "Security", question: "role based access PreAuthorize" },
  { id: "sql-acid-explain", topic: "SQL", question: "explain ACID and why it matters" },
  { id: "docker-image-container", topic: "Docker", question: "difference between docker image and container" },
  { id: "http-restful", topic: "HTTP", question: "what makes an HTTP API RESTful" },
  { id: "gitlab-ci", topic: "DevOps", question: "GitLab CI CD pipeline stages Spring Boot" },
  { id: "mongo-vs-sql", topic: "NoSQL", question: "when choose MongoDB over PostgreSQL" },
  { id: "react-usestate", topic: "React", question: "useState hook how it works" },
  { id: "react-useeffect", topic: "React", question: "useEffect cleanup dependency array" },
  { id: "react-keys", topic: "React", question: "keys in lists why important" },
  { id: "react-memo", topic: "React", question: "React.memo when to use" },
  { id: "ts-any-vs-unknown", topic: "TypeScript", question: "any vs unknown" },
  { id: "ts-interface-type", topic: "TypeScript", question: "interface vs type" },
  { id: "sql-join", topic: "SQL", question: "inner join left join difference" },
  { id: "sql-index", topic: "SQL", question: "database index when to add" },
  { id: "sql-transaction", topic: "SQL", question: "ACID transactions" },
  { id: "git-merge-rebase", topic: "Git", question: "merge vs rebase" },
  { id: "git-conflict", topic: "Git", question: "resolve merge conflict" },
  { id: "docker-image-container", topic: "Docker", question: "difference image and container" },
  { id: "http-status", topic: "HTTP", question: "401 vs 403" },
  { id: "http-rest", topic: "HTTP", question: "RESTful API principles" },
  { id: "cors", topic: "HTTP", question: "what is CORS" },
  { id: "node-event-loop", topic: "Node", question: "event loop non-blocking" },
  { id: "express-middleware", topic: "Node", question: "Express middleware" },
  { id: "mongo-vs-sql", topic: "NoSQL", question: "when use MongoDB vs relational" },
  { id: "microservices-monolith", topic: "Architecture", question: "monolith vs microservices tradeoff" },
  { id: "behavioral-star", topic: "Behavioral", question: "STAR method" },
  { id: "behavioral-conflict", topic: "Behavioral", question: "technical disagreement teammate" },
  { id: "debug-api", topic: "Practical", question: "debug API bug frontend backend" },
];

function tokenize(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function scoreMatch(canonical, corpusText) {
  const cTok = new Set(tokenize(canonical));
  const tTok = tokenize(corpusText);
  if (!cTok.size) return 0;
  let hit = 0;
  for (const w of cTok) {
    if (tTok.includes(w)) hit++;
  }
  return hit / cTok.size;
}

function walkQuestions(obj, out) {
  if (Array.isArray(obj)) {
    obj.forEach((x) => walkQuestions(x, out));
    return;
  }
  if (!obj || typeof obj !== "object") return;
  if (obj.question && obj.answer) {
    out.push({ question: obj.question, answer: obj.answer });
  }
  for (const v of Object.values(obj)) walkQuestions(v, out);
}

const corpus = [];

// JSON tracks
const jsonDir = path.join(root, "src/data/fullstackTracks");
for (const name of fs.readdirSync(jsonDir, { withFileTypes: true })) {
  if (!name.isDirectory()) continue;
  const p = path.join(jsonDir, name.name, "sections.json");
  if (fs.existsSync(p)) {
    walkQuestions(JSON.parse(fs.readFileSync(p, "utf8")), corpus);
  }
}

// TS tracks (rough extract question strings from interviewQuestions blocks)
const tsDir = path.join(root, "src/data/fullstackTracks");
for (const file of fs.readdirSync(tsDir)) {
  if (!file.endsWith(".ts") || file === "index.ts") continue;
  const src = fs.readFileSync(path.join(tsDir, file), "utf8");
  const re = /question:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(src))) {
    corpus.push({ question: m[1], answer: "" });
  }
  const re2 = /question:\s*`([^`]+)`/g;
  while ((m = re2.exec(src))) {
    corpus.push({ question: m[1], answer: "" });
  }
}

const THRESHOLD = 0.45;
const results = [];

for (const item of INTERVIEWER_BANK) {
  let best = { score: 0, question: "" };
  const needle = item.question;
  for (const qa of corpus) {
    const s = Math.max(scoreMatch(needle, qa.question), scoreMatch(needle, qa.answer));
    if (s > best.score) best = { score: s, question: qa.question };
  }
  const status = best.score >= THRESHOLD ? "FOUND" : best.score >= 0.3 ? "PARTIAL" : "MISSING";
  results.push({ ...item, status, score: best.score.toFixed(2), matched: best.question.slice(0, 90) });
}

const found = results.filter((r) => r.status === "FOUND").length;
const partial = results.filter((r) => r.status === "PARTIAL").length;
const missing = results.filter((r) => r.status === "MISSING").length;

console.log(`~2 YOE bank: ${INTERVIEWER_BANK.length} canonical questions`);
console.log(`Coverage (fuzzy): FOUND ${found} | PARTIAL ${partial} | MISSING ${missing}\n`);

for (const r of results) {
  const mark = r.status === "FOUND" ? "✓" : r.status === "PARTIAL" ? "~" : "✗";
  console.log(`${mark} [${r.topic}] ${r.id}`);
  console.log(`   Ask: ${r.question}`);
  if (r.matched) console.log(`   Match (${r.score}): ${r.matched}${r.matched.length >= 90 ? "…" : ""}`);
  console.log("");
}