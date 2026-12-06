// one-line-one-excuse — one funny sentence excusing a game studio delaying
// its biggest game yet again. Writes the entry line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We're delaying the game again because our final boss unionized, and his first demand was a later release date so players would stop speedrunning him on day one.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line, no line breaks allowed");
}
if (LINE.trim().split(/\s+/).length < 2) {
  throw new Error("entry must be a sentence, not a single word");
}
// One sentence: exactly one terminal period, at the very end.
if (!/^[^.]*\.$/.test(LINE)) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Write-back verification: the file must match the line byte-for-byte.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(`wrote ${LINE.length} characters to ${outPath}`);
