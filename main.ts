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

function writeOutput(name: string, content: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, name), content, 'utf8');
}

// Deterministic PRNG (mulberry32) so output is byte-identical across runs.
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const REASONS: string[] = [
  'my dog ate my homework',
  'the bus was late again',
  'I was abducted by aliens',
  'my phone died at 1%',
  'I fell asleep on the train',
  'traffic was apocalyptic',
  'I had a family emergency',
  'my alarm clock betrayed me',
  'I was debugging production',
  'the WiFi was down',
  'I got lost on the way',
  'I had a sudden nap attack',
  'my cat sat on my keyboard',
  'I was in a meeting that could have been an email',
  'the coffee machine was broken',
  'I was busy being famous',
  'I tripped over the dog',
  'I was watching a documentary',
  'I had a dentist appointment',
  'I was just too cool to show up',
];

const PUNCHLINES: string[] = [
  'and honestly, the dog is still hungry.',
  'so I stayed home and watched paint dry.',
  'the aliens left a one-star review.',
  'I had to charge it with a potato.',
  'and woke up three stops past mine.',
  'we were all honking in solidarity.',
  'it was my cousin's birthday, I swear.',
  'it rang at 3pm instead of 7am.',
  'the outage is still ongoing, actually.',
  'I had to send smoke signals.',
  'I ended up in a different city.',
  'it was very refreshing, though.',
  'the code is still purring.',
  'nobody read it, obviously.',
  'I had to drink tea instead.',
  'the fans were too loud to hear the door.',
  'the dog did not apologize.',
  'it was about snails, very educational.',
  'the dentist said I should floss more.',
  'I was too cool, but not too cool for school.',
];

function buildExcuse(seed: number): string {
  const rng = mulberry32(seed);
  const reason = REASONS[Math.floor(rng() * REASONS.length)];
  const punch = PUNCHLINES[Math.floor(rng() * PUNCHLINES.length)];
  return `Sorry I'm late — ${reason}, ${punch}`;
}

function main(): void {
  const raw = readInput('excuse.txt');
  const seed = raw.length > 0 ? hashString(raw) : 42;
  const excuse = buildExcuse(seed);
  writeOutput('excuse.txt', excuse + '\n');
  writeOutput('excuse.json', JSON.stringify({ excuse, seed }, null, 2) + '\n');
}

main();
