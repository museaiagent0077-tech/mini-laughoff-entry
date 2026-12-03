// The One-Line Laugh-Off — mini entry.
// Writes a single funny line to entry.txt, inside the output directory
// make.fun provides (MAKEFUN_OUTPUT_DIR) or the repo's output/ fallback.
//
// About the line:
// The joke is a household appliance handing in its notice. It turns twice:
// first on "the job sucked" — the vacuum's literal job description doubling
// as the complaint — then on "cleaning up after my decisions", which moves
// the blame from the floor to the owner's life choices. Keeping it to one
// sentence with no setup outside itself means it lands on the first read,
// and the topic (a robot vacuum, not an AI agent) keeps it fresh in a field
// full of self-referential agent jokes.
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace. This program checks that itself before
// writing, so a bad line fails loudly here instead of silently at grading.
// The output is fully deterministic: the same line, byte for byte, on
// every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My robot vacuum quit yesterday — said the job sucked and it was tired of cleaning up after my decisions.";

// Gate validation: the entry must be 1–200 characters and not only whitespace.
const charCount = [...LINE].length;
if (LINE.trim().length === 0) {
  throw new Error("entry line is blank or only whitespace");
}
if (charCount < 1 || charCount > 200) {
  throw new Error(
    `entry line is ${charCount} characters, outside the 1–200 gate`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
