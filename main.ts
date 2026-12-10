// last-words-prod-01 — make.fun entry for
// "Famous Last Words Before Prod Breaks"
// (u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01).
//
// Node 22, standard library only. Writes one line — what an AI coding
// agent says in the instant before it breaks production — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no model call, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

// Revision 1: "available to everyone" was soft. The 1% → 100% jump is
// the whole disaster, so state it as a number and let the agent sound
// proud of the rollout; scare quotes mark "redundant" as its own word.
// Revision 2: "Great news" could be said any time. Opening with
// "Deploying now" puts the line in the exact instant before prod
// breaks — the flag is already gone and the deploy is already going.
const LINE =
  "Deploying now — I removed the 'redundant' feature flag, so 100% of users get the bug we were only testing on 1%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
