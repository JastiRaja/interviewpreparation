import type { TopicModuleId } from "../config/moduleRegistry";

export interface ResumeStudyLink {
  label: string;
  moduleId?: TopicModuleId;
  /** Hash query for deep link: section & concept when helpful */
  hint?: string;
  /** Scroll to this element id on Home (e.g. resume-live-tasks). */
  homeSectionId?: string;
  /** Open external companion app in a new tab. */
  externalUrl?: string;
}

export interface ResumeStudyRow {
  resumeLine: string;
  coverage: "strong" | "partial" | "see-also";
  links: ResumeStudyLink[];
  note?: string;
}

/** Maps this project's resume bullets to in-app tracks (study order friendly). */
export const RESUME_STUDY_MAP: ResumeStudyRow[] = [
  {
    resumeLine: "Java",
    coverage: "strong",
    links: [
      { moduleId: "java", label: "Java track" },
      { moduleId: "javafullstack", label: "Java Full Stack Q&A" },
    ],
  },
  {
    resumeLine: "JavaScript & TypeScript",
    coverage: "strong",
    links: [
      { moduleId: "typescript", label: "TypeScript" },
      { moduleId: "react", label: "React (JS/TS)" },
      { moduleId: "nodejs", label: "Node.js" },
    ],
  },
  {
    resumeLine: "SQL",
    coverage: "strong",
    links: [{ moduleId: "sql", label: "SQL & databases" }],
  },
  {
    resumeLine: "Spring Boot 3, Spring MVC, Spring Data JPA, Hibernate",
    coverage: "strong",
    links: [
      { moduleId: "java", label: "Spring & JPA (#46–54)", hint: "section=enterprise&concept=48" },
      { moduleId: "javafullstack", label: "Hibernate & layered architecture" },
    ],
    note: "Spring Boot 3 / Jakarta called out in Java #48; Hibernate deep dive in Java Full Stack.",
  },
  {
    resumeLine: "Spring Security, JWT, RBAC",
    coverage: "strong",
    links: [
      { moduleId: "java", label: "Spring Security & RBAC (#55)", hint: "section=enterprise&concept=55" },
      { moduleId: "auth", label: "AuthN / AuthZ track" },
      { moduleId: "javafullstack", label: "JWT + React flow Q&A" },
    ],
  },
  {
    resumeLine: "REST APIs",
    coverage: "strong",
    links: [
      { moduleId: "http", label: "HTTP & APIs" },
      { moduleId: "java", label: "REST controllers (#51)", hint: "section=enterprise&concept=51" },
    ],
  },
  {
    resumeLine: "Node.js & Express.js",
    coverage: "strong",
    links: [{ moduleId: "nodejs", label: "Node.js (Express section)" }],
  },
  {
    resumeLine: "React.js 18 & Next.js",
    coverage: "strong",
    links: [
      { moduleId: "react", label: "React.js" },
      { moduleId: "nextjs", label: "Next.js" },
      { moduleId: "frontendeng", label: "FE architecture" },
      {
        label: "My UI Helper (live examples)",
        homeSectionId: "companion-apps",
      },
      {
        label: "Open myuihelper.jastiraja.in",
        externalUrl: "https://myuihelper.jastiraja.in",
      },
    ],
  },
  {
    resumeLine: "HTML5, CSS3, Tailwind CSS",
    coverage: "partial",
    links: [
      { moduleId: "tailwind", label: "Tailwind CSS" },
      { moduleId: "react", label: "JSX & components (HTML in React)" },
      {
        label: "UI component gallery",
        externalUrl: "https://myuihelper.jastiraja.in",
      },
    ],
    note: "No separate HTML/CSS course—use React fundamentals + Tailwind utilities; semantic HTML/a11y in FE Architecture. Practice layouts on My UI Helper.",
  },
  {
    resumeLine: "PostgreSQL, MySQL, MongoDB Atlas",
    coverage: "strong",
    links: [
      { moduleId: "sql", label: "PostgreSQL & MySQL" },
      { moduleId: "nosql", label: "MongoDB / NoSQL" },
    ],
    note: "Home quick-ref includes psql, MySQL, and mongosh; Atlas uses the same shell with MONGODB_URI.",
  },
  {
    resumeLine: "Docker, Git, GitHub, GitLab CI/CD",
    coverage: "strong",
    links: [
      {
        moduleId: "containers",
        label: "Docker, K8s & GitLab CI",
        hint: "section=kubernetes-deploy&concept=7",
      },
      {
        moduleId: "containers",
        label: "Ingress & NGINX controller (#10)",
        hint: "section=kubernetes-deploy&concept=10",
      },
      { moduleId: "git", label: "Git & GitHub" },
    ],
  },
  {
    resumeLine: "Nginx reverse proxy (React + Spring)",
    coverage: "see-also",
    links: [
      { moduleId: "http", label: "Nginx SPA + /api proxy (#12)", hint: "section=rest-design&concept=12" },
      { moduleId: "javafullstack", label: "Full-stack deploy Q&A" },
      { moduleId: "containers", label: "K8s Ingress (#10)", hint: "section=kubernetes-deploy&concept=10" },
    ],
  },
  {
    resumeLine: "Redis caching & Spring @Cacheable",
    coverage: "see-also",
    links: [
      { moduleId: "java", label: "Spring Cache + Redis (#62)", hint: "section=enterprise&concept=62" },
      { moduleId: "caching", label: "Cache-aside & Redis" },
      { moduleId: "sql", label: "Fix SQL before caching", hint: "section=engine&concept=12" },
    ],
  },
  {
    resumeLine: "Flyway / DB migrations",
    coverage: "see-also",
    links: [
      { moduleId: "java", label: "Flyway in Spring Boot (#61)", hint: "section=enterprise&concept=61" },
      { moduleId: "sql", label: "Zero-downtime migrations (#9)", hint: "section=engine&concept=9" },
    ],
  },
  {
    resumeLine: "Interview-ready answer bank (129 Q&A)",
    coverage: "strong",
    links: [
      { moduleId: "interviewready129", label: "Open 129 Q&A track" },
      { moduleId: "interviewready129", label: "Spring & JWT (Part 2)", hint: "section=part2-spring&concept=32" },
    ],
    note: "Seven parts: Java → Spring/Security → JPA/SQL → React/TS → projects → coding → SOLID/Docker/CI extras.",
  },
  {
    resumeLine: "Live coding mini-tasks (8–15 min)",
    coverage: "strong",
    links: [{ label: "Jump to live tasks", homeSectionId: "resume-live-tasks" }],
    note: "On Home, scroll to the green Live coding section—filter by Java, Spring, React, SQL, Node, Git, Docker, QA.",
  },
  {
    resumeLine: "Postman",
    coverage: "strong",
    links: [
      { moduleId: "http", label: "Postman recap (HTTP track)" },
      { moduleId: "testing", label: "Manual API testing (#7)", hint: "section=manual-api-ui&concept=7" },
      { moduleId: "javafullstack", label: "Postman in debugging workflow" },
    ],
  },
  {
    resumeLine: "Manual & automation testing (JUnit, Playwright)",
    coverage: "strong",
    links: [
      { moduleId: "testing", label: "QA & automation track" },
      {
        moduleId: "testing",
        label: "Playwright E2E (#18)",
        hint: "section=automation-e2e-ci&concept=18",
      },
      { moduleId: "interviewready129", label: "Unit vs E2E (Q92)", hint: "section=part5-projects&concept=92" },
      { moduleId: "frontendeng", label: "FE test tooling recap" },
      {
        moduleId: "testing",
        label: "Selenium / Karate / Appium (#45–55)",
        hint: "section=selenium-karate-mobile&concept=45",
      },
      {
        moduleId: "testing",
        label: "Testing keywords glossary",
        hint: "section=testing-keywords&concept=56",
      },
    ],
    note: "ZenyraHR story: Postman + Playwright + CI — adjust #23 to what you actually shipped.",
  },
  {
    resumeLine: "OOP, SOLID, Microservices",
    coverage: "strong",
    links: [
      { moduleId: "java", label: "OOP + SOLID (#56)", hint: "section=enterprise&concept=56" },
      { moduleId: "java", label: "Microservices (#54)", hint: "section=enterprise&concept=54" },
      { moduleId: "systemdesign", label: "System design cases" },
    ],
  },
  {
    resumeLine: "Behavioral & STAR stories",
    coverage: "see-also",
    links: [
      { moduleId: "behavioral", label: "Behavioral & Lead track" },
      { moduleId: "behavioral", label: "2 YOE conflict / deadline (#11–13)", hint: "section=star-framework&concept=11" },
      { moduleId: "interviewready129", label: "Project storytelling (Part 5)" },
    ],
    note: "Practice aloud—metrics and your specific role, not team-only wins.",
  },
  {
    resumeLine: "DSA live-coding warm-up",
    coverage: "see-also",
    links: [
      { moduleId: "dsa", label: "DSA patterns" },
      { moduleId: "dsa", label: "Two pointers & hash map (#19–20)", hint: "section=advanced-complexity&concept=19" },
      { label: "Live coding tasks", homeSectionId: "resume-live-tasks" },
    ],
  },
  {
    resumeLine: "System design (scoped for 2 YOE)",
    coverage: "see-also",
    links: [
      { moduleId: "systemdesign", label: "URL shortener (#17)", hint: "section=case-studies&concept=17" },
      { moduleId: "systemdesign", label: "Rate limiter & notifications (#18–19)", hint: "section=case-studies&concept=18" },
      { moduleId: "http", label: "REST API design", hint: "section=rest-design&concept=6" },
    ],
  },
  {
    resumeLine: "Security, caching & observability",
    coverage: "see-also",
    links: [
      { moduleId: "security", label: "Security mindset" },
      { moduleId: "caching", label: "Caching & perf" },
      { moduleId: "observability", label: "Logs, metrics & traces", hint: "section=metrics-sre&concept=6" },
      { moduleId: "auth", label: "CSRF & SPA tokens (#8–9)", hint: "section=spring-spa&concept=8" },
    ],
  },
  {
    resumeLine: "Next.js SEO (i18n, Schema.org)",
    coverage: "partial",
    links: [
      { moduleId: "nextjs", label: "i18n (#30)", hint: "section=advanced&concept=30" },
      { moduleId: "nextjs", label: "Schema.org JSON-LD (#31)", hint: "section=advanced&concept=31" },
      { moduleId: "interviewready129", label: "Anmole / Next Q&A (Part 5)", hint: "section=part5-projects&concept=113" },
    ],
  },
];