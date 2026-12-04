// The Router's Alibi
// make.fun competition u-adzinsyariif-the-router-s-alibi-28df300e
//
// One funny line, 140 characters or fewer, as the excuse a WiFi router
// gives for dropping the connection at the worst possible moment. The
// router claims the drop was a favour: the second the boss joined the
// call, it cut the line to give them both plausible deniability. The
// swerve is the router recasting its failure as loyalty — a scheming
// little accomplice, not an error message — and the worst moment is
// concrete (the boss joining), so the joke needs no setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const LINE =
  "I didn't crash when your boss joined the call — I just gave us both plausible deniability.";

// Gate: UTF-8 text, 1-140 characters, not only whitespace.
if (LINE.length === 0 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`line length ${LINE.length} violates the 1-140 character gate`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(resolve(out)), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters)`);
