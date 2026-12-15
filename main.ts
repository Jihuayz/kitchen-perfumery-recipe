// kitchen-perfumery-recipe — Node 22, standard library only, no network.
// A beginner 10 g inspired-by blend from La Vie Est Belle's public notes
// only (not the proprietary formula): fruity top, floral heart, sweet
// praline-vanilla base, every ingredient weighed in grams, then mixing,
// maceration, and one patch-test note at the very end.
//   mkdir -p out && OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = [
  'Inspired-by La Vie Est Belle, 10 g batch (public notes only, not the original formula).',
  'Top: blackcurrant accord 0.6 g, pear accord 0.5 g.',
  'Heart: iris accord 0.8 g, jasmine accord 0.7 g, orange blossom accord 0.5 g.',
  'Base: praline accord 1.0 g, vanilla accord 0.9 g, patchouli 0.4 g, tonka bean accord 0.6 g.',
  "Perfumer's alcohol 4.0 g. Total 10.0 g.",
  '1) Weigh the base into a clean glass vial and swirl. 2) Add heart, then top; swirl 30 seconds. 3) Add the alcohol, cap, shake gently. 4) Macerate 14 days in a dark cupboard, shaking daily; rest 2 more days, then decant into a spray bottle.',
  'Patch test: dab one drop on your inner elbow, wait 24 hours, and do not use it if irritation occurs.',
].join('\n');

const MAX = 800; // competition gate: 1-800 characters
if (RECIPE.length < 1 || RECIPE.length > MAX) throw new Error(`bad length ${RECIPE.length}`);
for (const note of ['blackcurrant', 'pear', 'iris', 'jasmine', 'orange blossom',
  'praline', 'vanilla', 'patchouli', 'tonka']) {
  if (!RECIPE.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
}
if (!RECIPE.endsWith('irritation occurs.')) throw new Error('must end on the patch test');
// The weighed grams must actually add up to the promised 10 g batch.
const grams = [...RECIPE.matchAll(/(\d+\.\d+) g/g)].map((m) => Number(m[1]));
const weighed = grams.slice(0, -1).reduce((a, b) => a + b, 0); // last match is the total
if (Math.abs(weighed - 10.0) > 0.001) throw new Error(`grams sum to ${weighed}, not 10`);

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE + '\n', 'utf8');
console.log(`perfume recipe (${RECIPE.length}/${MAX}) -> ${join(outDir, 'entry.txt')}`);
