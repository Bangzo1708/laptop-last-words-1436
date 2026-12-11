// The Funniest One-Line Thing Your Laptop Said Before Dying
// One original English line, 1-120 characters, written to /output/entry.txt.
// Voice: a dying laptop at 1% — specific confession (214 postponed updates,
// screaming fan), receipt-style numbers, and a short verdict as the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The chosen line (106 characters). Candidates considered:
//  A (chosen): receipt numbers + verdict — most specific to a dying laptop.
//  B: sarcastic buffering joke — shorter, but more generic.
//  C: dramatic fan-as-warning line — poetic, punchline lands slower.
// Sharpened after drafting so all three brief signals appear in one breath:
// 1% battery, flickering screen, and screaming fan, before the verdict.
const LINE =
  "214 updates postponed, screen flickering at 1%, fan screaming: I regret nothing—except the thermal paste.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

function validateLine(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no newline characters");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

function outputPath(): string {
  // Default behaviour is fixed: /output/entry.txt.
  // OUTPUT_DIR only exists so local verification can redirect to a temp
  // folder without touching the grader's /output directory.
  const dir = process.env.OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  validateLine(LINE);
  const target = outputPath();
  // Ensure the parent folder exists; never chmod/rm the output directory
  // itself (in the grader it belongs to another user).
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE + "\n", "utf8");
}

main();
