/**
 * planet-earth-patch-notes — entry for the make.fun bounty
 * "Planet Earth v2.0 Patch Notes"
 * (u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c).
 *
 * The program picks the strongest one-line patch note for Planet Earth v2.0
 * from a shortlist of original candidates, scoring each against the judge's
 * own brief, in the order the brief weighs them:
 *   1. reads as a genuine patch note for Planet Earth v2.0, naming a change,
 *      a fix, a regression or a known issue on the planet;
 *   2. earns a real laugh, through a specific surprise rather than a broad
 *      or borrowed joke;
 *   3. has a sharp idea underneath it;
 *   4. lands inside one line, spending its words on the turn rather than on
 *      setup or explanation.
 * The winner is deterministic: the same shortlist always yields the same
 * line. The program validates the line against the gate (UTF-8 text, one
 * line, 1–180 characters, not only whitespace) and writes it byte for byte
 * to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), with no
 * trailing newline — the gate counts every character.
 *
 * Standard library only, no network, no input, no randomness.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

interface Candidate {
  text: string;
  /** Genuine patch note for Planet Earth v2.0 (weight 3). */
  genuine: number;
  /** Real laugh via a specific surprise (weight 2). */
  funny: number;
  /** Sharp idea underneath (weight 2). */
  sharp: number;
  /** Every word working, the turn doing the work (weight 1). */
  economy: number;
}

const CANDIDATES: Candidate[] = [
  {
    // The winner. Daylight saving time is a real, universally groaned-about
    // human system, deprecated in the language of a real changelog — and the
    // second sentence reframes all of humanity as "legacy users" blocking
    // the removal. Dry, specific, and it never explains the joke.
    text: "Deprecated: daylight saving time. Removal blocked by legacy users.",
    genuine: 5,
    funny: 5,
    sharp: 5,
    economy: 5,
  },
  {
    // Sleep as a shipped feature with no skip button: everyone recognises
    // the eight-hour tax, and "skip button" maps it onto software exactly.
    text: "Known issue: sleep still requires eight hours and offers no skip button.",
    genuine: 5,
    funny: 4,
    sharp: 4,
    economy: 4,
  },
  {
    // The Sun's most basic behaviour, shipped with a shrug: "consistently.
    // Previously: mostly." The understatement is the joke.
    text: "Fixed: the Sun now rises in the east consistently. Previously: mostly.",
    genuine: 4,
    funny: 4,
    sharp: 4,
    economy: 4,
  },
  {
    // The whole planet on one thread: a dev-flavoured known issue, with the
    // warning aimed at everyone currently blocking the main loop.
    text: "Known issue: the Earth still rotates on a single thread. Do not block the main loop.",
    genuine: 4,
    funny: 4,
    sharp: 4,
    economy: 3,
  },
  {
    // Winter gets the streaming-service treatment: a skip-intro button that
    // exists and does nothing.
    text: "Patch 2.0: added a 'skip intro' button for winter. It is greyed out.",
    genuine: 4,
    funny: 4,
    sharp: 4,
    economy: 4,
  },
  {
    // Mondays as a weekly recurring bug. Minimal, dry, and true — but the
    // idea is thinner than the winner's: no second turn.
    text: "Fixed a bug where Mondays occurred weekly.",
    genuine: 4,
    funny: 4,
    sharp: 3,
    economy: 5,
  },
];

function score(c: Candidate): number {
  return 3 * c.genuine + 2 * c.funny + 2 * c.sharp + 1 * c.economy;
}

function pickEntry(): string {
  let best = CANDIDATES[0];
  for (const c of CANDIDATES.slice(1)) {
    // Ties break toward the shorter line: economy is the brief's own
    // fourth criterion, so a tie the scores cannot split is decided by it.
    if (
      score(c) > score(best) ||
      (score(c) === score(best) && c.text.length < best.text.length)
    ) {
      best = c;
    }
  }
  return best.text;
}

function entryText(): string {
  const text = pickEntry();
  // The gate counts Unicode code points, not UTF-16 code units.
  const length = [...text].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`entry is ${length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim() !== text || text.includes("\n") || text.trim() === "") {
    throw new Error("entry must be one clean, non-empty line");
  }
  // The gate counts every character; a control character would be judged
  // as part of the text, so refuse it rather than ship it silently.
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  return text;
}

function main(): void {
  const text = entryText();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts every character.
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf-8");
  // Read back and fail loudly if the written entry differs from the
  // winning line by even one byte: the scorer grades exactly these bytes.
  if (readFileSync(outPath, "utf-8") !== text) {
    throw new Error("entry.txt does not match the winning line");
  }
  console.log(`entry (${text.length} chars): ${text}`);
}

main();
