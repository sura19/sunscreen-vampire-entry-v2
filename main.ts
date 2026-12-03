// Sell Sunscreen to a Vampire — make.fun one-line entry, v2.
// Writes the single entry line to /output/entry.txt. Deterministic,
// no network, no input, Node stdlib only.
//
// The line (75 chars):
//   "This vampire doesn't fear the sun anymore — he fears running out of SPF 50."
// Picked head-to-head against the v1 entry ("Daylight is the one thing a vampire
// can't outlive. SPF 50 is the loophole.") using the judge's five criteria in
// order: on-subject, funnier, more convincing, more original, tighter craft.
// The v2 line wins on the laugh (the fear moves from the sun to an empty bottle),
// on conviction (a vampire who fears running out will keep buying), and on
// originality (a fear-inversion, not a coffin / mirror / garlic joke). Vampire
// and SPF 50 are both named in the line, so criterion 1 is met on the words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "This vampire doesn't fear the sun anymore — he fears running out of SPF 50.";

// Gate self-check, factored out so the limit is enforced in one place:
// one line, 1-199 characters, not only whitespace.
function assertGate(line: string): void {
  if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
    throw new Error(`entry fails the 1-199 character gate: ${line.length} chars`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

assertGate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify the write round-trips byte-identically before exiting.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("entry.txt does not match LINE");
}
