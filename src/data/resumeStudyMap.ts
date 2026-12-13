import type { TopicModuleId } from "../config/moduleRegistry";

export interface ResumeStudyLink {
  label: string;
  moduleId?: TopicModuleId;
  /** Hash query for deep link: section & concept when helpful */
  hint?: string;
  /** Scroll to this element id on Home (e.g. resume-live-tasks). */
  homeSectionId?: string;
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
    ],
  },
  {
    resumeLine: "HTML5, CSS3, Tailwind CSS",
    coverage: "partial",
    links: [
      { moduleId: "tailwind", label: "Tailwind CSS" },
      { moduleId: "react", label: "JSX & components (HTML in React)" },
    ],
    note: "No separate HTML/CSS course—use React fundamentals + Tailwind utilities; semantic HTML/a11y in FE Architecture.",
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
        hint: "section=kubernetes-deploy&concept=6",
      },
      { moduleId: "git", label: "Git & GitHub" },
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
    note: "On Home, scroll to the green Live coding section—filter by Java, Spring, React, SQL, Node, Git, Docker.",
  },
  {
    resumeLine: "Postman",
    coverage: "strong",
    links: [
      { moduleId: "http", label: "Postman recap (HTTP track)" },
      { moduleId: "javafullstack", label: "Postman in debugging workflow" },
    ],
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
];