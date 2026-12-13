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
console.log("\nAll app topics: 25 (see moduleRegistry)");