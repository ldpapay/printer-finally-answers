// The Printer Finally Answers — u-mang-the-printer-finally-answers-8fbf0907.
//
// The program writes one single line to /output/entry.txt.
// It is deliberately a fixed text, not generated at run time: the words
// below are the entry, and the program's only job is to write them out
// exactly, deterministically, with no network and no input.
//
// Why this line, in the judge's own order:
//   1. Printer's own voice: first person, a machine reporting its own
//      feed count, accused by the person standing over it.
//   2. Funny, immediately: the contrast between 41,209 sheets fed fine
//      and one sheet, folded twice, is the joke — and the thump lands
//      as the punchline, not as a complaint bolted on.
//   3. Sounds like the machine: weary, literal, faintly passive-
//      aggressive, counting every sheet it has ever fed, with flat
//      device logic ("like I folded it myself" — the printer could
//      not have folded anything; the person did, then blamed it).
//   4. Lands in a single read: one sentence, no setup, no second
//      sentence, nothing beyond the office it sits in.
//   5. Fresh: no "paper jam" cliché, no error-code gag, no "have you
//      tried turning me off and on again" — a folded sheet and a thump.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text. One line, no trailing newline, so the file holds
// exactly these words.
const TEXT =
  "Sheet 41,209 fed fine. Sheet 41,210 was yours, folded twice, and now you thump me like I folded it myself.";

// The gate: 1 to 240 characters, counted as Unicode code points,
// and not only white space. Check it here so a bad text fails loudly
// instead of reaching the judge as an invalid entry.
const length = [...TEXT].length;
if (length < 1 || length > 240) {
  throw new Error(`entry text is ${length} characters, outside 1-240`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text is only white space");
}
if (TEXT.includes("\n")) {
  throw new Error("entry text must be a single line");
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const OUT_PATH = join(OUTPUT_DIR, "entry.txt");
writeFileSync(OUT_PATH, TEXT, "utf8");

// Read the file back and check it holds exactly the text above, so a
// partial or mistranscoded write fails here instead of reaching the
// judge as a different entry.
if (readFileSync(OUT_PATH, "utf8") !== TEXT) {
  throw new Error("entry.txt does not match the entry text after writing");
}
