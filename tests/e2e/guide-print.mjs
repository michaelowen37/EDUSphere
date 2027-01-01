// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// The guide of things to do together, on paper (pass QY, EARMARKS L61). In plain terms: an educator opens a student's report and taps Print
// the Guide, or taps Guide on a course's row, reads how many pages it will take and prints it. This walk makes four students, one with
// five lessons passed, one with ten, one with thirty and one with none, prints each guide as a letter-size PDF, and reads the sheets:
// how many there are, that every lesson the guide lists stands whole on one of them, that the report, the buttons and anything a page
// should not print are on none, and that whose guide it is stands on every one. Then the courses, in Texas and outside it, with the
// longest standards; the box on a small phone; a print left open past the educator's quiet minute; the device's back button; the report
// printing as before afterward; and that nothing is saved. Each read is proven on a fault put into the page.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const L = await import('../../src/logic.mjs'); const { CURRICULUM, frameworkForState } = await import('../../src/curriculum.mjs');
const began = Date.now(); const OUT = 'tests/e2e/out'; mkdirSync(OUT, { recursive: true });
let passed = 0, failed = 0; const ok = (name, cond, info) => { if (cond) { passed++; console.log('PASS - ' + name); } else { failed++; console.log('FAIL - ' + name + (info !== undefined ? '  ' + JSON.stringify(info).slice(0, 900) : '')); } };
const pageUrl = new URL('./page.html', import.meta.url).href; const flat = (t) => String(t).replace(/[\u2010\u2011]/g, '-').replace(/\s+/g, '');
const plans = CURRICULUM; const QUIET = 60 * 1000;   // the educator's quiet minute (EDUCATOR_IDLE_MS in src/ui.jsx)

// The students. Each passed lesson is a real round, its day counted back from today, so the guide is worked out as for any student.
const DAY = 24 * 60 * 60 * 1000; const at = (days, k = 0) => new Date(Date.now() - days * DAY - k * 60 * 1000).toISOString();
const round = (id, when) => L.makeAttemptEvent({ moduleId: id, seed: 1 }, Array.from({ length: L.moduleRules(id).questions || 5 }, () => ({ correct: true, ms: 3000 })), null, when, when);
const courseLessons = (id) => { const g = L.guideForCourse(id, { plans, fw: 'TEKS' }); return g.lessons.map((x) => x.id); };
const FIVE = ['care-for-a-living-thing', 'push-and-pull', 'try-it-and-see', 'now-next-later', 'count-to-ten'].filter((id) => L.getModule(id));
const PK3_MATH_ON = ['very-first-steps-pk3', 'counting-pk3', 'feelings-pk3', 'science-pk3', 'my-world-pk3', 'arts-pk3'];   // Very First Steps as it stood until pass RC cut it in six
const early = PK3_MATH_ON.flatMap(courseLessons); const longest = [...courseLessons('adding-1'), ...courseLessons('shapes-1'), ...courseLessons('numbers-1')];
const made = {   // by the student's id, with the label the school gave
  'Student 14': { courses: PK3_MATH_ON, ids: [...FIVE, ...early.filter((id) => !FIVE.includes(id))].slice(0, 5) },
  'Student 10': { courses: ['adding-1', 'shapes-1', 'numbers-1'], ids: longest.slice(0, 10) },
  'Student 30': { courses: [...PK3_MATH_ON, 'first-steps-pk'], ids: early.slice(0, 30) },
  'Student 6': { courses: ['health-1', 'first-sounds-pk'], ids: [] },
  'Student 0': { courses: ['numbers-1'], ids: [] },
  'Student 5': { courses: ['fractions-4', 'history-4', 'science-5'].filter((id) => L.getCourse(id)), ids: [] },
};
let roster = L.emptyRoster(); const records = {};
for (const [name, m] of Object.entries(made)) {
  roster = L.addStudent(roster, name, at(30), { level: 'early' }).roster; const id = L.normalizeStudentId(name);
  records[id] = { version: 1, name: id, createdAt: at(30), events: [L.makeCoursesEnabledEvent(m.courses, at(30)), ...m.ids.map((x, i) => round(x, at(1 + Math.floor(i / 3), i))).reverse()] };
}
const guideOf = (id, fw) => L.guideForStudent(records[id].events, { plans, fw });

// The page, with an educator signed in to a school in the state given, and the made students on the device. A print is only counted: what
// the printer would get is taken with page.pdf, which draws the page as it stands, as the browser's own print does.
const browser = await chromium.launch();
async function open(state, { width = 1280, height = 900, theme = 'light' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 600, reducedMotion: 'reduce' });
  await context.addInitScript(([t, kept]) => { try { localStorage.setItem('edusphere_v1_theme', t); for (const [k, v] of Object.entries(kept)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v); } catch (e) { /* storage may be off */ }
    window.__prints = 0; window.print = () => { window.__prints += 1; window.dispatchEvent(new Event('beforeprint')); }; },
  [theme, { 'fake:edusphere_v1_roster': JSON.stringify(roster), ...Object.fromEntries(Object.entries(records).map(([id, r]) => [`fake:edusphere_v1_learner_${id}`, JSON.stringify(r)])) }]);
  const page = await context.newPage(); page.setDefaultTimeout(15000); await page.goto(pageUrl);
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
  await page.getByRole('button', { name: 'Educator Login' }).click();
  await page.fill('input[placeholder="PIN"]', '2468'); await page.fill('input[placeholder="PIN again"]', '2468');
  await page.fill('input[placeholder="This device\'s name"]', 'Guide'); await page.selectOption('select[aria-label="Your state"]', state);
  await page.getByRole('button', { name: 'Create account', exact: true }).click();
  await page.waitForFunction(() => window.__eduTest.screen === 'educator-pick'); await page.waitForTimeout(700);
  for (const name of ['Skip tour', 'Later', 'Got it', 'Close']) { const b = page.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await page.waitForTimeout(150); } }
  return page;
}
const screenIs = (page, name) => page.waitForFunction((n) => window.__eduTest && window.__eduTest.screen === n, name);
async function report(page, label) {
  if ((await page.evaluate(() => window.__eduTest.screen)) !== 'educator-pick') { await page.getByRole('button', { name: 'Back to Classroom' }).first().click(); await screenIs(page, 'educator-pick'); }
  await page.evaluate((name) => { for (const b of document.querySelectorAll('button')) { if (b.textContent !== 'Open report') continue; let card = b; while (card && !/Student \d/.test(card.textContent)) card = card.parentElement; if (card && card.textContent.match(/Student \d+/)[0] === name) { b.click(); return; } } }, label); await screenIs(page, 'educator-report'); await page.waitForTimeout(300);
}
// The sheets of a letter-size print, each as its words with every space out, since a PDF breaks its lines where the paper does.
let shots = 0; async function sheets(page, keep = null) {
  const file = `${OUT}/guide-${keep || shots++ % 3}.pdf`; await page.pdf({ path: file, preferCSSPageSize: true, format: 'Letter', printBackground: true });
  const raw = execSync(`pdftotext -layout ${file} -`, { maxBuffer: 1 << 26 }).toString().split('\f'); raw.pop(); return raw.map(flat);
}

const ask = async (page) => { await page.getByRole('button', { name: 'Print the Guide' }).click(); await page.waitForTimeout(150); };
const done = async (page) => { await page.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await page.mouse.click(3, 420); await page.waitForTimeout(150); };
// A guide on its sheets, read against the guide the logic gives: each lesson's title, its words, its standard and its closing sentence on
// one sheet and no other; whose guide it is on every sheet; and nothing of the report, no button, no made-up word, no file or code of ours.
const NOT_PRINTED = /printthisreport|printtheguide(?!forthecourse)|assignednow|backtoclassroom|loggingout|earmarks|undefined|\[object|null\b|\.mjs/i;
function readGuide(sh, guide, whose) {
  const parts = guide.lessons.map((x, i) => [`${i + 1}. ${x.title}`, x.words, x.asks && x.asks.quoted, x.close].filter(Boolean).map(flat));
  const split = guide.lessons.filter((x, i) => sh.filter((t) => parts[i].every((w) => t.includes(w))).length !== 1).map((x) => x.id);
  return { sheets: sh.length, split, unnamed: sh.filter((t) => !t.includes(flat(whose))).length, stray: sh.map((t) => (t.match(NOT_PRINTED) || [''])[0]).filter(Boolean), notice: sh.filter((t) => t.includes(flat('Copyright (c) 2026 iECHO, LLC. All rights reserved.'))).length, per: sh.map((t) => parts.filter((p) => t.includes(p[0])).length) };
}
const whole = (r) => r.split.length === 0 && r.unnamed === 0 && r.stray.length === 0 && r.notice === 1;
const near = (a, b) => Math.abs(a - b) <= Math.max(1, Math.round(b * 0.1));   // about: one page, or one in ten of a long guide

// 1. A child's guide in Texas, five, ten and thirty passed: one sheet, two and two.
const tx = await open('TX'); const kept = {};
for (const [label, most, count] of [['Student 14', 1, 5], ['Student 10', 2, 10], ['Student 30', 2, 10]]) {
  await report(tx, label); const before = await tx.evaluate(() => JSON.stringify(Object.entries(localStorage).sort())); const was = await tx.evaluate(() => window.__prints);
  const guide = guideOf(L.normalizeStudentId(label), 'TEKS'); await ask(tx); const now = await tx.evaluate(() => window.__prints); const sh = await sheets(tx); const r = readGuide(sh, guide, label); kept[label] = { guide, sh };
  const after = await tx.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
  ok(`${label}'s guide opens one print, ${count} lessons on ${most === 1 ? 'one sheet' : 'two sheets, five on the first'}, each whole on one sheet, whose guide it is on every sheet, and saves nothing`,
    now === was + 1 && guide.lessons.length === count && r.sheets === most && r.per[0] === 5 && whole(r) && before === after && L.guidePages(guide) === most, { r, prints: now - was, said: L.guidePages(guide), saved: before !== after });
  if (label === 'Student 14') {
    // The faults the read must see: a lesson allowed to break across sheets, on a guide pushed down the page; the line at the top gone; the report left on the page.
    // How far down is found, not fixed: the first push of four that puts a sheet's end inside a lesson, since a changed word can move a gap there.
    await tx.addStyleTag({ content: ' ' }).then((h) => h.evaluate((x) => { x.id = 'plant'; })); let push = ''; let p1 = null;
    for (const inches of [5.1, 5.3, 5.5, 5.7]) { push = `.edu-guide h1 { padding-top: ${inches}in; }`; await tx.evaluate((t) => { document.getElementById('plant').textContent = `@media print { .edu-guide-lesson { break-inside: auto !important; } ${t} }`; }, push); p1 = readGuide(await sheets(tx), guide, label); if (p1.split.length) break; }
    await tx.evaluate((t) => { document.getElementById('plant').textContent = `@media print { ${t} }`; }, push); const p2 = readGuide(await sheets(tx), guide, label);
    await tx.evaluate((t) => { document.getElementById('plant').textContent = `@media print { ${t} .edu-guide-head { display: none !important; } }`; }, push); const p3 = readGuide(await sheets(tx), guide, label);
    await tx.evaluate(() => { document.getElementById('plant').remove(); document.body.classList.remove('edu-guide-mode'); }); const p4 = readGuide(await sheets(tx), guide, label);
    ok('a lesson let break across two sheets is caught, the same page with lessons kept whole passes, and the line at the top taken off and the report left beside the guide are caught', p1.split.length >= 1 && whole(p2) && p2.sheets === 2 && p3.unnamed >= 1 && p4.stray.length >= 1, { p1, p2, p3, p4 });
  }
  await done(tx);
}
ok('thirty passed prints the ten newest and says how many more there are; five and ten say nothing', kept['Student 30'].sh.join('').includes(flat('20 more new lessons passed in these two weeks have a part to do together.')) && !/more ?(?:new ?)?lessons? ?passed/.test(kept['Student 14'].sh.join('') + kept['Student 10'].sh.join('')) && !kept['Student 10'].guide.moreWords, kept['Student 30'].guide.moreWords);

// 2. After the guide, the page is as it was: the next tap takes the guide off, and the report prints as the report.
{ await report(tx, 'Student 14'); await tx.evaluate(() => { window.__open = [...document.querySelectorAll('.edu-collapsible')].filter((x) => x.style.display !== 'none').length; }); await ask(tx); const during = await tx.evaluate(() => [!!document.querySelector('[data-guide]'), document.body.classList.contains('edu-guide-mode')]); await tx.mouse.click(3, 420); await tx.waitForTimeout(150);
  // This print never said it closed (no afterprint, as on some phones), so the tap must also shut the course folds the print opened.
  const after = await tx.evaluate(() => [!!document.querySelector('[data-guide]'), document.body.classList.contains('edu-guide-mode'), [...document.querySelectorAll('.edu-collapsible')].filter((x) => x.style.display !== 'none').length > window.__open]);
  await tx.getByRole('button', { name: 'Print this report' }).click(); await tx.waitForTimeout(400); const rep = (await sheets(tx)).join(''); await done(tx);
  ok('the next tap takes the guide off the page and shuts the folds its print opened, and Print this report prints the report with no guide in it', during.every(Boolean) && !after.some(Boolean) && rep.includes('Reportgenerated') && !rep.includes(flat(L.GUIDE_WORDS.intro)) && !rep.includes(flat(L.GUIDE_WORDS.button)), { during, after }); }

// 3. A print left open past the educator's quiet minute signs nobody out, and with no print open the same quiet does.
{ await ask(tx); const jump = (ms) => tx.evaluate((m) => { const real = window.__realNow || (window.__realNow = Date.now.bind(Date)); Date.now = () => real() + m; }, ms);
  await jump(QUIET + 5000); await tx.waitForTimeout(1600); const open1 = await tx.evaluate(() => window.__eduTest.screen); await done(tx); await jump(2 * QUIET + 15000); await tx.waitForTimeout(1600); const open2 = await tx.evaluate(() => window.__eduTest.screen);
  ok('an educator is not signed out while the guide\'s print is open, and is after the same quiet with none open', open1 === 'educator-report' && open2 === 'educator-pin', { open1, open2 }); await tx.evaluate(() => { Date.now = window.__realNow; });
  await tx.fill('input[placeholder="PIN"]', '2468'); await screenIs(tx, 'educator-report'); await tx.waitForTimeout(200); }

// 4. A child with nothing passed gets a kind line on the screen and no sheet; a child whose courses have no guide has no button.
{ await report(tx, 'Student 0'); const was = await tx.evaluate(() => window.__prints); await ask(tx); const box = await tx.locator('[data-guide-box]').innerText(); const buttons = await tx.locator('[data-guide-box] button').allInnerTexts(); const now = await tx.evaluate(() => window.__prints);
  await tx.keyboard.press('Escape'); await tx.waitForTimeout(150); const gone = (await tx.locator('[data-guide-box]').count()) === 0;
  await report(tx, 'Student 5'); const none = (await tx.getByRole('button', { name: 'Print the Guide' }).count()) + (await tx.locator('[data-guide-link]').count());
  ok('a child with nothing passed gets a kind line and a Close button, no print opens, and Escape closes it; a child in later grades has no guide button and no Guide link', flat(box).includes(flat(L.GUIDE_WORDS.nothingPassed)) && buttons.join() === 'Close' && now === was && gone && none === 0, { box, buttons, none }); }

// 5. A course's guide, by its row: the box says about how many pages before anything prints, and the sheets that come out are that many.
// Texas first, then a school outside it, whose grade 1 math standards are the longest.
const COURSES_READ = { 'Student 14': ['very-first-steps-pk3'], 'Student 10': ['numbers-1', 'shapes-1', 'adding-1'], 'Student 6': ['health-1', 'first-sounds-pk'] };
async function courses(page, state) { const fw = frameworkForState(state); const rows = [];
  for (const [label, ids] of Object.entries(COURSES_READ)) { await report(page, label);
    for (const id of ids) { const guide = L.guideForCourse(id, { plans, fw }); const was = await page.evaluate(() => window.__prints);
      await page.locator(`[data-guide-link="${id}"]`).first().click(); await page.waitForTimeout(100); const box = flat(await page.locator('[data-guide-box]').innerText()); const early = (await page.evaluate(() => window.__prints)) - was;
      const said = L.courseGuideWords(guide).every((w) => box.includes(flat(w))); await page.locator('[data-guide-box]').getByRole('button', { name: 'Print the Guide' }).click(); await page.waitForTimeout(150);
      const boxLeft = await page.locator('[data-guide-box]').count(); const sh = await sheets(page, `${state}-${id}`); const r = readGuide(sh, guide, guide.label); const all = sh.join('');
      const back = guide.classRows.every((g) => g.rows.every((x) => all.includes(flat(x.quoted)))) && guide.cards.every((c) => all.includes(flat(c.title))) && all.includes(flat(L.GUIDE_WORDS.classTitle)) === (guide.classRows.length > 0) && all.includes(flat(L.GUIDE_WORDS.cardsTitle)) === (guide.cards.length > 0);
      rows.push({ id, sheets: r.sheets, said: L.guidePages(guide), ok: said && early === 0 && boxLeft === 0 && whole(r) && back && near(L.guidePages(guide), r.sheets), split: r.split, stray: r.stray, unnamed: r.unnamed, notice: r.notice, back }); await done(page); } }
  ok(`${state}: each course's Guide says its pages before it prints and prints about that many, every lesson whole, with what a class does and the lessons to sit beside at its back (${rows.map((r) => `${r.id} ${r.sheets}`).join(', ')})`, rows.every((r) => r.ok), rows.filter((r) => !r.ok)); return rows; }
const txRows = await courses(tx, 'TX');
ok('the count of pages is caught when it is far off', txRows.every((r) => !near(r.said + Math.max(2, Math.round(r.sheets * 0.25)), r.sheets)));

// 6. The device's back button, with the box open and with the guide asked for, goes up to the classroom and leaves neither behind.
{ await report(tx, 'Student 14'); const seen = [];
  for (const which of ['box', 'print']) { if (which === 'box') { await tx.locator('[data-guide-link]').first().click(); await tx.waitForTimeout(100); } else await ask(tx);
    await tx.evaluate(() => window.history.back()); await screenIs(tx, 'educator-pick').catch(() => {}); await tx.waitForTimeout(200); await report(tx, 'Student 14');
    seen.push(await tx.evaluate(() => [window.__eduTest.screen, document.querySelectorAll('[data-guide-box], [data-guide]').length, document.body.classList.contains('edu-guide-mode')].join())); }
  ok('the device\'s back button from the box and from the guide goes to the classroom, and the report opens again with neither', seen.every((x) => x === 'educator-report,0,false'), seen); }
await tx.context().close();

// 7. Outside Texas, in the dark theme: the longest standards, and every word dark ink on white paper with no gradient or fill behind it.
{ const ca = await open('CA', { theme: 'dark' }); await courses(ca, 'CA'); await report(ca, 'Student 10'); await ask(ca); await ca.emulateMedia({ media: 'print' });
  const ink = await ca.evaluate(() => [...document.querySelectorAll('.edu-guide *')].filter((x) => x.textContent.trim()).map((x) => { const s = getComputedStyle(x); return `${s.color} ${s.backgroundColor} ${s.backgroundImage}`; }).filter((x, i, a) => a.indexOf(x) === i)); await ca.emulateMedia({ media: null });
  const r = readGuide(await sheets(ca), guideOf('student_10', 'CCSS'), 'Student 10');
  ok('in the dark theme the guide prints as dark ink on white paper, and the ten longest grade 1 lessons outside Texas stay whole on three sheets or fewer', ink.join() === 'rgb(36, 41, 31) rgba(0, 0, 0, 0) none' && whole(r) && r.sheets <= 3, { ink, r }); await ca.context().close(); }

// 8. On a small phone, in both themes: the box is whole on the screen, its buttons and the Guide link are easy to tap, and nothing runs off the side.
for (const theme of ['light', 'dark']) { const ph = await open('TX', { width: 320, height: 568, theme }); await report(ph, 'Student 14');
  const link = ph.locator('[data-guide-link="very-first-steps-pk3"]').first(); await link.scrollIntoViewIfNeeded(); const lb = await link.boundingBox(); await link.click(); await ph.waitForTimeout(350);
  const box = await ph.evaluate(() => { const b = document.querySelector('[data-guide-box]').getBoundingClientRect(); return { inside: b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight, small: [...document.querySelectorAll('[data-guide-box] button')].filter((x) => x.getBoundingClientRect().height < 44).length, wide: document.documentElement.scrollWidth > innerWidth + 1, focus: !!document.activeElement.closest('[data-guide-box]') }; });
  await ph.locator('[data-guide-box]').getByRole('button', { name: 'Close' }).click(); await ph.waitForTimeout(150); const back = await ph.evaluate(() => (document.activeElement || {}).dataset && document.activeElement.dataset.guideLink);
  ok(`${theme} theme, 320 by 568: the box is whole on the screen with its buttons 44 pixels tall and the focus in it, Close gives the focus back to the Guide link, 44 pixels tall itself, and nothing runs off the side`, box.inside && box.small === 0 && !box.wide && box.focus && back === 'very-first-steps-pk3' && lb.height >= 44 && lb.width >= 44, { box, lb, back }); await ph.context().close(); }
await browser.close();
console.log(`(${Math.round((Date.now() - began) / 1000)} seconds)`);
console.log(`${passed} passed, ${failed} failed`); process.exitCode = failed ? 1 : 0;
