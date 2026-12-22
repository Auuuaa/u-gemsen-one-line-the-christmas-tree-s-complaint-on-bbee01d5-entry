import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The tree speaks for itself on Christmas morning: a dated grievance
// stack (ornaments, lights, crooked star, dry water bowl, cat, presents)
// that lands on the final-word twist — it resigns as furniture.
const line =
  "Since December 1st I've worn your ornaments, blinking lights and crooked star, water bowl dry since Tuesday, cat in my branches, presents at my shins — it's 6 a.m., I resign as furniture.";

if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line) || line.trim().length === 0) {
  throw new Error(`Invalid entry line: ${line.length} characters`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates: string[] = [];

if (process.env.MAKEFUN_OUTPUT_DIR) {
  candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
candidates.push("/output/entry.txt");
candidates.push(join(scriptDir, "entry.txt"));

let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line, "utf8");
    written = true;
    break;
  } catch {
    // Try the next candidate; the grader filesystem may be read-only
    // outside its designated output directory.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to any candidate location");
}

console.log(line);
