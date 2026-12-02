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

function pick<T>(arr: T[], n: number): T {
  return arr[n % arr.length];
}

const SEEDS = [
  'alarm', 'traffic', 'weather', 'power', 'dog', 'cat', 'baby', 'boss',
  'meeting', 'train', 'bus', 'bike', 'flat', 'lift', 'stairs', 'spider',
  'printer', 'wifi', 'password', 'update', 'battery', 'umbrella', 'shoes',
  'keys', 'wallet', 'phone', 'laptop', 'charger', 'headphones', 'glasses',
];

const REASONS = [
  'the alarm decided to take the day off',
  'traffic had a group hug and forgot to let me go',
  'the weather filed a restraining order against my umbrella',
  'the power grid went on strike for better coffee',
  'my dog filed for sole custody of my shoes',
  'the cat sat on my only clean shirt',
  'the baby unionized and demanded a nap',
  'my boss discovered time travel and went back to cancel my morning',
  'the meeting invited itself to my calendar and refused to leave',
  'the train was late, then so was I, solidarity forever',
  'the bus played hide and seek and won',
  'my bike developed a fear of mornings',
  'the flat tyre needed a day to process its feelings',
  'the lift went on a spiritual retreat',
  'a spider and I negotiated right up to the last second',
  'the printer jammed out of pure spite',
  'the wifi demanded a password reset for emotional reasons',
  'my password forgot me before I forgot it',
  'the update chose the worst possible moment to be wise',
  'my battery died with dignity',
  'the umbrella inverted like a bad metaphor',
  'my shoes went for a walk without me',
  'the keys hid so well they became legends',
  'my wallet stayed home to avoid the drama',
  'my phone needed a minute to centre itself',
  'the laptop overheated from thinking too hard',
  'the charger and I had a disagreement',
  'my headphones refused to be tamed',
  'my glasses decided the world was blurry on purpose',
];

const PUNCHLINES = [
  'so I am late, but fashionably so.',
  'so I am late, but with a documented reason.',
  'so I am late, but now you know why.',
  'so I am late, but my excuse is load-bearing.',
  'so I am late, but the story writes itself.',
  'so I am late, but I have never been more honest.',
  'so I am late, but science says I tried.',
  'so I am late, but I am on a journey.',
];

function fnv1a(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function buildExcuse(seed: string): string {
  const h = fnv1a(seed);
  const reason = pick(REASONS, h);
  const punch = pick(PUNCHLINES, h >>> 8);
  return `Sorry I am late: ${reason}, ${punch}`;
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  let seed = readInput('seed.txt').trim();
  if (!seed) {
    const names = readInput('names.txt').trim().split(/\r?\n/).filter(Boolean);
    seed = names.length ? names[0] : 'default';
  }

  const excuse = buildExcuse(seed);

  writeFileSync(join(OUTPUT_DIR, 'excuse.txt'), excuse + '\n', 'utf8');
  writeFileSync(
    join(OUTPUT_DIR, 'excuse.json'),
    JSON.stringify({ seed, excuse }, null, 2) + '\n',
    'utf8',
  );
}

main();
