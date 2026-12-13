import fs from "fs";
import path from "path";

export function matchBalanced(source, openIndex, openChar, closeChar) {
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

export function readTemplateLiteral(source, backtickIndex) {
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

export function extractCodeExamples(block) {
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

function findConceptBlockEnd(sectionText, startIdx) {
  const theoryKey = sectionText.indexOf("theory={{", startIdx);
  if (theoryKey === -1) return null;
  const braceStart = theoryKey + "theory=".length;
  const braceEnd = matchBalanced(sectionText, braceStart, "{", "}");
  const tail = sectionText.slice(braceEnd + 1);
  const selfCloseRel = tail.indexOf("/>");
  const closeTagRel =
    tail.indexOf("</ConceptCard>") === -1
      ? tail.indexOf("</C>")
      : tail.indexOf("</C>") === -1
        ? tail.indexOf("</ConceptCard>")
        : Math.min(tail.indexOf("</ConceptCard>"), tail.indexOf("</C>"));

  const useSelfClose =
    selfCloseRel !== -1 && (closeTagRel === -1 || selfCloseRel < closeTagRel);
  if (useSelfClose) {
    const end = braceEnd + 1 + selfCloseRel + 2;
    return { end, block: sectionText.slice(startIdx, end) };
  }

  const closeExplicit = sectionText.indexOf("</ConceptCard>", braceEnd);
  const closeShort = sectionText.indexOf("</C>", braceEnd);
  const closeIdx =
    closeExplicit === -1
      ? closeShort
      : closeShort === -1
        ? closeExplicit
        : Math.min(closeExplicit, closeShort);

  if (closeIdx === -1) return null;
  const tag = sectionText.slice(closeIdx).startsWith("</C>") ? "</C>" : "</ConceptCard>";
  return { end: closeIdx + tag.length, block: sectionText.slice(startIdx, closeIdx + tag.length) };
}

function findNextConceptStart(sectionText, fromIdx) {
  let idx = fromIdx;
  while (idx < sectionText.length) {
    const card = sectionText.indexOf("<ConceptCard", idx);
    const short = sectionText.indexOf("<C", idx);
    const candidates = [];
    if (card !== -1) candidates.push(card);
    if (short !== -1 && !sectionText.slice(short, short + 12).startsWith("<CodeExample")) {
      const next = sectionText[short + 2];
      if (next === " " || next === "\n" || next === "\r" || next === "/" || next === ">") {
        candidates.push(short);
      }
    }
    if (candidates.length === 0) return -1;
    return Math.min(...candidates);
  }
  return -1;
}

export function extractConcepts(sectionText, { normalizeJavaC = false } = {}) {
  let text = sectionText;
  if (normalizeJavaC) {
    text = text.replace(/<C(\s|\/)/g, "<ConceptCard$1").replace(/<\/C>/g, "</ConceptCard>");
  }

  const concepts = [];
  let idx = 0;
  while ((idx = findNextConceptStart(text, idx)) !== -1) {
    const parsed = findConceptBlockEnd(text, idx);
    if (!parsed) {
      idx += 2;
      continue;
    }
    const block = parsed.block;

    const id = block.match(/id="(\d+)"/)?.[1];
    const number = Number(block.match(/number=\{(\d+)\}/)?.[1]);
    const title = block.match(/title="([^"]*)"/)?.[1];
    const description = block.match(/description="([^"]*)"/)?.[1];
    const priority = block.match(/priority="([^"]*)"/)?.[1];

    const theoryKey = block.indexOf("theory={{");
    if (theoryKey === -1 || !id || !title) {
      idx = parsed.end;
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
      idx = parsed.end;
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
    idx = parsed.end;
  }
  return concepts;
}

export function sliceSection(text, start, end) {
  const a = text.indexOf(start);
  if (a === -1) throw new Error(`Missing start: ${start}`);
  if (!end) return text.slice(a);
  const b = text.indexOf(end, a + start.length);
  if (b === -1) throw new Error(`Missing end: ${end}`);
  return text.slice(a, b);
}

export function buildAndWriteTrack({
  root,
  relSource,
  outSubdir,
  sectionMeta,
  normalizeJavaC = false,
}) {
  const sourcePath = path.join(root, relSource);
  const content = fs.readFileSync(sourcePath, "utf8");
  const sections = sectionMeta.map((meta) => {
    const sectionText = sliceSection(content, meta.start, meta.end ?? "");
    const concepts = extractConcepts(sectionText, { normalizeJavaC });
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
  const outDir = path.join(root, "src/data/fullstackTracks", outSubdir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "sections.json"), JSON.stringify(sections, null, 2));
  const total = sections.reduce((n, s) => n + s.concepts.length, 0);
  return { sections: sections.length, concepts: total, outDir };
}