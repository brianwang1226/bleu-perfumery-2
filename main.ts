// Kitchen Perfumery: inspired by Bleu de Chanel (make.fun entry)
// Rebuilt after the competition opened; recipe uses only the public
// notes: lemon, grapefruit, mint, ginger, cedarwood, sandalwood, incense.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// A 50g bottle at 18% fragrance. Citrus and mint open it, ginger
// keeps the middle awake, and the two woods plus a trace of incense
// are what is left on a shirt cuff the next morning. Every weight
// is a round 0.1g step so a kitchen scale can hit it.
const ENTRY = [
  "A 50g fresh-woody spray inspired by Bleu de Chanel's public notes.",
  "Into a clean glass bottle weigh: grapefruit oil 2.2g, lemon oil 1.8g, mint oil 0.4g, ginger oil 0.9g, cedarwood oil 1.8g, sandalwood oil 1.4g, incense oil 0.5g.",
  "Top up with perfumer's alcohol 41.0g (50.0g total), cap tight, roll the bottle between your palms for a minute.",
  "Leave it 10 days in a dark drawer, shaking briefly each morning; test on a paper strip on day 7 and day 10 - when the lemon stops shouting, it is ready to decant.",
  "Safety: one patch-test spray on the inner wrist, wait a full day before wearing; keep away from eyes, flames and broken skin.",
].join("\n");

const MAX_CHARS = 800;
const MIN_CHARS = 1;
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
}
validateEntry(ENTRY);

// The recipe must add up: 9.0g of oils plus 41.0g of alcohol.
const OIL_GRAMS = [2.2, 1.8, 0.4, 0.9, 1.8, 1.4, 0.5];
const totalGrams = OIL_GRAMS.reduce((a, b) => a + b, 0) + 41.0;
if (Math.abs(totalGrams - 50.0) > 0.001) {
  throw new Error(`recipe weights sum to ${totalGrams}g, not 50.0g`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
