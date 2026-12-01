// Placard from 3026 — a museum wall card from the year 3026.
// Writes one single-sentence wall card to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "The remote control, a black plastic slab bearing fifty-one buttons of which its owners pressed four, was aimed at the television each evening to summon moving pictures, and was often found lodged between sofa cushions, where it continued to govern the household in silence.";

// The card's joke is the count: fifty-one buttons, only four ever pressed,
// and the slab still ruling the house from inside the cushions.
const len = [...ENTRY].length;
if (len < 1 || len > 280) {
  console.error(`entry length ${len} is outside the 1-280 gate`);
  process.exit(1);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
