// Copyright (c) 2026 iECHO, LLC. All rights reserved. See LICENSE.md.
// Every word a child can make in Change One Letter and Word Ladder (pass QZ, builder GD). In plain terms: for each word the game can show and
// each picture that can follow it, this tries every letter the game could deal in every place a child could drop it, and every letter a
// child could take away, and prints the words that come out, so a person can read them for an unkind one. The rules test holds the
// game to swapUnkind's list; this list is for eyes, since a list of bad words only knows the ones somebody thought of.
//   node tools/swap-words.mjs            the words that look like words (one vowel, or a silent e), by game
//   node tools/swap-words.mjs --all      every string, sayable or not
//   node tools/swap-words.mjs --write    makes the numbers in src/logic.mjs (SWAP_NEVER, QVR9_NEVER) again from tests/fixtures/swap-never.txt
import { readFileSync, writeFileSync } from 'node:fs';
import * as L from '../src/logic.mjs';
// The lists of words, read from their file: hard is the worst of them, all is every one the word games keep from a child, and slips the
// wrong spellings Spell it in order leaves out.
export function swapNeverWords(text = readFileSync(new URL('../tests/fixtures/swap-never.txt', import.meta.url), 'utf8')) {
  const out = { hard: [], other: [], slips: [] }; let into = null;
  for (const line of text.split('\n')) { if (/^\[/.test(line)) { into = line.slice(1, -1); continue; } if (line && line[0] !== '#') out[into].push(...line.trim().split(/\s+/)); }
  return { hard: out.hard, all: [...out.hard, ...out.other], slips: out.slips };
}
// The numbers the app holds: one for each word as it is spelled and one for how it sounds, in order of size, so they tell nothing.
export const swapNeverNumbers = (words) => [...new Set(words.flatMap((w) => [w, L.swapHeard(w)]).map(L.swapNumber))].sort((a, b) => a - b);
// The two lines of numbers as src/logic.mjs should have them, by name.
export function neverLines(lists = swapNeverWords()) { const line = (name, numbers) => [name, `const ${name} = [${numbers.join(', ')}];`]; return [line('SWAP_NEVER', swapNeverNumbers(lists.all)), line('QVR9_NEVER', lists.slips.map(L.swapNumber).sort((a, b) => a - b))]; }
if (process.argv[1].endsWith('swap-words.mjs') && process.argv.includes('--write')) {
  const file = new URL('../src/logic.mjs', import.meta.url); let logic = readFileSync(file, 'utf8');
  for (const [name, line] of neverLines()) { const old = new RegExp(`^const ${name} = \\[.*\\];$`, 'm'); if (!old.test(logic)) throw new Error(`src/logic.mjs has no ${name} line`); logic = logic.replace(old, line); console.log(`${name}: ${line.split(',').length} numbers`); }
  writeFileSync(file, logic);
}
if (process.argv[1].endsWith('swap-words.mjs') && !process.argv.includes('--write')) {
  const all = process.argv.includes('--all');
  for (const kind of ['one', 'ladder']) {
    const made = new Set();
    for (const word of L.SWAP_WORDS[kind]) for (const step of L.swapNext(word, kind)) {
      const tiles = L.swapTiles(word); for (const m of L.swapLeft(tiles, kind)) made.add(m.tiles.join(''));
      for (const t of L.SWAP_POOL[kind]) if (t === step.tile || L.swapTileOk(word, step.to, t, kind)) for (const m of L.swapReach(tiles, t, kind)) made.add(m.tiles.join(''));
    }
    const like = [...made].filter((w) => all || (/^(?:sh|ch|th|[bcdfghjklmnprstvwz]|[bcdfgkpst][lr]|s[cklmnptw])?[aeiou](?:[bcdfgklmnprstvxz]|sh|ch|th|ck|ng|n[dkt]|s[kpt]|m[p]|l[dfkpt])?e?$/.test(w))).sort();
    console.log(`${kind}: ${like.length} of ${made.size}\n${like.join(' ')}\n`);
  }
}
