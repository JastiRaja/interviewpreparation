import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const jsonTracks = ["react", "typescript", "nodejs", "git", "nextjs", "tailwind", "java"];
for (const t of jsonTracks) {
  const data = JSON.parse(
    fs.readFileSync(path.join(root, "src/data/fullstackTracks", t, "sections.json"), "utf8")
  );
  const noCode = data.flatMap((sec) =>
    sec.concepts
      .filter((c) => !c.codeExamples?.length && !c.codeExample)
      .map((c) => `${c.id}:${c.title}`)
  );
  if (noCode.length) {
    console.log(`${t}: ${noCode.length} concepts without code — ${noCode.join(" | ")}`);
  }
}

// Count thin wrapper modules still "legacy"
const registryPath = path.join(root, "src/config/moduleRegistry.ts");
const registrySrc = fs.readFileSync(registryPath, "utf8");
const topicCount = (registrySrc.match(/kind: "(legacy|track)"/g) || []).length;
console.log(`\nAll app topics: ${topicCount} (see moduleRegistry.ts)`);