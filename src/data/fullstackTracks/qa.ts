import type { FullStackTrack } from "../fullstackTrackTypes";

export const qaTrack: FullStackTrack = {
  layoutTitle: "QA & SDET Interview Prep (Fresher)",
  layoutSubtitle: "Manual testing, STLC, test design techniques, bug lifecycle, Postman API testing, SQL for QA, Selenium & Playwright",
  accent: "emerald",
  defaultSectionId: "testing-fundamentals",
  sections: [
    {
      id: "testing-fundamentals",
      title: "1. Testing Fundamentals",
      icon: "🧪",
      heroTitle: "🧪 Software Testing Fundamentals & Process",
      heroSubtitle: "Core testing principles, SDLC vs STLC, Verification vs Validation, and Agile QA workflows",
      heroGradient: "from-emerald-600 via-teal-700 to-cyan-800",
      concepts: [
        {
          id: "qa1",
          number: 1,
          title: "What is Software Testing & 7 Principles",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Software testing is the process of evaluating and verifying that a software product works as expected, meets business requirements, and is free of critical defects before reaching end users.",
            why: "Finding bugs early in development is exponentially cheaper than fixing them in production. Testing reduces business risk, protects brand trust, and ensures reliability.",
            how: "Execute both static reviews (requirements/code) and dynamic tests (running the app) guided by ISTQB's 7 Testing Principles.",
            keyPoints: [
              "1. Testing shows the presence of defects, not their absence (cannot prove 100% bug-free)",
              "2. Exhaustive testing is impossible (use risk-based testing & test design techniques)",
              "3. Early testing saves time and money (Shift-Left testing)",
              "4. Defect clustering (Pareto 80/20 rule: ~80% of bugs come from ~20% of modules)",
              "5. Pesticide paradox (repeating the same tests stops finding new bugs; update test cases)",
              "6. Testing is context-dependent (e-commerce vs banking vs medical device)",
              "7. Absence-of-errors fallacy (bug-free software is useless if it doesn't meet user needs)",
            ],
            interviewQuestions: [
              {
                question: "Can we achieve 100% bug-free software? Why or why not?",
                answer: "No. According to the principles of testing, exhaustive testing (testing every possible input combination and path) is impossible, and testing can only show the presence of defects, not prove their complete absence.",
              },
              {
                question: "What is the Pesticide Paradox?",
                answer: "If the same set of test cases is executed repeatedly over time, they will eventually stop finding new defects. To overcome this, test cases must be regularly reviewed, updated, and supplemented with new scenarios.",
              },
            ],
          },
        },
        {
          id: "qa2",
          number: 2,
          title: "SDLC vs STLC (Software Testing Life Cycle)",
          priority: "🔥 Very High Priority",
          theory: {
            what: "SDLC (Software Development Life Cycle) covers the entire end-to-end process of building software. STLC (Software Testing Life Cycle) is a subset of SDLC focused specifically on the phases of testing activities.",
            why: "Interviewers ask about STLC to see if you understand that QA does not start only after coding finishes—QA starts right at requirement analysis.",
            how: "Follow the 6 standard STLC phases, each with defined Entry Criteria and Exit Criteria.",
            keyPoints: [
              "1. Requirement Analysis: Review SRS/user stories, identify testable requirements, raise ambiguities",
              "2. Test Planning: Define scope, effort estimation, tools, resources, and risks (Test Plan)",
              "3. Test Case Development: Write test scenarios, test cases, and prepare test data",
              "4. Test Environment Setup: Configure hardware, OS, browsers, database, and test builds",
              "5. Test Execution: Run test cases, log actual vs expected results, report defects & retest",
              "6. Test Cycle Closure: Prepare Test Summary Report, defect metrics, and lessons learned",
            ],
            interviewQuestions: [
              {
                question: "What are the phases of STLC and when does QA start?",
                answer: "STLC has 6 phases: Requirement Analysis, Test Planning, Test Case Development, Test Environment Setup, Test Execution, and Test Closure. QA starts early during Requirement Analysis (Shift-Left) to catch requirement gaps before coding begins.",
              },
              {
                question: "What are Entry and Exit Criteria in STLC?",
                answer: "Entry Criteria are prerequisites required before a testing phase can start (e.g., approved SRS, deployed build, test environment ready). Exit Criteria are conditions that must be met to close a phase (e.g., 100% test execution, zero open Severity-1/Critical bugs).",
              },
            ],
          },
          codeExample: {
            title: "SDLC vs STLC Comparison",
            code: `/*
=============================================================================
SDLC vs STLC
=============================================================================
Aspect          | SDLC                             | STLC
----------------+----------------------------------+-------------------------
Full Form       | Software Development Life Cycle  | Software Testing Life Cycle
Goal            | Build & deliver the complete app | Ensure quality & find bugs
Phases          | Req -> Design -> Dev -> Test ->  | Req Analysis -> Planning ->
                | Deploy -> Maintenance            | Design -> Env -> Exec -> Close
Team Involved   | PM, BA, Architects, Devs, QA     | Primarily QA / SDET team
Output          | Working software product         | Tested, quality-verified build
=============================================================================
*/`,
          },
        },
        {
          id: "qa3",
          number: 3,
          title: "Verification vs Validation",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Verification (Static Testing) checks whether we are building the product right—reviewing documents, designs, and code without executing the software. Validation (Dynamic Testing) checks whether we are building the right product—executing the software to verify behavior.",
            why: "Separating static reviews from dynamic execution helps teams catch requirement and design flaws before a single line of code is deployed.",
            how: "Verification uses walkthroughs, inspections, and peer reviews; Validation uses functional, integration, system, and UAT execution.",
            keyPoints: [
              "Verification = Static Testing = 'Are we building the product right?' (No code execution)",
              "Validation = Dynamic Testing = 'Are we building the right product?' (Code is executed)",
              "Verification examples: Requirement reviews, Design reviews, Code reviews, Walkthroughs",
              "Validation examples: Unit testing, Integration testing, System testing, UAT",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Verification and Validation with examples?",
                answer: "Verification is static testing without executing code (e.g., reviewing SRS documents, design specs, or code walkthroughs) to ensure we build the product right. Validation is dynamic testing where we execute the application (e.g., functional testing, UAT) to ensure we built the right product.",
              },
            ],
          },
        },
        {
          id: "qa4",
          number: 4,
          title: "Agile & Scrum for QA Freshers",
          priority: "⭐ Core Concept",
          theory: {
            what: "In Agile Scrum, development and testing happen concurrently inside short time-boxed iterations called Sprints (typically 2 weeks), rather than waiting until the end like in Waterfall.",
            why: "Most modern software companies use Agile/Scrum. Interviewers want to know how a QA works daily alongside developers and Product Owners.",
            how: "Participate in Sprint Planning, Daily Stand-up, Sprint Review/Demo, and Sprint Retrospective; verify Acceptance Criteria against Definition of Done (DoD).",
            keyPoints: [
              "Sprint Planning: Estimate QA effort (story points) and clarify Acceptance Criteria",
              "Daily Stand-up (15 min): Share yesterday's testing progress, today's plan, and blockers",
              "Definition of Ready (DoR): Story has clear requirements & designs before dev/QA starts",
              "Definition of Done (DoD): Code reviewed, all test cases passed, no critical bugs, ready to ship",
              "Sprint Retrospective: Discuss what went well, what didn't, and action items to improve",
            ],
            interviewQuestions: [
              {
                question: "What is the role of a QA tester in an Agile Scrum team?",
                answer: "In Agile, QA participates from day one: clarifying acceptance criteria during Sprint Planning, writing test cases while developers code, testing stories continuously within the sprint, logging bugs in Jira, demoing features in Sprint Review, and contributing to process improvements in Retrospectives.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "testing-types",
      title: "2. Testing Types & Levels",
      icon: "🔍",
      heroTitle: "🔍 Testing Levels & Types",
      heroSubtitle: "Unit, Integration, System, UAT, Smoke vs Sanity, Regression vs Retesting, Black-box vs White-box",
      heroGradient: "from-blue-600 via-indigo-700 to-violet-800",
      concepts: [
        {
          id: "qa5",
          number: 5,
          title: "4 Levels of Software Testing",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Testing progresses through four structured levels from smallest isolated code units to full end-to-end user acceptance: Unit, Integration, System, and User Acceptance Testing (UAT).",
            why: "Testing at each level isolates bugs to the exact layer where they occur—logic bugs in Unit, interface bugs in Integration, workflow bugs in System, and business mismatch in UAT.",
            how: "Developers write Unit tests; Devs/QA run Integration tests; QA runs System tests; Business users/Clients sign off on UAT.",
            keyPoints: [
              "1. Unit Testing: Testing individual functions/methods/classes in isolation (done by Developers using JUnit/Jest/Pytest)",
              "2. Integration Testing: Testing data flow and interfaces between combined modules or APIs (Top-down, Bottom-up, Big Bang)",
              "3. System Testing: End-to-end testing of the complete, integrated application against requirements (done by QA)",
              "4. UAT (User Acceptance Testing): Final validation by clients/end-users (Alpha & Beta testing) before production release",
            ],
            interviewQuestions: [
              {
                question: "Explain the 4 levels of software testing and who performs each.",
                answer: "1. Unit Testing (individual code units, performed by Developers). 2. Integration Testing (module-to-module or API interactions, performed by Devs/QA). 3. System Testing (complete end-to-end application behavior, performed by QA). 4. UAT (business readiness validation, performed by Clients/Product Owners).",
              },
            ],
          },
        },
        {
          id: "qa6",
          number: 6,
          title: "Smoke vs Sanity vs Regression vs Retesting",
          priority: "🔥 Very High Priority",
          theory: {
            what: "These four are the most frequently compared testing types in fresher QA interviews. Each serves a distinct purpose when a new build or bug fix arrives.",
            why: "Knowing when to run Smoke, Sanity, Retesting, or Regression prevents wasting hours testing a broken build or missing side-effect bugs.",
            how: "Build arrives -> Run Smoke -> If pass, run Retesting for bug fixes & Sanity for quick checks -> Before release, run Regression.",
            keyPoints: [
              "Smoke Testing: Broad & shallow check on a new build to verify critical core features work ('Build Verification Testing')",
              "Sanity Testing: Narrow & deep check after minor bug fixes/changes to verify the specific area works without running full regression",
              "Retesting: Re-executing the exact failed test case with the same data after a developer fixes a bug to verify the fix",
              "Regression Testing: Re-running existing passed test cases to ensure new code or bug fixes did NOT break existing functionality",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Smoke Testing and Sanity Testing?",
                answer: "Smoke Testing is a wide, shallow check performed on an unstable/new build to verify core critical flows work before accepting it for detailed testing. Sanity Testing is a narrow, deep check performed on a stable build after minor changes or bug fixes to verify that specific functionality works.",
              },
              {
                question: "What is the difference between Retesting and Regression Testing?",
                answer: "Retesting verifies that a specific bug fix works by re-running the exact failed test case. Regression Testing ensures that the bug fix or new feature hasn't unintentionally broken other existing, previously working features.",
              },
            ],
          },
          codeExample: {
            title: "Quick Comparison Matrix",
            code: `/*
=============================================================================
SMOKE vs SANITY vs RETESTING vs REGRESSION
=============================================================================
Type        | Scope            | When Performed
------------+------------------+---------------------------------------------
Smoke       | Wide & Shallow   | New build deployed; check if build is testable
Sanity      | Narrow & Deep    | Minor fix/change; verify specific module
Retesting   | Specific Bug     | Dev fixed a defect; re-run failed test case
Regression  | Existing Suite   | After code change/release; ensure no side effects
=============================================================================
*/`,
          },
        },
        {
          id: "qa7",
          number: 7,
          title: "Black-Box, White-Box & Grey-Box Testing",
          priority: "🔥 High Priority",
          theory: {
            what: "Testing approaches categorized by how much internal code visibility the tester has.",
            why: "Manual QA primarily performs Black-Box testing, while SDETs and Developers combine White-Box and Grey-Box testing for deeper coverage.",
            how: "Black-Box tests inputs/outputs via UI or API; White-Box inspects code paths, branches, and loops; Grey-Box combines UI testing with DB/API/log inspection.",
            keyPoints: [
              "Black-Box Testing: No knowledge of internal code; tests behavior against requirements (BVA, Equivalence Partitioning)",
              "White-Box Testing: Full knowledge of internal code structure; tests code coverage, branches, statements (Unit testing)",
              "Grey-Box Testing: Partial internal knowledge (e.g., DB schema, API docs, logs) used to design better integration/E2E tests",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Black-Box and White-Box testing?",
                answer: "Black-Box testing evaluates software functionality from the user's perspective without knowing the internal source code (e.g., System/UAT testing). White-Box testing examines internal code logic, paths, and conditions (e.g., Unit testing).",
              },
            ],
          },
        },
        {
          id: "qa8",
          number: 8,
          title: "Functional vs Non-Functional Testing",
          priority: "⭐ Core Concept",
          theory: {
            what: "Functional testing verifies WHAT the system does (features, calculations, workflows). Non-functional testing verifies HOW WELL the system performs (speed, scalability, security, usability).",
            why: "A login feature that works functionally but takes 15 seconds to respond or leaks passwords in plaintext still fails production quality.",
            how: "Functional tests validate business rules; Non-functional tests use tools like JMeter/k6 (Load), OWASP ZAP (Security), and Lighthouse (Performance/a11y).",
            keyPoints: [
              "Functional: Unit, Integration, System, Smoke, Sanity, Regression, UAT",
              "Performance Testing: Load testing (expected traffic), Stress testing (beyond limits), Spike testing",
              "Security Testing: Authentication, Authorization, SQL Injection, XSS, CSRF",
              "Usability & Accessibility (a11y): Ease of use, keyboard navigation, screen-reader support",
              "Compatibility Testing: Cross-browser (Chrome, Firefox, Safari) & Cross-device (Mobile, Desktop)",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Load Testing and Stress Testing?",
                answer: "Load Testing checks how the system behaves under expected normal and peak user traffic (e.g., 1,000 concurrent users). Stress Testing pushes the system beyond its maximum capacity to find its breaking point and see how gracefully it recovers.",
              },
            ],
          },
        },
        {
          id: "qa25",
          number: 25,
          title: "Monkey, Gorilla, Ad-hoc & Data Flow Testing",
          priority: "⭐ Core Concept",
          theory: {
            what: "Unscripted and white-box data-lifecycle testing techniques frequently asked in QA interviews to check breadth of testing vocabulary.",
            why: "Random/unstructured testing catches unexpected crashes that scripted happy-path tests miss, while Data Flow testing catches uninitialized or unused variable bugs.",
            how: "Use Monkey/Gorilla testing for stability stress checks; use Data Flow testing during static/white-box code analysis.",
            keyPoints: [
              "Monkey Testing: Feeding completely random inputs/clicks without predefined test cases to see if the app crashes (dumb/smart monkey)",
              "Gorilla Testing: Repeatedly and heavily testing one specific module/feature to verify its robustness",
              "Ad-hoc Testing: Informal, unstructured testing without documentation, driven by tester intuition",
              "Data Flow Testing: White-box technique tracking variable lifecycle (Define -> Use -> Kill) to spot uninitialized variables or memory leaks",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Monkey Testing and Gorilla Testing?",
                answer: "Monkey Testing applies random inputs across the entire application without test cases to check if it crashes. Gorilla Testing focuses intensely on one specific module, testing it repeatedly with varied inputs to ensure that module is rock-solid.",
              },
            ],
          },
        },
        {
          id: "qa26",
          number: 26,
          title: "Risk-Based Testing & Build Acceptance Testing (BAT)",
          priority: "🔥 High Priority",
          theory: {
            what: "Risk-Based Testing prioritizes test execution based on the likelihood and business impact of failure. Build Acceptance Testing (BAT) is a formal automated/manual gate to decide whether a new build is stable enough for QA.",
            why: "When release deadlines are tight, you cannot run every test equally—high-risk payment/auth flows must run first.",
            how: "Assess Risk = Probability × Impact; run BAT (Smoke suite) on every new CI build before full QA.",
            keyPoints: [
              "Risk-Based Testing: Test high-impact, high-probability features first (e.g., checkout, login, data writes)",
              "Build Acceptance Testing (BAT): Often synonymous with Smoke Testing—verifies build stability before deeper testing",
              "If BAT fails, reject the build immediately and return it to developers",
            ],
            interviewQuestions: [
              {
                question: "How do you prioritize testing when you have very little time before a release?",
                answer: "I apply Risk-Based Testing: first run Smoke/BAT to confirm core flows work, then prioritize high-risk business features (authentication, payments, data integrity) and recently modified areas, deferring low-risk cosmetic checks if time is strictly limited.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "test-design",
      title: "3. Test Design Techniques",
      icon: "📐",
      heroTitle: "📐 Black-Box Test Design Techniques",
      heroSubtitle: "Equivalence Partitioning, Boundary Value Analysis (BVA), Decision Tables, and State Transition",
      heroGradient: "from-indigo-600 via-purple-700 to-pink-800",
      concepts: [
        {
          id: "qa9",
          number: 9,
          title: "Equivalence Partitioning (EP) & Boundary Value Analysis (BVA)",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Equivalence Partitioning divides input data into valid and invalid classes where all values in a class are expected to behave identically. Boundary Value Analysis tests the exact edges of those partitions because most bugs happen at boundaries.",
            why: "Since you cannot test every number from -infinity to +infinity, EP + BVA give maximum defect detection with minimal test cases.",
            how: "For an age field accepting 18 to 60: Invalid (<18), Valid (18-60), Invalid (>60). BVA tests: 17, 18, 19, 59, 60, 61.",
            keyPoints: [
              "Equivalence Partitioning: Pick 1 representative value from each valid & invalid partition",
              "Boundary Value Analysis (BVA): Test Min-1, Min, Min+1, Max-1, Max, Max+1",
              "Most off-by-one errors (`>` instead of `>=`) are caught by BVA",
            ],
            interviewQuestions: [
              {
                question: "If an input field accepts values from 1 to 100, how do you apply EP and BVA?",
                answer: "Equivalence Partitions: Invalid (<1, e.g., -5), Valid (1-100, e.g., 50), Invalid (>100, e.g., 150). Boundary Value Analysis: Test the exact edges: 0, 1, 2 (lower boundary) and 99, 100, 101 (upper boundary).",
              },
            ],
          },
          codeExample: {
            title: "EP & BVA Example (Age Field: 18 to 60)",
            code: `/*
Requirement: Age input accepts integer values from 18 to 60 (inclusive).

1. Equivalence Partitioning (EP):
   - Partition 1 (Invalid): < 18    -> Test with: 10 (Expect Error)
   - Partition 2 (Valid)  : 18 - 60 -> Test with: 35 (Expect Success)
   - Partition 3 (Invalid): > 60    -> Test with: 75 (Expect Error)
   - Partition 4 (Invalid): Non-numeric / Empty -> Test with: "abc", ""

2. Boundary Value Analysis (BVA):
   - Lower Boundary: 17 (Fail), 18 (Pass), 19 (Pass)
   - Upper Boundary: 59 (Pass), 60 (Pass), 61 (Fail)
*/`,
          },
        },
        {
          id: "qa10",
          number: 10,
          title: "Decision Table & State Transition Testing",
          priority: "🔥 High Priority",
          theory: {
            what: "Decision Table Testing maps combinations of multiple input conditions to their corresponding actions. State Transition Testing verifies how a system moves from one state to another based on events/inputs.",
            why: "Essential for complex business rules (e.g., discount eligibility based on membership + cart total) and stateful workflows (e.g., ATM PIN attempts, Order lifecycle).",
            how: "List all conditions and resulting actions in a truth-table grid; draw state diagrams for valid and invalid state transitions.",
            keyPoints: [
              "Decision Table: Best when multiple boolean/categorical conditions interact (2^N combinations)",
              "State Transition: Best for login lockouts (3 wrong attempts -> Locked), order states (Pending -> Paid -> Shipped -> Delivered)",
              "Always test invalid transitions too (e.g., trying to Cancel an already Delivered order)",
            ],
            interviewQuestions: [
              {
                question: "When would you use State Transition Testing vs Decision Table Testing?",
                answer: "Use Decision Table Testing when multiple independent conditions combine to determine an outcome (e.g., coupon + prime user + min order value). Use State Transition Testing when system behavior depends on its current state and history (e.g., locking an account after 3 failed login attempts).",
              },
            ],
          },
        },
        {
          id: "qa11",
          number: 11,
          title: "Error Guessing & Exploratory Testing",
          priority: "⭐ Core Concept",
          theory: {
            what: "Error Guessing relies on a tester's experience and intuition to anticipate common failure points. Exploratory Testing is simultaneous learning, test design, and test execution without rigid pre-written scripts.",
            why: "Scripted test cases only catch bugs you already thought of. Exploratory testing uncovers unexpected UX, concurrency, and edge-case bugs.",
            how: "Test common trouble spots: empty inputs, special characters (`'`, `<script>`), double clicks, browser back button, network offline, and huge file uploads.",
            keyPoints: [
              "Error Guessing checklist: Null/empty, leading/trailing spaces, max length, special chars, negative numbers, 0, leap year dates",
              "Exploratory Testing: Time-boxed sessions (e.g., 60 mins) focused on a specific feature charter",
              "Ad-hoc Testing: Informal, unstructured testing without documentation",
            ],
            interviewQuestions: [
              {
                question: "What is Exploratory Testing and when is it useful?",
                answer: "Exploratory testing is an unscripted approach where the tester simultaneously learns the application, designs tests, and executes them. It is especially useful when requirements are incomplete, time is tight, or after scripted tests pass to uncover hidden edge-case bugs.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "artifacts-bugs",
      title: "4. Test Artifacts & Bug Lifecycle",
      icon: "🐞",
      heroTitle: "🐞 Test Documentation & Defect Management",
      heroSubtitle: "Test Plan vs Strategy, Writing Test Cases, Bug Life Cycle, Severity vs Priority, and RTM",
      heroGradient: "from-rose-600 via-red-700 to-orange-800",
      concepts: [
        {
          id: "qa12",
          number: 12,
          title: "Test Plan vs Test Strategy vs Test Scenario vs Test Case",
          priority: "🔥 Very High Priority",
          theory: {
            what: "These four artifacts organize QA work from organization-wide standards down to step-by-step execution instructions.",
            why: "Freshers are almost always asked to differentiate Test Scenario vs Test Case, and Test Plan vs Test Strategy.",
            how: "Derive Test Scenarios ('What to test') from requirements, then expand each scenario into detailed Test Cases ('How to test') with steps and expected results.",
            keyPoints: [
              "Test Strategy: High-level, static org/program document defining overall testing approach & standards",
              "Test Plan: Project/release-specific dynamic document defining scope, schedule, resources, entry/exit criteria, risks",
              "Test Scenario: One-line statement of WHAT functionality to test (e.g., 'Verify user login with valid & invalid credentials')",
              "Test Case: Detailed step-by-step instructions of HOW to test (ID, Preconditions, Steps, Test Data, Expected Result, Actual Result, Status)",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between a Test Scenario and a Test Case?",
                answer: "A Test Scenario is a high-level one-liner describing WHAT to test (e.g., 'Verify checkout payment flow'). A Test Case is a detailed step-by-step document describing HOW to test it, including preconditions, exact test data, steps, and expected vs actual results.",
              },
            ],
          },
          codeExample: {
            title: "Standard Test Case Template",
            code: `/*
=============================================================================
SAMPLE TEST CASE
=============================================================================
Test Case ID   : TC_LOGIN_001
Test Scenario  : Verify login with valid credentials
Preconditions  : User account exists and is active in the database
Test Data      : Email = "qa.fresher@example.com", Password = "Password@123"
Steps          : 1. Navigate to /login
                 2. Enter valid Email and Password
                 3. Click the "Sign In" button
Expected Result: User is redirected to /dashboard and sees welcome message
Actual Result  : Redirected to /dashboard with welcome message displayed
Status         : PASS
=============================================================================
*/`,
          },
        },
        {
          id: "qa13",
          number: 13,
          title: "Defect / Bug Life Cycle",
          priority: "🔥 Very High Priority",
          theory: {
            what: "The Defect Life Cycle tracks the statuses a bug goes through from the moment a QA logs it until it is verified and closed.",
            why: "A clear bug workflow in tools like Jira ensures accountability, accurate metrics, and no lost defects.",
            how: "Log bug with clear Title, Steps to Reproduce, Expected vs Actual Result, Environment, and Screenshots/Logs.",
            keyPoints: [
              "1. New: QA logs a newly discovered defect",
              "2. Assigned: Team Lead/PM assigns it to the appropriate developer",
              "3. Open: Developer starts analyzing and fixing the defect",
              "4. Fixed: Developer resolves the code and deploys a new build",
              "5. Pending Retest -> Retest: QA re-executes the failed test case on the new build",
              "6. Verified -> Closed: Fix works! QA closes the bug",
              "7. Reopened: If the bug still reproduces, QA reopens it and assigns back to developer",
              "Other states: Duplicate, Rejected (not a bug), Deferred (fix in future release), Cannot Reproduce",
            ],
            interviewQuestions: [
              {
                question: "Walk me through the Bug Life Cycle from start to finish.",
                answer: "A bug starts as New when logged by QA -> Assigned to a developer -> Open while being fixed -> Fixed when resolved -> Retest by QA on the new build -> Verified and Closed if resolved, or Reopened if it still fails. It can also be marked Duplicate, Rejected, or Deferred.",
              },
              {
                question: "What makes a good bug report?",
                answer: "A clear summary title, environment details (OS, browser, build version), exact numbered steps to reproduce, test data used, Expected vs Actual results, Severity/Priority, and attachments (screenshots, screen recording, console/network logs).",
              },
            ],
          },
        },
        {
          id: "qa14",
          number: 14,
          title: "Severity vs Priority (with Examples)",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Severity measures the technical impact of a defect on the application's functionality. Priority measures the business urgency of how soon the defect should be fixed.",
            why: "One of the top 3 most asked fresher QA interview questions—always explain with real examples for all 4 combinations.",
            how: "QA usually assigns Severity; Product Manager / Lead decides Priority.",
            keyPoints: [
              "High Severity, High Priority: App crashes on clicking 'Pay Now' or Login button fails for all users",
              "High Severity, Low Priority: Crash on a rarely used 'Terms & Conditions 2015 archive' page or legacy browser",
              "Low Severity, High Priority: Company logo misspelled or wrong brand name on the main homepage",
              "Low Severity, Low Priority: Minor typo or 2px alignment issue in the Footer of an internal FAQ page",
            ],
            interviewQuestions: [
              {
                question: "Give an example of High Severity & Low Priority, and Low Severity & High Priority.",
                answer: "High Severity & Low Priority: A crash when clicking an obscure, rarely used link like '2018 Privacy Archive'. Low Severity & High Priority: A spelling mistake in the company's name or logo on the homepage—technically minor, but urgent for business/brand.",
              },
            ],
          },
        },
        {
          id: "qa15",
          number: 15,
          title: "Requirement Traceability Matrix (RTM)",
          priority: "⭐ Core Concept",
          theory: {
            what: "An RTM is a table that maps each business/functional requirement (BRD/SRS/Jira story) to its corresponding Test Cases and Defect IDs.",
            why: "Guarantees 100% test coverage—ensuring no requirement is left untested and helping assess impact when a requirement changes.",
            how: "Maintain Requirement ID <-> Test Case IDs <-> Execution Status <-> Bug IDs (Forward, Backward, and Bidirectional traceability).",
            keyPoints: [
              "Forward Traceability: Requirements -> Test Cases (ensures every requirement has tests)",
              "Backward Traceability: Test Cases -> Requirements (ensures no extra/out-of-scope tests)",
              "Bidirectional Traceability: Combines both for complete auditability",
            ],
            interviewQuestions: [
              {
                question: "What is RTM and why is it important?",
                answer: "Requirement Traceability Matrix maps requirements to test cases. It ensures 100% requirement coverage so nothing is missed, and helps quickly identify which test cases need updating if a requirement changes.",
              },
            ],
          },
        },
        {
          id: "qa27",
          number: 27,
          title: "Bug Leakage vs Bug Release (Masking & Cascading)",
          priority: "🔥 High Priority",
          theory: {
            what: "Key defect-management terms used in QA metrics and retrospectives to distinguish escaped production bugs from known deferred bugs.",
            why: "Interviewers ask Bug Leakage vs Bug Release to check if you understand real-world release decisions and quality metrics.",
            how: "Track escaped defects (Bug Leakage) via RCA and document known accepted defects (Bug Release) in release notes.",
            keyPoints: [
              "Bug Leakage: A bug missed by QA during testing that is later discovered by end-users in production",
              "Bug Release: A known low-severity/low-priority bug intentionally shipped to production (with client/PM approval) to be fixed in a later patch",
              "Defect Masking: One bug hides another bug (e.g., a Login crash prevents QA from discovering a Dashboard bug)",
              "Defect Cascading: One defect triggers a chain of other defects across downstream modules",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between Bug Leakage and Bug Release?",
                answer: "Bug Leakage is a defect that QA missed and end-users found in production. Bug Release is a known, usually minor defect that the team deliberately decides to ship with the release (with stakeholder sign-off) and fix in a future update.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "api-db-qa",
      title: "5. API, SQL & DevTools for QA",
      icon: "🔌",
      heroTitle: "🔌 API Testing, SQL Queries & Browser DevTools",
      heroSubtitle: "Postman testing & assertions, SQL queries for data verification, and Chrome DevTools debugging",
      heroGradient: "from-cyan-600 via-sky-700 to-blue-900",
      concepts: [
        {
          id: "qa16",
          number: 16,
          title: "API Testing with Postman",
          priority: "🔥 Very High Priority",
          theory: {
            what: "API testing validates backend services directly at the HTTP/JSON layer without relying on the UI, verifying status codes, response payloads, headers, auth, and error handling.",
            why: "UI tests are slow and brittle. API tests catch backend logic, validation, and security bugs much earlier and faster.",
            how: "Use Postman to send GET, POST, PUT, PATCH, DELETE requests with Headers (`Authorization: Bearer <token>`) and JSON bodies, and write automated JavaScript assertions in the Tests/Scripts tab.",
            keyPoints: [
              "Verify HTTP Status Codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Server Error",
              "Verify Response Body: Required fields, data types, values, and error messages",
              "Verify Response Time: SLA check (e.g., < 500ms) and Content-Type headers",
              "Environments & Variables: Switch between Dev, QA, and Staging base URLs effortlessly",
              "Newman: CLI runner to execute Postman collections in CI/CD pipelines",
            ],
            interviewQuestions: [
              {
                question: "What do you verify when testing a REST API in Postman?",
                answer: "I verify: 1) Correct HTTP status code (200/201 for success, 400/401/404 for negative cases), 2) Response JSON structure, data types, and business values, 3) Response headers (Content-Type, CORS), 4) Response time, and 5) Database state changes after POST/PUT/DELETE.",
              },
            ],
          },
          codeExample: {
            title: "Postman Test Script Assertions (JavaScript)",
            code: `// Verify status code is 200 OK
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Verify response time is under 500ms
pm.test("Response time is less than 500ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

// Verify JSON payload fields
pm.test("User object has expected properties", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("id");
    pm.expect(jsonData.email).to.eql("qa@example.com");
});`,
          },
        },
        {
          id: "qa17",
          number: 17,
          title: "Essential SQL Queries for QA Interviews",
          priority: "🔥 Very High Priority",
          theory: {
            what: "QA engineers use SQL to verify that UI/API actions actually persisted, updated, or deleted records accurately in the database—and to prepare test data.",
            why: "Almost every fresher QA technical round asks 2–3 SQL queries (joins, finding duplicates, 2nd highest salary, filtering).",
            how: "Master SELECT, WHERE, ORDER BY, GROUP BY, HAVING, INNER/LEFT JOIN, and aggregate functions (COUNT, MAX, MIN, AVG).",
            keyPoints: [
              "WHERE filters rows BEFORE grouping; HAVING filters groups AFTER GROUP BY",
              "INNER JOIN returns matching rows in both tables; LEFT JOIN returns all left rows + matching right rows",
              "Finding duplicates: GROUP BY column HAVING COUNT(*) > 1",
              "Nth highest value: Use ORDER BY + LIMIT/OFFSET or DENSE_RANK()",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between WHERE and HAVING in SQL?",
                answer: "`WHERE` filters individual rows before any grouping occurs and cannot use aggregate functions like `COUNT()`. `HAVING` filters grouped results after `GROUP BY` and is used with aggregate functions.",
              },
              {
                question: "How do you find duplicate email addresses in a users table?",
                answer: "`SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;`",
              },
            ],
          },
          codeExample: {
            title: "Top 4 SQL Queries Asked in QA Interviews",
            code: `-- 1. Find duplicate records
SELECT email, COUNT(*) AS cnt
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

-- 2. Find 2nd highest salary (PostgreSQL / MySQL)
SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;

-- 3. Verify orders with user details (INNER JOIN)
SELECT o.id AS order_id, u.name, o.total_amount
FROM orders o
INNER JOIN users u ON o.user_id = u.id
WHERE o.status = 'PAID';

-- 4. Find users who have NEVER placed an order (LEFT JOIN)
SELECT u.id, u.name
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.id IS NULL;`,
          },
        },
        {
          id: "qa18",
          number: 18,
          title: "Browser DevTools for QA Debugging",
          priority: "🔥 High Priority",
          theory: {
            what: "Chrome/Edge DevTools (F12) lets QA engineers inspect DOM elements, monitor network API calls, read JavaScript console errors, and check browser storage.",
            why: "Helps QA distinguish whether a bug is a Frontend UI issue or a Backend API issue before logging it, making bug reports much more accurate.",
            how: "Inspect Elements (test locators), Console (uncaught JS errors), Network tab (status codes, payloads, timing), Application tab (cookies, localStorage), and Device Toolbar (responsive testing).",
            keyPoints: [
              "Network Tab: Check failed requests (4xx/5xx), inspect Request Payload & Response JSON, throttle network (Slow 3G)",
              "Console Tab: Capture red JavaScript runtime errors and attach them to bug reports",
              "Elements Tab: Inspect HTML attributes (`id`, `data-testid`, `class`) to write Selenium/Playwright locators",
              "Application Tab: Clear cache/cookies/localStorage to test fresh user sessions",
            ],
            interviewQuestions: [
              {
                question: "How do you identify if a bug is a frontend issue or a backend issue?",
                answer: "I open the browser DevTools Network tab and reproduce the issue. If the API call returns a 4xx/5xx error or wrong JSON data, it's a backend issue (or wrong request payload from frontend). If the API returns 200 OK with correct data, yet the UI displays it wrongly or Console shows a JS error, it's a frontend issue.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "automation-sdet",
      title: "6. Test Automation & SDET Basics",
      icon: "🤖",
      heroTitle: "🤖 Test Automation & SDET Foundations",
      heroSubtitle: "Selenium WebDriver, Locators, Waits, Page Object Model (POM), TestNG, Playwright, and BDD",
      heroGradient: "from-amber-600 via-orange-700 to-red-800",
      concepts: [
        {
          id: "qa19",
          number: 19,
          title: "Selenium WebDriver, Locators & Waits",
          priority: "🔥 High Priority",
          theory: {
            what: "Selenium WebDriver is an open-source browser automation framework used to simulate real user interactions (clicking, typing, navigating) across browsers.",
            why: "Automating repetitive regression test cases saves hours of manual testing on every release.",
            how: "Locate elements reliably (prefer `id` > `name` > `cssSelector` > `xpath`), interact with them, and use Explicit Waits instead of `Thread.sleep()` to handle dynamic loading.",
            keyPoints: [
              "8 Locators: ID, Name, ClassName, TagName, LinkText, PartialLinkText, CSS Selector, XPath",
              "Absolute XPath (`/html/body/...`) is brittle; always use Relative XPath (`//button[@id='submit']`)",
              "Implicit Wait: Global polling timeout for `findElement`",
              "Explicit Wait (`WebDriverWait`): Wait for a specific condition (e.g., `elementToBeClickable`, `visibilityOf`) — preferred!",
              "Avoid `Thread.sleep()` as it causes slow, flaky tests",
            ],
            interviewQuestions: [
              {
                question: "Which locator is fastest and most reliable in Selenium, and why avoid Thread.sleep()?",
                answer: "`ID` is the fastest and most reliable locator because IDs are unique on a page. Avoid `Thread.sleep()` because it pauses execution for a fixed hard-coded duration even if the element loads earlier, slowing down suites and still failing if the network is slightly slower. Use `WebDriverWait` (Explicit Wait) instead.",
              },
            ],
          },
          codeExample: {
            title: "Selenium Java Explicit Wait Example",
            code: `import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class LoginAction {
    public void clickLogin(WebDriver driver) {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        WebElement loginBtn = wait.until(
            ExpectedConditions.elementToBeClickable(By.id("login-btn"))
        );
        loginBtn.click();
    }
}`,
          },
        },
        {
          id: "qa20",
          number: 20,
          title: "Page Object Model (POM) & TestNG / JUnit",
          priority: "🔥 High Priority",
          theory: {
            what: "Page Object Model (POM) is a design pattern in test automation where each web page is represented as a separate class containing its element locators and interaction methods, separating UI structure from test assertions.",
            why: "If a button's locator changes in the app, you update it in one Page class instead of fixing 50 test scripts.",
            how: "Create `LoginPage.java` with locators & `login(user, pass)` method; call it from `LoginTest.java` using TestNG/JUnit annotations and assertions.",
            keyPoints: [
              "POM benefits: Code reusability, clean readability, easy maintenance",
              "TestNG/JUnit lifecycle: `@BeforeSuite`, `@BeforeClass`, `@BeforeMethod`, `@Test`, `@AfterMethod`",
              "Assertions: Hard Assert (`Assert.assertEquals`) stops test immediately; `SoftAssert` collects all failures until `assertAll()`",
              "Data-driven testing: `@DataProvider` in TestNG runs one `@Test` with multiple data sets",
            ],
            interviewQuestions: [
              {
                question: "What is Page Object Model (POM) and why is it used?",
                answer: "POM is a design pattern that creates an object repository class for each web page, encapsulating locators and page actions. It separates test logic from UI locators, eliminating code duplication and making test maintenance easy when UI changes occur.",
              },
            ],
          },
        },
        {
          id: "qa21",
          number: 21,
          title: "Playwright & BDD (Cucumber / Gherkin)",
          priority: "⭐ Core Concept",
          theory: {
            what: "Playwright is a modern E2E automation framework by Microsoft with built-in auto-waiting, network interception, and fast parallel execution. BDD (Behavior-Driven Development) with Cucumber uses plain-English Gherkin syntax (`Given-When-Then`) to bridge business and QA.",
            why: "Many modern React/Next.js teams prefer Playwright over Selenium for speed and zero-flakiness auto-waits, while enterprise teams use Cucumber for readable living documentation.",
            how: "Write Playwright tests using `page.getByRole()` and `expect(locator).toBeVisible()`; write Cucumber feature files with `Given / When / Then` mapped to Step Definitions.",
            keyPoints: [
              "Playwright auto-waits for elements to be visible, stable, and enabled before clicking",
              "Playwright supports Chromium, Firefox, and WebKit out of the box with trace viewer debugging",
              "Gherkin keywords: `Feature`, `Scenario`, `Given` (precondition), `When` (action), `Then` (expected outcome), `Scenario Outline` (data-driven)",
            ],
            interviewQuestions: [
              {
                question: "What is BDD and what do Given, When, Then mean in Gherkin?",
                answer: "BDD (Behavior-Driven Development) encourages collaboration between devs, QA, and business using plain-English feature files. `Given` sets the initial context/precondition, `When` describes the user action, and `Then` specifies the expected observable outcome.",
              },
            ],
          },
          codeExample: {
            title: "Cucumber Gherkin Feature Example",
            code: `Feature: User Login

  Scenario: Successful login with valid credentials
    Given the user is on the login page
    When the user enters valid email "qa@example.com" and password "Secret@123"
    And clicks the "Sign In" button
    Then the user should be redirected to the dashboard`,
          },
        },
        {
          id: "qa28",
          number: 28,
          title: "How to Decide Which Test Cases to Automate (ROI)",
          priority: "🔥 High Priority",
          theory: {
            what: "Not every test case should be automated. Automation selection balances Return on Investment (ROI), stability, and execution frequency.",
            why: "Automating unstable UIs or one-time tests wastes engineering time on constant script maintenance.",
            how: "Automate repetitive, stable, high-risk, and data-driven tests; keep exploratory, usability, and rapidly changing UI tests manual.",
            keyPoints: [
              "Good candidates for automation: Regression suites, Smoke/BAT tests, Data-driven tests (100+ input sets), Cross-browser & Load tests",
              "Poor candidates for automation: Ad-hoc / Exploratory testing, newly built/frequently changing UIs, visual UX/usability checks, one-off tests",
              "Automation ROI = (Manual execution effort saved + early bug detection) - (Script creation + maintenance cost)",
            ],
            interviewQuestions: [
              {
                question: "Which test cases should you automate and which should remain manual?",
                answer: "Automate repetitive regression suites, smoke tests, API checks, and data-driven scenarios on stable features. Keep exploratory testing, usability/UX checks, one-time tests, and features whose UI is still changing rapidly as manual tests.",
              },
            ],
          },
        },
        {
          id: "qa29",
          number: 29,
          title: "Selenium Suite Components (IDE, RC, WebDriver, Grid)",
          priority: "⭐ Core Concept",
          theory: {
            what: "Selenium is a suite of four tools, though modern automation relies primarily on Selenium WebDriver and Selenium Grid.",
            why: "Interviewers frequently ask freshers to name the 4 components of Selenium and explain how WebDriver differs from older RC.",
            how: "Use Selenium IDE for quick record-and-playback prototypes, WebDriver for code-based automation, and Grid for parallel cross-browser execution.",
            keyPoints: [
              "Selenium IDE: Browser extension for quick record-and-playback (good for prototyping, limited for complex logic)",
              "Selenium RC (Remote Control): Legacy deprecated tool that injected JavaScript into browsers via a proxy server",
              "Selenium WebDriver: Modern API communicating directly with browser drivers via W3C WebDriver protocol (fast, no proxy)",
              "Selenium Grid: Hub-and-node architecture to run tests in parallel across multiple browsers, OSs, and machines",
              "Alternatives: Playwright, Cypress, Puppeteer (web); Appium (mobile); REST Assured / Karate (API)",
            ],
            interviewQuestions: [
              {
                question: "What are the 4 components of Selenium and what is Selenium Grid used for?",
                answer: "The 4 components are Selenium IDE, Selenium RC (deprecated), Selenium WebDriver, and Selenium Grid. Selenium Grid allows running test suites in parallel across different browsers and operating systems simultaneously to drastically reduce execution time.",
              },
            ],
          },
        },
        {
          id: "qa31",
          number: 31,
          title: "Performance Testing Basics (JMeter & k6)",
          priority: "⭐ Core Concept",
          theory: {
            what: "Tools like Apache JMeter and Grafana k6 simulate hundreds or thousands of concurrent virtual users hitting APIs/pages to measure response times, throughput, and error rates.",
            why: "QA/SDETs are increasingly asked how they validate latency SLAs and spot bottlenecks under load.",
            how: "Configure Virtual Users (Thread Group), Ramp-up period, Think Time, HTTP Samplers, and Response Assertions; analyze p95/p99 latency and TPS.",
            keyPoints: [
              "Thread Group / VUs: Number of simulated concurrent users",
              "Ramp-up Period: Time taken to gradually start all virtual users (avoids artificial cold spike)",
              "Throughput (TPS/RPS): Requests processed per second",
              "p95 / p99 Latency: 95% or 99% of requests completed faster than this threshold (more reliable than average)",
            ],
            interviewQuestions: [
              {
                question: "Why do performance testers look at p95/p99 latency instead of average response time?",
                answer: "Averages hide slow outliers—if 95 users get 100ms and 5 users wait 10 seconds, the average looks fine (~600ms) while 5% of users experience a broken app. p95/p99 shows the worst-case experience for the slowest 5%/1% of requests.",
              },
            ],
          },
        },
        {
          id: "qa32",
          number: 32,
          title: "Mobile App Testing & Appium Basics",
          priority: "⭐ Core Concept",
          theory: {
            what: "Testing native, hybrid, and mobile web applications across Android and iOS devices, covering both functional flows and mobile-specific constraints.",
            why: "Mobile apps face unique edge cases: interruptions, varying screen sizes, OS permissions, poor networks, and battery/memory limits.",
            how: "Test on real devices + emulators/simulators; automate cross-platform mobile UI with Appium (uses W3C WebDriver protocol).",
            keyPoints: [
              "App Types: Native (Swift/Kotlin), Mobile Web (Chrome/Safari), Hybrid (WebView inside native shell)",
              "Mobile Scenarios: Incoming call/SMS interrupts, network switching (Wi-Fi -> 4G -> Offline), background/foreground resume, orientation flip, permissions (Camera/GPS)",
              "Real Device vs Emulator: Emulators are great for fast dev/CI checks; Real Devices are mandatory for battery, gesture, camera, and carrier network testing",
              "Appium: Open-source cross-platform tool using Android UiAutomator2 and iOS XCUITest",
            ],
            interviewQuestions: [
              {
                question: "What extra scenarios do you test for a mobile app compared to a web app?",
                answer: "Beyond functional tests, I test interruptions (incoming calls/notifications), network transitions (Wi-Fi to 4G to offline), app backgrounding/reopening, screen rotation, OS permission denials (Camera/Location), installation/upgrade paths, and battery/memory consumption on real devices.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "qa-scenarios-hr",
      title: "7. QA Interview Scenarios & HR",
      icon: "💡",
      heroTitle: "💡 Fresher QA Scenario & HR Questions",
      heroSubtitle: "Test scenarios for Login/ATM/Everyday objects, handling 'Not a Bug' disputes, and fresher pitch",
      heroGradient: "from-violet-700 via-purple-800 to-slate-900",
      concepts: [
        {
          id: "qa22",
          number: 22,
          title: "Classic Scenario: How Do You Test a Login Page?",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Interviewers ask you to list test scenarios for a familiar feature (Login page, Search bar, ATM, or even a Pen/Elevator) to evaluate structured thinking across all testing dimensions.",
            why: "A great answer doesn't just list happy-path functional checks—it covers Functional, Negative, Boundary, UI/UX, Security, Performance, and Compatibility.",
            how: "Structure your answer into clear categories so the interviewer sees systematic QA thinking.",
            keyPoints: [
              "Functional (Positive): Valid email + password, 'Remember Me', 'Forgot Password' link, Show/Hide password toggle",
              "Negative & Boundary: Invalid password, unregistered email, empty fields, leading/trailing spaces, max character limit",
              "Security: Password masked (`type=password`), account lockout after N failed attempts, SQL injection (`' OR 1=1--`), HTTPS, Back button after logout",
              "UI & Usability: Tab key navigation, Enter key submits form, clear error messages, responsive on mobile",
              "Performance & Compatibility: Login response time < 2s, works on Chrome/Firefox/Safari",
            ],
            interviewQuestions: [
              {
                question: "Tell me the test scenarios you would write for a Login Page.",
                answer: "I organize scenarios into 5 categories: 1) Functional (valid login, forgot password, show password), 2) Negative/Boundary (wrong password, empty inputs, max length, spaces), 3) Security (masked password, lockout after 5 failed tries, SQL injection, session expiry), 4) UI/Usability (Enter key submit, tab order, mobile layout), and 5) Cross-browser compatibility.",
              },
            ],
          },
        },
        {
          id: "qa23",
          number: 23,
          title: "Handling 'It Works on My Machine' / Missed Bug in Prod",
          priority: "🔥 High Priority",
          theory: {
            what: "Behavioral scenarios testing how you collaborate with developers during disagreements and how you respond responsibly when a defect escapes to production.",
            why: "QA is a collaborative quality-advocate role, not an adversarial one. Employers want calm, evidence-driven communicators.",
            how: "For developer disagreements: provide objective evidence (video, logs, requirement doc). For production bugs: prioritize hotfix/mitigation first, then perform a blameless Root Cause Analysis (RCA) and add a regression test.",
            keyPoints: [
              "Developer says 'Not a bug / Works on my machine': Compare environment differences, attach exact steps, screenshots, Network logs, and reference the SRS/Acceptance Criteria; escalate to BA/PM only if requirement is ambiguous",
              "Bug missed in production: Reproduce & assess impact -> help verify hotfix -> do blameless RCA (why wasn't it caught?) -> add test case to regression suite",
            ],
            interviewQuestions: [
              {
                question: "What will you do if a developer rejects your bug saying 'It works on my machine'?",
                answer: "I will stay collaborative and verify my steps on the latest build. Then I'll compare our environments (browser, OS, test data, user role), record a short video with Console/Network logs, and share it with the developer or demonstrate it live on a quick call so we can isolate the exact difference.",
              },
              {
                question: "What if a bug is found in production that you missed during testing?",
                answer: "First, I focus on helping reproduce it and verifying the hotfix quickly. Afterward, I do a Root Cause Analysis to understand why it escaped (e.g., missing test data, untested edge case, environment difference) and add a new regression test case so it never happens again.",
              },
            ],
          },
        },
        {
          id: "qa24",
          number: 24,
          title: "Tell Me About Yourself (QA Fresher Pitch)",
          priority: "🔥 Very High Priority",
          theory: {
            what: "A crisp 60–90 second introduction tailored for an entry-level QA / SDET role.",
            why: "Highlights your structured mindset, technical skills (SQL, API, Java/Python, automation), and genuine interest in software quality.",
            how: "Cover: Education/Background -> QA & Technical Skills -> Academic/Personal Project & Testing -> Why QA.",
            keyPoints: [
              "Mention your degree and any QA/testing training or personal projects",
              "Highlight hands-on skills: Manual Testing (STLC, Test Cases, Jira), SQL, Postman API testing, and Java/Python/Selenium or Playwright",
              "Show enthusiasm for breaking edge cases and ensuring great user experiences",
            ],
            interviewQuestions: [
              {
                question: "Tell me about yourself and why you want to start your career in QA?",
                answer: "\"I am a recent graduate with a strong foundation in software testing fundamentals, SQL, and programming. I have practiced writing test scenarios and test cases, logging defects, testing REST APIs with Postman, and writing SQL queries to validate backend data, along with basic test automation using Selenium/Playwright. I enjoy analyzing edge cases, thinking from an end-user's perspective, and working closely with developers to ship reliable, high-quality software—which is why I'm excited to start my career as a QA Engineer.\"",
              },
            ],
          },
        },
        {
          id: "qa30",
          number: 30,
          title: "Handling Incomplete or Ambiguous Requirements",
          priority: "🔥 High Priority",
          theory: {
            what: "In real Agile teams, user stories or SRS documents often miss edge cases (e.g., max length, error messages, empty states). QA must proactively clarify them.",
            why: "Guessing requirements leads to invalid bug reports and wasted developer rework.",
            how: "Note specific questions, review existing similar screens/flows, discuss with the Product Owner/BA/Dev, and document agreed behavior on the Jira ticket.",
            keyPoints: [
              "1. Re-read related user stories, UI mockups (Figma), and API contracts",
              "2. List specific open questions (e.g., 'What happens if the user submits an empty form or duplicate email?')",
              "3. Clarify with the BA / Product Owner / Tech Lead before writing final test cases",
              "4. Update the Jira ticket comments / Acceptance Criteria so the whole team has a single source of truth",
            ],
            interviewQuestions: [
              {
                question: "What do you do if the requirements or user story you receive are incomplete?",
                answer: "I avoid assuming behavior. I check related UI designs and API docs first, list the exact ambiguous edge cases, and reach out to the Product Owner or Business Analyst (and developer) to clarify. Once clarified, I document the agreed acceptance criteria in the ticket before finalizing my test cases.",
              },
            ],
          },
        },
      ],
    },
  ],
};
