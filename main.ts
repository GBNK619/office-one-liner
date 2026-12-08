import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I booked a 15-minute meeting to discuss why our meetings run long. It ran 45 minutes. We agreed to schedule a follow-up.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Read back and verify the written file holds exactly the intended line
// and stays within the competition gate (1 to 280 characters, not only
// whitespace), so a truncated or mistyped write fails loudly instead of
// shipping a bad entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== line) {
  throw new Error(
    `entry.txt does not match the intended line (wrote ${JSON.stringify(written)}, expected ${JSON.stringify(line)})`,
  );
}
if (written.length < 1 || written.length > 280 || written.trim().length === 0) {
  throw new Error(
    `entry.txt length ${written.length} is outside the 1-280 character gate`,
  );
}

