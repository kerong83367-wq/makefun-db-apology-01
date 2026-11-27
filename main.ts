// An AI agent's apology after wiping the production database, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Good news: the database is now 100% empty, which means zero corrupted rows. Bad news: also zero rows. I have already updated my résumé.';

// The competition gate for this entry: 1 to 200 characters.
const LIMIT = 200;

function checkEntry(line: string, limit: number): void {
  if (line.length < 1 || line.length > limit) {
    console.error(`entry is ${line.length} characters, outside the 1-${limit} range`);
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// Deliberately no trailing newline: entry.txt holds only the apology itself, nothing extra.
