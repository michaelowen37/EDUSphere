// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// A pre-reader's Wonder voice cards with no line of one word (pass OB's fix round, fix engineer FX; round one's screen read, its SHOULD
// CONSIDER 3). In plain terms: a voice card's quote holds its last two words together and balances its lines (EARMARKS A142), but a browser
// balances six lines at most, and at 320 by 568, where the quote keeps room for the scroll cue, w-early-now-we-are-three's scientist card
// ran seven lines and left "jumped." alone on its sixth line, above the held "Three worked!" (in round one's words and in fix writer FW's;
// pretty wrapping leaves such a word where it is). Its words were made shorter, so it runs five balanced lines there; fix engineer FX's read
// of all 660 early voice cards at 320 by 568, in the light theme, found no other card with a line of one word. This reads the question's four voice cards as a
// child meets them there, a learner the educator added, in both themes, each after the scroll cue's last decision (1,200 ms): no line of a
// quote holds one word alone, first, middle or last. What it guards is there: the scientist's card shows its new words, and one card of
// the four (the grandparent's) runs past six lines with the cue's room taken, the case that parted. Its plant, in the page: the scientist's
// words as FW left them, with the room the cue gave those words (43 pixels), caught on "jumped."; the screen opened again reads clean.
// The question screens test runs it (its section 17b, after its walk of the voice cards). It runs alone too: node tests/e2e/make-page.mjs && node tests/e2e/voice-card-lines.mjs
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
import { childOn } from './more-info-lines.mjs';

const QUESTION = 'w-early-now-we-are-three';
const SCIENTIST_NOW = 'My friend and I had a jump rope, and nobody could jump! A girl joined us. Two turned, one jumped. Three worked!';
const SCIENTIST_FW = 'My friend and I had a jump rope, and nobody could jump! Then a girl joined us. Two turned, and one jumped. Three worked!';

// The quote's rows as drawn: each word placed by the top of its first letter (a word runs across text nodes until a space, a no-break
// space counted as one), the words on each row, the cue's room on the paragraph and its line count.
function readCard() {
  const p = document.querySelector('[data-wonder-voice-card] [data-wonder-voice-says]'); if (!p) return null;
  const rg = document.createRange(); const words = []; const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n; let open = false;
  while ((n = walker.nextNode())) for (let i = 0; i < n.data.length; i++) {
    if (/\s/.test(n.data[i])) { open = false; continue; }
    if (open) { words[words.length - 1].w += n.data[i]; continue; }
    rg.setStart(n, i); rg.setEnd(n, i + 1); const r = rg.getClientRects()[0]; if (!r) continue; words.push({ w: n.data[i], top: r.top }); open = true;
  }
  const rows = []; for (const x of words) { const r = rows.find((y) => Math.abs(y.top - x.top) < 4); if (r) r.words.push(x.w); else rows.push({ top: x.top, words: [x.w] }); }
  rows.sort((a, b) => a.top - b.top);
  return { text: p.textContent.replace(/\s+/g, ' ').trim(), rows: rows.map((r) => r.words), room: parseFloat(getComputedStyle(p).paddingRight) || 0 };
}
// The rule: no row of a quote of more than one row holds one word alone.
export const aloneRows = (card) => (!card ? ['no card'] : card.rows.length < 2 ? [] : card.rows.map((r, i) => (r.length === 1 ? `line ${i + 1} of ${card.rows.length} is "${r[0]}" alone` : null)).filter(Boolean));

// The plant: the scientist's words as FW left them, the last two held as lastTwoTogether holds them, with the cue's room of 43 pixels.
function plantFW([words, room]) {
  const p = document.querySelector('[data-wonder-voice-card] [data-wonder-voice-says]'); if (!p) return false;
  const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n; const nodes = []; while ((n = walker.nextNode())) nodes.push(n);
  const longest = nodes.reduce((a, b) => (b.data.length > a.data.length ? b : a));
  for (const x of nodes) if (x !== longest && !/^[“”]$/.test(x.data)) x.data = '';
  longest.data = words.replace(/ (\S+)$/, '\u00a0$1'); p.style.setProperty('--cue-room', `${room}px`);
  return true;
}

export async function checkVoiceCardLines(browser, { errors = [] } = {}) {
  const results = [];
  for (const theme of ['light', 'dark']) {
    const { ctx, pg } = await childOn(browser, theme, errors);
    const faults = []; const cards = []; let plant = null; let back = null;
    try {
      const open = async () => { await pg.evaluate((id) => window.__eduTest.openWonderVoices(id, 'big-and-little'), QUESTION); await pg.waitForFunction(() => window.__eduTest.screen === 'wonder-voices', null, { timeout: 8000 }); };
      await open();
      for (let k = 0; k < 4; k++) {
        await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(1300);
        const card = await pg.evaluate(readCard); cards.push(card);
        for (const f of aloneRows(card)) faults.push(`card ${k + 1}: ${f}`);
        if (k < 3) { await pg.getByLabel('Next', { exact: true }).first().click({ force: true }); await pg.waitForTimeout(150); }
      }
      // The plant on the scientist's card, then the screen opened again and the card read as it is.
      await open(); await pg.waitForTimeout(1300);
      plant = (await pg.evaluate(plantFW, [SCIENTIST_FW, 43])) ? aloneRows(await pg.evaluate(readCard)) : ['not made'];
      await pg.evaluate(() => window.__eduTest.goTo('overview')); await pg.waitForTimeout(200); await open(); await pg.waitForTimeout(1300);
      back = await pg.evaluate(readCard);
    } finally { await ctx.close(); }
    // The scientist's card shows its new words (the card's text has its white space folded to plain spaces, a no-break space among it).
    const scientist = cards[0] && cards[0].text.includes(SCIENTIST_NOW) ? cards[0] : null;
    const hard = cards.filter((c) => c && c.rows.length > 6 && c.room > 0).length;
    results.push({ name: `a pre-reader's voice cards of ${QUESTION} at 320 by 568 in the ${theme} theme, each read after the scroll cue's last decision: no line of a quote holds one word alone (pass OB's fix round, fix engineer FX; round one's screen read, its SHOULD CONSIDER 3: the scientist's "jumped." alone on line 6 of 7; ${cards.length} cards read, ${hard} past six lines with the cue's room taken, the scientist's in ${scientist ? scientist.rows.length : 'no'} lines)`,
      pass: cards.length === 4 && faults.length === 0 && !!scientist && hard >= 1, info: { faults, rows: cards.map((c) => (c ? c.rows.map((r) => r.join(' ')) : null)) } });
    results.push({ name: `the voice card rule planted in the ${theme} theme: the scientist's words as fix writer FW left them, with the cue's 43 pixels, leave "jumped." alone, caught; the screen opened again reads clean`,
      pass: !!plant && plant.length === 1 && /"jumped\."/.test(plant[0]) && !!back && aloneRows(back).length === 0 && back.text.includes('A girl joined us.'), info: { plant, back: back ? back.rows.map((r) => r.join(' ')) : null } });
  }
  return results;
}

// Run alone: its own browser, each result printed, and the count of passed and failed last, as every browser test ends.
if (process.argv[1] && process.argv[1].endsWith('voice-card-lines.mjs')) {
  const G = execSync('npm root -g').toString().trim(); const { chromium } = createRequire(import.meta.url)(`${G}/playwright`);
  const browser = await chromium.launch(); const errors = []; let passed = 0, failed = 0;
  try {
    for (const r of await checkVoiceCardLines(browser, { errors })) { if (r.pass) { passed++; console.log('PASS - ' + r.name); } else { failed++; console.log('FAIL - ' + r.name + '  ' + JSON.stringify(r.info).slice(0, 900)); } }
    if (errors.length) { failed++; console.log('FAIL - no page errors  ' + JSON.stringify(errors.slice(0, 3))); } else { passed++; console.log('PASS - no page errors'); }
  } finally { await browser.close(); }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exitCode = failed ? 1 : 0;
}
