// The Dog Ate My Homework: Funniest Excuse
// Writes one line — the dog's excuse, in the dog's own voice —
// to /output/entry.txt, where the judge compares it head to head.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "The teacher said to digest the material, so I did — and I even did the extra credit: I ate the answer key too.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EXCUSE, "utf8");
console.log(`Wrote ${[...EXCUSE].length} characters to ${out}`);
