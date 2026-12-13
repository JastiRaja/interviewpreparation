import type { TopicModuleId } from "../config/moduleRegistry";

/** Ordered mock-interview drill (~2 YOE Java full-stack) — ~60–90 min if you do Practice mode on each. */
export interface PlaybookStep {
  phase: string;
  minutes: string;
  moduleId: TopicModuleId;
  label: string;
  hint?: string;
  focus: string;
}

export const INTERVIEW_PLAYBOOK_2YOE: PlaybookStep[] = [
  {
    phase: "1 · Java core",
    minutes: "15",
    moduleId: "java",
    label: "== vs equals, HashMap",
    hint: "section=oop&concept=16",
    focus: "Identity vs equality; collections you use daily.",
  },
  {
    phase: "1 · Java core",
    minutes: "10",
    moduleId: "javafullstack",
    label: "HashMap internals (FS track)",
    focus: "Buckets, collisions—common follow-up to resume backend.",
  },
  {
    phase: "2 · Spring",
    minutes: "15",
    moduleId: "java",
    label: "Boot 3, REST, @Transactional",
    hint: "section=enterprise&concept=48",
    focus: "Boot vs Framework; controller layering; transactions.",
  },
  {
    phase: "2 · Spring",
    minutes: "10",
    moduleId: "java",
    label: "JPA N+1",
    hint: "section=enterprise&concept=53",
    focus: "Lazy loading, JOIN FETCH, entity graphs.",
  },
  {
    phase: "3 · Security",
    minutes: "15",
    moduleId: "java",
    label: "JWT + RBAC",
    hint: "section=enterprise&concept=55",
    focus: "Filter chain, Bearer token, @PreAuthorize.",
  },
  {
    phase: "3 · Security",
    minutes: "5",
    moduleId: "auth",
    label: "401 vs 403",
    hint: "section=identity&concept=1",
    focus: "Quick HTTP auth semantics.",
  },
  {
    phase: "4 · React",
    minutes: "15",
    moduleId: "react",
    label: "useState, useEffect, keys",
    hint: "section=hooks&concept=9",
    focus: "Hooks + list keys; tie to resume React 18.",
  },
  {
    phase: "4 · React",
    minutes: "5",
    moduleId: "javafullstack",
    label: "Props vs state, Axios",
    focus: "Full-stack integration stories.",
  },
  {
    phase: "5 · Data",
    minutes: "10",
    moduleId: "sql",
    label: "JOINs + ACID",
    hint: "section=engine&concept=7",
    focus: "PostgreSQL/MySQL interview SQL.",
  },
  {
    phase: "5 · Data",
    minutes: "5",
    moduleId: "nosql",
    label: "MongoDB vs SQL",
    hint: "section=models&concept=3",
    focus: "When documents beat relational.",
  },
  {
    phase: "6 · APIs & DevOps",
    minutes: "10",
    moduleId: "http",
    label: "RESTful API + CORS",
    hint: "section=api-paradigms&concept=5",
    focus: "REST principles; status codes.",
  },
  {
    phase: "6 · APIs & DevOps",
    minutes: "10",
    moduleId: "nodejs",
    label: "Express middleware",
    hint: "section=express&concept=42",
    focus: "Contrast with Spring MVC filter chain.",
  },
  {
    phase: "6 · APIs & DevOps",
    minutes: "10",
    moduleId: "containers",
    label: "Image vs container, GitLab CI",
    hint: "section=kubernetes-deploy&concept=6",
    focus: "Docker + pipeline stages from resume.",
  },
  {
    phase: "6 · APIs & DevOps",
    minutes: "5",
    moduleId: "git",
    label: "Merge vs rebase",
    hint: "section=branching&concept=15",
    focus: "Team workflow answer.",
  },
  {
    phase: "7 · Close",
    minutes: "15",
    moduleId: "behavioral",
    label: "STAR + debug scenario",
    focus: "One metric-backed story; Java FS debugging flow.",
  },
  {
    phase: "7 · Close",
    minutes: "10",
    moduleId: "javafullstack",
    label: "Postman + production debug",
    focus: "Network → logs → DB → Postman—say it out loud.",
  },
];