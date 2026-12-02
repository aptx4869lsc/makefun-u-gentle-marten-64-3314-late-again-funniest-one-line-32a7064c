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

const templates = [
  'I would have been on time, but my alarm clock filed for divorce.',
  'Traffic was so bad, even the ambulance turned around and went home.',
  'I got lost because GPS said "trust the journey", and I trusted it.',
  'My dog ate my shoes, my keys, and my sense of direction.',
  'I was ready early, but my reflection needed a second opinion.',
  'The elevator was unionizing, so we all took the stairs emotionally.',
  'I overslept because my dreams offered better overtime pay.',
  'My phone died at 2 percent, which is basically a medical emergency.',
  'I left early, then my shoes filed a missing persons report.',
  'The bus was on time, but I was not, and we both know who is right.',
];

function pick(seed: string): string {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return templates[h % templates.length];
}

function main(): void {
  const seed = readInput('seed') || 'late-again';
  const excuse = pick(seed);
  if (!existsSync(OUTPUT_DIR)) mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'excuse.txt'), excuse + '\n');
  process.stdout.write(excuse + '\n');
}

main();
