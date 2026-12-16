import type { FullStackTrack } from "../fullstackTrackTypes";
import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";

export const testingTrack: FullStackTrack = {
  layoutTitle: "Manual & automation testing",
  layoutSubtitle:
    "58 topics + searchable keyword glossary for interviews",
  accent: "teal",
  defaultSectionId: "testing-keywords",
  sections: enrichSectionsInterview(
    [
      {
        id: "testing-keywords",
        title: "Testing keywords glossary",
        icon: "🔤",
        heroTitle: "🔤 Keywords used in testing",
        heroSubtitle: "Interview vocabulary — process, types, tools, Spring annotations, CI, and agile",
        heroGradient: "from-teal-700 via-emerald-800 to-green-900",
        concepts: [
          {
            id: "56",
            number: 56,
            title: "Must-know QA terms (manual & process)",
            priority: "🔥",
            theory: {
              what: "Interviewers expect you to name STLC phases, regression vs smoke, severity vs priority, and traceability without vague definitions.",
              why: "Clear vocabulary shows you have worked in structured QA, not only clicked through apps.",
              how: "Use the searchable glossary at the top of this module; group answers: process → types → defects.",
              keyPoints: [
                "STLC / RTM / exit criteria",
                "Smoke vs sanity vs regression",
                "Severity (impact) vs priority (fix order)",
                "Black-box vs white-box",
                "Exploratory vs scripted",
              ],
              interviewQuestions: [
                {
                  question: "Explain severity vs priority with an example.",
                  answer:
                    "Severity is impact: a typo on the login button is low severity. Priority is when to fix: if that typo is on a demo for the CEO tomorrow, priority is high. A data leak is high severity and high priority.",
                },
              ],
            },
          },
          {
            id: "57",
            number: 57,
            title: "Automation & tool keywords",
            priority: "🔥",
            theory: {
              what: "Terms for pyramid levels, mocks, flakiness, POM, and tools: JUnit, Mockito, Playwright, Selenium, Karate, Postman, Appium.",
              why: "Resume keywords must match what you can explain in depth.",
              how: "Map each tool to a layer: unit (JUnit) → API (REST Assured/Karate) → UI (Playwright/Selenium) → mobile (Appium).",
              keyPoints: [
                "Unit / integration / E2E",
                "Mock vs stub vs spy",
                "Flaky test",
                "Page Object Model",
                "Headless / CI",
              ],
              interviewQuestions: [
                {
                  question: "What is a flaky test and how do you handle it?",
                  answer:
                    "A test that fails intermittently without product change — usually timing, shared data, or environment. Fix with stable locators, explicit waits, isolated test data, and traces; avoid hiding flakes with blind retries.",
                },
              ],
            },
          },
          {
            id: "58",
            number: 58,
            title: "Spring, CI & security testing terms",
            theory: {
              what: "Annotations (@SpringBootTest, MockMvc, @WithMockUser), pipeline gates, coverage, OWASP, IDOR, load vs stress.",
              why: "Java full-stack QA interviews blend API testing with security and pipeline vocabulary.",
              how: "Pair each annotation with when you used it on HRMS or a course project.",
              keyPoints: [
                "@WebMvcTest vs @SpringBootTest",
                "Testcontainers",
                "CI quality gate / JUnit XML",
                "JaCoCo coverage",
                "IDOR / RBAC / 401 vs 403",
                "Load vs stress vs soak",
              ],
              interviewQuestions: [
                {
                  question: "What does a CI quality gate mean for tests?",
                  answer:
                    "Merge or deploy is blocked unless unit/integration tests pass, coverage or lint rules meet threshold, and optional E2E/smoke succeeds — prevents broken builds from reaching staging or prod.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "manual-foundations",
        title: "Manual testing fundamentals",
        icon: "📋",
        heroTitle: "📋 Manual testing & quality basics",
        heroSubtitle: "STLC, test types, test cases, bugs, and exploratory testing",
        heroGradient: "from-teal-600 via-cyan-700 to-blue-800",
        concepts: [
          {
            id: "1",
            number: 1,
            title: "Software Testing Life Cycle (STLC)",
            priority: "🔥",
            theory: {
              what: "STLC is the structured sequence QA follows: requirement analysis → test planning → test case design → environment setup → execution → cycle closure (reporting + sign-off).",
              why: "Interviewers want to see you do not jump straight to automation without understanding scope, risk, and entry/exit criteria.",
              how: "Tie each phase to a deliverable: test plan document, traceability matrix, executed cases, defect log, summary report.",
              keyPoints: [
                "Align tests with requirements/user stories",
                "Entry/exit criteria per phase",
                "Traceability: requirement → test case → result",
              ],
              interviewQuestions: [
                {
                  question: "Walk through STLC for a new Spring Boot feature.",
                  answer:
                    "Analyze acceptance criteria and APIs, plan what to test manually vs automate, write cases for happy path and negatives, set up test data/Postman env, execute and log bugs, summarize coverage and residual risk before release.",
                },
              ],
            },
          },
          {
            id: "2",
            number: 2,
            title: "Functional vs non-functional testing",
            theory: {
              what: "Functional verifies behavior (login works, payroll calculates correctly). Non-functional checks qualities: performance, security, usability, reliability, compatibility.",
              why: "Full-stack roles mix both — you might manual-test RBAC (functional) and discuss API latency under load (non-functional).",
              how: "Map functional tests to user stories; map non-functional to SLAs (p95 latency, error rate) and tools (Lighthouse, k6, OWASP checklist).",
              keyPoints: ["Functional = features", "Non-functional = -ilities", "Same feature, different lenses"],
              interviewQuestions: [
                {
                  question: "Give one functional and one non-functional test for an HRMS employee API.",
                  answer:
                    "Functional: HR can create employee with valid fields and receives 201. Non-functional: 100 concurrent GET /employees?page=0&size=20 stays under agreed p95 latency with proper indexes and pagination.",
                },
              ],
            },
          },
          {
            id: "3",
            number: 3,
            title: "Test levels: unit, integration, system, UAT",
            priority: "🔥",
            theory: {
              what: "Unit tests isolate a class/method. Integration tests wire multiple layers (controller + DB). System/E2E tests full application paths. UAT is business users validating in a staging-like environment.",
              why: "Testing pyramid: many fast units, fewer integration tests, selective E2E — explains what you automated in ZenyraHR vs what stays manual.",
              how: "JUnit for unit, @SpringBootTest/MockMvc for API integration, Playwright for browser E2E, manual UAT for payroll sign-off if applicable.",
              keyPoints: ["Pyramid shape", "Fast feedback at bottom", "E2E for critical journeys only"],
              interviewQuestions: [
                {
                  question: "Where does Playwright fit in the test pyramid?",
                  answer:
                    "At the top — fewer, slower, high-value user journeys (login, create employee, RBAC denial). Most logic should be covered by unit and API integration tests for speed and stable CI.",
                },
              ],
            },
          },
          {
            id: "4",
            number: 4,
            title: "Writing effective test cases",
            theory: {
              what: "A test case documents preconditions, steps, expected result, and test data. Good cases are atomic, repeatable, and map to a requirement ID.",
              why: "Manual QA credibility in interviews — shows you can formalize ad-hoc checking.",
              how: "Use table: ID, summary, steps, expected, priority. Include negative and boundary cases, not only happy path.",
              keyPoints: ["Preconditions clear", "One assertion focus per case", "Priority P0/P1"],
              interviewQuestions: [
                {
                  question: "What belongs in a test case for JWT login?",
                  answer:
                    "Pre: user exists. Steps: POST /auth/login with valid body. Expected: 200, access token shape, no password in response. Additional cases: wrong password (401), locked user, missing fields (400).",
                },
              ],
            },
            codeExample: {
              title: "Test case snippet (table)",
              code: `| ID   | Scenario           | Steps              | Expected        |
|------|--------------------|--------------------|-----------------|
| TC01 | Valid login        | POST valid creds   | 200 + JWT       |
| TC02 | Invalid password   | POST wrong pass    | 401             |
| TC03 | Missing email      | POST empty email   | 400 validation  |`,
            },
          },
          {
            id: "5",
            number: 5,
            title: "Bug reporting & severity vs priority",
            theory: {
              what: "A bug report includes title, environment, steps to reproduce, actual vs expected, screenshots/logs, and severity (impact) vs priority (fix order).",
              why: "Developers and leads judge communication skills from bug quality.",
              how: "Severity: crash/data loss = critical. Priority: what ships this sprint. Attach HAR, request/response, correlation id from logs.",
              keyPoints: ["Repro steps minimal", "Attach evidence", "Separate severity vs priority"],
              interviewQuestions: [
                {
                  question: "How do you report a cross-tenant data leak?",
                  answer:
                    "Critical severity immediately — document exact API call, tokens used, employee IDs returned, timestamp, env. Stop further testing that could expose data; notify lead; file security defect with steps to reproduce for engineering.",
                },
              ],
            },
          },
          {
            id: "6",
            number: 6,
            title: "Exploratory & regression testing",
            theory: {
              what: "Exploratory testing uses tester skill and charters (mission + time box) without fully scripted steps. Regression re-runs prior cases after changes to ensure nothing broke.",
              why: "Automation cannot replace curiosity — interviews often ask how you find edge cases.",
              how: "Charter example: 'JWT expiry — 30 min — try protected APIs and refresh.' Regression: smoke suite on every PR + full regression before release.",
              keyPoints: ["Time-boxed charters", "Smoke vs full regression", "Risk-based selection"],
              interviewQuestions: [
                {
                  question: "What is your regression strategy before a production release?",
                  answer:
                    "Run automated unit/integration on CI for every merge; smoke E2E on staging; execute prioritized manual regression on payment/RBAC/multi-tenant flows; sign off against exit criteria in test plan.",
                },
              ],
            },
          },
          {
            id: "24",
            number: 24,
            title: "Smoke, sanity & regression",
            theory: {
              what: "Smoke: shallow check that build is testable (app starts, login works). Sanity: focused check after a small change in one area. Regression: broader re-run of prior cases to catch side effects.",
              why: "Interviewers ask what runs on every deploy vs before release.",
              how: "Automate smoke in CI (5–10 min). Sanity on hotfix branch. Full regression nightly or pre-release.",
              keyPoints: ["Smoke = gate", "Sanity = narrow", "Regression = breadth"],
              interviewQuestions: [
                {
                  question: "What is in your smoke suite for a Spring + React app?",
                  answer:
                    "Health endpoint 200, login API + UI, one read list with auth, one protected admin route denied for standard user — enough to fail fast if the build is broken.",
                },
              ],
            },
          },
          {
            id: "25",
            number: 25,
            title: "Black-box vs white-box testing",
            theory: {
              what: "Black-box: test without seeing internal code — inputs/outputs via UI/API. White-box: use knowledge of branches, paths, and code structure (unit tests, branch coverage). Gray-box mixes both (know DB schema, test via API).",
              why: "Shows you understand QA and dev collaboration.",
              how: "Manual/Postman often black-box; developers white-box unit test; QA gray-box for SQL and multi-tenant rules.",
              keyPoints: ["Black-box = behavior", "White-box = structure", "Gray-box = schema + API"],
              interviewQuestions: [
                {
                  question: "Is MockMvc testing black or white box?",
                  answer:
                    "Leans white-box — you know controller layer and mock services, but you assert HTTP contract like an external client would see.",
                },
              ],
            },
          },
          {
            id: "26",
            number: 26,
            title: "Requirements traceability matrix (RTM)",
            theory: {
              what: "RTM maps each requirement/user story to test case IDs and execution status. Proves coverage before sign-off.",
              why: "Enterprise QA and audits expect traceability.",
              how: "Columns: Req ID, description, test cases, pass/fail, defect IDs. Update during sprint testing.",
              keyPoints: ["Story ↔ test case", "Audit trail", "Gap = no linked test"],
              interviewQuestions: [
                {
                  question: "How do you know testing is 'done' for a sprint?",
                  answer:
                    "All P0/P1 cases for in-scope stories executed, RTM shows linked coverage, open defects triaged with agreed workarounds or fixes, exit criteria met on staging.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "manual-api-ui",
        title: "Manual API & UI testing",
        icon: "🧪",
        heroTitle: "🧪 API, Postman & UI manual checks",
        heroSubtitle: "REST validation, boundaries, RBAC scenarios, and accessibility basics",
        heroGradient: "from-indigo-600 via-violet-700 to-purple-800",
        concepts: [
          {
            id: "7",
            number: 7,
            title: "Manual REST API testing with Postman",
            priority: "🔥",
            theory: {
              what: "Verify endpoints with correct verbs, status codes, headers, JSON schema, and auth. Use collections, environments (base URL, tokens), and pre-request scripts for login.",
              why: "Matches your resume (Postman) and is daily work before/ alongside automation.",
              how: "Collections per module; environment vars {{baseUrl}}, {{accessToken}}; tests tab with pm.test assertions; Newman for CLI runs in CI optional.",
              keyPoints: ["Status + body assertions", "Environments per stage", "Chain login → CRUD"],
              interviewQuestions: [
                {
                  question: "How do you test a protected DELETE in Postman?",
                  answer:
                    "Login as ADMIN → save token to env → DELETE with Authorization Bearer → expect 204/200. Repeat as EMPLOYEE → expect 403. Repeat without token → 401.",
                },
              ],
            },
          },
          {
            id: "8",
            number: 8,
            title: "Equivalence partitioning & boundary values",
            theory: {
              what: "Divide inputs into partitions that should behave the same; test boundaries (min, max, just inside/outside). Reduces redundant manual cases.",
              why: "Classic QA technique — shows structured thinking for forms and APIs.",
              how: "Salary field 0–1_000_000: test -1, 0, 1, max, max+1. Email: valid, missing @, empty.",
              keyPoints: ["Valid/invalid partitions", "Edges of ranges", "Fewer redundant tests"],
              interviewQuestions: [
                {
                  question: "Boundary example for pagination size parameter.",
                  answer:
                    "If max page size is 100: test size=1, 100, 101, 0, -1, non-numeric — expect 400 or clamp per API contract.",
                },
              ],
            },
          },
          {
            id: "9",
            number: 9,
            title: "Negative & security-oriented manual tests",
            priority: "🔥",
            theory: {
              what: "Deliberately invalid input, missing auth, role misuse, IDOR (change id in URL), SQL injection strings in text fields (should be rejected/sanitized).",
              why: "Java full-stack screens expect basic security test mindset.",
              how: "Checklist: authn/authz, validation, rate limits, CORS only where intended, no stack traces in 500 responses.",
              keyPoints: ["401/403/404 semantics", "IDOR attempts", "No sensitive data in errors"],
              interviewQuestions: [
                {
                  question: "Manual test for IDOR on GET /api/employees/{id}.",
                  answer:
                    "Login as user A, note id=5 works. Change to id=6 belonging to another tenant/user — must get 403 or 404, never another user's PII.",
                },
              ],
            },
          },
          {
            id: "10",
            number: 10,
            title: "UI manual testing checklist",
            theory: {
              what: "Verify layout, validation messages, navigation, loading/error states, responsive breakpoints, and keyboard focus for critical flows.",
              why: "Automation lags on visual polish — manual catches UX regressions.",
              how: "Matrix: browsers (Chrome/Edge), roles, locales if i18n. Document screenshots for bugs.",
              keyPoints: ["Happy + error states", "Responsive smoke", "Role-based menus"],
              interviewQuestions: [
                {
                  question: "What do you manually check on a React login form?",
                  answer:
                    "Required field validation, wrong password message, loading disabled button, successful redirect, token stored per security design, back button does not skip auth.",
                },
              ],
            },
          },
          {
            id: "11",
            number: 11,
            title: "Test data & environment management",
            theory: {
              what: "Consistent seed data for QA/staging: users per role, tenants, edge records. Avoid production data in lower envs.",
              why: "Flaky manual runs often trace to shared polluted DB.",
              how: "SQL seeds, @Sql scripts for integration tests, Docker Compose for local stack, anonymized fixtures.",
              keyPoints: ["Role seed users", "Reset strategy", "No prod PII"],
              interviewQuestions: [
                {
                  question: "How do you isolate test data between QA runs?",
                  answer:
                    "Dedicated QA database or schema per run; flyway + seed scripts; tear down test tenants after E2E; Testcontainers ephemeral DB for automated integration tests.",
                },
              ],
            },
          },
          {
            id: "27",
            number: 27,
            title: "JSON schema & contract checks in Postman",
            theory: {
              what: "Validate response JSON against a schema (required fields, types) in Postman Tests tab or via OpenAPI spec import — catches breaking API changes early.",
              why: "Frontend depends on stable contracts; schema tests complement manual happy-path checks.",
              how: "pm.test + ajv or built-in schema validation; compare response to OpenAPI examples from springdoc.",
              keyPoints: ["Schema in Tests", "OpenAPI as source of truth", "Fail CI with Newman"],
              interviewQuestions: [
                {
                  question: "How do you detect accidental API breaking changes?",
                  answer:
                    "Automate contract tests in CI (Newman + schema, or Spring Cloud Contract / OpenAPI diff). Manual: import OpenAPI to Postman and run collection on each backend MR.",
                },
              ],
            },
          },
          {
            id: "28",
            number: 28,
            title: "curl for quick API verification",
            theory: {
              what: "curl exercises HTTP from terminal — useful for debugging auth headers, file uploads, and reproducing bugs outside Postman.",
              why: "Common in backend/QA interviews and incident triage.",
              how: "curl -i -X POST with -H Authorization and -d JSON; -v for TLS/redirect debug.",
              keyPoints: ["-i shows headers", "Bearer token header", "Share repro in tickets"],
              interviewQuestions: [
                {
                  question: "curl to test JWT-protected GET.",
                  answer:
                    "curl -s -H \"Authorization: Bearer <token>\" https://api.example.com/api/employees/1 — check status and body; -w \"\\n%{http_code}\" for status only.",
                },
              ],
            },
            codeExample: {
              title: "curl POST login",
              code: `curl -s -X POST http://localhost:8080/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d "{\\"email\\":\\"hr@test.com\\",\\"password\\":\\"secret\\"}"`,
            },
          },
          {
            id: "29",
            number: 29,
            title: "Compatibility & browser matrix",
            theory: {
              what: "Define supported browsers/OS/viewports; execute manual or automated passes on Chrome, Edge, Firefox, and mobile widths for critical flows.",
              why: "Playwright can cover browsers; QA still documents what you support.",
              how: "Matrix doc + Playwright projects (chromium, firefox, webkit); manual spot-check on Safari if required.",
              keyPoints: ["Supported browsers list", "Responsive breakpoints", "Playwright projects"],
              interviewQuestions: [
                {
                  question: "How many browsers do you automate vs manual?",
                  answer:
                    "Automate Chromium in every CI run; full cross-browser nightly or pre-release; manual Safari/iOS if customers require it and automation is costly.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "automation-backend",
        title: "Backend automation (Java)",
        icon: "☕",
        heroTitle: "☕ JUnit 5, Mockito & Spring Boot tests",
        heroSubtitle: "Unit isolation, MockMvc API tests, and Testcontainers",
        heroGradient: "from-amber-600 via-orange-700 to-red-800",
        concepts: [
          {
            id: "12",
            number: 12,
            title: "JUnit 5 basics (@Test, assertions, lifecycle)",
            priority: "🔥",
            theory: {
              what: "JUnit 5 uses @Test methods, Assertions.assertEquals/assertThrows, and lifecycle callbacks @BeforeEach/@AfterEach. Tests run in isolated instances per method by default.",
              why: "Foundation for all Java automation in Spring projects.",
              how: "Name tests clearly: shouldReturn404WhenEmployeeMissing. Use @DisplayName for readability in reports.",
              keyPoints: ["JUnit 5 = org.junit.jupiter", "assertThrows for exceptions", "Independent tests"],
              interviewQuestions: [
                {
                  question: "Difference between @BeforeAll and @BeforeEach?",
                  answer:
                    "@BeforeAll runs once per class (static) — expensive setup like Testcontainers start. @BeforeEach runs before every test — reset mocks and fresh state.",
                },
              ],
            },
            codeExample: {
              title: "JUnit 5 example",
              code: `@Test
void shouldRejectNegativeDeposit() {
    BankAccount account = new BankAccount();
    assertThrows(IllegalArgumentException.class, () -> account.deposit(-10));
}`,
            },
          },
          {
            id: "13",
            number: 13,
            title: "Mockito: mocks, stubs, verify",
            priority: "🔥",
            theory: {
              what: "Mockito creates mock dependencies so you unit-test a class without real DB or HTTP. when(...).thenReturn(...) stubs behavior; verify(mock) checks interactions.",
              why: "Service-layer unit tests in Spring should not spin up the whole context.",
              how: "@ExtendWith(MockitoExtension.class), @Mock repository, @InjectMocks service. Prefer verifying important side effects (save called once).",
              keyPoints: ["@Mock @InjectMocks", "when/thenReturn", "verify interaction"],
              interviewQuestions: [
                {
                  question: "When would you use a spy vs a mock?",
                  answer:
                    "Mock: fully fake object. Spy: wraps real object — partial mocking. Use spy rarely; prefer injecting mocks for clean unit boundaries.",
                },
              ],
            },
            codeExample: {
              title: "Mockito service test",
              code: `@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {
    @Mock EmployeeRepository repo;
    @InjectMocks EmployeeService service;

    @Test
    void findByIdDelegatesToRepo() {
        when(repo.findById(1L)).thenReturn(Optional.of(new Employee("Ada")));
        assertEquals("Ada", service.findById(1L).getName());
        verify(repo).findById(1L);
    }
}`,
            },
          },
          {
            id: "14",
            number: 14,
            title: "@WebMvcTest & MockMvc",
            theory: {
              what: "@WebMvcTest loads only the web slice (controller + JSON mapping) and uses MockMvc to perform HTTP calls without starting a full server.",
              why: "Fast API contract tests for controllers with mocked services.",
              how: "@Autowired MockMvc; mockMvc.perform(get(...)).andExpect(status().isOk()).andExpect(jsonPath(\"$.name\").value(\"Ada\"));",
              keyPoints: ["Slice test", "MockMvc perform/andExpect", "Mock @Service bean"],
              interviewQuestions: [
                {
                  question: "MockMvc vs @SpringBootTest with TestRestTemplate?",
                  answer:
                    "MockMvc: in-process, faster, no real port. TestRestTemplate/full @SpringBootTest: full context + real HTTP port — slower, closer to production wiring.",
                },
              ],
            },
            codeExample: {
              title: "MockMvc snippet",
              code: `@WebMvcTest(EmployeeController.class)
class EmployeeControllerTest {
    @Autowired MockMvc mockMvc;
    @MockBean EmployeeService service;

    @Test
    void getReturnsEmployee() throws Exception {
        when(service.findById(1L)).thenReturn(new EmployeeDto(1L, "Ada"));
        mockMvc.perform(get("/api/employees/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Ada"));
    }
}`,
            },
          },
          {
            id: "15",
            number: 15,
            title: "@SpringBootTest & integration tests",
            priority: "🔥",
            theory: {
              what: "@SpringBootTest boots the full application context (or defined slices). Used with H2 or Testcontainers PostgreSQL to hit real repositories and transactions.",
              why: "Validates JPA mappings, security filters, and transaction boundaries.",
              how: "@Transactional on test class rolls back DB changes per test. @AutoConfigureMockMvc adds MockMvc to full context tests.",
              keyPoints: ["Full context cost", "@Transactional rollback", "Testcontainers for parity"],
              interviewQuestions: [
                {
                  question: "Why use Testcontainers instead of H2?",
                  answer:
                    "H2 diverges from PostgreSQL (SQL dialect, types). Testcontainers runs real Postgres in Docker for fidelity — slightly slower but catches production-only bugs.",
                },
              ],
            },
          },
          {
            id: "16",
            number: 16,
            title: "Testing Spring Security (JWT / roles)",
            theory: {
              what: "Use @WithMockUser, @WithUserDetails, or security test support to simulate authenticated users. Assert 403 for forbidden roles on MockMvc calls.",
              why: "RBAC bugs are high impact — automate admin vs employee paths.",
              how: "@AutoConfigureMockMvc(addFilters = true); @WithMockUser(roles = \"ADMIN\") on delete test; without annotation expect 401/403.",
              keyPoints: ["@WithMockUser", "Role negative tests", "Custom JWT filter tests"],
              interviewQuestions: [
                {
                  question: "How do you test a @PreAuthorize endpoint?",
                  answer:
                    "MockMvc DELETE as ADMIN → 204. Same call as USER → 403. Optionally unit-test authorization manager with mocked Authentication.",
                },
              ],
            },
            codeExample: {
              title: "@WithMockUser",
              code: `@Test
@WithMockUser(roles = "ADMIN")
void adminCanDelete() throws Exception {
    mockMvc.perform(delete("/api/employees/1"))
        .andExpect(status().isNoContent());
}`,
            },
          },
          {
            id: "17",
            number: 17,
            title: "Test coverage & what not to chase",
            theory: {
              what: "Coverage tools (JaCoCo) measure lines/branches executed. High coverage ≠ quality — focus on critical paths and mutations of business logic.",
              why: "Interview trap: '100% coverage' — answer with nuance.",
              how: "Gate CI on reasonable threshold for services; exclude DTOs/config if policy allows; pair coverage with meaningful assertions.",
              keyPoints: ["JaCoCo in Maven/Gradle", "Meaningful asserts", "Risk-based coverage"],
              interviewQuestions: [
                {
                  question: "What would you prioritize for coverage in an HRMS?",
                  answer:
                    "Payroll calculations, tenant isolation queries, auth filters, and state-changing services — not every getter or trivial mapper.",
                },
              ],
            },
          },
          {
            id: "30",
            number: 30,
            title: "@DataJpaTest & repository slice tests",
            theory: {
              what: "@DataJpaTest loads only JPA components with an in-memory or Testcontainers DB to test Spring Data repositories and queries.",
              why: "Faster than full @SpringBootTest; validates custom @Query and derived finders.",
              how: "@Autowired repository; seed entities; assert findByEmail returns expected; @Sql for scripted data.",
              keyPoints: ["JPA slice", "Testcontainers optional", "@Sql scripts"],
              interviewQuestions: [
                {
                  question: "When test repository vs service layer?",
                  answer:
                    "Repository tests for custom JPQL/native queries and constraints. Service tests with mocks for business rules combining multiple repos.",
                },
              ],
            },
            codeExample: {
              title: "@DataJpaTest sketch",
              code: `@DataJpaTest
@AutoConfigureTestDatabase(replace = Replace.NONE) // with Testcontainers
class EmployeeRepositoryTest {
    @Autowired EmployeeRepository repo;

    @Test
    void findByEmail() {
        repo.save(new Employee("a@b.com"));
        assertTrue(repo.findByEmail("a@b.com").isPresent());
    }
}`,
            },
          },
          {
            id: "31",
            number: 31,
            title: "@ParameterizedTest & dynamic cases",
            theory: {
              what: "JUnit 5 @ParameterizedTest runs one test method with multiple inputs (@CsvSource, @MethodSource) — ideal for validation rules and boundary tables.",
              why: "Less copy-paste than one test per boundary value.",
              how: "@CsvSource({ \"-1, false\", \"0, true\", \"101, false\" }) for page size validation.",
              keyPoints: ["CsvSource", "MethodSource", "Clear display names"],
              interviewQuestions: [
                {
                  question: "Parameterized test example for email validation.",
                  answer:
                    "Feed valid/invalid emails via @CsvSource or @MethodSource; assertValidationResult(email, expectedValid). One test method documents whole equivalence table.",
                },
              ],
            },
          },
          {
            id: "32",
            number: 32,
            title: "REST Assured API automation",
            priority: "🔥",
            theory: {
              what: "REST Assured is a Java DSL for HTTP tests: given().auth().when().get().then().statusCode(200).body(\"name\", equalTo(\"Ada\")).",
              why: "Popular in Java shops for API automation without browser; pairs with JUnit.",
              how: "Add rest-assured dependency; @BeforeAll baseURI; reuse login token; run in mvn test alongside unit tests.",
              keyPoints: ["BDD-style HTTP", "JSON path assertions", "Reusable auth spec"],
              interviewQuestions: [
                {
                  question: "REST Assured vs MockMvc?",
                  answer:
                    "MockMvc: in-process controller slice, fast, mocks services. REST Assured: full running server (or TestRestTemplate port), black-box HTTP — closer to Postman in code.",
                },
              ],
            },
            codeExample: {
              title: "REST Assured GET",
              code: `given()
    .header("Authorization", "Bearer " + token)
.when()
    .get("/api/employees/1")
.then()
    .statusCode(200)
    .body("name", equalTo("Ada"));`,
            },
          },
          {
            id: "33",
            number: 33,
            title: "Testcontainers for integration tests",
            theory: {
              what: "Testcontainers starts real PostgreSQL, Kafka, etc. in Docker during tests and tears down after — same drivers and SQL as production.",
              why: "Catches dialect and constraint issues H2 misses.",
              how: "@Container static PostgreSQLContainer<?> postgres; @DynamicPropertySource inject JDBC URL into Spring context.",
              keyPoints: ["@Container", "@DynamicPropertySource", "CI needs Docker"],
              interviewQuestions: [
                {
                  question: "Downside of Testcontainers in CI?",
                  answer:
                    "Slower and requires Docker socket; mitigate with singleton container per JVM, reuse, and run heavy ITs in a separate pipeline stage.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "automation-e2e-ci",
        title: "E2E, frontend & CI",
        icon: "🎭",
        heroTitle: "🎭 Playwright, component tests & CI pipelines",
        heroSubtitle: "Browser automation, stability, and GitLab CI test stages",
        heroGradient: "from-violet-600 via-purple-700 to-fuchsia-800",
        concepts: [
          {
            id: "18",
            number: 18,
            title: "Playwright fundamentals",
            priority: "🔥",
            theory: {
              what: "Playwright automates Chromium/Firefox/WebKit with auto-waiting, tracing, and reliable selectors. Tests live in spec files with test/expect API.",
              why: "On your resume for HRMS E2E — be ready to show a login→dashboard flow.",
              how: "npx playwright test; use getByRole/getByTestId over brittle CSS; baseURL in config; storageState for reusing login.",
              keyPoints: ["Auto-wait", "getByRole", "Trace on failure"],
              interviewQuestions: [
                {
                  question: "Why Playwright over raw Selenium?",
                  answer:
                    "Built-in waiting, modern selector engine, trace viewer, parallel sharding, and stable cross-browser runner — less flaky boilerplate.",
                },
              ],
            },
            codeExample: {
              title: "Playwright login flow",
              code: `import { test, expect } from "@playwright/test";

test("employee reaches dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("hr@test.com");
  await page.getByLabel("Password").fill("secret");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/dashboard/);
});`,
            },
          },
          {
            id: "19",
            number: 19,
            title: "Page Object Model & test structure",
            theory: {
              what: "Page Object encapsulates selectors and actions (LoginPage.login(email, pass)) so specs stay readable and UI changes update one class.",
              why: "Maintainability at scale — interviewers ask how you avoid copy-paste selectors.",
              how: "pages/LoginPage.ts with methods; fixtures for authenticated context; data-testid on critical elements.",
              keyPoints: ["Encapsulate selectors", "Reuse login fixture", "data-testid"],
              interviewQuestions: [
                {
                  question: "How do you reduce duplication in Playwright suites?",
                  answer:
                    "Page objects, Playwright fixtures (loggedInPage), and storageState from global setup — run login once, reuse session across tests.",
                },
              ],
            },
          },
          {
            id: "20",
            number: 20,
            title: "React Testing Library (component tests)",
            theory: {
              what: "RTL renders components and queries like a user (getByRole, getByText). Tests behavior not implementation details.",
              why: "Complements Playwright — fast feedback on forms and hooks without full browser.",
              how: "Vitest/Jest + @testing-library/react; userEvent.click; mock API with MSW.",
              keyPoints: ["Query by role", "userEvent", "MSW for fetch"],
              interviewQuestions: [
                {
                  question: "RTL vs Playwright — when which?",
                  answer:
                    "RTL for component logic and validation messages in milliseconds. Playwright for cross-page flows, real routing, and RBAC across stack.",
                },
              ],
            },
            codeExample: {
              title: "RTL smoke test",
              code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";

test("shows error on empty submit", async () => {
  render(<LoginForm />);
  await userEvent.click(screen.getByRole("button", { name: /sign in/i }));
  expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
});`,
            },
          },
          {
            id: "21",
            number: 21,
            title: "Flaky tests & debugging",
            theory: {
              what: "Flakes fail intermittently — often timing, shared state, or external dependencies. Fix with deterministic waits, isolated data, and retries only as last resort.",
              why: "CI trust erodes when red builds are ignored.",
              how: "Playwright trace on first retry; avoid hard sleep; seed data per worker; quarantine flaky tests until fixed.",
              keyPoints: ["Trace viewer", "No arbitrary sleep", "Root cause > retry"],
              interviewQuestions: [
                {
                  question: "A test passes locally but fails in CI — what do you check?",
                  answer:
                    "Timezone/locale, env vars, parallel data clashes, headless timing, missing services in CI job, and artifact traces/screenshots from failed CI run.",
                },
              ],
            },
          },
          {
            id: "22",
            number: 22,
            title: "CI/CD test stages (GitLab / GitHub Actions)",
            priority: "🔥",
            theory: {
              what: "Pipeline stages: lint → unit tests → integration (may need Docker) → optional E2E on staging → build artifact. Fail fast on merge requests.",
              why: "Matches GitLab CI on resume — describe where mvn test and playwright run.",
              how: "GitLab: test job with services: postgres; cache .m2; artifacts: junit reports and Playwright HTML report.",
              keyPoints: ["MR gates", "JUnit XML reports", "Docker services in CI"],
              interviewQuestions: [
                {
                  question: "How would you add Playwright to GitLab CI?",
                  answer:
                    "Use official Playwright Docker image or npx playwright install --with-deps; start app under test; run npx playwright test; upload report artifact; allow failure only on flaky quarantine job if needed.",
                },
              ],
            },
            codeExample: {
              title: "GitLab CI test job (sketch)",
              code: `test:unit:
  image: eclipse-temurin:21
  script:
    - ./mvnw -q test
  artifacts:
    reports:
      junit: target/surefire-reports/TEST-*.xml`,
            },
          },
          {
            id: "23",
            number: 23,
            title: "2 YOE testing interview story (HRMS)",
            priority: "🔥",
            theory: {
              what: "Prepare a concise story: what you tested manually, what you automated (JUnit + Playwright), how CI blocked regressions, and one bug you caught before prod.",
              why: "Behavioral + technical blend — 'tell me about your testing approach on ZenyraHR'.",
              how: "STAR: Situation (HRMS release), Task (RBAC + multi-tenant), Action (Postman + Playwright + pipeline), Result (fewer regressions, faster feedback).",
              keyPoints: ["Manual for edge cases", "Automate smoke/critical", "CI on every MR"],
              interviewQuestions: [
                {
                  question: "Describe your testing strategy on your HRMS project.",
                  answer:
                    "Manual: explore RBAC and tenant isolation with Postman and UI charters. Automation: JUnit/Mockito for services, MockMvc for APIs, Playwright for login and employee CRUD smoke. CI runs unit tests on each merge; E2E on staging before release. Only claim tools and metrics you actually used.",
                },
              ],
            },
          },
          {
            id: "34",
            number: 34,
            title: "MSW (Mock Service Worker) for frontend tests",
            theory: {
              what: "MSW intercepts fetch/XHR in tests (and optionally dev) with handlers returning mock JSON — components run against realistic API shapes without backend.",
              why: "RTL tests stay fast and deterministic; E2E still validates real integration.",
              how: "setupServer in Vitest beforeAll; rest.get('/api/users', () => res(ctx.json([...]))); resetHandlers after each test.",
              keyPoints: ["Network-level mocks", "Same handlers in Storybook", "E2E still hits real API"],
              interviewQuestions: [
                {
                  question: "MSW vs mocking fetch in each test?",
                  answer:
                    "MSW centralizes API mocks, works across components, and mirrors production network path better than jest.spyOn(fetch) per file.",
                },
              ],
            },
          },
          {
            id: "35",
            number: 35,
            title: "Parallel runs & sharding in Playwright",
            theory: {
              what: "Playwright runs tests in parallel workers locally; CI shards split suite across machines (shard 1/3, 2/3, 3/3) to keep pipeline time low.",
              why: "E2E suites grow — parallelism without shared DB clashes needs design.",
              how: "workers in config; unique test users per worker; CI matrix shard index; merge HTML reports.",
              keyPoints: ["Isolate test data", "Shard in GitLab matrix", "Merge reports"],
              interviewQuestions: [
                {
                  question: "Why do parallel E2E tests fail on login?",
                  answer:
                    "Shared single user session or DB unique constraints — create tenants/users per worker or serialize auth setup with storageState per worker id.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "performance-security-qa",
        title: "Performance, security & accessibility",
        icon: "🛡️",
        heroTitle: "🛡️ Non-functional testing for QA",
        heroSubtitle: "Load smoke, OWASP-oriented checks, and accessibility basics",
        heroGradient: "from-rose-600 via-orange-600 to-amber-700",
        concepts: [
          {
            id: "36",
            number: 36,
            title: "Performance & load testing (k6 / JMeter)",
            theory: {
              what: "Load tests simulate many virtual users to measure latency, throughput, and error rate under stress. Smoke load: small VUs on critical APIs.",
              why: "2 YOE candidates should know basics even if specialists own full perf testing.",
              how: "k6 script: http.get with thresholds p(95)<500; run in CI nightly; correlate with DB slow query logs.",
              keyPoints: ["p95/p99 thresholds", "Ramp-up VUs", "Not functional correctness"],
              interviewQuestions: [
                {
                  question: "What would you load-test on an HRMS?",
                  answer:
                    "Paginated employee list and login under expected concurrent HR users; watch DB connection pool, p95 latency, and error rate — not payroll E2E unless isolated env.",
                },
              ],
            },
            codeExample: {
              title: "k6 smoke script",
              code: `import http from "k6/http";
import { check, sleep } from "k6";

export const options = { vus: 10, duration: "30s" };

export default function () {
  const res = http.get("https://staging.example.com/api/health");
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}`,
            },
          },
          {
            id: "37",
            number: 37,
            title: "Security testing mindset for QA",
            priority: "🔥",
            theory: {
              what: "QA validates authz/authn, input validation, sensitive data exposure, and misuse cases — aligned with OWASP Top 10 categories at a high level.",
              why: "Full-stack hires expected to test RBAC and basic injection/XSS attempts safely in staging.",
              how: "Checklist: broken access control, JWT expiry, mass assignment, verbose errors, HTTPS-only cookies.",
              keyPoints: ["OWASP awareness", "IDOR tests", "No testing prod destructively"],
              interviewQuestions: [
                {
                  question: "How do you test for broken access control without tools?",
                  answer:
                    "Two users/roles/tokens; swap IDs in URLs and bodies; attempt admin verbs as standard user; verify 403/404 and audit log entries.",
                },
              ],
            },
          },
          {
            id: "38",
            number: 38,
            title: "Accessibility (a11y) testing",
            theory: {
              what: "Verify keyboard navigation, focus order, labels for inputs, color contrast, and screen reader names — WCAG 2.x Level AA is a common target.",
              why: "HRMS and public sites increasingly require a11y sign-off.",
              how: "axe DevTools or @axe-core/playwright; manual Tab-through forms; check aria-label on icon buttons.",
              keyPoints: ["Keyboard-only flows", "axe automation", "Semantic HTML"],
              interviewQuestions: [
                {
                  question: "Quick a11y checks on a login form.",
                  answer:
                    "Labels tied to inputs, visible focus ring, error announced (aria-live), submit reachable by keyboard, sufficient contrast on error text.",
                },
              ],
            },
          },
          {
            id: "39",
            number: 39,
            title: "Test environment strategy (dev / QA / staging)",
            theory: {
              what: "Each environment has purpose: dev for active work, QA for formal execution, staging mirrors prod for E2E/UAT. Data and configs differ; secrets rotated.",
              why: "Interview question: 'Where do you run which tests?'",
              how: "Unit/integration in CI; E2E on ephemeral staging; no E2E against prod; feature flags tested in staging.",
              keyPoints: ["Parity staging≈prod", "No prod data in lower envs", "Feature flags"],
              interviewQuestions: [
                {
                  question: "Should Playwright run against production?",
                  answer:
                    "Generally no — use staging with prod-like config; if synthetic monitors hit prod, use read-only checks with dedicated credentials and strict scope.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "advanced-automation",
        title: "BDD, contracts & tooling",
        icon: "🔬",
        heroTitle: "🔬 BDD, contract tests & tool choices",
        heroSubtitle: "Cucumber, OpenAPI contracts, Selenium comparison, TestNG awareness",
        heroGradient: "from-slate-700 via-zinc-800 to-slate-900",
        concepts: [
          {
            id: "40",
            number: 40,
            title: "BDD with Cucumber & Gherkin",
            theory: {
              what: "Behavior-Driven Development describes scenarios in Given/When/Then Gherkin; step definitions bind to automation (Java + Selenium/REST Assured).",
              why: "Some Java teams use Cucumber for readable acceptance tests — know the pattern.",
              how: "Feature file → step defs → glue to app; keep steps reusable; avoid giant scenarios.",
              keyPoints: ["Given/When/Then", "Living documentation", "Don't over-BDD unit level"],
              interviewQuestions: [
                {
                  question: "Pros and cons of Cucumber on a small team?",
                  answer:
                    "Pros: business-readable scenarios, shared language. Cons: maintenance of step defs, slow feedback if all scenarios are E2E — use for key acceptance paths only.",
                },
              ],
            },
            codeExample: {
              title: "Gherkin example",
              code: `Feature: Employee login
  Scenario: Valid HR user sees dashboard
    Given an active HR user exists
    When they log in with valid credentials
    Then they should see the dashboard`,
            },
          },
          {
            id: "41",
            number: 41,
            title: "Contract & API compatibility testing",
            theory: {
              what: "Consumers define expected API contract; providers verify they do not break it (Spring Cloud Contract, Pact, or OpenAPI diff in CI).",
              why: "Microservices and mobile clients need confidence backend changes do not break clients.",
              how: "Generate contracts from consumer tests or maintain OpenAPI; fail build on breaking field removal without version bump.",
              keyPoints: ["Consumer-driven contracts", "OpenAPI diff", "Version APIs"],
              interviewQuestions: [
                {
                  question: "How is contract testing different from E2E?",
                  answer:
                    "Contract tests validate message/API shape between services in isolation — fast and targeted. E2E validates full deployed stack behavior including UI and DB.",
                },
              ],
            },
          },
          {
            id: "42",
            number: 42,
            title: "Selenium vs Playwright vs Cypress",
            theory: {
              what: "Selenium WebDriver: classic, grid-based, more flaky waits. Playwright: modern auto-wait, trace, multi-tab. Cypress: dev-friendly, mostly Chromium, in-browser runner.",
              why: "Interview comparison — justify Playwright on your resume while acknowledging Selenium legacy.",
              how: "Pick Playwright for new Java/TS E2E; Selenium if existing grid investment; Cypress for small FE-only teams.",
              keyPoints: ["Auto-wait matters", "CI parallelism", "Team skillset"],
              interviewQuestions: [
                {
                  question: "Would you migrate Selenium tests to Playwright?",
                  answer:
                    "Incrementally: port critical smoke first, shared page objects, run both in parallel during transition, use Playwright trace to stabilize flaky Selenium cases.",
                },
              ],
            },
          },
          {
            id: "43",
            number: 43,
            title: "TestNG vs JUnit (awareness)",
            theory: {
              what: "TestNG is an alternative Java test runner with testng.xml suites, parallel config at suite level, and data providers — common in older Selenium frameworks.",
              why: "Legacy projects still mention TestNG on job descriptions.",
              how: "JUnit 5 is default in Spring Boot 3; know TestNG @Test, groups, and that concepts map to JUnit 5 equivalents.",
              keyPoints: ["JUnit 5 = modern default", "TestNG suites", "Parallel config"],
              interviewQuestions: [
                {
                  question: "DataProvider in TestNG vs JUnit?",
                  answer:
                    "TestNG @DataProvider feeds multiple rows; JUnit 5 uses @MethodSource/@CsvSource — same idea, different API.",
                },
              ],
            },
          },
          {
            id: "44",
            number: 44,
            title: "Shift-left, TDD & collaboration with devs",
            priority: "🔥",
            theory: {
              what: "Shift-left: involve testing early (requirements review, API design, testability). TDD: write failing test first then code — dev practice QA supports with acceptance criteria.",
              why: "Culture question on agile teams.",
              how: "Three Amigos (BA/dev/QA), review OpenAPI before implementation, agree test data and hooks (data-testid) upfront.",
              keyPoints: ["Early review", "Testable APIs", "Shared ownership of quality"],
              interviewQuestions: [
                {
                  question: "How do you shift-left on a new REST endpoint?",
                  answer:
                    "Review OpenAPI for validation and error codes before coding; agree Postman examples; add MockMvc/contract tests in same MR as controller; manual exploratory charter on staging same sprint.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "selenium-karate-mobile",
        title: "Selenium, Karate & Appium",
        icon: "🤖",
        heroTitle: "🤖 Selenium WebDriver, Karate DSL & Appium",
        heroSubtitle: "Hands-on patterns for legacy UI grids, API-in-one-file tests, and mobile automation",
        heroGradient: "from-blue-700 via-indigo-800 to-violet-900",
        concepts: [
          {
            id: "45",
            number: 45,
            title: "Selenium WebDriver basics (Java)",
            priority: "🔥",
            theory: {
              what: "Selenium WebDriver drives a real browser via language bindings (Java: WebDriver driver = new ChromeDriver()). You locate elements (By.id, By.cssSelector) and interact (click, sendKeys).",
              why: "Still common in enterprise Java QA — interviews ask even if you use Playwright day to day.",
              how: "Add selenium-java dependency; use WebDriverManager for drivers; always quit() in @AfterEach.",
              keyPoints: ["WebDriver API", "By locators", "driver.quit() in cleanup"],
              interviewQuestions: [
                {
                  question: "What is the difference between WebDriver and WebElement?",
                  answer:
                    "WebDriver controls the browser session (navigate, manage windows). WebElement is a handle to one DOM node you locate and interact with.",
                },
              ],
            },
            codeExample: {
              title: "Selenium login smoke",
              code: `WebDriver driver = new ChromeDriver();
driver.get("http://localhost:5173/login");
driver.findElement(By.id("email")).sendKeys("hr@test.com");
driver.findElement(By.id("password")).sendKeys("secret");
driver.findElement(By.cssSelector("button[type=submit]")).click();
assertTrue(driver.getCurrentUrl().contains("dashboard"));
driver.quit();`,
            },
          },
          {
            id: "46",
            number: 46,
            title: "Selenium waits: implicit, explicit & fluent",
            theory: {
              what: "Implicit wait sets global timeout for findElement. Explicit WebDriverWait waits until ExpectedConditions (element visible, clickable). FluentWait polls with custom interval.",
              why: "Most Selenium flakes are fixed with explicit waits — never Thread.sleep in production tests.",
              how: "Prefer explicit wait per critical step; avoid mixing long implicit + explicit confusingly.",
              keyPoints: ["No Thread.sleep", "WebDriverWait + ExpectedConditions", "StaleElementReference → re-find"],
              interviewQuestions: [
                {
                  question: "Why do Selenium tests get StaleElementReferenceException?",
                  answer:
                    "DOM re-rendered after you found the element (React SPA). Re-locate element or wait for stability, use expectedConditions.refreshed, or interact after network idle.",
                },
              ],
            },
            codeExample: {
              title: "Explicit wait",
              code: `WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement btn = wait.until(
    ExpectedConditions.elementToBeClickable(By.cssSelector("button[type=submit]"))
);
btn.click();`,
            },
          },
          {
            id: "47",
            number: 47,
            title: "Selenium Page Object Model",
            theory: {
              what: "Page class encapsulates locators and actions (@FindBy fields, methods like loginAs()). Tests call page methods, not raw selectors.",
              why: "Same pattern as Playwright page objects — shows maintainable automation design.",
              how: "PageFactory.initElements in Java; one package per app area; base page with common waits.",
              keyPoints: ["@FindBy", "Reuse across tests", "UI change = one class"],
              interviewQuestions: [
                {
                  question: "How does POM help when the login button id changes?",
                  answer:
                    "Update locator once in LoginPage; all tests calling login() keep working — tests express intent not CSS.",
                },
              ],
            },
          },
          {
            id: "48",
            number: 48,
            title: "Selenium Grid & remote browsers",
            theory: {
              what: "Selenium Grid runs browsers on remote nodes — tests use RemoteWebDriver URL. Enables parallel cross-browser in CI farms.",
              why: "Legacy enterprise setups; understand architecture even if you use Playwright sharding instead.",
              how: "Hub + nodes; capabilities for browserName/version; Docker selenoid/selenium grid images.",
              keyPoints: ["RemoteWebDriver URL", "Capabilities", "Parallel suites in TestNG"],
              interviewQuestions: [
                {
                  question: "Grid vs local ChromeDriver trade-off?",
                  answer:
                    "Grid scales parallel browsers and OS mix; adds network hop and ops complexity. Local is fine for dev; grid/selenoid for CI parallelism.",
                },
              ],
            },
          },
          {
            id: "49",
            number: 49,
            title: "Karate DSL — API tests in one file",
            priority: "🔥",
            theory: {
              what: "Karate combines API test DSL, assertions, and data-driven scenarios in .feature files without Java step glue. Built on Cucumber syntax with embedded JSON and JS for helpers.",
              why: "Popular for Java teams wanting Postman-like speed with Git versioning and CI — good interview differentiator.",
              how: "Maven karate-junit5; src/test/java/karate/login.feature; run with @Karate.Test builder.",
              keyPoints: ["No Java step defs for API", "built-in JSON assertions", "Reuse env config"],
              interviewQuestions: [
                {
                  question: "When choose Karate over REST Assured?",
                  answer:
                    "Karate: faster for QA engineers to write readable API scenarios in feature files. REST Assured: pure Java, tighter with complex programming logic and Spring tests.",
                },
              ],
            },
            codeExample: {
              title: "Karate API feature",
              code: `Feature: login API

Scenario: valid credentials
  Given url 'http://localhost:8080'
  And path 'api/auth/login'
  And request { email: 'hr@test.com', password: 'secret' }
  When method post
  Then status 200
  And match response.accessToken == '#string'`,
            },
          },
          {
            id: "50",
            number: 50,
            title: "Karate: data-driven & chaining calls",
            theory: {
              what: "Scenario Outline with Examples tables loops rows. After login, store token and call protected APIs in the same scenario using karate.configure or response fields.",
              why: "Shows practical Karate fluency beyond single GET.",
              how: "def token = response.accessToken; header Authorization = 'Bearer ' + token; call read('employees.feature')",
              keyPoints: ["Scenario Outline", "Token chaining", "call read() for modular features"],
              interviewQuestions: [
                {
                  question: "How do you reuse login across Karate features?",
                  answer:
                    "Common auth.feature with @ignore tag run via callonce, or Background section that obtains token and sets default headers for the scenario.",
                },
              ],
            },
          },
          {
            id: "51",
            number: 51,
            title: "Karate UI (browser) testing",
            theory: {
              what: "Karate can drive browser UI via built-in driver (WebDriver under the hood) with concise syntax for click/input — same stack as API tests.",
              why: "One toolchain for API + light UI smoke without separate Selenium Java classes.",
              how: "driver chrome; driver '#email' input 'user@test.com'; optional — many teams still pair Karate API + Playwright UI.",
              keyPoints: ["Same project as API Karate", "Good for small UI smoke", "Playwright for heavy UI"],
              interviewQuestions: [
                {
                  question: "Karate UI vs Playwright for HRMS?",
                  answer:
                    "Karate UI suits quick API+UI in one repo for QA-authored smoke. Playwright better for complex RBAC flows, traces, and React-heavy SPAs.",
                },
              ],
            },
          },
          {
            id: "52",
            number: 52,
            title: "Appium — mobile automation overview",
            priority: "🔥",
            theory: {
              what: "Appium uses WebDriver protocol to automate native, hybrid, and mobile web apps on Android/iOS — tests written in Java, JS, etc.",
              why: "If interviewer asks mobile strategy — know basics even for responsive web + Playwright mobile emulation.",
              how: "Appium server + client; DesiredCapabilities for platform/device; locate by accessibility id, xpath, or id.",
              keyPoints: ["Cross-platform protocol", "Real device vs emulator", "Not same as responsive web test"],
              interviewQuestions: [
                {
                  question: "Appium vs manual testing on real devices?",
                  answer:
                    "Automate regression on stable flows (login, checkout); manual for new features, gestures, OS-specific UI, and app store builds; use device farm (BrowserStack, Sauce) for matrix.",
                },
              ],
            },
          },
          {
            id: "53",
            number: 53,
            title: "Appium capabilities & locators",
            theory: {
              what: "Capabilities: platformName, deviceName, appPackage/appActivity (Android), bundleId (iOS), automationName (UiAutomator2/XCUITest). Prefer accessibility id over brittle xpath.",
              why: "Locator strategy interviews apply to mobile too.",
              how: "Appium Inspector to find ids; wait helpers similar to Selenium explicit waits.",
              keyPoints: ["accessibility id preferred", "UiAutomator2", "app path or installed app"],
              interviewQuestions: [
                {
                  question: "Why avoid long xpath on mobile?",
                  answer:
                    "Hierarchy deep and brittle across OS versions; accessibility id or resource-id (Android) / name (iOS) survive layout tweaks better.",
                },
              ],
            },
            codeExample: {
              title: "Appium capabilities (Android sketch)",
              code: `DesiredCapabilities caps = new DesiredCapabilities();
caps.setCapability("platformName", "Android");
caps.setCapability("deviceName", "emulator-5554");
caps.setCapability("app", "/path/app-debug.apk");
caps.setCapability("automationName", "UiAutomator2");
AppiumDriver driver = new AndroidDriver(new URL("http://127.0.0.1:4723"), caps);`,
            },
          },
          {
            id: "54",
            number: 54,
            title: "Mobile web vs native app testing",
            theory: {
              what: "Mobile web: site in mobile browser — test with Playwright device profiles or real devices. Native/hybrid: install APK/IPA — needs Appium or vendor SDK tools.",
              why: "Clarify scope on projects (Anmole responsive site vs hypothetical app).",
              how: "Playwright emulate iPhone for responsive HRMS; Appium when React Native/Flutter app exists.",
              keyPoints: ["Playwright emulation = mobile web", "Appium = installed app", "Different release pipelines"],
              interviewQuestions: [
                {
                  question: "How do you test responsive layout without Appium?",
                  answer:
                    "Playwright projects with viewport + user-agent; manual devices spot-check; Lighthouse mobile audit; visual diff optional.",
                },
              ],
            },
          },
          {
            id: "55",
            number: 55,
            title: "Choosing Selenium vs Playwright vs Karate vs Appium",
            priority: "🔥",
            theory: {
              what: "Decision matrix: team skills, app type (web SPA, API-only, mobile native), CI infra, and existing suites. Often mix tools — not one winner.",
              why: "Senior-style interview: justified toolchain for 2 YOE full-stack QA contribution.",
              how: "Default stack: JUnit + MockMvc + Playwright web E2E + Postman/Karate API + manual exploratory; add Selenium/Appium only when legacy/mobile demands.",
              keyPoints: ["Fit tool to layer", "Maintainability > novelty", "CI time budget"],
              interviewQuestions: [
                {
                  question: "You inherit 200 Selenium tests — what do you do?",
                  answer:
                    "Assess flake rate and coverage map; stabilize with explicit waits and POM cleanup; port P0 smoke to Playwright; run both in CI during migration; delete duplicate paths once Playwright green.",
                },
              ],
            },
          },
        ],
      },
    ],
    "testing"
  ),
};