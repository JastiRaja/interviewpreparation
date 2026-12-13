/** Curated senior / staff-level drill questions by track concept id. */
export type InterviewQA = { question: string; answer: string };

export const SENIOR_INTERVIEW_EXTRAS: Record<string, Record<string, InterviewQA[]>> = {
  react: {
    "13": [
      {
        question: "How do you decide whether useMemo actually helped (not cargo-cult)?",
        answer:
          "Profile first: React DevTools Profiler + browser Performance tab. useMemo wins when the computation is measurably costly and dependencies change infrequently. If deps change every render or the work is trivial, useMemo adds comparison overhead. Mention React Compiler (future) auto-memoization reducing manual useMemo.",
      },
    ],
    "14": [
      {
        question: "Why might useCallback make performance worse?",
        answer:
          "It still runs on every render to compare deps; unstable deps (inline objects in the deps array) defeat the purpose. Over-wrapping every handler bloats code without helping non-memoized children. Senior answer: stabilize only callbacks passed to memoized children or used as effect dependencies.",
      },
    ],
    "31": [
      {
        question: "What useEffect mistakes cause stale closures in data fetching?",
        answer:
          "Missing dependencies, not aborting in-flight fetches on id change, and setting state after unmount. Pattern: dependency on resource id, AbortController in effect cleanup, ignore responses when signal.aborted. For global cache prefer React Query/SWR with deduping.",
      },
    ],
    "32": [
      {
        question: "Compare loading patterns: client fetch vs RSC vs React Query.",
        answer:
          "Client fetch is simple but ships loading waterfalls unless you lift state. RSC/streaming moves fetch to server with smaller client bundles. React Query adds cache, stale-while-revalidate, dedupe, and background refresh—best for interactive dashboards. Pick based on SEO, TTFB, and cache invalidation needs.",
      },
    ],
    "35": [
      {
        question: "How do you implement polling without leaking timers or racing updates?",
        answer:
          "Store interval id, clear in cleanup, pause when document hidden (Page Visibility API), backoff on errors, and version responses (request seq) so slow responses cannot overwrite newer data. Consider SSE/WebSockets when interval < few seconds at scale.",
      },
    ],
    "36": [
      {
        question: "When should you avoid React.memo?",
        answer:
          "When props change most renders anyway, children are cheap, or you pass unstable object/function props without useCallback/useMemo—memo compares every time and still re-renders. Also avoid on leaf components until Profiler proves parent-driven wasted renders.",
      },
      {
        question: "Explain custom memo comparators and their risks.",
        answer:
          "Custom compare can skip renders when shallow compare fails but semantic equality holds (e.g. deep equal small objects)—trade CPU on compare vs render. Risk: missing a prop that affects output causes UI bugs. Document invariants and add tests for memoized components.",
      },
    ],
    "37": [
      {
        question: "How do you structure route-level vs component-level code splitting?",
        answer:
          "Route-level dynamic import gives the biggest bundle wins with clear loading boundaries. Component-level splits for heavy modals/charts. Prefetch on hover/focus for likely navigation. Watch for waterfall—parallelize with Suspense boundaries or combine critical path chunks.",
      },
    ],
    "38": [
      {
        question: "What UX and metrics matter for lazy-loaded routes?",
        answer:
          "Measure LCP/INP on slow 3G; show meaningful skeletons, not spinners alone. Preload next route after idle (requestIdleCallback). Error boundaries around lazy chunks for failed CDN loads. SSR/hydration: lazy + Suspense on server needs framework support (Next.js dynamic).",
      },
    ],
    "39": [
      {
        question: "Suspense for data vs Suspense for code—what is different in interviews?",
        answer:
          "Code splitting Suspense shows fallback while JS loads. Data Suspense (React 19 / frameworks) throws a promise from a cache/loader and resumes when resolved—enables streaming HTML. Know your framework: Next.js loading.js vs React experimental data libraries.",
      },
    ],
    "40": [
      {
        question: "Explain reconciliation, keys, and why index keys hurt lists.",
        answer:
          "React diffs virtual trees; keys identify stable identity across moves. Index keys cause wrong state reuse when items reorder/filter (inputs, animations). Prefer stable business ids. Mention Fiber incremental rendering and priority lanes at a high level for senior loops.",
      },
    ],
    "41": [
      {
        question: "Walk through reconciliation when a list reorders—why do keys matter?",
        answer:
          "React compares element type + key across renders; stable keys preserve component state and minimize DOM mutations. Reordering with index keys mis-associates state. Mention sibling reconciliation vs tree depth-first and that keys must be unique among siblings, not globally.",
      },
      {
        question: "How would you investigate unnecessary re-renders before optimizing with memo?",
        answer:
          "Profiler first: parent context/value changes, inline object props, or state too high in tree. Split context, virtualize lists, startTransition for low-priority updates. Memo last after proving wasted renders—not by default.",
      },
    ],
  },
  nodejs: {
    "66": [
      {
        question: "Cluster vs single process + horizontal pod autoscaling—how do you choose?",
        answer:
          "Cluster/PM2 uses all cores on one VM; K8s HPA runs multiple pods behind a load balancer—prefer HPA for true HA and rolling deploys. cluster module helps bare-metal/single VM. Shared in-memory state breaks across workers—use Redis/DB for sessions.",
      },
      {
        question: "What happens to WebSockets and sticky sessions with Node clustering?",
        answer:
          "Default round-robin breaks WS unless sticky sessions (ip_hash) or a shared pub/sub adapter (Socket.io Redis adapter). Workers do not share memory; connection state must be externalized. Mention graceful shutdown draining connections before fork restart.",
      },
    ],
    "67": [
      {
        question: "Worker threads vs cluster for CPU-heavy work?",
        answer:
          "Worker threads: shared process, lower overhead, transferable ArrayBuffers, good for CPU-bound chunks on one machine. Cluster: separate processes, isolate crashes, utilize all cores for HTTP accept loop. Never block the main thread with sync bcrypt on hot path—offload to worker pool.",
      },
    ],
    "68": [
      {
        question: "Design load balancing for Node APIs at 20k RPS—what do you mention?",
        answer:
          "L7 LB health checks, least-conn vs round-robin, circuit breakers, rate limits at edge, autoscaling on CPU/latency, idempotent retries with jitter. Separate read replicas, cache layer, and connection pool sizing per instance to avoid DB stampede.",
      },
    ],
    "69": [
      {
        question: "How do you prevent cache stampede and thundering herd on Redis?",
        answer:
          "TTL jitter, single-flight (mutex per key), probabilistic early expiration, staging layers. On miss, only one worker rebuilds; others serve stale briefly if acceptable. Monitor hit rate, memory eviction, and hot keys.",
      },
    ],
    "71": [
      {
        question: "Name three real Node memory leak sources you have seen.",
        answer:
          "Global arrays/maps growing with request ids, forgotten setInterval, event listeners on process/emitter without removeListener, closures retaining large request buffers, and native addon leaks. Use heap snapshots, --inspect, clinic.js, and alert on RSS growth over time.",
      },
    ],
    "72": [
      {
        question: "Node event loop lag—how do you detect and fix it?",
        answer:
          "Monitor event loop delay (perf_hooks.monitorEventLoopDelay), block happens from sync crypto, JSON.parse of huge payloads, or CPU work on main thread. Fix: streaming, workers, smaller chunks, tune UV thread pool for fs, and set realistic timeouts on upstreams.",
      },
    ],
    "74": [
      {
        question: "What PM2 features matter in production beyond cluster mode?",
        answer:
          "Zero-downtime reload, max memory restart, log aggregation, startup scripts (pm2 startup), graceful shutdown hooks, and env per ecosystem file. Compare with systemd + container orchestrator where PM2 is optional inside the image.",
      },
    ],
  },
  java: {
    "47": [
      {
        question: "Constructor vs field vs setter injection—which does Spring recommend and why?",
        answer:
          "Constructor injection is preferred: immutable dependencies, required collaborators obvious, easier unit tests without Spring context, avoids circular dependency footguns. @Autowired on constructor optional for single constructor. Field injection is discouraged for testability and hiding dependencies.",
      },
      {
        question: "How do Spring bean scopes matter in web interviews?",
        answer:
          "Singleton (default) one per context; prototype new each injection; request/session/web scopes need a web context. Prototype injected into singleton gets one instance stuck—use ObjectFactory or request scope proxy. Thread safety for singleton services with mutable state.",
      },
    ],
    "48": [
      {
        question: "What problems does Spring Boot auto-configuration solve in large orgs?",
        answer:
          "Aligns dependency versions (BOM), sensible defaults (Jackson, Tomcat, logging), conditional beans reducing XML. Trade-off: magic until you read conditions and exclude auto-config. Mention spring-boot-starter-parent vs Gradle BOM import.",
      },
    ],
    "49": [
      {
        question: "How does @ConditionalOn* work in an interview whiteboard?",
        answer:
          "Auto-config classes register beans only when classpath/properties match (@ConditionalOnClass, OnProperty, OnMissingBean). Debugging: --debug or ConditionEvaluationReport, exclude via @SpringBootApplication(exclude). Custom starters ship META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports.",
      },
    ],
    "50": [
      {
        question: "Component scan pitfalls that cause duplicate beans or missing controllers?",
        answer:
          "Scanning too broad picks up test configs in prod; @SpringBootApplication scan starts at main package—controllers outside package are invisible. @ComponentScan filters, @Profile, and @Conditional restrict beans. Fat JAR layering: main in root package com.company.app.",
      },
    ],
    "51": [
      {
        question: "Design a REST error response contract for Spring Boot.",
        answer:
          "@ControllerAdvice + @ExceptionHandler returning Problem Details (RFC 7807) or consistent JSON {code, message, fieldErrors}. Validation: @Valid on @RequestBody, MethodArgumentNotValidException → 400. Do not leak stack traces; map DataIntegrityViolation to 409.",
      },
    ],
    "52": [
      {
        question: "12-factor config with Spring profiles in Kubernetes?",
        answer:
          "Externalize via env vars (SPRING_APPLICATION_JSON or relaxed binding SPRING_DATASOURCE_URL). Profiles per env; secrets from K8s secrets/Vault—not in image. @ConfigurationProperties type-safe binding with validation. Feature flags separate from profiles when possible.",
      },
    ],
    "53": [
      {
        question: "Explain the JPA N+1 problem and fixes interviewers want.",
        answer:
          "Lazy @OneToMany loads N additional queries when iterating. Fix: JOIN FETCH in JPQL, @EntityGraph, batch size (@BatchSize), or DTO projections. Trade-offs: fetch join cartesian product vs multiple batched queries. Mention open-session-in-view anti-pattern in MVC.",
      },
      {
        question: "When would you choose JDBC/MyBatis over JPA?",
        answer:
          "Heavy reporting, bulk ETL, complex SQL tuning, or when ORM mapping fights legacy schema. JPA wins for domain-centric CRUD and cache second-level. Hybrid: JPA for writes, read models via projections/materialized views.",
      },
    ],
    "54": [
      {
        question: "Saga vs 2PC for distributed transactions in microservices?",
        answer:
          "2PC is rare across services (blocking, fragile). Prefer saga: choreographed events or orchestrated steps with compensating transactions. Idempotent consumers, outbox pattern for reliable publish, and clear failure states. Mention circuit breaker (Resilience4j) not as transaction replacement.",
      },
    ],
    "55": [
      {
        question: "How do you rotate JWT signing keys without logging everyone out abruptly?",
        answer:
          "Support multiple valid keys (kid header), accept tokens signed with current or previous key during overlap window, issue new tokens with new kid only. Document client refresh flow; shorten access token TTL and use refresh tokens for smoother rotation.",
      },
    ],
    "56": [
      {
        question: "When would you break Liskov Substitution in practice (anti-pattern)?",
        answer:
          "Subclass overrides method to throw UnsupportedOperationException or change preconditions—callers expecting parent behavior break. Prefer composition over inheritance when behavior diverges; use interfaces for varying strategies.",
      },
    ],
  },
  typescript: {
    "40": [
      {
        question: "Explain `infer` inside conditional types with a practical example.",
        answer:
          "`type Return<T> = T extends (...args: any[]) => infer R ? R : never` extracts return type. infer declares a type variable only in the true branch. Also used for unwrap Promise, tuple element types, and parameters. Cannot infer in arbitrary positions—only extends clauses.",
      },
    ],
  },
  nextjs: {
    "21": [
      {
        question: "Streaming HTML: what breaks SEO or analytics if done wrong?",
        answer:
          "Delayed shell without metadata in head—use streaming metadata APIs. Analytics firing before hydration—use server-inserted script or after interactive. Error boundaries per segment so one slow widget does not blank the page.",
      },
    ],
  },
};