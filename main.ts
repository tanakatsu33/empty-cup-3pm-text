import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I carried you through 3 meetings, 2 deadlines and your boss's joke you fake-laughed at — all on a tank empty since noon. It's 3 PM. Refill me, or I testify.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error("Entry must contain between 1 and 160 characters.");
}
if (/[\r\n\u000B\u000C\u0085\u2028\u2029]/u.test(ENTRY)) {
  throw new Error("Entry must not contain line-break characters.");
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be empty after trimming.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Preserve the exact text: UTF-8 encoding, with no appended newline.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
