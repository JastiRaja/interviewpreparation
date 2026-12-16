export interface TestingKeyword {
  term: string;
  /** One-line interview-ready meaning */
  meaning: string;
}

export interface TestingKeywordGroup {
  title: string;
  keywords: TestingKeyword[];
}

/** QA & test automation vocabulary — use in interviews and on your resume. */
export const TESTING_KEYWORD_GROUPS: TestingKeywordGroup[] = [
  {
    title: "Process & lifecycle",
    keywords: [
      { term: "STLC", meaning: "Software Testing Life Cycle — plan, design, execute, report, close." },
      { term: "SDLC", meaning: "Software Development Life Cycle — build process where testing is embedded." },
      { term: "Shift-left", meaning: "Involve testing early (requirements, design) before code is finished." },
      { term: "Shift-right", meaning: "Monitor/test in production (canary, synthetic checks, observability)." },
      { term: "Test plan", meaning: "Scope, approach, resources, schedule, and exit criteria." },
      { term: "Test strategy", meaning: "High-level org-wide approach to testing across projects." },
      { term: "RTM", meaning: "Requirements Traceability Matrix — requirement ↔ test case mapping." },
      { term: "Entry criteria", meaning: "Conditions required before testing starts (build ready, env up)." },
      { term: "Exit criteria", meaning: "Conditions to stop testing / release (coverage, defect thresholds)." },
      { term: "UAT", meaning: "User Acceptance Testing — business users validate before go-live." },
      { term: "Sign-off", meaning: "Formal approval that quality is acceptable for release." },
    ],
  },
  {
    title: "Test types & techniques",
    keywords: [
      { term: "Functional testing", meaning: "Does the feature behave per requirements?" },
      { term: "Non-functional testing", meaning: "Performance, security, usability, reliability, etc." },
      { term: "Smoke test", meaning: "Shallow check that build is stable enough for deeper testing." },
      { term: "Sanity test", meaning: "Narrow check after a small change in one area." },
      { term: "Regression testing", meaning: "Re-run tests to ensure changes did not break existing behavior." },
      { term: "Exploratory testing", meaning: "Simultaneous learning, design, and execution — guided charters." },
      { term: "Ad-hoc testing", meaning: "Unscripted testing without formal cases." },
      { term: "Positive testing", meaning: "Valid inputs — happy path." },
      { term: "Negative testing", meaning: "Invalid inputs, errors, edge cases." },
      { term: "Boundary value analysis", meaning: "Test at edges of valid/invalid ranges." },
      { term: "Equivalence partitioning", meaning: "One test per class of inputs that behave the same." },
      { term: "Black-box testing", meaning: "Test without knowledge of internal code." },
      { term: "White-box testing", meaning: "Test using knowledge of code paths and branches." },
      { term: "Gray-box testing", meaning: "Partial knowledge (e.g. DB schema) while testing via API/UI." },
    ],
  },
  {
    title: "Test levels & pyramid",
    keywords: [
      { term: "Unit test", meaning: "Isolated test of a function/class (JUnit, Vitest)." },
      { term: "Integration test", meaning: "Multiple components together (API + DB, services)." },
      { term: "System test", meaning: "End-to-end application on integrated environment." },
      { term: "E2E", meaning: "End-to-end — full user journey through UI (Playwright)." },
      { term: "Test pyramid", meaning: "Many unit tests, fewer integration, fewest E2E." },
      { term: "Test trophy / honeycomb", meaning: "Alternative models emphasizing integration in modern apps." },
      { term: "Component test", meaning: "UI component in isolation (React Testing Library)." },
      { term: "API test", meaning: "HTTP/REST contract without browser (Postman, REST Assured, Karate)." },
      { term: "Contract test", meaning: "Consumer/provider agree on API message shape (Pact, OpenAPI)." },
    ],
  },
  {
    title: "Defects & reporting",
    keywords: [
      { term: "Bug / defect", meaning: "Deviation from expected behavior." },
      { term: "Severity", meaning: "Impact of defect (critical, major, minor)." },
      { term: "Priority", meaning: "Order to fix (P0 ship blocker vs P3 nice-to-have)." },
      { term: "Repro steps", meaning: "Minimal steps to reproduce consistently." },
      { term: "Blocked", meaning: "Cannot proceed testing until defect/env issue fixed." },
      { term: "Deferred", meaning: "Known issue postponed to a future release." },
      { term: "Duplicate", meaning: "Same root cause as an existing defect." },
      { term: "Root cause analysis", meaning: "Why the defect happened — prevent recurrence." },
      { term: "Test data", meaning: "Controlled inputs for predictable test runs." },
      { term: "Environment", meaning: "dev / QA / staging / prod with distinct config and data." },
    ],
  },
  {
    title: "Automation & tools",
    keywords: [
      { term: "Test automation", meaning: "Scripts run tests repeatedly (not a replacement for all manual QA)." },
      { term: "Flaky test", meaning: "Intermittent pass/fail without code change — fix root cause." },
      { term: "Test fixture", meaning: "Setup/teardown data or auth state for tests." },
      { term: "Mock", meaning: "Fake dependency with programmed behavior (Mockito)." },
      { term: "Stub", meaning: "Returns canned responses; may not verify interactions." },
      { term: "Spy", meaning: "Partial mock wrapping real object (Mockito spy)." },
      { term: "Page Object Model", meaning: "UI locators/actions encapsulated in page classes." },
      { term: "Locator", meaning: "How automation finds elements (id, role, css, xpath)." },
      { term: "Headless", meaning: "Browser runs without visible UI — common in CI." },
      { term: "Selenium WebDriver", meaning: "Classic browser automation API." },
      { term: "Playwright", meaning: "Modern browser automation with auto-wait and tracing." },
      { term: "Appium", meaning: "Mobile automation (Android/iOS) via WebDriver protocol." },
      { term: "Karate", meaning: "API test DSL in .feature files (Cucumber-style)." },
      { term: "REST Assured", meaning: "Java fluent API for HTTP test automation." },
      { term: "Postman / Newman", meaning: "Manual/API collections; Newman runs them in CI." },
      { term: "MSW", meaning: "Mock Service Worker — network mocks in frontend tests." },
    ],
  },
  {
    title: "Java & Spring test keywords",
    keywords: [
      { term: "@Test", meaning: "JUnit 5 — marks a test method." },
      { term: "@BeforeEach / @AfterEach", meaning: "Run setup/teardown per test method." },
      { term: "@ParameterizedTest", meaning: "Same test logic with multiple input rows." },
      { term: "@Mock / @InjectMocks", meaning: "Mockito — fake deps and class under test." },
      { term: "MockMvc", meaning: "Spring — simulate HTTP to controllers in-process." },
      { term: "@WebMvcTest", meaning: "Spring slice — controller layer only." },
      { term: "@SpringBootTest", meaning: "Loads full (or defined) application context." },
      { term: "@DataJpaTest", meaning: "JPA/repository slice with test database." },
      { term: "Testcontainers", meaning: "Real Docker DB/services during integration tests." },
      { term: "@Transactional", meaning: "Test DB changes rolled back after test." },
      { term: "@WithMockUser", meaning: "Simulate authenticated user for security tests." },
      { term: "JaCoCo", meaning: "Code coverage report for Java (lines/branches)." },
      { term: "Surefire", meaning: "Maven plugin that runs unit tests." },
      { term: "AssertJ / Hamcrest", meaning: "Fluent assertion libraries." },
    ],
  },
  {
    title: "CI/CD & quality metrics",
    keywords: [
      { term: "CI", meaning: "Continuous Integration — automated build/test on each change." },
      { term: "CD", meaning: "Continuous Delivery/Deployment — automated release pipeline." },
      { term: "Pipeline", meaning: "Stages: lint → unit → integration → E2E → deploy." },
      { term: "Quality gate", meaning: "Build fails if tests/coverage/security thresholds not met." },
      { term: "JUnit XML report", meaning: "Machine-readable test results for GitLab/Jenkins." },
      { term: "Code coverage", meaning: "% of code executed by tests — not equal to quality." },
      { term: "Pass rate", meaning: "% tests passing in a run." },
      { term: "Defect density", meaning: "Defects per size of release (story/KLOC)." },
      { term: "MTTR", meaning: "Mean time to repair — ops/defect recovery metric." },
      { term: "Synthetic monitoring", meaning: "Scheduled automated checks against prod-like URLs." },
    ],
  },
  {
    title: "Security, performance & API",
    keywords: [
      { term: "OWASP", meaning: "Common web security risks reference (Top 10)." },
      { term: "IDOR", meaning: "Insecure direct object reference — access others' data by id." },
      { term: "RBAC", meaning: "Role-based access control — test per role." },
      { term: "Load test", meaning: "Expected load — latency and errors under normal peak." },
      { term: "Stress test", meaning: "Beyond expected load — find breaking point." },
      { term: "Soak test", meaning: "Sustained load over hours — memory leaks." },
      { term: "p95 / p99 latency", meaning: "95th/99th percentile response time SLA." },
      { term: "VU", meaning: "Virtual user in load tools (k6, JMeter)." },
      { term: "Idempotency", meaning: "Same request twice = same effect (important for APIs)." },
      { term: "Status code 401 / 403", meaning: "Unauthorized (who) vs Forbidden (permission)." },
      { term: "JSON schema validation", meaning: "Assert response shape in API tests." },
    ],
  },
  {
    title: "Agile & collaboration",
    keywords: [
      { term: "User story", meaning: "Requirement slice — acceptance criteria drive tests." },
      { term: "Acceptance criteria", meaning: "Conditions of done — basis for test cases." },
      { term: "Definition of Done", meaning: "Team checklist including tests and review." },
      { term: "Sprint", meaning: "Time-boxed iteration — regression before sprint end." },
      { term: "Three Amigos", meaning: "BA/dev/QA refine story before development." },
      { term: "BDD", meaning: "Behavior-Driven Development — Given/When/Then scenarios." },
      { term: "Gherkin", meaning: "Cucumber scenario language syntax." },
      { term: "TDD", meaning: "Test-Driven Development — test first, then code." },
      { term: "QA engineer / SDET", meaning: "Quality focus with manual + automation skills." },
    ],
  },
];

export const TESTING_KEYWORD_FLAT_LIST = TESTING_KEYWORD_GROUPS.flatMap((g) =>
  g.keywords.map((k) => k.term)
);