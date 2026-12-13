import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function walk(obj, fn) {
  if (Array.isArray(obj)) obj.forEach((x) => walk(x, fn));
  else if (obj && typeof obj === "object") {
    if (obj.interviewQuestions && Array.isArray(obj.interviewQuestions)) fn(obj);
    for (const v of Object.values(obj)) walk(v, fn);
  }
}

const jsonDir = path.join(root, "src/data/fullstackTracks");
const tracks = fs
  .readdirSync(jsonDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

let totalQ = 0;
const shortAnswers = [];

for (const t of tracks) {
  const p = path.join(jsonDir, t, "sections.json");
  if (!fs.existsSync(p)) continue;
  const data = JSON.parse(fs.readFileSync(p, "utf8"));
  let concepts = 0;
  let qs = 0;
  let minA = Infinity;
  walk(data, (concept) => {
    concepts++;
    const iqs = concept.interviewQuestions || [];
    qs += iqs.length;
    for (const q of iqs) {
      const len = (q.answer || "").length;
      if (len < 120) shortAnswers.push({ track: t, title: concept.title, len, q: q.question });
      minA = Math.min(minA, len || 0);
    }
  });
  totalQ += qs;
  const avg = concepts ? (qs / concepts).toFixed(1) : 0;
  console.log(`${t}: ${concepts} concepts, ${qs} questions (avg ${avg}/concept)`);
}

console.log(`\nTotal JSON track questions: ${totalQ}`);
console.log(`Answers under 120 chars: ${shortAnswers.length}`);
shortAnswers.sort((a, b) => a.len - b.len);
console.log("Shortest 15:");
for (const s of shortAnswers.slice(0, 15)) {
  console.log(`  [${s.track}] ${s.title} (${s.len}): ${s.q.slice(0, 60)}`);
}