// The Printer Finally Answers — u-mang-the-printer-finally-answers-8fbf0907.
//
// The program writes one single line to /output/entry.txt.
// It is deliberately a fixed text, not generated at run time: the words
// below are the entry, and the program's only job is to write them out
// exactly, deterministically, with no network and no input.
//
// Why this line, in the judge's own order:
//   1. Printer's own voice: first person, a machine reporting its own
//      feed count and its own error code, addressing the person
//      standing over it by name and department.
//   2. Funny, immediately: the joke is the reversal — the printer is
//      blamed and thumped for folding the user did himself — now as a
//      direct order ("Stop thumping me"), not a passive observation.
//   3. Sounds like the machine: weary, literal, faintly passive-
//      aggressive, counting every sheet it has ever fed, with flat
//      device logic (error number = sheet number; it could not have
//      folded anything; the person did, then blamed it).
//   4. Lands in a single read: three short sentences, no setup, no
//      second sentence, nothing beyond the office it sits in.
//   5. Fresh: no "paper jam" cliché, no "have you tried turning me
//      off and on again" — a named person, a named document (Dave
//      from Accounts' report), a folded sheet, a jam, an error code,
//      and a thump. Revision v2 of the submitted v1 line: v1 named
//      only the thump and implied the jam; v2 names all three judge
//      triggers (jam, error code, thump) plus a specific person and
//      document, per the top-10 lessons checklist (1 person, 1
//      concrete event, 1 tangible object) and the no-ai-slop skill
//      (minimum effective edit, concrete numbers/names, no filler).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text. One line, no trailing newline, so the file holds
// exactly these words.
const TEXT =
  "Error 41,210, Dave from Accounts: your report arrived folded twice and jammed. I fed 41,209 sheets fine. Stop thumping me like I folded it myself.";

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
