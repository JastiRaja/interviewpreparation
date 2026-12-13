/**
 * Parses TypeScriptModule.tsx ConceptCard blocks into sections.json for track migration.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const sourcePath = path.join(root, "src/components/TypeScriptModule.tsx");
const content = fs.readFileSync(sourcePath, "utf8");

const SECTION_META = [
  {
    id: "fundamentals",
    title: "Type System",
    icon: "🔰",
    heroTitle: "🔰 Type System Fundamentals",
    heroSubtitle: "Core TypeScript type system concepts",
    heroGradient: "from-blue-500 to-purple-500",
    start: "// ========== TYPE SYSTEM FUNDAMENTALS",
    end: "function CustomTypeDefinitions",
  },
  {
    id: "custom",
    title: "Custom Types",
    icon: "🧱",
    heroTitle: "🧱 Custom Type Definitions",
    heroSubtitle: "Creating your own types",
    heroGradient: "from-green-500 to-teal-500",
    start: "function CustomTypeDefinitions",
    end: "function AdvancedTypeComposition",
  },
  {
    id: "composition",
    title: "Type Composition",
    icon: "🧠",
    heroTitle: "🧠 Advanced Type Composition",
    heroSubtitle: "Combining types in powerful ways",
    heroGradient: "from-purple-500 to-pink-500",
    start: "function AdvancedTypeComposition",
    end: "function GenericProgramming",
  },
  {
    id: "generics",
    title: "Generics",
    icon: "🏗️",
    heroTitle: "🏗️ Generic Programming",
    heroSubtitle: "Reusable type-safe code",
    heroGradient: "from-yellow-500 to-orange-500",
    start: "function GenericProgramming",
    end: "function BuiltInUtilityTypes",
  },
  {
    id: "utilities",
    title: "Utility Types",
    icon: "🧰",
    heroTitle: "🧰 Built-in Utility Types",
    heroSubtitle: "TypeScript's powerful utility types",
    heroGradient: "from-cyan-500 to-blue-500",
    start: "function BuiltInUtilityTypes",
    end: "function TypeSafetyNarrowing",
  },
  {
    id: "narrowing",
    title: "Type Narrowing",
    icon: "🔐",
    heroTitle: "🔐 Type Safety & Narrowing",
    heroSubtitle: "Narrowing types for safety",
    heroGradient: "from-red-500 to-pink-500",
    start: "function TypeSafetyNarrowing",
    end: "function MetaProgrammingTypes",
  },
  {
    id: "meta",
    title: "Meta Types",
    icon: "🧩",
    heroTitle: "🧩 Meta-Programming Types",
    heroSubtitle: "Advanced type manipulation",
    heroGradient: "from-indigo-500 to-purple-500",
    start: "function MetaProgrammingTypes",
    end: "function OOPTypeScript",
  },
  {
    id: "oop",
    title: "OOP TS",
    icon: "🧱",
    heroTitle: "🧱 Object-Oriented TypeScript",
    heroSubtitle: "OOP features beyond JavaScript",
    heroGradient: "from-emerald-500 to-green-500",
    start: "function OOPTypeScript",
    end: "function ModuleDeclarationSystem",
  },
  {
    id: "modules",
    title: "Modules",
    icon: "📦",
    heroTitle: "📦 Module & Declaration System",
    heroSubtitle: "TypeScript's module system",
    heroGradient: "from-slate-500 to-gray-500",
    start: "function ModuleDeclarationSystem",
    end: "function CompilerConfiguration",
  },
  {
    id: "compiler",
    title: "Compiler",
    icon: "🛠️",
    heroTitle: "🛠️ Compiler & Configuration",
    heroSubtitle: "Configuring TypeScript compiler",
    heroGradient: "from-amber-500 to-yellow-500",
    start: "function CompilerConfiguration",
    end: "function JSInterop",
  },
  {
    id: "interop",
    title: "JS Interop",
    icon: "🌉",
    heroTitle: "🌉 JS ↔ TS Interop",
    heroSubtitle: "Working with JavaScript",
    heroGradient: "from-rose-500 to-pink-500",
    start: "function JSInterop",
    end: "function ExpertLevelConcepts",
  },
  {
    id: "expert",
    title: "Expert",
    icon: "🚀",
    heroTitle: "🚀 Expert-Level TS Concepts",
    heroSubtitle: "Advanced TypeScript mastery",
    heroGradient: "from-violet-500 to-purple-500",
    start: "function ExpertLevelConcepts",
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
    const concept = {
      id,
      number,
      title,
      ...(description ? { description } : {}),
      ...(priority ? { priority } : {}),
      theory,
      ...(codeExamples.length > 0 ? { codeExamples } : {}),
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

const outDir = path.join(root, "src/data/fullstackTracks/typescript");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "sections.json"), JSON.stringify(sections, null, 2));

const total = sections.reduce((n, s) => n + s.concepts.length, 0);
console.log(`Extracted ${sections.length} sections, ${total} concepts → ${outDir}/sections.json`);