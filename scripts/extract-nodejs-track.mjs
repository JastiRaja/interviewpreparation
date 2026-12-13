/**
 * Parses NodeJSModule.tsx ConceptCard blocks into sections.json for track migration.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const sourcePath = path.join(root, "src/components/NodeJSModule.tsx");
const content = fs.readFileSync(sourcePath, "utf8");

const SECTION_META = [
  {
    id: "core",
    title: "Core Fundamentals",
    icon: "🔰",
    heroTitle: "🔰 Core Node.js Fundamentals",
    heroSubtitle: "Understanding Node.js architecture and core concepts",
    heroGradient: "from-blue-500 to-purple-500",
    start: "// ========== CORE FUNDAMENTALS",
    end: "// ========== MODULES & PACKAGES",
  },
  {
    id: "modules",
    title: "Modules & Packages",
    icon: "📦",
    heroTitle: "📦 Modules & Packages",
    heroSubtitle: "Understanding Node.js module system and package management",
    heroGradient: "from-green-500 to-teal-500",
    start: "// ========== MODULES & PACKAGES",
    end: "// ========== WEB & NETWORKING",
  },
  {
    id: "web",
    title: "Web & Networking",
    icon: "🌐",
    heroTitle: "🌐 Web & Networking",
    heroSubtitle: "Building web servers and APIs",
    heroGradient: "from-purple-500 to-pink-500",
    start: "// ========== WEB & NETWORKING",
    end: "// ========== ASYNC PROGRAMMING",
  },
  {
    id: "async",
    title: "Async Programming",
    icon: "⚡",
    heroTitle: "⚡ Asynchronous Programming",
    heroSubtitle: "Mastering async patterns in Node.js - VERY IMPORTANT",
    heroGradient: "from-yellow-500 to-orange-500",
    start: "// ========== ASYNC PROGRAMMING",
    end: "// ========== FILE SYSTEM & STREAMS",
  },
  {
    id: "filesystem",
    title: "File System & Streams",
    icon: "📁",
    heroTitle: "📁 File System & Streams",
    heroSubtitle: "Working with files and data streams",
    heroGradient: "from-cyan-500 to-blue-500",
    start: "// ========== FILE SYSTEM & STREAMS",
    end: "// ========== EVENT-DRIVEN ARCHITECTURE",
  },
  {
    id: "events",
    title: "Event-Driven Architecture",
    icon: "🧠",
    heroTitle: "🧠 Event-Driven Architecture",
    heroSubtitle: "Understanding Node.js event-driven programming model",
    heroGradient: "from-indigo-500 to-purple-500",
    start: "// ========== EVENT-DRIVEN ARCHITECTURE",
    end: "// ========== EXPRESS.JS",
  },
  {
    id: "express",
    title: "Express.js",
    icon: "🚀",
    heroTitle: "🚀 Express.js",
    heroSubtitle: "The most popular Node.js web framework - MOST USED WITH NODE",
    heroGradient: "from-green-500 to-emerald-500",
    start: "// ========== EXPRESS.JS",
    end: "// ========== DATABASES",
  },
  {
    id: "databases",
    title: "Databases",
    icon: "🗄️",
    heroTitle: "🗄️ Databases",
    heroSubtitle: "Working with databases in Node.js applications",
    heroGradient: "from-teal-500 to-cyan-500",
    start: "// ========== DATABASES",
    end: "// ========== AUTHENTICATION & SECURITY",
  },
  {
    id: "security",
    title: "Authentication & Security",
    icon: "🔐",
    heroTitle: "🔐 Authentication & Security",
    heroSubtitle: "Securing Node.js applications",
    heroGradient: "from-red-500 to-pink-500",
    start: "// ========== AUTHENTICATION & SECURITY",
    end: "// ========== TESTING & DEBUGGING",
  },
  {
    id: "testing",
    title: "Testing & Debugging",
    icon: "🧪",
    heroTitle: "🧪 Testing & Debugging",
    heroSubtitle: "Testing and debugging Node.js applications",
    heroGradient: "from-orange-500 to-yellow-500",
    start: "// ========== TESTING & DEBUGGING",
    end: "// ========== PERFORMANCE & SCALABILITY",
  },
  {
    id: "performance",
    title: "Performance & Scalability",
    icon: "⚙️",
    heroTitle: "⚙️ Performance & Scalability",
    heroSubtitle: "Optimizing Node.js applications for performance",
    heroGradient: "from-purple-500 to-indigo-500",
    start: "// ========== PERFORMANCE & SCALABILITY",
    end: "// ========== DEVOPS & DEPLOYMENT",
  },
  {
    id: "devops",
    title: "DevOps & Deployment",
    icon: "🐳",
    heroTitle: "🐳 DevOps & Deployment",
    heroSubtitle: "Deploying and managing Node.js applications",
    heroGradient: "from-blue-500 to-cyan-500",
    start: "// ========== DEVOPS & DEPLOYMENT",
    end: "// ========== ARCHITECTURE & BEST PRACTICES",
  },
  {
    id: "architecture",
    title: "Architecture & Best Practices",
    icon: "🧱",
    heroTitle: "🧱 Architecture & Best Practices",
    heroSubtitle: "Building maintainable Node.js applications",
    heroGradient: "from-green-500 to-emerald-500",
    start: "// ========== ARCHITECTURE & BEST PRACTICES",
    end: "// ========== ADVANCED NODE.JS CONCEPTS",
  },
  {
    id: "advanced",
    title: "Advanced Node.js Concepts",
    icon: "🌍",
    heroTitle: "🌍 Advanced Node.js Concepts",
    heroSubtitle: "Advanced topics for experienced developers",
    heroGradient: "from-pink-500 to-rose-500",
    start: "// ========== ADVANCED NODE.JS CONCEPTS",
    end: "function ConceptCard",
  },
];

function sliceSection(text, start, end) {
  const a = text.indexOf(start);
  const b = text.indexOf(end, a + start.length);
  if (a === -1) throw new Error(`Missing start: ${start}`);
  if (b === -1) throw new Error(`Missing end: ${end}`);
  return text.slice(a, b);
}

function matchBalanced(source, openIndex, openChar, closeChar) {
  let depth = 0;
  let inString = null;
  let escape = false;
  for (let i = openIndex; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (escape) {
        escape = false;
        continue;
      }
      if (ch === "\\") {
        escape = true;
        continue;
      }
      if (ch === inString) inString = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inString = ch;
      continue;
    }
    if (ch === openChar) depth++;
    if (ch === closeChar) {
      depth--;
      if (depth === 0) return i;
    }
  }
  throw new Error("Unbalanced braces");
}

function readTemplateLiteral(source, backtickIndex) {
  if (source[backtickIndex] !== "`") return null;
  let i = backtickIndex + 1;
  while (i < source.length) {
    const ch = source[i];
    if (ch === "\\") {
      i += 2;
      continue;
    }
    if (ch === "`") {
      return { content: source.slice(backtickIndex + 1, i), end: i + 1 };
    }
    i++;
  }
  return null;
}

function extractCodeExamples(block) {
  const examples = [];
  let idx = 0;
  while ((idx = block.indexOf("<CodeExample", idx)) !== -1) {
    const codeProp = block.indexOf("code={`", idx);
    if (codeProp === -1) {
      idx += 12;
      continue;
    }
    const header = block.slice(idx, codeProp);
    const title = header.match(/title="([^"]*)"/)?.[1];
    const description = header.match(/description="([^"]*)"/)?.[1];
    const lit = readTemplateLiteral(block, codeProp + "code={".length);
    if (!lit) {
      idx = codeProp + 6;
      continue;
    }
    examples.push({
      title: title ?? "Example",
      ...(description ? { description } : {}),
      code: lit.content,
    });
    idx = lit.end + 1;
  }
  return examples;
}

function extractConcepts(sectionText) {
  const concepts = [];
  let idx = 0;
  while ((idx = sectionText.indexOf("<ConceptCard", idx)) !== -1) {
    const closeTag = sectionText.indexOf("</ConceptCard>", idx);
    if (closeTag === -1) break;
    const block = sectionText.slice(idx, closeTag + "</ConceptCard>".length);

    const id = block.match(/id="(\d+)"/)?.[1];
    const number = Number(block.match(/number=\{(\d+)\}/)?.[1]);
    const title = block.match(/title="([^"]*)"/)?.[1];
    const description = block.match(/description="([^"]*)"/)?.[1];
    const priority = block.match(/priority="([^"]*)"/)?.[1];

    const theoryKey = block.indexOf("theory={{");
    if (theoryKey === -1 || !id || !title) {
      idx = closeTag + 1;
      continue;
    }
    const braceStart = theoryKey + "theory=".length;
    const braceEnd = matchBalanced(block, braceStart, "{", "}");
    let theoryRaw = block.slice(braceStart, braceEnd + 1);
    if (theoryRaw.startsWith("{{") && theoryRaw.endsWith("}}")) {
      theoryRaw = `(${theoryRaw.slice(1, -1)})`;
    }
    let theory;
    try {
      theory = Function(`"use strict"; return ${theoryRaw};`)();
    } catch (e) {
      console.warn(`Failed theory parse for concept ${id}:`, e.message);
      idx = closeTag + 1;
      continue;
    }

    const codeExamples = extractCodeExamples(block);
    concepts.push({
      id,
      number,
      title,
      ...(description ? { description } : {}),
      ...(priority ? { priority } : {}),
      theory,
      ...(codeExamples.length > 0 ? { codeExamples } : {}),
    });
    idx = closeTag + 1;
  }
  return concepts;
}

const sections = SECTION_META.map((meta) => {
  const sectionText = sliceSection(content, meta.start, meta.end);
  const concepts = extractConcepts(sectionText);
  return {
    id: meta.id,
    title: meta.title,
    icon: meta.icon,
    heroTitle: meta.heroTitle,
    heroSubtitle: meta.heroSubtitle,
    heroGradient: meta.heroGradient,
    concepts,
  };
});

const outDir = path.join(root, "src/data/fullstackTracks/nodejs");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "sections.json"), JSON.stringify(sections, null, 2));

const total = sections.reduce((n, s) => n + s.concepts.length, 0);
console.log(`Extracted ${sections.length} sections, ${total} concepts → ${outDir}/sections.json`);