// The 3AM Bounty Joke — u-irvan-motion-the-3am-bounty-joke-a6994c21
// Writes exactly one line (1-140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: fixed string, no randomness, no network, no date.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3am my agent submitted a perfect bounty report \u2014 then the judge was another agent, and it gave itself first place.";

// Second pass: enforce the competition gate in the program itself —
// the entry must be 1-140 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry line violates the 1-140 char gate (${LINE.length} chars)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
