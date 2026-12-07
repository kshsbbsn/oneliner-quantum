// Quantum One-Liner Sprint — make.fun entry
//
// A small program that writes exactly one funny line, spoken by a quantum
// computer, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line plays on the observer effect: a quantum computer that blames
// being watched for never finishing its work.
//
// Gate (from RULES.txt): entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space, exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- the line, assembled from its two beats -------------------------------
// Builder keeps the setup and the punchline as named parts so the joke's
// turn (the em-dash pivot) stays visible and editable in one place.
function buildLine(): string {
  const setup = "I would have finished your calculation by now, but you keep looking at me";
  const punchline = "and every time you look, my progress collapses.";
  return `${setup} — ${punchline}`;
}

const LINE = buildLine();

// --- validation against the gate ------------------------------------------
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  // No invisible control characters: the judge reads the raw text.
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry must not contain control characters");
    }
  }
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
}

// --- main -------------------------------------------------------------------
function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${outPath}`);
  console.log(LINE);
}

main();
