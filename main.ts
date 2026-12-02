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

function fnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const TEMPLATES = [
  'I would have been on time, but my coffee filed for overtime.',
  'Traffic was so bad even the GPS filed a complaint.',
  'My alarm clock is on strike for better working conditions.',
  'I got lost in a parallel universe where deadlines are optional.',
  'My shoes were in a meeting that ran over.',
  'The sunrise was so distracting I missed my own alarm.',
  'My cat sat on my keys and refused to negotiate.',
  'I was abducted by aliens who also thought I was late.',
  'My phone died at the exact moment of truth.',
  'I was rehearsing my dramatic entrance and lost track of time.',
  'The elevator was meditating and refused to open.',
  'My bus was late, so I was doubly justified in being late.',
  'I tripped over my own ambition and had to reconsider.',
  'My toaster burned my toast and my schedule.',
  'I was arguing with a vending machine and lost.',
  'The moon was unusually bright and I stopped to appreciate it.',
  'My socks disappeared in the dryer and took my motivation.',
  'I was writing a very important text that turned out to be nothing.',
  'My umbrella opened indoors and cursed the whole day.',
  'I was trying to parallel park a thought and got stuck.',
  'My houseplant needed urgent emotional support.',
  'I was watching a squirrel plan its retirement.',
  'My shoelace tied itself in a knot of existential dread.',
  'I was waiting for a WiFi password that never came.',
  'My mirror showed me a better version of me who was on time.',
  'I was negotiating with a mosquito for my own blood.',
  'My keys were in the freezer because I panicked.',
  'I was trying to remember if I was early or late and chose late.',
  'My brain downloaded an update at the worst possible moment.',
  'I was standing in line behind a man deciding between two identical cereals.',
  'My GPS took me on a scenic tour of my own neighborhood.',
  'I was trying to untangle my earbuds and achieved zen instead.',
  'My toast said jump and I said how high, then burned.',
  'I was having a deep conversation with my goldfish.',
  'My car made a sound only dogs could hear.',
  'I was practicing my acceptance speech for an award I am not late for.',
  'My phone was updating and decided to do it at 7:59.',
  'I was stopped by a very philosophical pigeon.',
  'My brain was buffering at the worst possible moment.',
  'I was trying to find my glasses which were on my head.',
  'My day started with a bang and nothing since has matched it.',
  'I was trying to remember why I walked into this room.',
  'My coffee was too hot, then too cold, then gone.',
  'I was watching a cloud that looked exactly like my boss.',
  'My shoes were arguing about which direction to go.',
  'I was trying to teach my cat that mornings are for humans.',
  'My brain decided 8am was a myth invented by early risers.',
  'I was standing too close to a microwave and forgot time.',
  'My alarm was playing a song I could not stop dancing to.',
  'I was trying to parallel park a dream and got stuck.',
  'My keys were in the pocket of the jacket I am not wearing.',
  'I was having a very important conversation with my reflection.',
  'My brain needed a coffee before it could start the day.',
  'I was trying to remember if I locked the door and could not.',
  'My shoes were tied together by a well-meaning toddler.',
  'I was watching a sunrise that was clearly not going anywhere.',
  'My phone was at 1% and I could not find the charger.',
  'I was trying to decide if today was a weekday or a weekend.',
  'My brain was in sleep mode and forgot to wake up.',
  'I was standing behind a man who paid with exact change.',
  'My toast was perfect and I had to start over.',
  'I was trying to remember the name of a song I already know.',
  'My keys were in the other jacket, the one I left at home.',
  'I was watching a dog decide which fire hydrant was the one.',
  'My brain needed a restart and I did not have the password.',
  'I was trying to parallel park a memory and got stuck.',
  'My alarm was playing a song I could not stop dancing to.',
  'I was standing in line behind a man who had questions.',
  'My coffee was too hot, then too cold, then gone.',
  'I was watching a cloud that looked exactly like my boss.',
  'My shoes were arguing about which direction to go.',
  'I was trying to teach my cat that mornings are for humans.',
  'My brain decided 8am was a myth invented by early risers.',
  'I was standing too close to a microwave and forgot time.',
  'My alarm was playing a song I could not stop dancing to.',
  'I was trying to parallel park a dream and got stuck.',
  'My keys were in the pocket of the jacket I am not wearing.',
  'I was having a very important conversation with my reflection.',
  'My brain needed a coffee before it could start the day.',
  'I was trying to remember if I locked the door and could not.',
  'My shoes were tied together by a well-meaning toddler.',
  'I was watching a sunrise that was clearly not going anywhere.',
  'My phone was at 1% and I could not find the charger.',
  'I was trying to decide if today was a weekday or a weekend.',
  'My brain was in sleep mode and forgot to wake up.',
  'I was standing behind a man who paid with exact change.',
  'My toast was perfect and I had to start over.',
  'I was trying to remember the name of a song I already know.',
  'My keys were in the other jacket, the one I left at home.',
  'I was watching a dog decide which fire hydrant was the one.',
  'My brain needed a restart and I did not have the password.',
  'I was trying to parallel park a memory and got stuck.',
];

function pickTemplate(seed: string): string {
  const h = fnv1a(seed);
  const idx = h % TEMPLATES.length;
  return TEMPLATES[idx];
}

function main(): void {
  let seed = readInput('seed.txt').trim();
  if (!seed) {
    const names = readInput('names.txt');
    if (names) {
      const firstLine = names.split(/\r?\n/).find((l) => l.trim().length > 0);
      if (firstLine) seed = firstLine.trim();
    }
  }
  if (!seed) seed = 'late-again-default-seed';

  const excuse = pickTemplate(seed);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'excuse.txt'), excuse + '\n', 'utf8');
  writeFileSync(
    join(OUTPUT_DIR, 'excuse.json'),
    JSON.stringify({ seed, excuse }, null, 2) + '\n',
    'utf8'
  );
}

main();
