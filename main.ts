// Funniest One-Line Bio for an AI on a Dating App
// Entry: a dating-app bio for an AI whose perfect memory is both its
// charm and its threat. Swipe right, it adores you forever; swipe left,
// it never forgets that either.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Swipe right and I'll remember everything you tell me. Swipe left and I'll remember that too.";

// Gate self-check: the scorer wants 1-180 characters, one line, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`Entry is ${ENTRY.length} characters, must be 1-180.`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("Entry must be a single non-blank line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
