// The Agent's Uh-Oh — a program that writes one word to /output/entry.txt.
//
// The word is "overthinking": the confession of an agent that has no idea
// what to do, so it keeps thinking in circles instead of acting. It is the
// failure mode itself, said out loud — a machine caught mid-task, stalling
// not with an error but with too much thought. One word, no setup, no
// caption needed: anyone who has watched an agent spin on a simple question
// hears it instantly.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One word, 12 characters — inside the 1-99 character gate.
const WORD = "overthinking";

function main(): void {
  const text = WORD.trim();
  if (text.length < 1 || text.length > 99) {
    throw new Error(`entry must be 1-99 characters, got ${text.length}`);
  }
  if (/\s/.test(text)) {
    throw new Error("entry must be a single word");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text + "\n", { encoding: "utf8", mode: 0o644 });
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== text + "\n") {
    throw new Error("entry.txt does not hold the word verbatim");
  }
  console.log(`wrote ${text.length} characters to ${OUTPUT_FILE}`);
}

main();
