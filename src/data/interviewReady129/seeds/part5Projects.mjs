/** @type {import('../makeConcept.ts').InterviewReadyEntry[]} */
export const PART5_PROJECTS = [
  {
    num: 83,
    title: "Explain the complete architecture of your HRMS (ZenyraHR).",
    summary: "React frontend, Spring Boot REST API, PostgreSQL, JWT/RBAC, multi-tenant, OpenAPI, Playwright E2E.",
    answer:
      "Enterprise HRMS: React SPA talks to Spring Boot REST APIs; PostgreSQL stores data. Spring Security handles JWT authentication and RBAC. JPA/Hibernate persists entities. Multi-tenant isolation at API/query layer. OpenAPI documents APIs; Playwright automates critical E2E flows. Adjust details to match what you actually built.",
    keyPoints: ["Layered backend", "JWT + RBAC", "Tenant isolation", "E2E tests"],
    priority: "🔥",
  },
  {
    num: 84,
    title: "What is multi-tenancy?",
    summary: "One app instance serves many orgs with isolated data per tenant.",
    answer:
      "Multi-tenancy serves multiple organizations from shared infrastructure while keeping data isolated. Approaches: shared DB + tenant_id column, schema-per-tenant, or database-per-tenant — trade cost vs isolation strength.",
    keyPoints: ["tenant_id column", "Schema per tenant", "Isolation guarantees"],
    priority: "🔥",
  },
  {
    num: 85,
    title: "How did you isolate data between organizations?",
    summary: "Trusted server-side tenant from auth membership; never trust client tenant id alone.",
    answer:
      "Resolve tenant from authenticated user membership on the server. Set tenant context per request and apply to every query (WHERE tenant_id = ? or row-level security). Never authorize using a tenant id sent only from the browser.",
    keyPoints: ["Server-side tenant", "Every query scoped", "No client trust"],
    priority: "🔥",
  },
  {
    num: 86,
    title: "How do you ensure one org cannot access another org's records?",
    summary: "AuthN + tenant filter + resource ownership check + tests for cross-tenant access.",
    answer:
      "Authenticate user; resolve tenant; filter all reads/writes by tenant; validate requested resource belongs to tenant; enforce RBAC; add integration tests attempting cross-tenant IDs (expect 404/403). Employee id alone must not grant access.",
    keyPoints: ["404 vs leak", "Integration tests", "RBAC + tenant"],
    priority: "🔥",
  },
  {
    num: 87,
    title: "How did you implement RBAC in the HRMS?",
    summary: "Roles mapped to permissions; enforced in Spring Security on APIs, not only UI menus.",
    answer:
      "Define roles (ADMIN, HR, EMPLOYEE) and permissions for actions. Assign roles to users. Enforce with SecurityFilterChain matchers and @PreAuthorize on controllers/services. Frontend hides unauthorized UX but backend is source of truth.",
    keyPoints: ["Role permissions", "@PreAuthorize", "Backend enforcement"],
    priority: "🔥",
  },
  {
    num: 88,
    title: "How do you handle JWT authentication in the HRMS?",
    summary: "Login issues JWT; filter validates Bearer token; SecurityContext drives authorization.",
    answer:
      "Login endpoint authenticates credentials, returns signed access token (and refresh if implemented). Client sends Authorization: Bearer on API calls. JwtAuthFilter validates token and populates SecurityContext; authorization rules gate endpoints.",
    keyPoints: ["Login → JWT", "Bearer filter", "Short-lived access"],
    priority: "🔥",
  },
  {
    num: 89,
    title: "What happens when a JWT expires?",
    summary: "API returns 401; client refreshes with refresh token or redirects to login.",
    answer:
      "Expired access token → 401 from API. If refresh token flow exists, exchange refresh for new access; otherwise force re-login. Handle 401 globally in Axios/fetch interceptors without infinite retry loops.",
    keyPoints: ["401 handling", "Refresh flow", "Re-auth"],
  },
  {
    num: 90,
    title: "How did you document APIs using OpenAPI?",
    summary: "OpenAPI/Swagger describes endpoints and schemas; Swagger UI for interactive testing.",
    answer:
      "Springdoc/OpenAPI generates spec from controllers and DTOs. Documents paths, parameters, request/response schemas, and status codes. Swagger UI lets QA and frontend test APIs without Postman-only workflows.",
    keyPoints: ["springdoc", "Contract clarity", "Swagger UI"],
  },
  {
    num: 91,
    title: "What is Playwright?",
    summary: "Browser automation framework for reliable E2E tests across Chromium/Firefox/WebKit.",
    answer:
      "Playwright drives real browsers to test user flows: login, create employee, RBAC routes, form validation. Faster and more stable than brittle Selenium scripts when using auto-waiting and trace viewer for failures.",
    keyPoints: ["E2E automation", "Auto-wait", "CI integration"],
  },
  {
    num: 92,
    title: "Difference between unit, integration and E2E testing.",
    summary: "Unit: isolated logic; integration: components together; E2E: full user journey in browser.",
    answer:
      "Unit tests (JUnit/Mockito) verify methods in isolation. Integration tests (@SpringBootTest) hit API + DB with test containers or H2. E2E (Playwright) validates complete workflows in browser. Pyramid: many unit, fewer integration, selective E2E.",
    keyPoints: ["Test pyramid", "SpringBootTest", "Playwright scope"],
  },
  {
    num: 93,
    title: "How did you configure Docker Compose for the HRMS?",
    summary: "Multi-service compose: backend, frontend optional, database with env and depends_on.",
    answer:
      "docker-compose.yml defines backend service (build/spring image), PostgreSQL with volumes/env, networks linking services. Backend gets JDBC URL pointing to db hostname. Use secrets/env files in real deployments — not hardcoded passwords.",
    keyPoints: ["services + depends_on", "DB volume", "Env config"],
  },
  {
    num: 94,
    title: "How would you handle 10,000 employees across multiple organizations?",
    summary: "Pagination, indexes, tenant filters, async jobs for bulk work, monitoring.",
    answer:
      "Never return all rows — paginate and filter APIs. Index tenant_id + common filters. Keep tenant predicate on every query. Background jobs for imports/payroll. Cache reference data where safe. Monitor p95 latency and DB slow queries.",
    keyPoints: ["Pagination", "Indexes", "Async bulk jobs"],
  },
  {
    num: 95,
    title: "Explain double-entry accounting (Cyan Gold).",
    summary: "Every transaction has balanced debits and credits across accounts.",
    answer:
      "Double-entry records each business event in at least two ledger lines so total debits equal total credits. Example: customer deposit debits cash and credits customer liability — keeps books balanced.",
    keyPoints: ["Debits = credits", "Ledger lines", "Auditability"],
    priority: "🔥",
  },
  {
    num: 96,
    title: "What are debit and credit?",
    summary: "Two sides of an entry; effect depends on account type (asset, liability, revenue, etc.).",
    answer:
      "Debit and credit are directions on accounts. Assets/expenses increase with debits; liabilities/equity/revenue increase with credits (standard accounting). Implementation maps account types to posting rules.",
    keyPoints: ["Account types", "Normal balance", "Balanced entries"],
  },
  {
    num: 97,
    title: "How do you maintain accounting consistency?",
    summary: "@Transactional posting; validate balanced entries before commit; immutable posted records.",
    answer:
      "Validate debits equal credits in service layer; persist all lines in one DB transaction; reject partial posts. After posting, use reversal/adjustment entries instead of silent edits; audit who posted what.",
    keyPoints: ["Transactional post", "Balanced validation", "Immutability"],
  },
  {
    num: 98,
    title: "How do you calculate daily compound interest?",
    summary: "A = P(1 + r/n)^(nt) with n=365 when using daily compounding convention.",
    answer:
      "Use compound formula with agreed day-count convention (n=365 or actual/360 per product rules). In code use BigDecimal with explicit rounding mode and scale — never double for money. Document business rules for holidays and accrual.",
    keyPoints: ["BigDecimal", "Rounding mode", "Business conventions"],
  },
  {
    num: 99,
    title: "How do you prevent duplicate financial transactions?",
    summary: "Idempotency keys, unique constraints, transactional checks.",
    answer:
      "Client sends idempotency key; server stores processed keys or uses unique business reference. Check before insert in same transaction. Handle duplicate requests safely returning original result (HTTP 200/409 policy).",
    keyPoints: ["Idempotency-Key", "Unique constraint", "Safe retries"],
  },
  {
    num: 100,
    title: "How would you maintain an audit trail?",
    summary: "Append-only audit log: who, what, when, before/after for sensitive changes.",
    answer:
      "Record actor, action, timestamp, entity id, old/new snapshots or diffs. Protect audit table from updates/deletes. Financial corrections via reversing entries linked to original transaction id.",
    keyPoints: ["Append-only", "Actor + timestamp", "Reversal entries"],
  },
  {
    num: 101,
    title: "Why did you choose MongoDB (Cyan Gold)?",
    summary: "Document model flexibility — but stress financial consistency requirements honestly.",
    answer:
      "MongoDB offers flexible documents and nested structures for varying product data. For ledger workloads emphasize transactions (multi-doc ACID in recent versions), schema validation, and when relational modeling is still preferable for reporting. Align answer with your actual schema and consistency approach.",
    keyPoints: ["Document model", "Transactions awareness", "Match your real design"],
  },
  {
    num: 102,
    title: "How do you handle concurrent financial updates?",
    summary: "DB transactions, optimistic locking (@Version), idempotency.",
    answer:
      "Use @Transactional service methods. Optimistic locking with version column detects concurrent updates (OptimisticLockException → retry or conflict response). Serializable isolation only when truly needed due to performance cost.",
    keyPoints: ["@Version", "Retry policy", "Idempotency"],
  },
  {
    num: 103,
    title: "Explain payroll processing workflow (Wellcorp Payslip).",
    summary: "Load payroll data → calculate → generate PDF → distribute → track status/retries.",
    answer:
      "Ingest employee payroll inputs, compute earnings/deductions, generate PDF payslips, deliver via configured channel (e.g. WhatsApp API), update job status, retry transient failures with backoff, surface permanent failures for ops.",
    keyPoints: ["Pipeline stages", "Status tracking", "Retries"],
    priority: "🔥",
  },
  {
    num: 104,
    title: "How did you generate PDFs for payslips?",
    summary: "Server or worker PDF library from template + employee data; secure output.",
    answer:
      "Build PDF from payroll DTO using library (iText, PDFBox, pdfkit, etc.) or HTML-to-PDF template. Ensure correct locale/currency formatting. Store securely; time-limited download URLs if applicable.",
    keyPoints: ["Template + data", "Confidentiality", "Formatting rules"],
  },
  {
    num: 105,
    title: "What are Web Workers?",
    summary: "Run JS off main thread to keep UI responsive during heavy CPU work.",
    answer:
      "Web Workers execute scripts in background threads with message passing (postMessage). Cannot access DOM directly. Useful for PDF prep, parsing large files, crypto — not for DOM updates.",
    keyPoints: ["postMessage", "No DOM", "CPU offload"],
  },
  {
    num: 106,
    title: "Why did you use Web Workers for payslips?",
    summary: "Avoid blocking UI while generating/processing many PDFs client-side.",
    answer:
      "PDF generation/processing is CPU-heavy; moving work to a worker keeps the main thread responsive while batches run. Mention how you passed data and handled progress/errors across the boundary.",
    keyPoints: ["UI responsiveness", "Batch processing"],
  },
  {
    num: 107,
    title: "How did you integrate WhatsApp Cloud API?",
    summary: "Backend HTTP calls to Meta API with message/document payloads after payslip ready.",
    answer:
      "After PDF generation, backend calls WhatsApp Cloud API with authenticated requests, template/message body, and document media reference. Parse API response for message id; persist delivery state.",
    keyPoints: ["Server-side integration", "Media upload", "Status id"],
  },
  {
    num: 108,
    title: "How did you handle API failures (WhatsApp/payroll)?",
    summary: "Classify retryable vs permanent; exponential backoff; dead-letter/failed queue.",
    answer:
      "Retry 5xx/timeouts with capped exponential backoff. Do not blindly retry 4xx validation errors. Store attempt count and last error; allow manual replay without duplicate payroll posting (idempotency).",
    keyPoints: ["Retryable vs fatal", "Backoff", "Idempotency"],
  },
  {
    num: 109,
    title: "What is webhook status tracking?",
    summary: "External provider POSTs delivery events; validate signature and update message status.",
    answer:
      "Register webhook URL; provider sends delivery/read/failed events. Verify signature, map provider message id to internal job, update status in DB. Make handler idempotent for duplicate deliveries.",
    keyPoints: ["Signature verify", "Idempotent handler", "Status sync"],
  },
  {
    num: 110,
    title: "How did you implement retry handling?",
    summary: "Max attempts, delay schedule, persistence of job state.",
    answer:
      "Job table fields: status, attempts, next_run_at, error_message. Scheduler picks due jobs; on failure increment attempts and schedule backoff; after max attempts mark FAILED for manual review.",
    keyPoints: ["Job queue pattern", "Max retries", "Visibility"],
  },
  {
    num: 111,
    title: "How did you protect confidential payslip documents?",
    summary: "AuthZ per employee, secure storage, short-lived signed URLs, HTTPS.",
    answer:
      "Employees access only their payslips after authentication. Store files in private bucket; serve via signed URLs expiring quickly. Audit downloads; no public predictable URLs.",
    keyPoints: ["Ownership check", "Signed URLs", "HTTPS"],
  },
  {
    num: 112,
    title: "How did you achieve ~75% payroll turnaround improvement?",
    summary: "Only state if measured: automation removed manual steps; cite before/after times honestly.",
    answer:
      "Automation replaced manual generation and distribution steps (PDF + notifications). Quantify only if you measured end-to-end time before vs after — e.g. hours to minutes across N employees. If asked, explain baseline process and what was automated.",
    keyPoints: ["Be ready with numbers", "Before/after workflow", "Don't invent metrics"],
    priority: "🔥",
  },
  {
    num: 113,
    title: "Why Next.js instead of React + Vite (Anmole Agricare)?",
    summary: "SSR/SSG, routing, SEO for content site — Next is full framework beyond bundler.",
    answer:
      "Next.js adds SSR/SSG, file-based routing, image optimization, and server components/routes. For agriculture marketing/content, SEO and fast first paint matter. Vite is a build tool; Next is an application framework on React.",
    keyPoints: ["SEO", "SSR/SSG", "App Router"],
    priority: "🔥",
  },
  {
    num: 114,
    title: "What is server-side rendering (SSR)?",
    summary: "HTML generated on server per request (or at build for SSG) then hydrated on client.",
    answer:
      "SSR renders React on server, sends HTML to browser, then hydrates for interactivity. Improves first contentful paint and crawlability vs blank client-only shell. Trade-off: server cost and caching strategy.",
    keyPoints: ["HTML first", "Hydration", "SEO"],
  },
  {
    num: 115,
    title: "Explain Next.js App Router.",
    summary: "app/ directory routes, layouts, loading.tsx, nested segments.",
    answer:
      "App Router uses app/ folder: page.tsx defines routes, layout.tsx wraps segments, loading/error boundaries built-in. Supports server components by default and colocated API route handlers.",
    keyPoints: ["app/page.tsx", "Layouts", "Server components"],
  },
  {
    num: 116,
    title: "What is internationalization (i18n)?",
    summary: "Design UI for multiple locales — copy, formats, RTL if needed.",
    answer:
      "i18n externalizes strings and formats dates/numbers per locale. Users switch language; UI reads translation catalog instead of hardcoded English-only text.",
    keyPoints: ["Locale files", "Formatting", "SEO per locale optional"],
  },
  {
    num: 117,
    title: "How did you implement English and Telugu?",
    summary: "Translation dictionaries + locale switcher; same components, different message keys.",
    answer:
      "Maintain en/te JSON (or next-intl namespaces). Locale in URL or cookie drives which strings load. Avoid duplicating page components per language.",
    keyPoints: ["Translation files", "Locale routing", "next-intl"],
  },
  {
    num: 118,
    title: "What is Schema.org structured data?",
    summary: "JSON-LD vocabulary helping search engines understand page content.",
    answer:
      "Schema.org types (Organization, Product, BreadcrumbList) embedded as JSON-LD in pages. Can improve rich results eligibility when content matches guidelines.",
    keyPoints: ["JSON-LD", "Product/Org types", "Valid markup"],
  },
  {
    num: 119,
    title: "How did you implement WhatsApp dealer ordering?",
    summary: "User selects products; app builds order message/deep link to WhatsApp.",
    answer:
      "Product selection UI composes order text or uses wa.me link with encoded message. Simplifies dealer communication without building full checkout in WhatsApp — clarify if backend tracks orders or only front-end handoff.",
    keyPoints: ["wa.me link", "Order summary text", "Match actual flow"],
  },
];