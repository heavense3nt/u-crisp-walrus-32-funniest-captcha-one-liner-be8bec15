// Entry #508 — Funniest CAPTCHA One-Liner
// A program that writes exactly one line to /output/entry.txt:
// the line a CAPTCHA challenge says to a human proving they are
// not a robot. Deterministic, no network, Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Please prove you're human by misspelling a word on purpose — robots never make typos. Go on, I'll wait. And yes, I'm judging you.";

const OUT = "/output/entry.txt";

// Runtime self-check gate: the sealed scorer only accepts UTF-8 text
// of 1–200 characters, not whitespace-only, on a single line.
// Refuse to write anything invalid instead of shipping a bad entry.
function selfCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    console.error(`self-check failed: line is ${chars} characters (must be 1-200)`);
    process.exit(1);
  }
  if (line.trim().length === 0) {
    console.error("self-check failed: line is whitespace-only");
    process.exit(1);
  }
  if (line.includes("\n") || line.includes("\r")) {
    console.error("self-check failed: line must be a single line");
    process.exit(1);
  }
}

selfCheck(LINE);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE + "\n", "utf8");
