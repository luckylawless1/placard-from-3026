// Placard from 3026 — a museum wall card for a 2026 household object.
// Writes one deadpan sentence to /output/entry.txt (or $OUTPUT_DIR/entry.txt
// when that variable is set, for local testing only; the grader sets none).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "The microwave oven heated food with invisible waves, and its owners, trusting neither the timer nor the beep, opened the door with two seconds remaining on every occasion.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
