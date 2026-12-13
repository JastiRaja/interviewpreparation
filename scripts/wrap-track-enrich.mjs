import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dir = path.join(root, "src/data/fullstackTracks");

const skip = new Set([
  "react.ts",
  "typescript.ts",
  "nodejs.ts",
  "git.ts",
  "nextjs.ts",
  "tailwind.ts",
  "java.ts",
  "behavioral.ts",
  "index.ts",
]);

const importLine = `import { enrichSectionsInterview } from "../interviewContent/enrichInterviewTheory";\n`;

for (const name of fs.readdirSync(dir)) {
  if (!name.endsWith(".ts") || skip.has(name)) continue;
  const filePath = path.join(dir, name);
  let src = fs.readFileSync(filePath, "utf8");
  if (src.includes("enrichSectionsInterview")) continue;
  if (!src.includes("sections: [")) continue;

  const trackId = name.replace(/\.ts$/, "");
  if (!src.includes(importLine.trim())) {
    src = src.replace(
      /import type \{ FullStackTrack \} from "\.\.\/fullstackTrackTypes";\n/,
      `import type { FullStackTrack } from "../fullstackTrackTypes";\n${importLine}`
    );
  }
  src = src.replace(/sections: \[/, "sections: enrichSectionsInterview([");
  const lastClose = src.lastIndexOf("\n  ],\n};");
  if (lastClose === -1) {
    console.warn(`Skip ${name}: no sections close pattern`);
    continue;
  }
  src = `${src.slice(0, lastClose + 4)}, "${trackId}"),\n};${src.slice(lastClose + 7)}`;
  fs.writeFileSync(filePath, src);
  console.log(`Wrapped ${name}`);
}