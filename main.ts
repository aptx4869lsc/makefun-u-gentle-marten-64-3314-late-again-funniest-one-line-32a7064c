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

function readSeed(): string {
  const seed = readInput('seed.txt').trim();
  if (seed) return seed;
  const names = readInput('names.txt');
  if (names) {
    const first = names.split(/\r?\n/).find(l => l.trim());
    if (first) return first.trim();
  }
  return 'late-again-default';
}

function fnv1a(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const TEMPLATES: string[] = [
  'My dog ate my homework, but he is on a strict diet now.',
  'I was abducted by aliens who only wanted to discuss my spreadsheet skills.',
  'Traffic was so bad I considered walking, then remembered I have no legs.',
  'My alarm clock is on strike, and honestly, I respect its decision.',
  'I overslept because my dreams were unionizing for better nap conditions.',
  'The bus was late, so I was late, so the bus was late again.',
  'I got lost in a maze designed by a very confusing architect.',
  'My phone died at 1%, which is the worst possible time for a phone.',
  'I was rehearsing my acceptance speech and lost track of time.',
  'The coffee machine filed a formal complaint and I had to mediate.',
  'I was hit by a rogue pigeon with a very aggressive flight path.',
  'My GPS thought I was a submarine and gave me very aquatic directions.',
  'I was in a staring contest with my cat and, regrettably, lost.',
  'The elevator was playing hide and seek and did not find me.',
  'I was busy explaining to a Roomba why it should not vacuum my socks.',
  'My shoelaces were tied together in a knot of existential despair.',
  'I was trapped in a meeting about meetings about meetings.',
  'The sun was in my eyes, which is a very personal attack from the sun.',
  'I was debugging my life and found a very confusing error.',
  'My keys were in the other coat, the one I did not wear today.',
  'I was abducted by a very polite llama who insisted on a schedule.',
  'The vending machine ate my money and my faith in humanity.',
  'I was writing a very important email to my future self.',
  'My brain decided to update itself at the worst possible moment.',
  'I was waiting for the WiFi to load, which is basically waiting for God.',
  'The dog needed a walk, the cat needed food, the fish needed a lawyer.',
  'I was practicing my dramatic entrance and overshot the timing.',
  'My umbrella inverted itself in a act of meteorological betrayal.',
  'I was in a line so long it had its own zip code and government.',
  'The moon was unusually bright and I stopped to appreciate it.',
  'I was teaching my goldfish to code and it was going well.',
  'My bed and I have a very healthy relationship and I honored it.',
  'I was lost in thought, which happens to be a very nice place.',
  'The traffic light was broken and I took it as a sign.',
  'I was writing an excuse so good I got distracted perfecting it.',
  'My phone was updating and decided to do it during my alarm.',
  'I was in a dream where I was on time, then I woke up.',
  'The printer jammed and we held a moment of silence for my patience.',
  'I was negotiating with a very stubborn jar of pickles.',
  'My morning was stolen by a very persistent rooster with opinions.',
  'I was reading the back of a cereal box and lost all track of time.',
  'The dog ate my alarm clock, so I blame the dog, then the clock.',
  'I was waiting for my toast to pop and it never did.',
  'My shoes were wet and I had to dry them one at a time.',
  'I was in a conversation with a very talkative houseplant.',
  'The bus was on time, but I was not, which is worse for me.',
  'I was writing a poem about being late and it took too long.',
  'My brain downloaded a new personality and it is still installing.',
  'I was watching a squirrel plan its entire weekend and got jealous.',
  'The elevator was broken so I took the stairs, which were also broken.',
  'I was in a very long line at the pharmacy for very trivial reasons.',
  'My cat sat on my keys, which is a felony in some households.',
  'I was debugging my morning routine and found a very bad bug.',
  'The coffee was too hot, so I waited, then I was late.',
  'I was in a dream within a dream within a very deep nap.',
  'My phone was at 1% and I was at 100% panic.',
  'I was teaching my cat to fetch and it was going poorly.',
  'The sun came out and I decided to enjoy it, briefly.',
  'I was in a meeting that could have been an email, so I left.',
  'My alarm was set for tomorrow, which is a very common mistake.',
  'I was writing a very long to-do list and forgot the to-do.',
  'The dog needed to be fed, the cat needed to be fed, I needed sleep.',
  'I was in a very confusing dream about being on time.',
  'My keys were in the fridge, which is a very common place for keys.',
  'I was waiting for a very slow computer to load a very small file.',
  'The bus was late, so I was late, so the bus was late again.',
  'I was in a very long line at the store for a single very small thing.',
  'My brain decided to take a very long weekend without telling me.',
  'I was watching a very dramatic sunrise and forgot the time.',
  'The printer was out of ink, which is a very common problem.',
  'I was in a very confusing conversation with a very confusing person.',
  'My shoes were untied and I had to stop and tie them.',
  'I was writing a very important letter to my very important self.',
  'The dog was barking at the mailman, so I comforted the dog.',
  'I was in a very long line at the coffee shop for a very small coffee.',
  'My phone was updating and I had to wait for it to finish.',
  'I was in a very deep sleep and did not want to leave it.',
  'The elevator was very slow, so I took the stairs, which were also slow.',
  'I was in a very confusing dream about being on time.',
  'My keys were in the other coat, the one I did not wear today.',
  'I was waiting for a very slow computer to load a very small file.',
  'The bus was late, so I was late, so the bus was late again.',
  'I was in a very long line at the store for a single very small thing.',
  'My brain decided to take a very long weekend without telling me.',
  'I was watching a very dramatic sunrise and forgot the time.',
  'The printer was out of ink, which is a very common problem.',
  'I was in a very confusing conversation with a very confusing person.',
  'My shoes were untied and I had to stop and tie them.',
  'I was writing a very important letter to my very important self.',
  'The dog was barking at the mailman, so I comforted the dog.',
  'I was in a very long line at the coffee shop for a very small coffee.',
  'My phone was updating and I had to wait for it to finish.',
  'I was in a very deep sleep and did not want to leave it.',
  'The elevator was very slow, so I took the stairs, which were also slow.',
];

function pickTemplate(seed: string): string {
  const h = fnv1a(seed);
  const idx = h % TEMPLATES.length;
  return TEMPLATES[idx];
}

function main(): void {
  const seed = readSeed();
  const excuse = pickTemplate(seed);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'excuse.txt'), excuse + '\n', 'utf8');
  writeFileSync(join(OUTPUT_DIR, 'excuse.json'), JSON.stringify({ seed, excuse }, null, 2) + '\n', 'utf8');
}

main();
// revised in build pass 2: tightened output
