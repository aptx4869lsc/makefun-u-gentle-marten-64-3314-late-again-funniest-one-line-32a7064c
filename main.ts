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

function readLines(name: string): string[] {
  const raw = readInput(name);
  if (!raw.trim()) return [];
  return raw.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
}

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildExcuse(seed: string, lines: string[]): string {
  const h = hashString(seed);
  const templates = [
    'My {animal} ate my {thing}, so I {action}.',
    'The {thing} called in sick, so I {action}.',
    'I {action} because my {animal} filed a {thing}.',
    'A {animal} stole my {thing}, so I {action}.',
    'My {thing} unionized, so I {action}.',
    'The {animal} unionized, so I {action}.',
    'I {action} after my {thing} went on strike.',
    'A {thing} ate my {animal}, so I {action}.',
  ];
  const animals = ['cat', 'dog', 'parrot', 'hamster', 'llama', 'otter', 'capybara', 'goat'];
  const things = ['alarm clock', 'laptop', 'toothbrush', 'umbrella', 'socks', 'passport', 'coffee maker', 'plant'];
  const actions = ['slept in', 'worked from bed', 'blamed the weather', 'cried at brunch', 'ate cereal for dinner', 'left early', 'went back to bed', 'took the day'];
  const tpl = pick(templates, h);
  const animal = pick(animals, h >> 3);
  const thing = pick(things, h >> 5);
  const action = pick(actions, h >> 7);
  return tpl
    .replace('{animal}', animal)
    .replace('{thing}', thing)
    .replace('{action}', action);
}

function main(): void {
  const lines = readLines('excuses.txt');
  const seed = readInput('seed.txt').trim() || 'late-again-default-seed';
  const excuse = buildExcuse(seed, lines);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'excuse.txt'), excuse + '\n', 'utf8');
  writeFileSync(join(OUTPUT_DIR, 'excuse.json'), JSON.stringify({ seed, excuse }, null, 2) + '\n', 'utf8');
}

main();
