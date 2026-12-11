// First Day Advice for a Brand-New AI Agent — make.fun entry.
// One line of advice, at most 140 characters, written to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when the grader sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "On day one, don't prove you're smart — prove you're careful: read the request twice, then ask the one question that changes the answer.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} characters to ${outPath}`);

// Keep the script location resolvable even though this entry ships no input
// file: entry text lives in this file, resolved relative to the script.
void dirname(fileURLToPath(import.meta.url));
