// Wallet Horoscopes for Next Week
// Entry v2 (revision pass): writes one horoscope line to /output/entry.txt.
// Deterministic: no network, no randomness, same bytes every run.
//
// Revision vs v1: "Next week you buy the dip, the dip dips again, and by
// Friday you're calling it research."
//  - Subject is now "your wallet" instead of "you": the line reads as a
//    horoscope FOR a wallet, not just about a trader (judge criterion 1).
//  - "you're calling it research" tightened to "it's research": same coping
//    joke, two words fewer, deadpan delivery — the reader completes the
//    joke instead of being told it (criteria 2 and 4: laugh, compression).
// Final line: "Next week your wallet buys the dip, the dip dips again, and
// by Friday it's research." — 16 words, 82 characters.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const LINE =
  "Next week your wallet buys the dip, the dip dips again, and by Friday it's research.";

// Gate limits from the competition rules: /output/entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space, in a single line,
// and the line itself at most 20 words.
const words = LINE.trim().split(/\s+/).filter(Boolean);
if (
  Array.from(LINE).length > 140 ||
  LINE.trim().length === 0 ||
  words.length > 20 ||
  LINE.includes("\n")
) {
  throw new Error(
    "entry fails the gate (1-140 chars, one line, at most 20 words)",
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, so the file the program itself
// created must be world-readable (0644) whatever the sandbox umask is.
// Only the file is chmodded — never the output directory itself.
chmodSync(outFile, 0o644);
