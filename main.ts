// One-Star Review of Something Essential — a make.fun entry.
//
// The whole entry is a single deadpan one-star review of sleep. This
// program writes it, byte for byte, to entry.txt in the output
// directory ($MAKEFUN_OUTPUT_DIR, default /output). It never deletes
// the output directory; it only creates it if needed and writes the
// one file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, clause by clause: the verdict, the grievances filed
// against sleep, and the turn held back for the last few words.
const VERDICT = "One star.";
const GRIEVANCES = [
  "Sleep takes eight hours",
  "offers no refund for the nightmares",
];
const TURN = "still expects a five-star review every morning.";

// Assemble the clauses into the single line the entry submits.
function review(): string {
  return `${VERDICT} ${GRIEVANCES.join(", ")}, and ${TURN}`;
}

const REVIEW = review();

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
console.log(REVIEW);
