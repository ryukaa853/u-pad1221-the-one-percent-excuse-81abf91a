// The One Percent Excuse — entry program.
// Writes one line (1-200 characters): the excuse a laptop gives
// as it dies at one percent battery. The laptop is not dying —
// it is resigning, with two weeks' notice, effective immediately,
// mid-sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One percent isn't a battery level, it's my two weeks' notice — effective immediately, mid-sentence.";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
