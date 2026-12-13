/** @type {import('../makeConcept.ts').InterviewReadyEntry[]} */
export const PART7_EXTRAS = [
  {
    num: 130,
    title: "What is SOLID?",
    summary: "Five OO design principles for maintainable systems.",
    answer:
      "S: Single Responsibility — one reason to change. O: Open/Closed — extend without modifying core. L: Liskov Substitution — subtypes honor contracts. I: Interface Segregation — small interfaces. D: Dependency Inversion — depend on abstractions. Tie to Spring DI and testable services.",
    keyPoints: ["SRP OCP LSP ISP DIP", "Practical in Spring layers"],
    priority: "🔥",
  },
  {
    num: 131,
    title: "What is microservices architecture?",
    summary: "Independently deployable services with own data and APIs; trade distributed complexity.",
    answer:
      "Microservices split system into small services around business capabilities, deployed independently, often with separate databases. Pros: scaling teams/services, isolation. Cons: network latency, observability, distributed transactions — mention when monolith is still correct at 2 YOE scale.",
    keyPoints: ["Bounded context", "Independent deploy", "Operational cost"],
  },
  {
    num: 132,
    title: "What is Docker?",
    summary: "Packages app + dependencies into images run as isolated containers.",
    answer:
      "Docker containers share host kernel but isolate process/filesystem/network. Images are immutable layers; Dockerfile defines build. Compose orchestrates multi-container dev/prod-like stacks.",
    keyPoints: ["Image vs container", "Dockerfile", "Compose"],
  },
  {
    num: 133,
    title: "What is CI/CD?",
    summary: "Automated build, test, and deploy pipeline on every change.",
    answer:
      "CI runs build + tests on pull requests. CD deploys artifacts to environments after gates (tests, security scan). GitLab CI/GitHub Actions run pipelines defined in YAML; Docker images to registry then deploy.",
    keyPoints: ["Pipeline stages", "Automated tests", "Deploy gates"],
  },
  {
    num: 134,
    title: "Git rebase vs merge?",
    summary: "Merge preserves history with merge commit; rebase replays commits for linear history.",
    answer:
      "merge creates merge commit combining branches — safe for shared branches. rebase moves commits atop new base — cleaner log; use on feature branches before merge; never rebase public shared history without coordination. force-with-lease if pushing rebased branch.",
    keyPoints: ["Linear vs merge commit", "force-with-lease", "Team policy"],
  },
  {
    num: 135,
    title: "What is CORS?",
    summary: "Browser enforces cross-origin rules; server sends Access-Control-* headers.",
    answer:
      "Cross-Origin Resource Sharing controls whether browser JavaScript on origin A can call API on origin B. Server must respond with appropriate Access-Control-Allow-Origin (not * with credentials), methods, headers. Preflight OPTIONS for non-simple requests. Spring: @CrossOrigin or WebMvcConfigurer.",
    keyPoints: ["Preflight", "Allow-Origin", "Credentials mode"],
  },
  {
    num: 136,
    title: "What is pagination?",
    summary: "Split large result sets into pages via page/size or cursor.",
    answer:
      "Offset pagination: ?page=0&size=20 with Spring Pageable. Cursor/keyset pagination for stable large feeds. Return total elements or next cursor in response metadata.",
    keyPoints: ["Pageable", "Cursor for scale", "Avoid huge payloads"],
  },
  {
    num: 137,
    title: "What is caching?",
    summary: "Store expensive read results to serve faster on repeat access.",
    answer:
      "Application cache (Caffeine), distributed cache (Redis), HTTP cache headers. Define TTL, invalidation on writes, cache-aside pattern. Watch stale data and thundering herd.",
    keyPoints: ["TTL", "Invalidation", "Redis / in-memory"],
  },
  {
    num: 138,
    title: "What is Redis?",
    summary: "In-memory data store used for cache, sessions, rate limits, pub/sub.",
    answer:
      "Redis stores key-value structures in memory with optional persistence. Common uses: session store, caching query results, distributed locks (carefully), rate limiting. Not a replacement for primary RDBMS for authoritative financial data.",
    keyPoints: ["In-memory speed", "TTL keys", "Use cases"],
  },
  {
    num: 139,
    title: "What is connection pooling?",
    summary: "Reuse open DB connections instead of creating per request.",
    answer:
      "Opening DB connections is costly. Pool (HikariCP in Spring Boot) maintains warm connections with max size and timeouts. Monitor pool exhaustion (threads waiting for connection).",
    keyPoints: ["HikariCP", "Pool size tuning", "Leak detection"],
  },
  {
    num: 140,
    title: "What is optimistic locking?",
    summary: "@Version column detects concurrent updates; one wins, other retries or fails.",
    answer:
      "Entity has @Version field incremented on update. UPDATE includes WHERE version = old; if 0 rows updated, another transaction won — throw OptimisticLockException and retry or return 409 Conflict to client.",
    keyPoints: ["@Version", "Conflict handling", "Better than global lock"],
  },
  {
    num: 141,
    title: "What is a database deadlock?",
    summary: "Two transactions wait on each other's locks — DB picks victim and rolls back one.",
    answer:
      "Deadlock: Tx A locks row1 waits row2; Tx B locks row2 waits row1. DB detects cycle and aborts one transaction. Prevent by consistent lock ordering, shorter transactions, proper indexes to reduce lock time.",
    keyPoints: ["Lock ordering", "Short transactions", "Retry on victim"],
  },
];