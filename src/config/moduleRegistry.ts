import type { ComponentType } from "react";
import type { FullStackTrack } from "../data/fullstackTrackTypes";

export type ModuleCategory = "frontend" | "backend" | "platform" | "interview";

export type TopicModuleId =
  | "react"
  | "typescript"
  | "nodejs"
  | "git"
  | "nextjs"
  | "tailwind"
  | "java"
  | "sql"
  | "http"
  | "auth"
  | "containers"
  | "caching"
  | "security"
  | "nosql"
  | "observability"
  | "systemdesign"
  | "dsa"
  | "frontendeng"
  | "cloud"
  | "behavioral"
  | "ai"
  | "golang"
  | "python"
  | "csfundamentals"
  | "javafullstack"
  | "interviewready129"
  | "testing"
  | "qa"
  | "javascript"
  | "htmlcss";

export type ModuleId = "home" | TopicModuleId;

interface ModuleBase {
  id: TopicModuleId;
  title: string;
  short: string;
  icon: string;
  description: string;
  category: ModuleCategory;
  featured?: boolean;
}

export type TrackModuleEntry = ModuleBase & {
  kind: "track";
  loadTrack: () => Promise<FullStackTrack>;
};

export type LegacyModuleEntry = ModuleBase & {
  kind: "legacy";
  loadComponent: () => Promise<{ default: ComponentType }>;
};

export type ModuleEntry = TrackModuleEntry | LegacyModuleEntry;

async function loadNamedTrack(
  importer: () => Promise<Record<string, FullStackTrack>>,
  exportName: string
): Promise<FullStackTrack> {
  const mod = await importer();
  const track = mod[exportName];
  if (!track) {
    throw new Error(`Track export "${exportName}" not found`);
  }
  return track;
}

export const MODULE_REGISTRY: ModuleEntry[] = [
  {
    kind: "legacy",
    id: "react",
    title: "React.js",
    short: "React",
    icon: "⚛️",
    description: "70 concepts with multi-question drill mode and live demos",
    category: "frontend",
    featured: true,
    loadComponent: () => import("../components/ReactModule"),
  },
  {
    kind: "track",
    id: "javascript",
    title: "JavaScript Core",
    short: "JS",
    icon: "🟨",
    description: "Event loop, microtasks, closures, 'this' binding, prototypes, promises & debounce/throttle",
    category: "frontend",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/javascript"), "javascriptTrack"),
  },
  {
    kind: "track",
    id: "htmlcss",
    title: "HTML5 & Core CSS",
    short: "HTML/CSS",
    icon: "🧱",
    description: "Semantic HTML, box model, specificity, positioning, Flexbox, CSS Grid & responsive design",
    category: "frontend",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/htmlcss"), "htmlCssTrack"),
  },
  {
    kind: "legacy",
    id: "typescript",
    title: "TypeScript",
    short: "TS",
    icon: "📘",
    description: "Master TypeScript types and interfaces",
    category: "frontend",
    featured: true,
    loadComponent: () => import("../components/TypeScriptModule"),
  },
  {
    kind: "legacy",
    id: "nodejs",
    title: "Node.js",
    short: "Node",
    icon: "🟢",
    description: "88 concepts incl. cluster, workers, Redis—senior drill Q&A",
    category: "backend",
    featured: true,
    loadComponent: () => import("../components/NodeJSModule"),
  },
  {
    kind: "legacy",
    id: "git",
    title: "Git & GitHub",
    short: "Git",
    icon: "📚",
    description: "48+ interview scenarios: merge/rebase, hotfixes, bisect, monorepos",
    category: "platform",
    loadComponent: () => import("../components/GitModule"),
  },
  {
    kind: "legacy",
    id: "nextjs",
    title: "Next.js",
    short: "Next",
    icon: "⚡",
    description: "31 concepts: App Router, SSR/SSG, i18n, Schema.org SEO",
    category: "frontend",
    featured: true,
    loadComponent: () => import("../components/NextJSModule"),
  },
  {
    kind: "legacy",
    id: "tailwind",
    title: "Tailwind CSS",
    short: "TW",
    icon: "🎨",
    description: "Utility-first CSS framework",
    category: "frontend",
    loadComponent: () => import("../components/TailwindModule"),
  },
  {
    kind: "legacy",
    id: "java",
    title: "Java",
    short: "Java",
    icon: "☕",
    description: "62 concepts + Flyway, Redis @Cacheable, Spring/JPA/Security interview drills",
    category: "backend",
    loadComponent: () => import("../components/JavaModule"),
  },
  {
    kind: "track",
    id: "javafullstack",
    title: "Java Full Stack (2+ YOE)",
    short: "Java FS",
    icon: "🚀",
    description: "75 interview Q&As: React, MUI, Axios, Java OOP, Spring Boot, PostgreSQL, Nginx & Scenarios",
    category: "interview",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/javafullstack"), "javaFullStackTrack"),
  },
  {
    kind: "track",
    id: "interviewready129",
    title: "Interview-ready 129 Q&A",
    short: "129 Q&A",
    icon: "🎯",
    description:
      "129 systematic interview answers: Java, Spring/JWT, JPA/SQL, React/TS, resume projects, coding & extras",
    category: "interview",
    featured: true,
    loadTrack: () =>
      loadNamedTrack(() => import("../data/fullstackTracks/interviewready129"), "interviewReady129Track"),
  },
  {
    kind: "track",
    id: "sql",
    title: "SQL & databases",
    short: "SQL",
    icon: "🗄️",
    description: "12 topics: modeling, windows, EXPLAIN, migrations, MySQL vs Postgres",
    category: "platform",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/sql"), "sqlTrack"),
  },
  {
    kind: "track",
    id: "http",
    title: "HTTP & APIs",
    short: "HTTP",
    icon: "🌐",
    description: "12 topics: REST design, Nginx proxy, OpenAPI, pagination, CORS",
    category: "platform",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/http"), "httpTrack"),
  },
  {
    kind: "track",
    id: "auth",
    title: "AuthN & AuthZ",
    short: "Auth",
    icon: "🔐",
    description: "12 topics: JWT refresh, OAuth, CSRF, multi-tenant claims, @PreAuthorize",
    category: "platform",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/auth"), "authTrack"),
  },
  {
    kind: "track",
    id: "containers",
    title: "Containers & deploy",
    short: "Deploy",
    icon: "🐳",
    description: "10 topics: Docker, K8s probes, GitLab CI, Ingress/NGINX, secrets",
    category: "platform",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/containers"), "containersTrack"),
  },
  {
    kind: "track",
    id: "caching",
    title: "Caching & perf",
    short: "Cache",
    icon: "⚡",
    description: "HTTP caches, CDNs, Redis, and invalidation",
    category: "platform",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/caching"), "cachingTrack"),
  },
  {
    kind: "track",
    id: "security",
    title: "Security mindset",
    short: "Sec",
    icon: "🛡️",
    description: "OWASP, XSS/CSRF/injection, headers, and supply chain",
    category: "platform",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/security"), "securityTrack"),
  },
  {
    kind: "track",
    id: "nosql",
    title: "NoSQL",
    short: "NoSQL",
    icon: "🍃",
    description: "Document, KV, wide-column, graph, and scale-out ops",
    category: "platform",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/nosql"), "nosqlTrack"),
  },
  {
    kind: "track",
    id: "observability",
    title: "Observability",
    short: "Observe",
    icon: "📈",
    description: "Logs, metrics, traces, SLOs, and correlation IDs",
    category: "platform",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/observability"), "observabilityTrack"),
  },
  {
    kind: "track",
    id: "systemdesign",
    title: "System Design",
    short: "SysDesign",
    icon: "🏗️",
    description: "Scalability, load balancing, message queues, Saga, and case studies",
    category: "interview",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/systemdesign"), "systemdesignTrack"),
  },
  {
    kind: "track",
    id: "dsa",
    title: "DSA Patterns",
    short: "DSA",
    icon: "🧩",
    description: "14 LeetCode patterns, Big-O reference, and algorithmic templates",
    category: "interview",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/dsa"), "dsaTrack"),
  },
  {
    kind: "track",
    id: "frontendeng",
    title: "FE Architecture",
    short: "FE Arch",
    icon: "📐",
    description: "Web Vitals, TanStack Query, RTL, MSW, Playwright, and a11y",
    category: "frontend",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/frontendEng"), "frontendEngTrack"),
  },
  {
    kind: "track",
    id: "cloud",
    title: "Cloud & IaC",
    short: "Cloud",
    icon: "☁️",
    description: "AWS S3, Lambda Serverless, VPC, IAM, and Terraform IaC",
    category: "platform",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/cloud"), "cloudTrack"),
  },
  {
    kind: "track",
    id: "behavioral",
    title: "Behavioral & Lead",
    short: "Lead",
    icon: "👔",
    description: "13 topics: STAR, incidents, 2 YOE conflict/deadline/learning stories",
    category: "interview",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/behavioral"), "behavioralTrack"),
  },
  {
    kind: "track",
    id: "ai",
    title: "AI & GenAI",
    short: "AI Eng",
    icon: "🤖",
    description: "RAG, vector DBs, LLM tool calling, SSE streaming",
    category: "backend",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/aiengineering"), "aiEngineeringTrack"),
  },
  {
    kind: "track",
    id: "golang",
    title: "Go (Golang)",
    short: "Go",
    icon: "🐹",
    description: "GMP scheduler, channels, worker pools, escape analysis",
    category: "backend",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/golang"), "golangTrack"),
  },
  {
    kind: "track",
    id: "python",
    title: "Python Backend",
    short: "Python",
    icon: "🐍",
    description: "GIL, asyncio, generators, FastAPI + Pydantic v2",
    category: "backend",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/python"), "pythonTrack"),
  },
  {
    kind: "track",
    id: "csfundamentals",
    title: "CS Fundamentals",
    short: "CS Fund",
    icon: "💻",
    description: "TCP, DNS/TLS, virtual memory, deadlocks",
    category: "interview",
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/csfundamentals"), "csFundamentalsTrack"),
  },
  {
    kind: "track",
    id: "testing",
    title: "Manual & test automation",
    short: "QA",
    icon: "🧪",
    description:
      "58 topics + keyword glossary: STLC, automation tools, Spring test annotations, CI, Selenium/Karate/Appium",
    category: "interview",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/testing"), "testingTrack"),
  },
  {
    kind: "track",
    id: "qa",
    title: "QA & SDET (Fresher)",
    short: "QA Prep",
    icon: "📋",
    description:
      "32 fresher QA essentials: 7 principles, EP/BVA, bug lifecycle, JMeter/k6, Appium, SQL, Postman & Selenium",
    category: "interview",
    featured: true,
    loadTrack: () => loadNamedTrack(() => import("../data/fullstackTracks/qa"), "qaTrack"),
  },
];

export const TOPIC_MODULE_IDS = MODULE_REGISTRY.map((m) => m.id);

const registryById = new Map(MODULE_REGISTRY.map((m) => [m.id, m]));

export function getModuleEntry(id: TopicModuleId): ModuleEntry {
  const entry = registryById.get(id);
  if (!entry) {
    throw new Error(`Unknown module: ${id}`);
  }
  return entry;
}

export function isTopicModuleId(value: string): value is TopicModuleId {
  return TOPIC_MODULE_IDS.includes(value as TopicModuleId);
}

export const CATEGORY_LABELS: Record<ModuleCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  platform: "Platform & tooling",
  interview: "Interview focus",
};

export const CATEGORY_ORDER: ModuleCategory[] = ["interview", "frontend", "backend", "platform"];