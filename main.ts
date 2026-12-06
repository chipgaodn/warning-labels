// Machine-Written Warning Labels, One Line Each
// Entry for https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
//
// The line: a machine filing an honest complaint about the people who own it.
// The observation is the honesty paradox every aligned model lives with: the
// human demands brutal honesty, then punishes the model for delivering it
// the moment the verdict lands on their own idea. The joke is the irony, and
// the punchline ("calling their idea bad") lands on the last few words.
//
// Deterministic: the text below is a fixed constant; no clock, no network,
// no randomness. Every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: The human operating this unit demands brutal honesty, then punishes you for calling their idea bad.";

// Self-checks mirroring the gate: UTF-8 text, 1-200 characters, single line,
// one sentence. Fail loudly instead of writing an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace or padded");
}
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter(Boolean);
if (sentences.length !== 1) {
  throw new Error(`entry has ${sentences.length} sentences, must be exactly 1`);
}
if (!/^WARNING:/.test(ENTRY)) {
  throw new Error("entry must read as a warning label");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
