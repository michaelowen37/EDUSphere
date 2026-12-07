// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// More Info's lines (pass OB, round one's screen read, its MUST FIX 4). In plain terms: on a phone, no paragraph of More Info's words ends
// on one word alone. A browser balances a paragraph of up to six lines only, and at 320 by 568 the reason for p4-feel-tells' mad face at
// seed 20, "which you just chose" in it, ran seven lines beside its face and ended on "scared." alone, in both themes; a grade 10 reason,
// r10-bias-move's at seed 2, ran seven lines across the sheet and ended on "mentioned.", and pretty wrapping alone, as this browser draws
// it, still left it there (fix engineer FX's sweep of the two longest sheets of each of 281 banks: 9 of 3,889 paragraphs ran past six
// lines, and 8 of those 9 ended on one word alone). So each paragraph past six lines wraps pretty and each paragraph keeps its last two
// words together (MoreInfoWords and RichText's holdLast in src/ui.jsx). This opens three sheets as a child meets them, a learner the
// educator added, on the test page with its 8-pixel margin taken off (the product page's layout), at 320 by 568 in both themes: seed 20
// after the mad face and then the scared one, seed 20 with the scared face first (its reason runs exactly six lines, the rule's other
// side), and r10-bias-move's seed 2 after a reader's wrong answer. On each it reads every paragraph of every word block, at rest and, on
// the two long sheets, at each sentence of the reason while a stand-in voice reads it: each paragraph ends on two words or more, wraps
// pretty past six lines and is balanced up to six, at 320 by 568 and again once the first sheet is turned to 375 by 667 and back, the
// reading moves no word, and each block's measure of its width stops listening when the sheet closes. Four plants, each made in the page and judged by the same rule, are caught: the old wrap (balanced, its spaces
// plain), pretty without the held words, the held words without pretty, and a six-line paragraph set to pretty; the sheet opened again
// reads clean after each.
// The question screens test runs it (its section 10b). It runs alone too: node tests/e2e/make-page.mjs && node tests/e2e/more-info-lines.mjs
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';

// The three sheets: the bank, its seed and lesson, the wrong choice tapped first (none: the right one first), and what its reason must be
// for the check to have something to guard (past six lines, or exactly six).
export const MORE_INFO_SHEETS = [
  { name: "p4-feel-tells seed 20, the mad face and then the scared one (round one's screen read)", g: 'p4-feel-tells', s: 20, mod: 'feelings-show', wrong: 'face:mad', reason: 'past six' },
  { name: 'p4-feel-tells seed 20, the scared face first', g: 'p4-feel-tells', s: 20, mod: 'feelings-show', wrong: null, reason: 'six' },
  { name: "r10-bias-move seed 2, a reader's wrong answer", g: 'r10-bias-move', s: 2, mod: 'spotting-bias', wrong: 'Leaving out facts that point the other way', reason: 'past six' },
];

// Every paragraph of every word block in the open sheet: its rows, read from the top of each word's first letter (a word runs across
// text nodes until a space, a no-break space counted as a space, since the two words it holds are two words), the words on its last row,
// its wrap, and each word's place, so a reading can be compared with the sheet at rest.
function readSheet() {
  const box = document.querySelector('[data-more-info]'); if (!box) return null;
  const out = [];
  [...box.querySelectorAll('[data-more-info-words]')].forEach((block, b) => [...block.querySelectorAll('p')].forEach((p, k) => {
    if (!p.textContent.trim() || !p.getClientRects().length) return;
    const rg = document.createRange(); const words = []; const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let t; let open = false;
    while ((t = walk.nextNode())) for (let i = 0; i < t.data.length; i++) {
      if (/\s/.test(t.data[i])) { open = false; continue; }
      if (open) { words[words.length - 1].w += t.data[i]; continue; }
      rg.setStart(t, i); rg.setEnd(t, i + 1); const r = rg.getClientRects()[0]; if (!r) continue;
      words.push({ w: t.data[i], top: r.top, left: r.left }); open = true;
    }
    const rows = []; for (const x of [...words].sort((a, c) => a.top - c.top)) if (!rows.length || x.top > rows[rows.length - 1] + 4) rows.push(x.top);
    const lastTop = rows[rows.length - 1]; const last = words.filter((x) => x.top > lastTop - 4);
    const cs = getComputedStyle(p);
    out.push({ block: b, k, rows: rows.length, lastWords: last.length, last: last.map((x) => x.w).join(' '), wrap: cs.textWrapStyle || cs.textWrap, text: p.textContent.replace(/\s+/g, ' ').trim(), places: words.map((x) => [Math.round(x.top * 10) / 10, Math.round(x.left * 10) / 10]) });
  }));
  return out;
}

// The rule, one judge for the live read and every plant: no paragraph ends on one word alone, a paragraph past six lines wraps pretty and
// one of six lines or fewer is balanced, and the sheet's reason (the first paragraph of its first block) is what the sheet is read for.
export function lineFaults(sheet, paras) {
  if (!paras) return ['no sheet'];
  const faults = [];
  for (const p of paras) {
    const where = `block ${p.block} paragraph ${p.k}`;
    if (p.rows > 1 && p.lastWords === 1) faults.push(`${where} ends on one word alone ("${p.last}")`);
    if (p.rows > 6 && p.wrap !== 'pretty') faults.push(`${where}, ${p.rows} lines, is not pretty (${p.wrap})`);
    if (p.rows <= 6 && p.wrap !== 'balance') faults.push(`${where}, ${p.rows} lines, is not balanced (${p.wrap})`);
  }
  const reason = paras.find((p) => p.block === 0 && p.k === 0);
  if (sheet.reason === 'past six' && !(reason && reason.rows > 6)) faults.push(`the reason runs ${reason ? reason.rows : 'no'} lines, not past six`);
  if (sheet.reason === 'six' && !(reason && reason.rows === 6)) faults.push(`the reason runs ${reason ? reason.rows : 'no'} lines, not six`);
  return faults;
}
const kinds = (faults) => faults.map((f) => (/alone/.test(f) ? 'alone' : /not pretty/.test(f) ? 'not pretty' : /not balanced/.test(f) ? 'not balanced' : f)).sort().join(', ');

// A plant made in the page on the open sheet, each word block's paragraphs: 'old', the wrap before pass OB (balanced, the held words'
// no-break spaces plain and a held box opened); 'pretty alone', the spaces plain and the wrap left as it is; 'held alone', every paragraph
// balanced and the words left held; 'six pretty', the reason (the first paragraph) set to pretty. Opening the sheet again puts it back.
function plantSheet(kind) {
  const box = document.querySelector('[data-more-info]'); if (!box) return false;
  const paras = [...box.querySelectorAll('[data-more-info-words] p')];
  for (const p of paras) {
    if (kind === 'old' || kind === 'pretty alone') {
      for (const s of [...p.querySelectorAll('[data-last-two]')]) s.replaceWith(...s.childNodes);
      const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) if (t.data.includes('\u00a0')) t.data = t.data.replace(/\u00a0/g, ' ');
    }
    if (kind === 'old' || kind === 'held alone') p.style.textWrap = 'balance';
  }
  if (kind === 'six pretty' && paras[0]) paras[0].style.textWrap = 'pretty';
  return paras.length > 0;
}
// What each plant must give, by kind of fault, on each sheet it is made on.
const PLANTS = [
  { kind: 'old', on: [0, 2], want: ['alone, not pretty', 'alone, not pretty'] },
  { kind: 'pretty alone', on: [0, 2], want: ['', 'alone'] },
  { kind: 'held alone', on: [0, 2], want: ['not pretty', 'not pretty'] },
  { kind: 'six pretty', on: [1], want: ['not balanced'] },
];

// A learner the educator adds, signed in on a phone of 320 by 568 in the theme named, on the test page with its margin taken off (the voice
// card check, tests/e2e/voice-card-lines.mjs, signs in the same way).
export async function childOn(browser, theme, errors) {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 568 }, hasTouch: true, reducedMotion: 'reduce' });
  await ctx.addInitScript((t) => { try { localStorage.setItem('edusphere_v1_theme', t); } catch (e) { /* no storage */ } }, theme);
  const pg = await ctx.newPage(); pg.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  await pg.goto(new URL('./page.html', import.meta.url).href); await pg.addStyleTag({ content: 'body { margin: 0 !important; }' });
  const isScreen = (n) => pg.waitForFunction((x) => window.__eduTest && window.__eduTest.screen === x, n, { timeout: 15000 });
  const tapIf = async (name) => { const b = pg.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await pg.waitForTimeout(250); } };
  await isScreen('welcome'); await pg.getByRole('button', { name: 'Create account', exact: true }).first().click(); await isScreen('educator-setup');
  await pg.fill('input[placeholder="PIN"]', '2468'); await pg.fill('input[placeholder="PIN again"]', '2468'); await pg.fill('input[placeholder="This device\'s name"]', 'More Info'); await pg.selectOption('select[aria-label="Your state"]', 'TX');
  await pg.getByRole('button', { name: 'Create account', exact: true }).click(); await isScreen('educator-pick'); await pg.waitForTimeout(500);
  for (const n of ['Skip tour', 'Later', 'Got it']) await tapIf(n);
  await pg.getByRole('button', { name: 'Add someone new' }).first().click(); await pg.waitForTimeout(300);
  await pg.fill('input[placeholder="School-issued ID"]', 'MI-1'); await pg.getByRole('button', { name: /^Early years/ }).first().click(); await pg.waitForTimeout(200);
  await pg.getByRole('button', { name: 'Add', exact: true }).click(); await pg.waitForTimeout(500); await tapIf('Later');
  await pg.getByRole('button', { name: 'Home' }).first().click(); await pg.waitForTimeout(500);
  await pg.getByRole('button', { name: /MI-1$/ }).first().click(); await pg.waitForTimeout(900); await tapIf('Later');
  await isScreen('overview'); await pg.evaluate(watchBlockListeners);
  return { ctx, pg };
}

// The sheet as the child meets it: the wrong choice tapped and checked (a reader's sheet opens by itself then), and for a pre-reader Try
// again, the right one and the More Info link; with no wrong choice, the right one first and the link.
async function openSheet(pg, sheet) {
  await pg.evaluate(([g, s, m]) => { window.scrollTo(0, 0); return window.__eduTest.showQuestion(g, s, m); }, [sheet.g, sheet.s, sheet.mod]);
  await pg.waitForFunction(([g, s]) => { const x = window.__eduTest.question; return x && x.genId === g && x.seed === s && window.__eduTest.screen === 'practice' && document.querySelector('[data-practice-next]'); }, [sheet.g, sheet.s], { timeout: 15000 });
  const q = await pg.evaluate(() => JSON.parse(JSON.stringify(window.__eduTest.question)));
  const tap = (c) => pg.evaluate((cc) => { const b = [...document.querySelectorAll('button[data-choice]')].find((x) => x.getAttribute('data-choice') === cc); if (b) b.click(); return !!b; }, c);
  const check = async () => { await pg.waitForTimeout(60); await pg.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Check answer'); if (b) b.click(); }); await pg.waitForTimeout(400); };
  const sheetOpen = () => pg.evaluate(() => !!document.querySelector('[data-more-info]'));
  if (sheet.wrong) { if (!(await tap(sheet.wrong))) return { q, tapped: false }; await check(); }
  if (!(await sheetOpen())) {
    if (sheet.wrong) { await pg.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Try again'); if (b) b.click(); }); await pg.waitForTimeout(150); }
    await tap(q.answer); await check();
    await pg.evaluate(() => { const l = document.querySelector('[data-more-info-link]'); if (l) l.click(); });
  }
  await pg.waitForFunction(() => !!document.querySelector('[data-more-info]'), null, { timeout: 4000 }).catch(() => {});
  await pg.waitForTimeout(150);
  return { q, tapped: true };
}
// Opening the sheet again, its own way back: Got it, then the More Info link the screen shows after it.
async function reopen(pg) {
  await pg.evaluate(() => { const b = document.querySelector('[data-more-info-close] button'); if (b) b.click(); }); await pg.waitForTimeout(200);
  await pg.evaluate(() => { const l = document.querySelector('[data-more-info-link]'); if (l) l.click(); });
  await pg.waitForFunction(() => !!document.querySelector('[data-more-info]'), null, { timeout: 4000 }).catch(() => {}); await pg.waitForTimeout(150);
}

// Each block's measure listens for the window's resize while its sheet is open and stops when it closes: the window's add and remove are
// watched for a resize listener with the block's own words (its paragraphs, each set by wrapPastSix), so one left behind is counted.
function watchBlockListeners() {
  if (window.__moreInfoMeasures) return;
  const mine = (fn) => typeof fn === 'function' && /querySelectorAll\('p'\)\)\s*wrapPastSix\(p\)/.test(String(fn));
  const measures = new Set(); window.__moreInfoMeasures = measures;
  const add = window.addEventListener.bind(window); const remove = window.removeEventListener.bind(window);
  window.addEventListener = (type, fn, o) => { if (type === 'resize' && mine(fn)) measures.add(fn); return add(type, fn, o); };
  window.removeEventListener = (type, fn, o) => { if (type === 'resize') measures.delete(fn); return remove(type, fn, o); };
}

// The stand-in voice (installed once the page's own quick voice is quiet, as the question screens test's More Info check installs its
// own): each line starts 20 ms after the voice is free and is held 1,200 ms, so the reading can be read at each of the reason's sentences.
function standInVoice() {
  const q = []; let cur = null; let timer = null;
  const next = () => { cur = q.shift() || null; if (!cur) return; const mine = cur; timer = setTimeout(() => { if (cur !== mine) return; if (mine.onstart) mine.onstart({}); timer = setTimeout(() => { if (cur !== mine) return; cur = null; if (mine.onend) mine.onend({}); if (!cur) next(); }, 1200); }, 20); };
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { get speaking() { return !!cur; }, get pending() { return q.length > 0; }, cancel() { q.length = 0; if (timer) clearTimeout(timer); cur = null; }, getVoices() { return []; }, speak(u) { q.push(u); if (!cur) next(); } } });
}
// Each word of the reading in the place it had at rest, within a pixel, and the same words.
function moved(rest, now) {
  if (!rest || !now || rest.length !== now.length) return ['the paragraphs changed'];
  const out = [];
  rest.forEach((p, i) => { const q = now[i]; if (p.places.length !== q.places.length) { out.push(`block ${p.block} paragraph ${p.k}: ${p.places.length} words at rest, ${q.places.length} reading`); return; }
    p.places.forEach(([t, l], j) => { const [t2, l2] = q.places[j]; if (Math.abs(t - t2) > 1 || Math.abs(l - l2) > 1) out.push(`block ${p.block} paragraph ${p.k} word ${j} moved from ${t},${l} to ${t2},${l2}`); }); });
  return out;
}

// The check: for each theme, its findings as named results for the caller to count.
export async function checkMoreInfoLines(browser, { errors = [] } = {}) {
  const results = [];
  for (const theme of ['light', 'dark']) {
    const { ctx, pg } = await childOn(browser, theme, errors);
    const rest = []; const restFaults = []; const readFaults = []; const plantRuns = [];
    try {
      for (const [n, sheet] of MORE_INFO_SHEETS.entries()) {
        const o = await openSheet(pg, sheet); if (!o.tapped) { restFaults.push(`${sheet.name}: no choice ${sheet.wrong} to tap`); rest.push(null); continue; }
        const paras = await pg.evaluate(readSheet); rest.push(paras);
        for (const f of lineFaults(sheet, paras)) restFaults.push(`${sheet.name}: ${f}`);
        const listening = await pg.evaluate(() => ({ measures: window.__moreInfoMeasures.size, blocks: document.querySelectorAll('[data-more-info] [data-more-info-words]').length }));
        if (!listening.blocks || listening.measures !== listening.blocks) restFaults.push(`${sheet.name}: ${listening.measures} measures listening for ${listening.blocks} blocks`);
        // A width change decides again (a phone turned, a window resized): on the first sheet, at 375 by 667 the reason runs six lines or
        // fewer and is balanced again, and back at 320 by 568 it runs past six and wraps pretty again, the same rule read at each size.
        if (n === 0 && paras) {
          const wide = { ...sheet, reason: null }; await pg.setViewportSize({ width: 375, height: 667 }); await pg.waitForTimeout(300);
          const at375 = await pg.evaluate(readSheet); const r375 = at375 && at375[0] ? at375[0].rows : null;
          for (const f of lineFaults(wide, at375)) restFaults.push(`${sheet.name}, turned to 375 by 667: ${f}`);
          if (!(r375 <= 6)) restFaults.push(`${sheet.name}, turned to 375 by 667: the reason runs ${r375} lines, so the turn crosses no line of the rule`);
          await pg.setViewportSize({ width: 320, height: 568 }); await pg.waitForTimeout(300);
          for (const f of lineFaults(sheet, await pg.evaluate(readSheet))) restFaults.push(`${sheet.name}, turned back to 320 by 568: ${f}`);
        }
        // While the voice reads the reason, at each of its sentences: the same rule, and every word where it was at rest.
        if (sheet.reason === 'past six' && paras) {
          await pg.evaluate(standInVoice); await pg.waitForFunction(() => !window.speechSynthesis.speaking && !window.speechSynthesis.pending, null, { timeout: 8000 }).catch(() => {}); await pg.waitForTimeout(300);
          await pg.locator('[data-more-info-speaker]').click();
          const sentences = new Set();
          for (let k = 0; k < 4; k++) {
            // The sentence of the reason being read (inside the sheet's first word block), once it is one not read yet.
            const lit = await pg.waitForFunction((seen) => { const el = document.querySelector('[data-more-info] [data-read-lit]'); const first = document.querySelector('[data-more-info] [data-more-info-words]');
              const t = el && first && first.contains(el) ? el.textContent.trim() : null; return t && !seen.includes(t) ? t : null; }, [...sentences], { timeout: 3000 }).then((h) => h.jsonValue()).catch(() => null);
            if (!lit) break; sentences.add(lit);
            const now = await pg.evaluate(readSheet);
            for (const f of [...lineFaults(sheet, now), ...moved(paras, now)]) readFaults.push(`${sheet.name}, reading "${lit.slice(0, 30)}": ${f}`);
          }
          const sentencesOfReason = paras[0].text.split(/(?<=[.!?])\s+(?=[A-Z])/).length;
          if (sentences.size !== sentencesOfReason) readFaults.push(`${sheet.name}: ${sentences.size} of the reason's ${sentencesOfReason} sentences read lit`);
          await pg.locator('[data-more-info-speaker]').click(); await pg.waitForTimeout(150);
          const left = await pg.evaluate(() => document.querySelectorAll('[data-more-info] [data-read-lit], [data-more-info] [data-read-ahead]').length);
          if (left) readFaults.push(`${sheet.name}: Stop reading left ${left} marks`);
        }
        // The plants made on this sheet, each judged by the same rule, then the sheet opened again and read clean.
        for (const plant of PLANTS) {
          const at = plant.on.indexOf(n); if (at < 0) continue;
          const made = await pg.evaluate(plantSheet, plant.kind);
          const got = made ? kinds(lineFaults(sheet, await pg.evaluate(readSheet))) : 'not made';
          await reopen(pg); const back = lineFaults(sheet, await pg.evaluate(readSheet));
          plantRuns.push({ sheet: n, kind: plant.kind, got, want: plant.want[at], back });
        }
        await pg.evaluate(() => { const b = document.querySelector('[data-more-info-close] button'); if (b) b.click(); }); await pg.waitForTimeout(150);
        const left = await pg.evaluate(() => ({ open: !!document.querySelector('[data-more-info]'), measures: window.__moreInfoMeasures.size }));
        if (left.open || left.measures) restFaults.push(`${sheet.name}: closed with ${left.measures} measures still listening${left.open ? ', the sheet still open' : ''}`);
      }
    } finally { await ctx.close(); }
    const reasons = rest.map((p) => (p && p[0] ? `${p[0].rows} lines, "${p[0].last}"` : 'none')).join('; ');
    results.push({ name: `More Info at 320 by 568 in the ${theme} theme: every paragraph of its words ends on two words or more, wraps pretty past six lines and is balanced up to six, decided again when the phone turns to 375 by 667 and back, and each block's measure listens while its sheet is open and stops when it closes (pass OB, round one's screen read's MUST FIX 4: p4-feel-tells seed 20 after the mad face, the same seed with the scared face first and r10-bias-move seed 2, their reasons ${reasons})`,
      pass: restFaults.length === 0 && rest.every(Boolean), info: { restFaults: restFaults.slice(0, 8) } });
    results.push({ name: `More Info at 320 by 568 in the ${theme} theme, while the voice reads each sentence of the two long reasons: the same rule holds and no word moves from its place at rest, and Stop reading leaves no mark`,
      pass: readFaults.length === 0, info: { readFaults: readFaults.slice(0, 8) } });
    const caught = plantRuns.length === 7 && plantRuns.every((r) => r.got === r.want && r.back.length === 0);
    results.push({ name: `More Info's line rule in the ${theme} theme planted in the page and caught by the same judge: the old wrap (balanced, plain spaces) leaves "scared." and "mentioned." alone, pretty without the held words leaves "mentioned." alone, the held words without pretty leave both long reasons balanced past six lines, and the six-line reason set to pretty is caught; each sheet opened again reads clean`,
      pass: caught, info: { plantRuns } });
  }
  return results;
}

// Run alone: its own browser, each result printed, and the count of passed and failed last, as every browser test ends.
if (process.argv[1] && process.argv[1].endsWith('more-info-lines.mjs')) {
  const G = execSync('npm root -g').toString().trim(); const { chromium } = createRequire(import.meta.url)(`${G}/playwright`);
  const browser = await chromium.launch(); const errors = []; let passed = 0, failed = 0;
  try {
    for (const r of await checkMoreInfoLines(browser, { errors })) { if (r.pass) { passed++; console.log('PASS - ' + r.name); } else { failed++; console.log('FAIL - ' + r.name + '  ' + JSON.stringify(r.info).slice(0, 900)); } }
    if (errors.length) { failed++; console.log('FAIL - no page errors  ' + JSON.stringify(errors.slice(0, 3))); } else { passed++; console.log('PASS - no page errors'); }
  } finally { await browser.close(); }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exitCode = failed ? 1 : 0;
}
