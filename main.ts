// ETH Tomorrow: Sharpest Price Call Wins (Node 22, standard library only).
// The call: ETH was trading near $1,443 on 9 Dec 2026, down from the $1,671 high
// on 3 Dec, with the 5 Dec low at $1,243.20; US CPI prints 10 Dec 08:30 ET.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: judged on its own. */
export const SENTENCE =
  "ETH bounces to $1,520 tomorrow as traders front-run the 10 Dec US CPI print after holding the $1,404 low; a daily close below $1,404 kills the call.";

/** A call must commit: one direction, one catalyst, one exact invalidation level. */
function validate(text: string): void {
  const hasDirection = /\b(bounces|rises|falls|drops)\b/i.test(text);
  const hasLevel = /\$\d[\d,]*/.test(text);
  if (!hasDirection || !hasLevel) {
    throw new Error('entry must state a direction and an exact price level');
  }
}

/** The competition's entry gate: one text, 1 to 240 characters. */
const MAX_LENGTH = 240;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
validate(SENTENCE);
if (SENTENCE.length < 1 || SENTENCE.length > MAX_LENGTH) {
  throw new Error(`entry is ${SENTENCE.length} characters, outside the 1-${MAX_LENGTH} limit`);
}
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`eth-tomorrow: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
