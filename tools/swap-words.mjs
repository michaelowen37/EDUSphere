// Copyright (c) 2026 iECHO, LLC. All rights reserved. See LICENSE.md.
// Every word a child can make in Change One Letter and Word Ladder (pass QZ, builder GD). In plain terms: for each word the game can show and
// each picture that can follow it, this tries every letter the game could deal in every place a child could drop it, and every letter a
// child could take away, and prints the words that come out, so a person can read them for an unkind one. The rules test holds the
// game to swapUnkind's list; this list is for eyes, since a list of bad words only knows the ones somebody thought of.
//   node tools/swap-words.mjs            the words that look like words (one vowel, or a silent e), by game
//   node tools/swap-words.mjs --all      every string, sayable or not
import * as L from '../src/logic.mjs';
if (process.argv[1].endsWith('swap-words.mjs')) {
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
