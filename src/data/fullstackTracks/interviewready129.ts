import type { FullStackTrack } from "../fullstackTrackTypes";
import { INTERVIEW_READY_129 } from "../interviewReady129/catalog.generated";
import { entriesToConcepts } from "../interviewReady129/makeConcept";

const part1 = entriesToConcepts(INTERVIEW_READY_129.filter((e) => e.num >= 1 && e.num <= 15));
const part2 = entriesToConcepts(INTERVIEW_READY_129.filter((e) => e.num >= 16 && e.num <= 40));
const part3 = entriesToConcepts(INTERVIEW_READY_129.filter((e) => e.num >= 41 && e.num <= 60));
const part4 = entriesToConcepts(INTERVIEW_READY_129.filter((e) => e.num >= 61 && e.num <= 82));
const part5 = entriesToConcepts(INTERVIEW_READY_129.filter((e) => e.num >= 83 && e.num <= 119));
const part6 = entriesToConcepts(INTERVIEW_READY_129.filter((e) => e.num >= 120 && e.num <= 129));
const part7 = entriesToConcepts(INTERVIEW_READY_129.filter((e) => e.num >= 130 && e.num <= 141));

export const interviewReady129Track: FullStackTrack = {
  layoutTitle: "Interview-ready answers (129 + extras)",
  layoutSubtitle:
    "Core Java, Spring Boot & Security, JPA/SQL, React/JS/TS, resume projects, live coding, and must-know extras — tuned for 2+ YOE",
  accent: "emerald",
  defaultSectionId: "part1-core-java",
  sections: [
    {
      id: "part1-core-java",
      title: "Part 1 — Core Java & OOP",
      icon: "☕",
      heroTitle: "Part 1 — Core Java & OOP (Q1–15)",
      heroSubtitle: "Pillars, collections, exceptions, streams — memorize concepts, explain with your own examples",
      heroGradient: "from-amber-600 via-orange-600 to-red-700",
      concepts: part1,
    },
    {
      id: "part2-spring",
      title: "Part 2 — Spring Boot, REST & Security",
      icon: "🍃",
      heroTitle: "Part 2 — Spring Boot & REST (Q16–40)",
      heroSubtitle: "Highest priority for your resume: Boot, REST, JWT, RBAC",
      heroGradient: "from-emerald-600 via-teal-600 to-cyan-800",
      concepts: part2,
    },
    {
      id: "part3-jpa-sql",
      title: "Part 3 — Hibernate, JPA & SQL",
      icon: "🗄️",
      heroTitle: "Part 3 — JPA & SQL (Q41–60)",
      heroSubtitle: "ORM, N+1, DTO projections, joins, ACID, optimization",
      heroGradient: "from-blue-600 via-indigo-700 to-violet-800",
      concepts: part3,
    },
    {
      id: "part4-react",
      title: "Part 4 — React, JavaScript & TypeScript",
      icon: "⚛️",
      heroTitle: "Part 4 — React / JS / TS (Q61–82)",
      heroSubtitle: "Hooks, async JS, TypeScript generics and safety",
      heroGradient: "from-sky-600 via-blue-600 to-indigo-700",
      concepts: part4,
    },
    {
      id: "part5-projects",
      title: "Part 5 — Resume projects",
      icon: "🚀",
      heroTitle: "Part 5 — Project interviews (Q83–119)",
      heroSubtitle: "ZenyraHR, Cyan Gold, Wellcorp, Anmole — align claims with what you built",
      heroGradient: "from-violet-600 via-purple-700 to-fuchsia-800",
      concepts: part5,
    },
    {
      id: "part6-coding",
      title: "Part 6 — Live coding",
      icon: "💻",
      heroTitle: "Part 6 — Coding exercises (Q120–129)",
      heroSubtitle: "Write and explain on a whiteboard or IDE",
      heroGradient: "from-zinc-700 via-slate-800 to-zinc-900",
      concepts: part6,
    },
    {
      id: "part7-extras",
      title: "Part 7 — Must-know extras",
      icon: "📋",
      heroTitle: "Part 7 — SOLID, Docker, CI/CD & more (Q130–141)",
      heroSubtitle: "Validates real-world experience beyond textbook definitions",
      heroGradient: "from-rose-600 via-red-600 to-orange-700",
      concepts: part7,
    },
  ],
};