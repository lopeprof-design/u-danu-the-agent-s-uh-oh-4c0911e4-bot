// The Agent's Uh-Oh — a program that writes one word to /output/entry.txt.
//
// The word is "blanking": the confession of an agent whose mind has gone
// completely empty — it has no idea what to do, so it says so in the most
// human way possible. A machine caught mid-task, blurting the one word
// anyone says when the answer simply is not there. One word, no setup, no
// caption needed: it lands at a glance and is easy to repeat out loud.
//
// (First candidate "overthinking" was dropped after an independent check
// found at least eight earlier entries already using that exact word;
// byte-identical entries share one rate and the earlier receipt places
// above its copies, so a fresh word was needed. "blanking" was not among
// the words seen in other entries' titles.)

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One word, 8 characters — inside the 1-99 character gate.
const WORD = "blanking";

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
