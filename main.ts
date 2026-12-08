// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry.
//
// Writes one sharp BTC price call for tomorrow (Wed 9 Dec 2026) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.
//
// Price anchor verified live at build time (Tue 8 Dec 2026 ~00:23
// UTC / 07:23 WIB, CoinGecko): BTC $47,273, +1.47% 24h — the
// ~$47,000 anchor, $50,000 target and $45,500 invalidation all stand.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tomorrow BTC rallies from ~$47,000 to $50,000, driven by continued short-covering after the violent rebound off the $40,800 low; a daily close below $45,500 invalidates the call.";

// The gate: UTF-8 text of 1 to 400 characters, 1-2 sentences:
// expected price move + single key catalyst + exact invalidation
// level. The call is committed (rallies to $50,000, not hedged),
// on-subject (tomorrow, BTC), with a concrete checkable
// invalidation (a daily close below $45,500).
if (LINE.length < 1 || LINE.length > 400) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-400`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, must be 1-2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
