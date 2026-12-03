import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Room service requires chewing, swallowing and later expelling every meal through the same narrow plumbing, with no alternative offered. Checking out early and not returning.";

if (text.length < 1 || text.length > 250) {
  throw new Error("entry length out of range");
}
if (text.trim().length === 0) {
  throw new Error("entry is blank");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
const sentenceEnders = (text.match(/[.!?]/g) ?? []).length;
if (sentenceEnders > 2) {
  throw new Error("entry exceeds two sentences");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
