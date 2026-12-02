#!/usr/bin/env node
// Late Again: Funniest One-Line Excuse
// Deterministic one-line excuse generator. No network, no third-party deps.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

function readInput(name: string): string {
  const p = join(INPUT_DIR, name);
  if (existsSync(p)) return readFileSync(p, 'utf8');
  return '';
}

function pickSeed(): string {
  const seed = readInput('seed.txt').trim();
  if (seed) return seed;
  const names = readInput('names.txt');
  if (names) {
    const first = names.split(/\r?\n/).find((l) => l.trim());
    if (first) return first.trim();
  }
  return 'late-again';
}

// Stable FNV-1a hash (deterministic, no crypto dependency needed for stability).
function fnv1a(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

const TEMPLATES: string[] = [
  'I meant to be here, the traffic had other plans.',
  'My alarm filed for early retirement without telling me.',
  'The dog needed a lawyer, so I stayed to be a witness.',
  'I was here, just in a different timezone of responsibility.',
  'My GPS said arrive early, then it got philosophical.',
  'The coffee was brewing a personal statement about lateness.',
  'I fought traffic and traffic won on points.',
  'My shoes went on strike over working conditions.',
  'I was ambushed by a very persuasive pigeon.',
  'The elevator was writing its memoirs and would not stop.',
  'I overslept because dreams are non-negotiable.',
  'My bus was late, so I was late, so the bus was right.',
  'I was held hostage by a surprisingly long queue.',
  'The weather and I had a disagreement about priorities.',
  'I got lost in a building that looked exactly like this one.',
  'My phone died right as I was leaving, a tragic coincidence.',
  'I was here, but in spirit, which is close enough.',
  'The moon told me to stay, and I listen to the moon.',
  'I was fashionably late, but the fashion police disagreed.',
  'My cat needed therapy and only I could provide it.',
];

const ENDINGS: string[] = [
  ' again.',
  ' for the first time, allegedly.',
  ' with a clear conscience, mostly.',
  ' and I regret nothing, legally.',
  ' despite overwhelming evidence.',
  ' because the universe said so.',
];

function buildExcuse(seed: string): string {
  const h = fnv1a(seed);
  const t = TEMPLATES[h % TEMPLATES.length];
  const e = ENDINGS[(h >>> 8) % ENDINGS.length];
  return t + e;
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const seed = pickSeed();
  const excuse = buildExcuse(seed);
  writeFileSync(join(OUTPUT_DIR, 'excuse.txt'), excuse + '\n', 'utf8');
  const payload = JSON.stringify({ seed, excuse }, null, 2) + '\n';
  writeFileSync(join(OUTPUT_DIR, 'excuse.json'), payload, 'utf8');
}

main();
