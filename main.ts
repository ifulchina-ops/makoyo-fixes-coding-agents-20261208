// Entry: one sentence that fixes coding agents.
// Revised pass: same sentence, output path handling made explicit and idempotent.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Run the failing test first, read the real error, and fix the cause you can prove — an edit you never tested is just a guess wearing a diff.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line + "\n", "utf8");
console.log(line);
