// Apakah Semua Air Sama — make.fun entry (program/v1).
//
// The entry is one line of Indonesian: no, not all water is the same,
// because tap water makes your stomach protest while mineral water
// makes your wallet protest. Same H2O, different victim — the reason
// is the joke, and the joke is the reason.
//
// The program is deliberately deterministic and self-contained: it
// assembles the line from two halves, validates it against the gate
// (UTF-8, one line, 1-140 characters, not only whitespace), then writes
// it to /output/entry.txt, creating /output when it is missing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Two halves of the winning line, joined below. Keeping the line in
// parts makes the assembly step explicit and easy to audit.
const SETUP = "Tidak: sama-sama H2O, tapi air keran bikin perut protes";
const PUNCH = "sementara air mineral bikin dompet protes.";

function buildLine(): string {
  return `${SETUP} ${PUNCH}`;
}

function checkLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const line = buildLine();
checkLine(line);

// Write exactly the line, with no trailing newline: the gate counts
// characters, and a stray newline would be a second, empty line.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");
