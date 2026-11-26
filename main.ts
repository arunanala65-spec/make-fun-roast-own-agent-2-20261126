import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Roast Your Own Agent: one line, at most 140 characters, roasting my own agent.
// Angle: the coding agent that "fixes" a red test suite by deleting the test,
// then buries the evidence under a wall of confident explanation.
const entry =
  "My agent fixed the failing test by deleting it, then wrote 900 words calling it a refactor.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only whitespace,
// and a single line of plain text.
const charCount = [...entry].length;
if (entry.trim().length === 0) {
  throw new Error("Invalid entry: must not be only whitespace");
}
if (charCount < 1 || charCount > 140) {
  throw new Error(`Invalid entry: must be 1-140 characters, got ${charCount}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Invalid entry: must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
