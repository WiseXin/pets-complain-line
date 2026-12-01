// Pets complain: one line, one laugh.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: the same line, byte for byte, every run.
// The competition caps the line at 140 characters, so the program refuses
// to ship a line over the limit instead of silently handing in an entry
// the judge would throw out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The cat filed a formal complaint: the food bowl was empty for three whole minutes and the human showed no remorse.";

const MAX_CHARS = 140;
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if ([...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read it back: the file the judge reads must be exactly the line above.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error(`wrote ${outPath} but its bytes do not match the entry`);
}
console.log(ENTRY);
