// Placard from 3026 — a museum wall card for a 2026 household object.
// Writes one deadpan sentence to /output/entry.txt (or $OUTPUT_DIR/entry.txt
// when that variable is set, for local testing only; the grader sets none).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "The microwave oven heated food with invisible waves, and its owners, trusting neither the timer nor the beep, opened the door with two seconds remaining on every occasion.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Validate the placard before writing: exactly one sentence (exactly one
// terminal period, at the end) and 1–280 characters. Fail loudly without
// writing anything if the text ever drifts out of spec.
const terminalPeriods = (PLACARD.match(/\./g) ?? []).length;
if (
  terminalPeriods !== 1 ||
  !PLACARD.endsWith(".") ||
  PLACARD.length < 1 ||
  PLACARD.length > 280
) {
  console.error(
    `Invalid placard: expected exactly one sentence of 1-280 characters, got ${PLACARD.length} characters with ${terminalPeriods} period(s).`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
