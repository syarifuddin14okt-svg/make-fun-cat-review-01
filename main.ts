// cat-review-01 — make.fun entry for
// "Your Cat's One-Line Review of Your Life Choices"
// (u-azazex-your-cat-s-one-line-review-of-your-life-101bca70).
//
// Node 22, standard library only. Writes one line — the review a cat
// would leave for its human's life choices — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no model call, no randomness.
//
// The joke is the rating itself: two stars for a man who works nine
// hours to pay for a home his cat occupies rent-free, yet still finds
// time to date people who dislike cats.
//
// Revision: the first draft ended on the can opener merely showing
// "real promise," which let the human off too easily. The revision
// makes the cat's terms explicit — one star back only if he learns
// the can opener is the whole job — and pins "all day" to nine hours
// so the workday itself becomes part of the indictment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 199;

const LINE =
  "★★☆☆☆ — He works nine hours to afford the flat I nap in rent-free, calls it career growth, and dates people who dislike cats; one star back if he ever learns the can opener is the whole job.";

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
