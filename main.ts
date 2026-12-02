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

function fnv1a(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const TEMPLATES = [
  'My {thing} did a {verb} and I lost the {noun}.',
  'I was {verb}ing my {thing} when the {noun} {verb2}ed.',
  'The {noun} said {thing}, so I {verb}ed.',
  'A {thing} {verb2}ed at my {noun} and I panicked.',
  'I {verb}ed the {thing} but the {noun} filed a complaint.',
  'My {noun} went on strike because I {verb}ed a {thing}.',
  'The {thing} {verb}ed itself and blamed my {noun}.',
  'I told the {noun} I was {verb}ing and it {verb2}ed back.',
  'A rogue {thing} {verb2}ed my {noun} and I apologized.',
  'I {verb}ed too hard and the {thing} {verb2}ed away.',
  'The {noun} {verb2}ed at my {thing} and I did not {verb}.',
  'My {thing} filed for divorce from my {noun}.',
  'I {verb}ed the {noun} but the {thing} filed a complaint.',
  'The {thing} was {verb}ing and my {noun} quit.',
  'I blamed the {noun} but the {thing} confessed first.',
  'A {thing} {verb2}ed my {noun} and I blamed the clock.',
  'I {verb}ed the {thing} but the {noun} was already gone.',
  'The {noun} {verb2}ed at my {thing} and I {verb}ed back.',
  'My {thing} went {verb}ing and took my {noun}.',
  'I {verb}ed a {thing} and the {noun} {verb2}ed in protest.',
];

const THINGS = ['cat', 'boss', 'printer', 'toaster', 'alarm clock', 'robot', 'plant', 'wifi', 'umbrella', 'elevator'];
const VERBS = ['chase', 'outsmart', 'impress', 'hide from', 'feed', 'program', 'blame', 'outrun', 'apologize to', 'outsmart'];
const VERBS2 = ['escape', 'judge', 'reboot', 'explode', 'apologize', 'resign', 'vibrate', 'disagree', 'file a complaint', 'leave'];
const NOUNS = ['deadline', 'meeting', 'password', 'laptop', 'coffee', 'schedule', 'boss', 'elevator', 'wifi', 'umbrella'];

function pick(hash: number, arr: string[]): string {
  return arr[hash % arr.length];
}

function buildExcuse(seed: string): string {
  const h = fnv1a(seed);
  const tpl = TEMPLATES[h % TEMPLATES.length];
  const thing = pick(h >>> 3, THINGS);
  const verb = pick(h >>> 5, VERBS);
  const verb2 = pick(h >>> 7, VERBS2);
  const noun = pick(h >>> 11, NOUNS);
  return tpl
    .replace('{thing}', thing)
    .replace('{verb}', verb)
    .replace('{verb2}', verb2)
    .replace('{noun}', noun);
}

function main(): void {
  let seed = readInput('seed.txt').trim();
  if (!seed) {
    const names = readInput('names.txt');
    const firstLine = names.split(/\r?\n/).find((l) => l.trim()) || '';
    seed = firstLine.trim();
  }
  if (!seed) seed = 'late-again-default-seed';

  const excuse = buildExcuse(seed);
  const payload = JSON.stringify({ seed, excuse }, null, 2);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'excuse.txt'), excuse + '\n');
  writeFileSync(join(OUTPUT_DIR, 'excuse.json'), payload + '\n');
}

main();
