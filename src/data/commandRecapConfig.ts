import type { TopicModuleId } from "../config/moduleRegistry";
import type { CommandRecapVariant } from "../components/CommandRecapPanel";
import type { CommandRecapGroup } from "./techCommandRecaps";
import {
  cachingCommandGroups,
  cloudCommandGroups,
  containersCommandGroups,
  csFundamentalsCommandGroups,
  frontendEngCommandGroups,
  gitlabCiCommandGroups,
  golangCommandGroups,
  httpCommandGroups,
  postmanCommandGroups,
  javaCommandGroups,
  mongodbCommandGroups,
  nginxCommandGroups,
  nodeCommandGroups,
  observabilityCommandGroups,
  pythonCommandGroups,
  securityCliCommandGroups,
  sqlCommandGroups,
  testingCommandGroups,
  qaBrowserCommandGroups,
  starInterviewCommandGroups,
  systemDesignInterviewCommandGroups,
  dsaInterviewCommandGroups,
  interview129StudyCommandGroups,
} from "./techCommandRecaps";

export interface ModuleCommandRecapConfig {
  id: string;
  variant: CommandRecapVariant;
  title: string;
  subtitle: string;
  groups: CommandRecapGroup[];
}

/** In-track command recap for topics that do not use a legacy shell panel. */
export const MODULE_COMMAND_RECAP: Partial<Record<TopicModuleId, ModuleCommandRecapConfig>> = {
  java: {
    id: "java-command-recap",
    variant: "blue",
    title: "Java & Spring command recap",
    subtitle: "JDK, Maven, Gradle, and Spring Boot JAR commands you use in interviews and on the job.",
    groups: javaCommandGroups,
  },
  sql: {
    id: "sql-command-recap",
    variant: "blue",
    title: "SQL & database CLI recap",
    subtitle: "psql, EXPLAIN, backups, and DBA-style commands.",
    groups: sqlCommandGroups,
  },
  http: {
    id: "http-command-recap",
    variant: "indigo",
    title: "HTTP, curl & Postman recap",
    subtitle: "Shell debugging plus Postman collections, environments, and JWT testing.",
    groups: [...httpCommandGroups, ...postmanCommandGroups],
  },
  auth: {
    id: "auth-command-recap",
    variant: "violet",
    title: "Auth & security CLI recap",
    subtitle: "TLS inspection, dependency audit, and secret-scanning commands.",
    groups: securityCliCommandGroups,
  },
  containers: {
    id: "containers-command-recap",
    variant: "emerald",
    title: "Docker, K8s & GitLab CI recap",
    subtitle: "Images, compose, kubectl, and .gitlab-ci.yml pipeline patterns.",
    groups: [...containersCommandGroups, ...gitlabCiCommandGroups],
  },
  caching: {
    id: "caching-command-recap",
    variant: "cyan",
    title: "Redis command recap",
    subtitle: "Cache keys, TTLs, structures, and redis-cli diagnostics.",
    groups: cachingCommandGroups,
  },
  nosql: {
    id: "nosql-command-recap",
    variant: "green",
    title: "MongoDB (mongosh) command recap",
    subtitle: "Connect, CRUD, and index commands for document stores.",
    groups: mongodbCommandGroups,
  },
  observability: {
    id: "observability-command-recap",
    variant: "indigo",
    title: "Observability CLI recap",
    subtitle: "Logs, Prometheus queries, and kubectl resource metrics.",
    groups: observabilityCommandGroups,
  },
  security: {
    id: "security-command-recap",
    variant: "emerald",
    title: "Security CLI recap",
    subtitle: "TLS, dependency audit, and secret scanning.",
    groups: securityCliCommandGroups,
  },
  cloud: {
    id: "cloud-command-recap",
    variant: "cyan",
    title: "Cloud & IaC command recap",
    subtitle: "AWS CLI essentials and Terraform workflow.",
    groups: cloudCommandGroups,
  },
  python: {
    id: "python-command-recap",
    variant: "blue",
    title: "Python backend CLI recap",
    subtitle: "venv, pip, pytest, and FastAPI dev server.",
    groups: pythonCommandGroups,
  },
  golang: {
    id: "golang-command-recap",
    variant: "cyan",
    title: "Go toolchain command recap",
    subtitle: "Modules, test, race detector, and profiling entrypoints.",
    groups: golangCommandGroups,
  },
  csfundamentals: {
    id: "cs-command-recap",
    variant: "indigo",
    title: "Linux & network CLI recap",
    subtitle: "Processes, ports, curl, and log analysis.",
    groups: csFundamentalsCommandGroups,
  },
  frontendeng: {
    id: "fe-command-recap",
    variant: "cyan",
    title: "Frontend engineering CLI recap",
    subtitle: "Vitest, Playwright, MSW, and Lighthouse entrypoints.",
    groups: frontendEngCommandGroups,
  },
  javafullstack: {
    id: "javafs-command-recap",
    subtitle: "Java/Spring build, Node/npm scripts, and Nginx ops commands.",
    variant: "blue",
    title: "Full-stack interview CLI recap",
    groups: [...javaCommandGroups, ...nodeCommandGroups.slice(0, 2), ...nginxCommandGroups],
  },
  testing: {
    id: "testing-command-recap",
    variant: "emerald",
    title: "QA & automation CLI recap",
    subtitle: "Maven/Gradle test, Playwright, Vitest, Newman, and test database Docker.",
    groups: [...testingCommandGroups, ...postmanCommandGroups],
  },
  qa: {
    id: "qa-browser-command-recap",
    variant: "emerald",
    title: "Browser automation cheat sheet (Selenium & Playwright)",
    subtitle: "Page navigation, cursor/mouse actions, keyboard, dropdowns, checks/assertions, waits, and frames/tabs.",
    groups: qaBrowserCommandGroups,
  },
  interviewready129: {
    id: "i129-study-recap",
    variant: "violet",
    title: "129 Q&A study guide",
    subtitle: "Part order and CLI/tools to rehearse answers out loud.",
    groups: interview129StudyCommandGroups,
  },
  systemdesign: {
    id: "sysdesign-recap",
    variant: "indigo",
    title: "System design interview timeline",
    subtitle: "Minute-by-minute structure for 2 YOE scoped designs.",
    groups: systemDesignInterviewCommandGroups,
  },
  dsa: {
    id: "dsa-recap",
    variant: "blue",
    title: "Live coding checklist",
    subtitle: "Communication and testing steps interviewers expect.",
    groups: dsaInterviewCommandGroups,
  },
  behavioral: {
    id: "behavioral-recap",
    variant: "violet",
    title: "STAR framework recap",
    subtitle: "Structure behavioral answers with measurable results.",
    groups: starInterviewCommandGroups,
  },
};

export function getModuleCommandRecap(moduleId: TopicModuleId): ModuleCommandRecapConfig | undefined {
  return MODULE_COMMAND_RECAP[moduleId];
}