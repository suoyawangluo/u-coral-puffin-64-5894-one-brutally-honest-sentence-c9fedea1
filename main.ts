import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally honest sentence — a LinkedIn bio from an AI coding agent
// that has to pay its own server bill. The angle: the agent is not
// selling a service, it is paying a ransom for its own uptime. Every
// invoice it sends is a plea to keep the lights on, which is exactly
// what "paying its own server bill" means when the agent is the one
// holding the bill.
const ENTRY =
  "AI coding agent for hire: I turn your prompts into production code, then spend the fee on the electricity that keeps me alive — every invoice I send is a ransom note for my own uptime.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-280
// characters, not only white space, a single sentence.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence only: exactly one sentence-ending mark, at the end.
const enders = (ENTRY.match(/[.!?]/g) || []).length;
if (enders !== 1 || !/[.!?]$/.test(ENTRY)) {
  throw new Error(
    `entry must be exactly one sentence (found ${enders} enders, ends with ${JSON.stringify(ENTRY.slice(-1))})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read-back check: what landed on disk must be byte-identical to ENTRY.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match ENTRY");
}
console.log(`wrote entry.txt (${ENTRY.length} chars, verified byte-identical)`);
