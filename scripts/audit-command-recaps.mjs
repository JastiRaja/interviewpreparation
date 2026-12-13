import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const registrySrc = fs.readFileSync(path.join(root, "src/config/moduleRegistry.ts"), "utf8");
const ids = [...registrySrc.matchAll(/id: "(\w+)"/g)]
  .map((m) => m[1])
  .filter((id) => id !== "home" && !["frontend", "backend", "platform", "interview"].includes(id));

const configSrc = fs.readFileSync(path.join(root, "src/data/commandRecapConfig.ts"), "utf8");
const legacyShell = new Set(["react", "typescript", "nodejs", "git", "nextjs", "tailwind"]);

const inConfig = [...configSrc.matchAll(/^\s+(\w+): \{/gm)].map((m) => m[1]);

console.log("Command recap coverage (25 topics):\n");
for (const id of ids) {
  const hasLegacy = legacyShell.has(id) && fs.existsSync(path.join(root, `src/components/${id === "nextjs" ? "NextJS" : id === "nodejs" ? "NodeJS" : id === "typescript" ? "TypeScript" : id === "tailwind" ? "Tailwind" : id === "git" ? "Git" : "React"}Module.tsx`));
  const hasConfig = inConfig.includes(id);
  const status =
    hasLegacy || hasConfig
      ? "✓ recap"
      : "— no CLI recap (theory-only / interview stories)";
  if (!hasLegacy && !hasConfig) {
    console.log(`  ${id.padEnd(16)} ${status}`);
  }
}
console.log("\nHome QuickCommandReference: see src/components/QuickCommandReference.tsx");
console.log("Shared groups: src/data/techCommandRecaps.ts");