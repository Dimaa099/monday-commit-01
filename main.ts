// The Monday Morning Commit Message — for make.fun
// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59 (Node 22, standard library only).
// The program writes a single-sentence git commit message explaining why
// production broke on Monday morning to /output/entry.txt. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, not only white space.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

// One line, 130 characters: a commit message in the plain voice of the
// engineer who pushed it. The setup is the oldest real-world sin (a Friday
// 4:59pm deploy); the turn is that it was only ever tested on staging;
// the punch is the triple escalation — staging has no users, no data, and
// no Mondays — so Monday morning is the first time the code meets reality.
const LINE =
  "fix: prod broke Monday because Friday's 4:59pm deploy had only ever met staging, " +
  'and staging has no users, no data, and no Mondays';

// Count code points, not UTF-16 units, as the gate scorer sees the text.
function charCount(text) {
  return [...text].length;
}

// Enforce the gate before anything is written, so a stray edit fails
// loudly here instead of silently shipping an invalid entry.
function validateLine(line) {
  if (line.trim().length === 0) throw new Error('line is empty');
  const n = charCount(line);
  if (n < GATE_MIN_CHARS || n > GATE_MAX_CHARS) {
    throw new Error(`line is ${n} characters, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate`);
  }
}

function main() {
  validateLine(LINE);
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  const target = `${out}/entry.txt`;
  writeFileSync(target, LINE, 'utf8');
  // Read back what landed on disk: a partial or altered write fails
  // loudly here, not on the grader.
  const written = readFileSync(target, 'utf8');
  if (written !== LINE) throw new Error('entry.txt on disk differs from the validated line');
  console.log(`wrote ${target} (${charCount(LINE)} chars)`);
}

main();
