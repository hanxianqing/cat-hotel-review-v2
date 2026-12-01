import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cat Hotel Review v2: one line, at most 159 characters. A cat reviews
// its human as if rating a hotel stay. The line is built as rating
// first, evidence second, insult last: star contrast up front
// (five-star food, zero-star staff), two concrete feline grievances
// (pâté served cold, sunbeam stolen), then the twist - the human
// still expects a tip.
const LINE =
  "Five-star food, zero-star staff: pâté served cold, sunbeam stolen, and the human still expects a tip.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1-159 UTF-8 characters, not only
// whitespace, and must carry a star rating - the hotel-review frame.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-159 characters, got ${LINE.length}`);
}
if (!/star/i.test(LINE)) {
  throw new Error("entry line must carry a star rating");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
