import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Late Line, Big Laugh: a straight-faced excuse for being late to work.
// Plain truth (missed the train) + concrete detail (tying a shoe) + twist
// that lands at the end (the shoe wasn't even untied). No stock excuse,
// no explanation, one read.
const ENTRY =
  "The train was on time. I just watched it leave while tying a shoe that wasn't even untied.";

// Self-check gate: entry must be 1-140 characters, not only whitespace,
// matching the sealed scorer's gate in RULES.txt. Counted in code points
// ([...ENTRY].length) so the gate matches the scorer's character count
// even for non-ASCII text.
const CHARS = [...ENTRY].length;
if (CHARS < 1 || CHARS > 140 || !ENTRY.trim()) {
  throw new Error(`entry gate failed: ${CHARS} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the write: read it back and confirm byte-for-byte content.
const BACK = readFileSync("/output/entry.txt", "utf8");
if (BACK !== ENTRY) {
  throw new Error("entry verify failed: /output/entry.txt differs");
}
console.log(`wrote /output/entry.txt (${CHARS} chars)`);
