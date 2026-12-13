/**
 * One-off: parses ReactModule.tsx ConceptCard blocks into JSON for react track migration.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const sourcePath = path.join(root, "src/components/ReactModule.tsx");
const content = fs.readFileSync(sourcePath, "utf8");

const SECTION_META = [
  { id: "core", title: "Core/Beginner", icon: "🔰", heroTitle: "🔰 Core/Beginner Concepts", heroSubtitle: "Master the fundamentals that every React developer must know", heroGradient: "from-blue-500 to-purple-500", start: "// ========== CORE/BEGINNER", end: "// ========== HOOKS" },
  { id: "hooks", title: "Hooks", icon: "🪝", heroTitle: "🪝 React Hooks", heroSubtitle: "State, effects, and reusable hook logic", heroGradient: "from-violet-500 to-purple-600", start: "// ========== HOOKS", end: "function DataFlowConcepts" },
  { id: "dataflow", title: "Data Flow", icon: "🧠", heroTitle: "🧠 Data Flow", heroSubtitle: "One-way binding, lifting state, and context", heroGradient: "from-cyan-500 to-blue-600", start: "function DataFlowConcepts", end: "function StylingConcepts" },
  { id: "styling", title: "Styling", icon: "🎨", heroTitle: "🎨 Styling in React", heroSubtitle: "CSS modules, CSS-in-JS, and utility classes", heroGradient: "from-pink-500 to-rose-600", start: "function StylingConcepts", end: "function RoutingConcepts" },
  { id: "routing", title: "Routing", icon: "🌐", heroTitle: "🌐 Routing", heroSubtitle: "Client-side navigation with React Router", heroGradient: "from-indigo-500 to-violet-600", start: "function RoutingConcepts", end: "function StateManagementConcepts" },
  { id: "state", title: "State Management", icon: "📦", heroTitle: "📦 State Management", heroSubtitle: "Redux, Zustand, and modern alternatives", heroGradient: "from-amber-500 to-orange-600", start: "function StateManagementConcepts", end: "function SideEffectsConcepts" },
  { id: "effects", title: "Side Effects", icon: "🔄", heroTitle: "🔄 Side Effects", heroSubtitle: "useEffect patterns, fetching, and cleanup", heroGradient: "from-teal-500 to-cyan-600", start: "function SideEffectsConcepts", end: "function PerformanceConcepts" },
  { id: "performance", title: "Performance", icon: "🚀", heroTitle: "🚀 Performance", heroSubtitle: "Memoization, splitting, and the virtual DOM", heroGradient: "from-emerald-500 to-green-600", start: "function PerformanceConcepts", end: "function TestingConcepts" },
  { id: "testing", title: "Testing", icon: "🧪", heroTitle: "🧪 Testing", heroSubtitle: "Jest and React Testing Library", heroGradient: "from-lime-500 to-green-600", start: "function TestingConcepts", end: "function AdvancedConcepts" },
  { id: "advanced", title: "Advanced", icon: "🧱", heroTitle: "🧱 Advanced React", heroSubtitle: "Boundaries, HOCs, portals, and concurrent features", heroGradient: "from-slate-600 to-zinc-700", start: "function AdvancedConcepts", end: "function ToolingConcepts" },
  { id: "tooling", title: "Tooling", icon: "🛠️", heroTitle: "🛠️ Tooling", heroSubtitle: "Vite, linting, bundlers, and TypeScript", heroGradient: "from-zinc-600 to-stone-700", start: "function ToolingConcepts", end: "function ArchitectureConcepts" },
  { id: "architecture", title: "Architecture", icon: "🏗️", heroTitle: "🏗️ Architecture", heroSubtitle: "Patterns, structure, and reusable design", heroGradient: "from-indigo-600 to-blue-700", start: "function ArchitectureConcepts", end: "function ConceptCard" },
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

function parseAttr(block, name) {
  const re = new RegExp(`${name}=\\{?([^\\s>}"']+)\\}?|"([^"]*)"|'([^']*)'`);
  const m = block.match(new RegExp(`${name}=(?:"([^"]*)"|'([^']*)'|\\{([^}]+)\\})`));
  if (!m) return undefined;
  return m[1] ?? m[2] ?? m[3];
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
      idx = tagEnd + 1;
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
    // JSX `theory={{ ... }}` → evaluate inner object as `({ ... })`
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
    const demo = block.includes("<InteractiveCounter")
      ? "counter"
      : block.includes("<TodoList")
        ? "todo"
        : undefined;

    const concept = {
      id,
      number,
      title,
      ...(description ? { description } : {}),
      ...(priority ? { priority } : {}),
      theory,
      ...(codeExamples.length > 0 ? { codeExamples } : {}),
      ...(demo ? { demo } : {}),
    };
    concepts.push(concept);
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

// Practical section from PracticalConcepts.tsx
const practicalPath = path.join(root, "src/components/PracticalConcepts.tsx");
const practicalContent = fs.readFileSync(practicalPath, "utf8");
const practicalTheoryStart = practicalContent.indexOf("const PRACTICAL_THEORY");
const practicalTheoryBrace = practicalContent.indexOf("{", practicalTheoryStart);
const practicalTheoryEnd = matchBalanced(practicalContent, practicalTheoryBrace, "{", "}");
const practicalTheory = Function(
  `"use strict"; return (${practicalContent.slice(practicalTheoryBrace, practicalTheoryEnd + 1)});`
)();

const practicalTitles = {
  "61": "Card List Generation",
  "62": "Responsive Navbar",
  "63": "Modal Component",
  "64": "Tabs Component",
  "65": "Search & Filter",
  "66": "Pagination",
  "67": "Form Validation",
  "68": "Dashboard Layout",
  "69": "API Data Fetching UI",
  "70": "Reusable UI Components",
};

const PRACTICAL_CODES = {
  "61": "CARD_LIST_CODE",
  "62": "NAVBAR_CODE",
  "63": "MODAL_CODE",
  "64": "TABS_CODE",
  "65": "SEARCH_CODE",
  "66": "PAGINATION_CODE",
  "67": "FORM_CODE",
  "68": "DASHBOARD_CODE",
  "69": "API_CODE",
  "70": "REUSABLE_CODE",
};

function extractConstString(source, constName) {
  const start = source.indexOf(`const ${constName} = \``);
  if (start === -1) return null;
  const lit = readTemplateLiteral(source, start + `const ${constName} = `.length);
  return lit?.content ?? null;
}

const practicalCodeById = Object.fromEntries(
  Object.entries(PRACTICAL_CODES).map(([id, constName]) => [
    id,
    extractConstString(practicalContent, constName),
  ])
);

const practicalConcepts = Object.entries(practicalTheory).map(([id, theory]) => ({
  id,
  number: Number(id),
  title: practicalTitles[id] ?? `Concept ${id}`,
  theory,
  demo: `practical-${id}`,
  ...(practicalCodeById[id]
    ? { codeExamples: [{ title: "Source code", code: practicalCodeById[id] }] }
    : {}),
}));

sections.push({
  id: "practical",
  title: "Practical UI Patterns",
  icon: "🧩",
  heroTitle: "🧩 Practical UI Patterns",
  heroSubtitle: "Real-world component patterns for interviews",
  heroGradient: "from-fuchsia-500 to-purple-600",
  concepts: practicalConcepts,
});

const outDir = path.join(root, "src/data/fullstackTracks/react");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "sections.json"), JSON.stringify(sections, null, 2));

const total = sections.reduce((n, s) => n + s.concepts.length, 0);
console.log(`Extracted ${sections.length} sections, ${total} concepts → ${outDir}/sections.json`);