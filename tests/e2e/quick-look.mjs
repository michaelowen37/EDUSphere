// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// A quick look's cover, as a child meets it (pass OE, engineer E2; PK3 and PK4 V.A.2, "instantly recognizes the quantity of up to 3 [up to
// 6] objects without counting (subitizes) in organized and random arrangements"). In plain terms: Quick look's and Quick look to six's
// questions put their group under a cover with an eye on it (OE2_GlanceCover in src/ui.jsx); a tap on the eye shows the group for two seconds
// and the cover comes back saying Look again, and a right answer leaves the group open. A cover that let the group show through, moved the
// screen when it lifted, never came back, or wrote its words too faint to read would each spoil the quick look without failing any other
// test, since no other test taps the eye. So this one does, as a child sees it (a learner the educator adds; the lessons' lines alone in the
// educator's walk-through, as the fold check reads them, since Quick look to six stays locked for a new child until One, two, three), on a
// 320 by 568, a 375 by 667 and a 390 by 844 phone and a 1280 by 900 laptop, in both themes, with motion off, and again with motion on and on
// a device with no voice (where the grown-up reads the question aloud and no grown-up's card shows for these banks), on the pre-K 3 group
// of dots and the pre-K 4 group of things, the tallest of the ten banks, and on each lesson's line that shows the cover working:
//   1. the cover is down when the question opens: the eye says Look to a screen reader, and the group is hidden from the eye and from a
//      screen reader alike (visibility hidden, aria-hidden);
//   2. the cover is the group's own box, within a pixel, so the eye sits where the group will show;
//   3. a tap on the eye shows the group, and nothing on the screen moves: the question's card, every answer and Check answer keep their
//      boxes within half a pixel;
//   4. the cover comes back between 1.5 and 4 seconds later, and its eye says Look again;
//   5. a right answer leaves the group open, with no eye;
//   6. the eye's words read 4.5 to 1 against its fill in both themes;
//   7. Check answer ends above a 375 by 667 phone's fold;
//   8. with no voice, no grown-up's card shows, and the cover works the same;
//   9. no page error.
// Each is planted once and caught: the group let show through the cover, the group collapsed while covered (so the card moves when it
// shows), the clock that brings the cover back stopped, and the eye's words made faint.
// Since pass OE's fix round (fix engineer FA; round one's reads), with a plant each:
//  10. every cover of a bank measures the same, whatever its count, on all ten banks (R1-L2 MF1: pre-K 3's shapes cover was as wide as its
//      shapes); a three-shape row drawn wider, planted, caught;
//  11. the cover keeps focus: the eye, pressed with the keyboard, is focused again when the cover comes back, and the shown group is a
//      polite live region (R1-C 7); focus() made to do nothing, and the live region taken off, planted, caught;
//  12. each new drawing draws what its token says, read from what is drawn, one question of each kind (R1-C 5): the fingers raised on a
//      hand, the blocks in a group, the green and yellow dots of two parts, the dots of a placed group and the things of a group of things;
//      one mark taken out of each, planted, caught;
//  13. Ways to make a number's line on fingers draws both its halves, the two hands above the two parts, the hands at least 150 pixels wide,
//      inside the screen at 320 by 568, and its Next ends above a 375 by 667 phone's fold in both themes (R1-L2 MF6, R1-L S7, R1-V M2).
// Quick look to six builds on More and fewer since pass OE's fix round, so it stays locked for a new child until More and fewer.
// Run: ./build.sh && node tests/e2e/make-page.mjs && node tests/e2e/quick-look.mjs
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const G = execSync('npm root -g').toString().trim(); const { chromium } = createRequire(import.meta.url)(`${G}/playwright`);
let passed = 0, failed = 0; const ok = (name, cond, info) => { if (cond) { passed++; console.log('PASS - ' + name); } else { failed++; console.log('FAIL - ' + name + (info !== undefined ? '  ' + JSON.stringify(info).slice(0, 900) : '')); } };
const SIZES = [[320, 568], [375, 667], [390, 844], [1280, 900]];
// The two questions read (bank, seed, lesson): seed 2 of pre-K 4's things bank offers two groups of two rows each, its tallest screen.
const QUESTIONS = [['p3-quick-dots', 1, 'quick-look'], ['p4-quick-things', 2, 'quick-look-six']];
// A color's relative luminance and two colors' contrast, by WCAG 2's formula, from a computed rgb() string.
const lum = (rgb) => { const [r, g, b] = (rgb.match(/[\d.]+/g) || []).slice(0, 3).map((v) => { const c = Number(v) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const browser = await chromium.launch();
// A child's own view on one size, theme and motion, with the voice on or off.
// walk: the educator's walk-through of the early years instead of a child (the lessons' lines, as the fold check reads them, since Quick
// look to six stays locked for a new child until One, two, three is passed).
async function childPage(width, height, theme, motion = 'reduce', voice = true, walk = false) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: true, reducedMotion: motion });
  await ctx.addInitScript((t) => { try { localStorage.setItem('edusphere_v1_theme', t); } catch (e) { /* no storage */ } }, theme);
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(new URL('./page.html', import.meta.url).href);
  await page.addStyleTag({ content: 'body { margin: 0 !important; }' });   // the product's own margin, as the fold check reads it
  const screenIs = (n) => page.waitForFunction((x) => window.__eduTest && window.__eduTest.screen === x, n, { timeout: 30000 });
  const tapIf = async (name) => { const b = page.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await page.waitForTimeout(250); } };
  await screenIs('welcome');
  await page.getByRole('button', { name: 'Create account', exact: true }).first().click(); await screenIs('educator-setup');
  await page.fill('input[placeholder="PIN"]', '2468'); await page.fill('input[placeholder="PIN again"]', '2468'); await page.fill('input[placeholder="This device\'s name"]', 'Look'); await page.selectOption('select[aria-label="Your state"]', 'TX');
  await page.getByRole('button', { name: 'Create account', exact: true }).click(); await screenIs('educator-pick'); await page.waitForTimeout(500);
  for (const n of ['Skip tour', 'Later', 'Got it']) await tapIf(n);
  if (walk) { await page.getByLabel('Walk through early years').first().click({ force: true }); await screenIs('overview'); await page.waitForTimeout(400); return { ctx, page, errors, screenIs }; }
  await page.getByRole('button', { name: 'Add someone new' }).first().click(); await page.waitForTimeout(300);
  await page.fill('input[placeholder="School-issued ID"]', 'Q-1'); await page.getByRole('button', { name: /^Early years/ }).first().click(); await page.waitForTimeout(200);
  await page.getByRole('button', { name: 'Add', exact: true }).click(); await page.waitForTimeout(500); await tapIf('Later');
  await page.getByRole('button', { name: 'Home' }).first().click(); await page.waitForTimeout(500);
  await page.getByRole('button', { name: /Q-1$/ }).first().click(); await page.waitForTimeout(900); await tapIf('Later');
  await screenIs('overview');
  if (!voice) await page.evaluate(() => { Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: undefined }); });
  return { ctx, page, errors, screenIs };
}
// What the screen shows of the cover: its state, its eye, the group's box and visibility, and the boxes of everything around it.
const read = (page, scope = '[data-question-picture]') => page.evaluate((sc) => {
  const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((v) => Math.round(v * 2) / 2); };
  const g = document.querySelector(`${sc} [data-glance]`); const eye = g && g.querySelector('[data-glance-eye]'); const inner = g && g.firstElementChild;
  const chk = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Check answer');
  const cs = eye && getComputedStyle(eye);
  return { state: g && g.getAttribute('data-glance'), eye: eye ? eye.getAttribute('aria-label') : null, eyeText: eye ? eye.textContent.trim() : null, eyeBox: box(eye), glanceBox: box(g),
    hidden: !!inner && getComputedStyle(inner).visibility === 'hidden' && inner.getAttribute('aria-hidden') === 'true', shown: !!inner && getComputedStyle(inner).visibility === 'visible' && !inner.hasAttribute('aria-hidden'),
    card: box(document.querySelector('[data-question-card]')), check: box(chk), checkBottom: chk ? Math.round(chk.getBoundingClientRect().bottom + window.scrollY) : null, choices: [...document.querySelectorAll('[data-choice]')].map(box),
    ink: cs ? cs.color : null, fill: cs ? cs.backgroundColor : null, card2: !!document.querySelector('[data-grown-up-card]') }; }, scope);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const within = (a, b, d) => !!a && !!b && a.every((v, i) => Math.abs(v - b[i]) <= d);
// One question, start to finish: covered, the eye tapped, shown with nothing moved, covered again, answered right and open. Returns each
// rule's fault, if any, and the readings.
async function walk(p, gen, seed, mid, plant = null) {
  await p.page.evaluate(([g, s, m]) => window.__eduTest.showQuestion(g, s, m), [gen, seed, mid]); await p.screenIs('practice'); await p.page.waitForTimeout(300);
  await p.page.evaluate(() => window.scrollTo(0, 0));
  const planted = plant && plant.css ? await p.page.addStyleTag({ content: plant.css }) : null;
  if (plant && plant.clock) await p.page.evaluate(() => { window.__keptTimeout = window.setTimeout; window.setTimeout = () => 0; });
  const a = await read(p.page); const faults = [];
  if (!(a.state === 'covered' && a.eye === 'Look' && a.hidden)) faults.push('not covered at first');
  if (!within(a.eyeBox, a.glanceBox, 1)) faults.push('the eye is not the group\'s box');
  if (!(contrast(a.ink, a.fill) >= 4.5)) faults.push(`the eye's words ${contrast(a.ink, a.fill).toFixed(2)} to 1`);
  const t0 = Date.now(); await p.page.locator('[data-question-picture] [data-glance-eye]').first().click(); await p.page.waitForTimeout(120);
  const b = await read(p.page);
  if (!(b.state === 'shown' && b.shown)) faults.push('not shown after the tap');
  if (!(same(a.card, b.card) && same(a.check, b.check) && same(a.choices, b.choices) && same(a.glanceBox, b.glanceBox))) faults.push('the screen moved');
  const back = await p.page.waitForFunction(() => { const g = document.querySelector('[data-question-picture] [data-glance]'); return g && g.getAttribute('data-glance') === 'covered'; }, null, { timeout: 4500 }).then(() => true).catch(() => false);
  const ms = Date.now() - t0; const c = await read(p.page);
  if (!back || ms < 1500 || ms > 4000 || c.eye !== 'Look again' || !c.hidden) faults.push(`the cover back after ${ms} ms, saying ${c.eye}`);
  if (plant && plant.clock) await p.page.evaluate(() => { window.setTimeout = window.__keptTimeout; });
  const q = await p.page.evaluate(() => window.__eduTest.question); await p.page.locator('[data-choice]').nth(q.choices.indexOf(q.answer)).click({ force: true }); await p.page.waitForTimeout(120);
  // force: with motion on, Check answer pulses, and a pulsing button is never still enough for a plain click.
  const chk = p.page.getByRole('button', { name: 'Check answer', exact: true }); if (await chk.count()) await chk.first().click({ force: true }); await p.page.waitForTimeout(300);
  const d = await read(p.page); if (!(d.state === 'shown' && d.eye === null && d.shown)) faults.push('not open after a right answer');
  if (planted) await planted.evaluate((n) => n.remove());   // a plant's style goes with its question, so the next walk reads the app as built
  return { faults, a, b, c, d };
}
const results = []; let foldRead = 0; const foldOff = []; let cardSeen = 0; const errorsAll = [];
for (const [w, h] of SIZES) for (const theme of ['light', 'dark']) {
  const p = await childPage(w, h, theme);
  for (const [gen, seed, mid] of QUESTIONS) { const r = await walk(p, gen, seed, mid); results.push([`${gen} ${w}x${h} ${theme}`, r.faults]);
    if (w === 375 && h === 667) { foldRead += 1; if (!(r.a.checkBottom && r.a.checkBottom <= 667)) foldOff.push(`${gen} ${theme}: ${r.a.checkBottom}`); } }
  errorsAll.push(...p.errors); await p.ctx.close();
}
// Motion on, and no voice, at 375 by 667 in the light theme.
{ const p = await childPage(375, 667, 'light', 'no-preference'); for (const [gen, seed, mid] of QUESTIONS) results.push([`${gen} motion on`, (await walk(p, gen, seed, mid)).faults]); errorsAll.push(...p.errors); await p.ctx.close(); }
{ const p = await childPage(375, 667, 'dark', 'reduce', false); for (const [gen, seed, mid] of QUESTIONS) { const r = await walk(p, gen, seed, mid); results.push([`${gen} no voice`, r.faults]); if (r.a.card2 || r.b.card2) cardSeen += 1; } errorsAll.push(...p.errors); await p.ctx.close(); }
const bad = results.filter(([, f]) => f.length);
ok(`a quick look's cover works as a child meets it: down at first and the group hidden from a screen reader too, the cover the group's own box, the group shown by the eye with nothing on the screen moved, the cover back in 1.5 to 4 seconds saying Look again, the group open after a right answer, and the eye's words 4.5 to 1 (pass OE, engineer E2; ${results.length} questions: pre-K 3's dots and pre-K 4's things at 320 by 568, 375 by 667, 390 by 844 and 1280 by 900 in both themes with motion off, and with motion on and with no voice)`, bad.length === 0 && results.length === 20, bad);
ok(`with no voice, no grown-up's card shows for a quick look, and its cover works the same (pass OE, engineer E2; ${QUESTIONS.length} questions read)`, cardSeen === 0 && !bad.some(([k]) => /no voice/.test(k)), { cardSeen });
ok(`a quick look's Check answer ends above a 375 by 667 phone's fold in both themes, its tallest bank among them (pass OE, engineer E2; ${foldRead} screens)`, foldOff.length === 0 && foldRead === 4, foldOff);
// The lessons' cover lines (line 5 of each), in the educator's walk-through of the early years.
{ const p = await childPage(375, 667, 'light', 'reduce', true, true); const off = [];
  for (const m of ['quick-look', 'quick-look-six']) {
    await p.page.evaluate((id) => { window.scrollTo(0, 0); window.__eduTest.openModule(id); }, m); await p.screenIs('lesson');
    await p.page.waitForFunction((id) => window.__eduTest.moduleId === id, m, { timeout: 10000 }).catch(() => {}); await p.page.waitForTimeout(300);
    // Next until the fifth line is lit (the lit dot under the speaker names the line showing), each step read before the next tap.
    const lit = () => p.page.evaluate(() => [...document.querySelectorAll('[data-lesson-dots] > span')].findIndex((x) => x.hasAttribute('data-lit')));
    for (let i = 0; i < 10 && (await lit()) < 4; i++) { const before = await lit(); await p.page.locator('[data-lesson-next] button').first().click({ force: true });
      await p.page.waitForFunction((n) => [...document.querySelectorAll('[data-lesson-dots] > span')].findIndex((x) => x.hasAttribute('data-lit')) !== n, before, { timeout: 5000 }).catch(() => {}); await p.page.waitForTimeout(250); }
    const at = await lit(); const covers = await p.page.locator('[data-glance-eye]').count();
    if (at !== 4 || !covers) { off.push(`${m}: line ${at + 1} lit, ${covers} covers`); continue; }
    const a = await read(p.page, 'body'); if (!(a.state === 'covered' && a.hidden && a.eye === 'Look')) off.push(`${m}: not covered`);
    await p.page.locator('[data-glance-eye]').first().click(); await p.page.waitForTimeout(120); const b = await read(p.page, 'body'); if (!(b.state === 'shown' && b.shown)) off.push(`${m}: not shown`);
    const back = await p.page.waitForFunction(() => { const g = document.querySelector('[data-glance]'); return g && g.getAttribute('data-glance') === 'covered'; }, null, { timeout: 4500 }).then(() => true).catch(() => false); if (!back) off.push(`${m}: not back`);
  }
  errorsAll.push(...p.errors); await p.ctx.close();
  ok(`each lesson's line 5 shows the cover working: down at first, shown by the eye, and back (pass OE, engineer E2; quick-look and quick-look-six)`, off.length === 0, off); }
ok(`no page error on any quick look screen (pass OE, engineer E2)`, errorsAll.length === 0, errorsAll.slice(0, 3));
// 10. Every cover of a bank one size, read on the cover as each question opens (seeds 1 to 12, every count among them).
const BANKS10 = [['p3-quick-dots', 'quick-look'], ['p3-quick-mixed', 'quick-look'], ['p3-quick-things', 'quick-look'], ['p3-quick-shapes', 'quick-look'], ['p3-quick-yesno', 'quick-look'],
  ['p4-quick-dots', 'quick-look-six'], ['p4-quick-mixed', 'quick-look-six'], ['p4-quick-parts', 'quick-look-six'], ['p4-quick-things', 'quick-look-six'], ['p4-quick-yesno', 'quick-look-six']];
async function coverSizes(p, gen, mid, css = null) {
  const planted = css ? await p.page.addStyleTag({ content: css }) : null; const sizes = []; const counts = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    await p.page.evaluate(([g, s, m]) => window.__eduTest.showQuestion(g, s, m), [gen, seed, mid]); await p.screenIs('practice'); await p.page.waitForTimeout(120);
    const r = await p.page.evaluate(() => { const g = document.querySelector('[data-question-picture] [data-glance]'); const q = window.__eduTest.question; const v = q && q.visual && q.visual.show;
      const n = !v ? 0 : v.kind === 'pattern' ? v.items.length : (v.at || []).length; const b = g ? g.getBoundingClientRect() : null; return { state: g && g.getAttribute('data-glance'), w: b ? Math.round(b.width * 2) / 2 : 0, h: b ? Math.round(b.height * 2) / 2 : 0, n }; });
    if (r.state === 'covered') { sizes.push([r.w, r.h]); counts.add(r.n); } }
  if (planted) await planted.evaluate((x) => x.remove());
  const one = sizes.length > 0 && sizes.every(([w, h]) => Math.abs(w - sizes[0][0]) <= 0.5 && Math.abs(h - sizes[0][1]) <= 0.5);
  return { one, sizes: [...new Set(sizes.map((s) => s.join('x')))], counts: counts.size, read: sizes.length }; }
{ const p = await childPage(375, 667, 'light'); const off = []; let read = 0;
  for (const [gen, mid] of BANKS10) { const r = await coverSizes(p, gen, mid); read += r.read; if (!r.one || r.counts < 2) off.push(`${gen}: ${r.sizes.join(', ')} over ${r.counts} counts`); }
  const shapesPlant = !(await coverSizes(p, 'p3-quick-shapes', 'quick-look', '[data-question-picture] [data-glance] svg:has(> svg:nth-of-type(3)) { width: 300px !important; }')).one;
  errorsAll.push(...p.errors); await p.ctx.close();
  ok(`every cover of a quick-look bank measures the same whatever its count (pass OE's fix round, R1-L2 MF1; ${BANKS10.length} banks, ${read} covers read at 375 by 667); a three-shape row drawn wider, planted, caught (${shapesPlant})`, off.length === 0 && read >= 100 && shapesPlant, off); }
// 11. The cover keeps focus, pressed with the keyboard: Enter on the eye, the group shown in a polite live region, and the eye focused again
// when the cover comes back.
async function keyLook(p, plant = null) {
  await p.page.evaluate(() => window.__eduTest.showQuestion('p3-quick-dots', 5, 'quick-look')); await p.screenIs('practice'); await p.page.waitForTimeout(200);
  if (plant === 'focus') await p.page.evaluate(() => { HTMLElement.prototype.focus = function () {}; });
  await p.page.locator('[data-question-picture] [data-glance-eye]').first().focus(); await p.page.keyboard.press('Enter'); await p.page.waitForTimeout(150);
  if (plant === 'live') await p.page.evaluate(() => { const g = document.querySelector('[data-question-picture] [data-glance] > div:first-child'); if (g) g.removeAttribute('aria-live'); });
  const live = await p.page.evaluate(() => { const g = document.querySelector('[data-question-picture] [data-glance]'); const inner = g && g.firstElementChild; return !!g && g.getAttribute('data-glance') === 'shown' && !!inner && inner.getAttribute('aria-live') === 'polite'; });
  const back = await p.page.waitForFunction(() => { const g = document.querySelector('[data-question-picture] [data-glance]'); return g && g.getAttribute('data-glance') === 'covered'; }, null, { timeout: 4500 }).then(() => true).catch(() => false);
  await p.page.waitForTimeout(150);
  const focused = await p.page.evaluate(() => !!document.activeElement && document.activeElement.hasAttribute('data-glance-eye'));
  return { live, back, focused }; }
{ const p = await childPage(375, 667, 'light'); const now = await keyLook(p);
  const p2 = await childPage(375, 667, 'light'); const focusPlant = !(await keyLook(p2, 'focus')).focused; const livePlant = !(await keyLook(p2, 'live')).live;
  errorsAll.push(...p.errors, ...p2.errors); await p.ctx.close(); await p2.ctx.close();
  ok(`a quick look's cover keeps a keyboard's place: Enter on the eye shows the group in a polite live region, and the eye is focused again when the cover comes back (pass OE's fix round, R1-C 7: ${JSON.stringify(now)}); focus() made to do nothing and the live region taken off, planted, caught (${focusPlant}, ${livePlant})`,
    now.live && now.back && now.focused && focusPlant && livePlant, now); }
// 12. Each new drawing draws what its token says, read from what is drawn: a hand's raised fingers are its yellow finger strokes whose tips
// stand above the palm (and the thumb's stroke when it is up), a group of blocks its blocks, two parts their green and yellow dots, a
// placed group its dots and a group of things its things.
const DRAWN = () => { const out = [];
  for (const el of document.querySelectorAll('[data-choice] svg[data-fingers]')) { const raised = [...el.querySelectorAll('path')].filter((x) => (x.getAttribute('stroke') || '').toUpperCase() === '#FFD45C' && /^M[\d.]+ 62 L[\d.]+ (\d+(?:\.\d+)?)$/.test(x.getAttribute('d') || '') && Number(/ (\d+(?:\.\d+)?)$/.exec(x.getAttribute('d'))[1]) < 50).length
    + [...el.querySelectorAll('path')].filter((x) => (x.getAttribute('stroke') || '').toUpperCase() === '#FFD45C' && x.getAttribute('d') === 'M71 90 L87 69').length; out.push(['fingers', Number(el.getAttribute('data-fingers')), raised, el.closest('[data-choice]').getAttribute('data-choice')]); }
  for (const el of document.querySelectorAll('[data-choice] svg[data-things]')) out.push(['things', Number(el.getAttribute('data-things').split('-')[1]), el.querySelectorAll(':scope > svg').length, el.closest('[data-choice]').getAttribute('data-choice')]);
  for (const el of document.querySelectorAll('[data-choice] svg[data-parts]')) { const [a, b] = el.getAttribute('data-parts').split('-').map(Number); const g = el.querySelectorAll('circle[fill="url(#edu-part-green)"]').length; const y = el.querySelectorAll('circle[fill="url(#edu-part-yellow)"]').length;
    out.push(['parts', a * 100 + b, g * 100 + y, el.closest('[data-choice]').getAttribute('data-choice')]); }
  for (const el of document.querySelectorAll('[data-question-picture] svg[data-placed-dots]')) out.push(['placed dots', Number(el.getAttribute('data-placed-dots')), el.querySelectorAll('circle').length, 'picture']);
  for (const el of document.querySelectorAll('[data-question-picture] [data-placed-things]')) out.push(['things placed', Number(el.getAttribute('data-placed-things')), el.querySelectorAll(':scope > span').length, 'picture']);
  return out; };
const TOKEN_COUNT = (c) => { let m; if ((m = /^fingers:(\d+)$/.exec(c))) return Number(m[1]); if ((m = /^things:[a-z]+-(\d+)/.exec(c))) return Number(m[1]); if ((m = /^parts:(\d+)-(\d+)$/.exec(c))) return Number(m[1]) * 100 + Number(m[2]); return null; };
async function drawnOf(p, gen, seed, mid, open = false, plant = null) {
  await p.page.evaluate(([g, s, m]) => window.__eduTest.showQuestion(g, s, m), [gen, seed, mid]); await p.screenIs('practice'); await p.page.waitForTimeout(250);
  if (open) { await p.page.locator('[data-question-picture] [data-glance-eye]').first().click(); await p.page.waitForTimeout(150); }
  if (plant) await p.page.evaluate((sel) => { const x = document.querySelector(sel); if (x) x.remove(); }, plant);
  const q = await p.page.evaluate(() => window.__eduTest.question); const rows = await p.page.evaluate(DRAWN);
  const shown = q.visual && q.visual.kind === 'glance' ? (q.visual.show.at || []).length : null;
  const off = rows.filter(([kind, said, drawn, choice]) => said !== drawn || (choice !== 'picture' && TOKEN_COUNT(choice) !== null && TOKEN_COUNT(choice) !== said) || (choice === 'picture' && shown !== null && shown !== said));
  return { rows, off }; }
{ const p = await childPage(320, 568, 'light'); const KINDS = [['p3-show-hand', 3, 'show-how-many', false], ['p4-show-hand', 4, 'show-ten', false], ['p3-show-things', 0, 'show-how-many', false], ['p4-ways-which', 2, 'ways-to-make', false], ['p3-quick-dots', 1, 'quick-look', true], ['p4-quick-things', 2, 'quick-look-six', true]];
  const seen = new Set(); const offs = []; let rowsRead = 0;
  for (const [gen, seed0, mid, open] of KINDS) { let seed = seed0 || 1; let r = await drawnOf(p, gen, seed, mid, open);
    while (gen === 'p3-show-things' && !r.rows.some(([k]) => k === 'things') && seed < 20) { seed += 1; r = await drawnOf(p, gen, seed, mid, open); }
    r.rows.forEach(([k]) => seen.add(k)); rowsRead += r.rows.length; offs.push(...r.off.map((x) => `${gen} seed ${seed}: ${x.join(' ')}`)); }
  const PLANTS = [['p3-show-hand', 3, 'show-how-many', false, '[data-choice] svg[data-fingers] path[stroke="#FFD45C"][d$=" 17"], [data-choice] svg[data-fingers] path[stroke="#FFD45C"][d$=" 23"]'],
    ['p3-show-things', 1, 'show-how-many', false, '[data-choice] svg[data-things] > svg'], ['p4-ways-which', 2, 'ways-to-make', false, '[data-choice] svg[data-parts] circle'],
    ['p3-quick-dots', 1, 'quick-look', true, '[data-question-picture] svg[data-placed-dots] circle'], ['p4-quick-things', 2, 'quick-look-six', true, '[data-question-picture] [data-placed-things] > span']];
  const caught = []; for (const [gen, seed, mid, open, sel] of PLANTS) { let s = seed; let r = await drawnOf(p, gen, s, mid, open, sel); while (!r.rows.length && s < 20) { s += 1; r = await drawnOf(p, gen, s, mid, open, sel); } caught.push(r.off.length > 0); }
  errorsAll.push(...p.errors); await p.ctx.close();
  ok(`each new drawing draws what its token says, read from what is drawn at 320 by 568 (pass OE's fix round, R1-C 5): ${rowsRead} drawings read, kinds ${[...seen].join(', ')} (${offs.length} off); one mark taken out of a hand, a group of blocks, two parts, a placed group and a group of things, planted, caught (${caught.filter(Boolean).length} of ${caught.length})`,
    offs.length === 0 && seen.size === 5 && caught.every(Boolean), offs.slice(0, 4)); }
// 13. Ways to make a number's line on fingers, both halves drawn, the hands above the dots, in the educator's walk-through: at 320 by 568
// the hands at least 150 pixels wide inside the screen, and at 375 by 667 its Next above the fold in both themes.
async function fingerLine(w, h, theme) {
  const p = await childPage(w, h, theme, 'reduce', true, true);
  await p.page.evaluate(() => { window.scrollTo(0, 0); window.__eduTest.openModule('ways-to-make'); }); await p.screenIs('lesson');
  await p.page.waitForFunction(() => window.__eduTest.moduleId === 'ways-to-make', null, { timeout: 10000 }).catch(() => {}); await p.page.waitForTimeout(300);
  const lit = () => p.page.evaluate(() => [...document.querySelectorAll('[data-lesson-dots] > span')].findIndex((x) => x.hasAttribute('data-lit')));
  const want = 5;   // the sixth line, since the fix round's line for four and five came second
  for (let i = 0; i < 12 && (await lit()) < want; i++) { const before = await lit(); await p.page.locator('[data-lesson-next] button').first().click({ force: true });
    await p.page.waitForFunction((n) => [...document.querySelectorAll('[data-lesson-dots] > span')].findIndex((x) => x.hasAttribute('data-lit')) !== n, before, { timeout: 5000 }).catch(() => {}); await p.page.waitForTimeout(250); }
  await p.page.evaluate(() => window.scrollTo(0, 0)); await p.page.waitForTimeout(150);
  const r = await p.page.evaluate(() => { const box = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top + window.scrollY, b: b.bottom + window.scrollY, w: b.width, h: b.height }; };
    const next = document.querySelector('[data-lesson-next] button'); return { fingers: box(document.querySelector('svg[data-fingers="7"]')), parts: box(document.querySelector('svg[data-parts="5-2"]')), next: box(next), vw: window.innerWidth }; });
  const at = await lit(); p.errors.length && errorsAll.push(...p.errors); await p.ctx.close(); return { ...r, at }; }
{ const off = []; const small = await fingerLine(320, 568, 'light'); const inside = (x) => !!x && x.w > 20 && x.h > 20 && x.l >= 0 && x.r <= small.vw;
  if (small.at !== 5) off.push(`line ${small.at + 1} lit`); if (!inside(small.fingers) || small.fingers.w < 150) off.push(`the hands ${JSON.stringify(small.fingers)}`); if (!inside(small.parts)) off.push(`the parts ${JSON.stringify(small.parts)}`);
  if (small.fingers && small.parts && !(small.fingers.b <= small.parts.t + 0.5)) off.push('the hands are not above the dots');
  const nexts = []; for (const theme of ['light', 'dark']) { const r = await fingerLine(375, 667, theme); nexts.push(r.next ? Math.round(r.next.b) : null); if (!r.next || r.next.b > 667) off.push(`${theme}: Next ends at ${r.next && Math.round(r.next.b)}`); }
  ok(`Ways to make a number's line on fingers draws both halves, two hands holding up seven above five green and two yellow dots, the hands ${small.fingers ? Math.round(small.fingers.w) : 0} pixels wide inside a 320 by 568 screen, and its Next ends at ${nexts.join(' and ')} on a 375 by 667 phone, light and dark (pass OE's fix round, R1-L2 MF6, R1-L S7, R1-V M2)`, off.length === 0, off); }
ok(`no page error on the fix round's screens (pass OE's fix round)`, errorsAll.length === 0, errorsAll.slice(0, 3));
// The plants, each in a real question at 375 by 667, each caught by its own rule.
{ const p = await childPage(375, 667, 'light');
  const through = (await walk(p, 'p3-quick-dots', 1, 'quick-look', { css: '[data-glance] > div:first-child { visibility: visible !important; }' })).faults.includes('not covered at first');
  const collapsed = (await walk(p, 'p3-quick-dots', 2, 'quick-look', { css: '[data-glance="covered"] > div:first-child { display: none !important; } [data-glance="covered"] { min-height: 0 !important; }' })).faults.some((f) => /moved|box/.test(f));
  const stopped = (await walk(p, 'p3-quick-dots', 3, 'quick-look', { clock: true })).faults.some((f) => /cover back/.test(f));
  const faint = (await walk(p, 'p3-quick-dots', 4, 'quick-look', { css: '[data-glance-eye] { color: #4A7A6B !important; }' })).faults.some((f) => /words/.test(f));
  await p.ctx.close();
  ok(`each plant caught: the group let show through the cover (${through}), the group collapsed while covered (${collapsed}), the cover's clock stopped (${stopped}) and the eye's words made faint (${faint}) (pass OE, engineer E2)`, through && collapsed && stopped && faint); }
await browser.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
