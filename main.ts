// main.ts: make.fun entry, "The Excuse You Blurt Out After Wiping Production".
// Writes one spoken line (1 to 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Terraform asked if I really wanted to destroy prod, and honestly? I'd never felt so seen.";

const MAX_CHARS = 140;

function checkGate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, gate allows 1-${MAX_CHARS}`);
  if (text.trim() === "") throw new Error("entry is only white space");
  return text;
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), checkGate(EXCUSE), "utf8");
