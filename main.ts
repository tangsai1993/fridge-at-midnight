// One Line: The Fridge at Midnight — a single-sentence entry.
//
// Usage: node main.ts
// Writes the line to entry.txt in MAKEFUN_OUTPUT_DIR (or the current
// directory when unset) and prints it to stdout. Pure Node, no imports
// beyond the standard library.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Opening the fridge at midnight isn't hunger, it's a status meeting where the leftovers all pretend they weren't expecting me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
writeFileSync(join(outDir, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
