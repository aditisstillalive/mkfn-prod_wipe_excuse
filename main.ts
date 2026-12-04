// main.ts: make.fun entry, "The Excuse You Blurt Out After Wiping Production".
// Writes one spoken line (1 to 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision 2: the brief's first criterion names the production *database*, so the line
// says so outright; the turn (the destroy prompt reads as emotional validation) stays last.
const EXCUSE =
  "Terraform asked if I really wanted to destroy the prod database and honestly? I've never felt so seen.";

const MAX_CHARS = 140;

// Same rule as the sealed gate: UTF-8 text of 1 to 140 characters, not only white space.
function checkGate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, gate allows 1-${MAX_CHARS}`);
  if (text.trim() === "") throw new Error("entry is only white space");
  return text;
}

// Criterion 1 guard: an off-subject line loses to any on-subject one, so refuse to ship one.
function checkSubject(text: string): string {
  if (!/\bprod(uction)?\b/i.test(text) || !/\bdatabase\b/i.test(text)) {
    throw new Error("entry must be plainly about deleting the production database");
  }
  return text;
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), checkGate(checkSubject(EXCUSE)), "utf8");
