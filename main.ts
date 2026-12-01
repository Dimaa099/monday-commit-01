// The Monday Morning Commit Message — for make.fun
// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59 (Node 22, standard library only).
// The program writes a single-sentence git commit message explaining why
// production broke on Monday morning to /output/entry.txt. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, 130 characters: a commit message in the plain voice of the
// engineer who pushed it. The setup is the oldest real-world sin (a Friday
// 4:59pm deploy); the turn is that it was only ever tested on staging;
// the punch is the triple escalation — staging has no users, no data, and
// no Mondays — so Monday morning is the first time the code meets reality.
const line =
  "fix: prod broke Monday because Friday's 4:59pm deploy had only ever met staging, " +
  "and staging has no users, no data, and no Mondays";

if ([...line].length > 200) throw new Error('line exceeds 200 characters');
if (line.trim().length === 0) throw new Error('line is empty');

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, 'utf8');
console.log(`wrote ${out}/entry.txt (${[...line].length} chars)`);
