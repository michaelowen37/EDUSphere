// The scroll cue on a phone (2026-10-04, pass KA, Mikey's phone screenshots). In plain terms: in a pre-reader's lesson on a
// phone, the row with Next and the star can sit below the screen, where a child who cannot read does not know to look. This
// opens the pre-K lesson First marks on a 360 by 440 touch screen, a small phone with its browser bars and keyboard tray showing (360 by 480 until pass MZ, when the
// speaker moved into the Back/Next row and the row came on screen there; not isMobile: the test page has no viewport tag, so a
// mobile emulation would lay it out 980 pixels wide) through the educator's walk-through and checks that three
// pulsing arrows show at the bottom while the row is out of sight, that a tap brings the row on screen, and that the arrows
// then go away; then that they come back when the next line starts at the top.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
let passed = 0, failed = 0; const ok = (name, cond, info) => { if (cond) { passed++; console.log('PASS - ' + name); } else { failed++; console.log('FAIL - ' + name + (info ? '  ' + JSON.stringify(info) : '')); } };
const pageUrl = new URL('./page.html', import.meta.url).href;
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 360, height: 440 }, hasTouch: true });
const page = await context.newPage();
await page.goto(pageUrl);
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
// An educator account, then the walk-through of the early years, which opens a pre-reader's overview with nothing saved.
await page.getByRole('button', { name: 'Educator Login' }).click(); await page.waitForTimeout(300);
await page.fill('input[placeholder="PIN"]', '2468'); await page.fill('input[placeholder="PIN again"]', '2468');
await page.fill('input[placeholder="This device\'s name"]', 'Cue'); await page.selectOption('select[aria-label="Your state"]', 'TX');
await page.getByRole('button', { name: 'Create account', exact: true }).click();
await page.waitForFunction(() => window.__eduTest.screen === 'educator-pick'); await page.waitForTimeout(700);
for (const name of ['Skip tour', 'Later', 'Got it', 'Close']) { const b = page.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await page.waitForTimeout(200); } }
await page.getByRole('button', { name: 'Walk through early years' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest.screen === 'overview'); await page.waitForTimeout(500);
await page.evaluate(() => window.__eduTest.openModule('first-marks'));
await page.waitForFunction(() => window.__eduTest.screen === 'lesson'); await page.waitForTimeout(1500);
const look = () => page.evaluate(() => {
  const nav = document.querySelector('[data-lesson-nav]'); const cue = document.querySelector('[data-scroll-cue]');
  const r = nav ? nav.getBoundingClientRect() : null;
  const nx = document.querySelector('[data-lesson-next]'); const nr = nx ? nx.getBoundingClientRect() : null;
  const badge = [...document.querySelectorAll('[role="status"]')].find((x) => /Walkthrough Mode/.test(x.textContent));
  return { nextBottom: nr ? Math.round(nr.bottom) : null, nextH: nr ? Math.round(nr.height) : null, navTop: r ? Math.round(r.top) : null, navBottom: r ? Math.round(r.bottom) : null, H: window.innerHeight, cue: !!cue, arrows: cue ? cue.querySelectorAll('.edu-chevron').length : 0, cueBottom: cue ? Math.round(cue.getBoundingClientRect().bottom) : null, cueLeft: cue ? Math.round(cue.getBoundingClientRect().left) : null, W: window.innerWidth, badgeTop: badge ? Math.round(badge.getBoundingClientRect().top) : null, badgeBottom: badge ? Math.round(badge.getBoundingClientRect().bottom) : null };
});
let m = await look();
ok('on a phone the lesson opens with more than a third of its Next below the screen (the case Mikey photographed)', m.nextBottom !== null && m.nextBottom - m.H > m.nextH / 3, m);
ok('the scroll cue shows at the bottom of the screen with three arrows', m.cue && m.arrows === 3 && m.cueBottom <= m.H, m);
ok('the cue sits in the bottom right corner, clear of the speaker button in the middle', m.cue && m.cueLeft > m.W / 2, m);
await page.locator('[data-scroll-cue]').click({ force: true }); await page.waitForTimeout(1200);
m = await look();
ok('a tap on the cue brings the Next row on screen, clear of the Walkthrough Mode tab hanging from the top of the frame (pass MR)', m.navTop !== null && m.navBottom <= m.H + 1 && m.navTop >= 0 && m.badgeTop !== null && m.badgeTop <= 1 && m.navTop >= m.badgeBottom, m);
ok('the cue goes away once the Next row shows', !m.cue, m);
await page.getByRole('button', { name: 'Next', exact: true }).first().click({ force: true }); await page.waitForTimeout(1500);
m = await look();
ok('on the next line the cue comes back whenever a third of Next is out of sight again', m.nextBottom - m.H > m.nextH / 3 ? m.cue : !m.cue, m);
// The arrow beside each start dot sits on its stroke (pass KB, Mikey's phone screenshot: a stray mark beside the circle). In
// First marks, Tracing shapes and Tracing numbers, every line's drawing is checked: the arrow's tip must lie inside the gray
// guide stroke, which SVG can test directly (isPointInStroke uses the guide's own width).
const arrowsOnLine = () => page.evaluate(() => [...document.querySelectorAll('svg[role="img"]')].filter((s) => /drawing itself$/.test(s.getAttribute('aria-label') || '')).map((s) => {
  const guide = s.querySelector('path[stroke-width="9"]'); const arrow = s.querySelector('[data-trace-arrow]');
  if (!guide || !arrow) return null;
  // The tip must sit on the stroke's middle (within 1.5 units) and the whole arrowhead inside the ink's width (6), so nothing
  // pokes out once the ink covers it (pass KB: a chevron wider than the ink left two bumps on the circle in Mikey's screenshot).
  const inside = (pt, w) => { guide.setAttribute('stroke-width', String(w)); const r = guide.isPointInStroke(new DOMPoint(pt.x, pt.y)); guide.setAttribute('stroke-width', '9'); return r; };
  const [w1, tip, w2] = [0, 1, 2].map((k) => arrow.points.getItem(k));
  return { label: s.getAttribute('aria-label'), curved: / C /.test(guide.getAttribute('d')), on: inside(tip, 3) && inside(w1, 6) && inside(w2, 6) };
}).filter(Boolean));
const seen = []; let curved = 0;
for (const id of ['first-marks', 'tracing-shapes', 'tracing-numbers']) {
  await page.evaluate((m) => window.__eduTest.openModule(m), id); await page.waitForFunction(() => window.__eduTest.screen === 'lesson'); await page.waitForTimeout(900);
  for (let step = 0; step < 14; step++) {
    for (const r of await arrowsOnLine()) { seen.push({ id, ...r }); if (r.curved) curved++; }
    const next = page.getByRole('button', { name: 'Next', exact: true }); if (!(await next.count())) break;
    await next.first().click({ force: true }); await page.waitForTimeout(700);
  }
}
const off = seen.filter((r) => !r.on);
console.log(`checked ${seen.length} start arrows, ${curved} of them on curves`);
ok('every start arrow in the tracing lessons sits on its stroke, curves included', seen.length >= 12 && curved >= 4 && off.length === 0, { checked: seen.length, curved, off });
// The size trap on a 360-pixel phone (pass MG, Mikey's screenshot of More and Fewer: "Can we make the big circles even larger for
// more contrast and impact?"): the line with three big circles over five little ones, read on the page as drawn. Each big
// circle is at least two and a half times as wide as a little one, the two rows stacked, and the big row no longer than the
// little row, so size alone looks like more; before pass MF's fix the two groups sat side by side at 13 and 11 pixels.
{ await page.evaluate(() => window.__eduTest.openModule('more-or-fewer')); await page.waitForFunction(() => window.__eduTest.screen === 'lesson'); await page.waitForTimeout(700);
  const L = await import('../../src/logic.mjs'); const script = L.readAloudScript(L.getModule('more-or-fewer')); const at = script.findIndex((s) => /Three circles, when drawn big, take up lots of room/.test(s.say));
  // On the way, the long row (pass MH, Mikey's words: "Three dots, when spread far apart, create a row that appears long."): the
  // long row is clearly longer than the short row, and its dots are never drawn smaller than the short row's, which would make
  // size a cue (the lesson check's second read: 90 apart shrank them on a narrow phone, so they sit 74 apart).
  const longAt = script.findIndex((s) => /Three dots, when spread far apart/.test(s.say));
  // Steps by the words on the card (pass MJ: a tap 250 ms after the last one was sometimes lost under load, so the check measured
  // the line before its own and failed now and then): Next until the card says the line, up to twenty taps.
  const toLine = async (re) => { for (let k = 0; k < 20; k++) { const said = await page.evaluate(() => (document.querySelector('.edu-rise p') || {}).textContent || ''); if (re.test(said)) return true; await page.getByRole('button', { name: 'Next', exact: true }).first().click({ force: true }); await page.waitForTimeout(300); } return false; };
  await toLine(/Three dots, when spread far apart/);
  await page.waitForTimeout(700);
  const rows = await page.evaluate(() => [...document.querySelectorAll('svg[role="img"]')].filter((s) => /^[35] dots$/.test(s.getAttribute('aria-label') || '')).map((s) => ({ label: s.getAttribute('aria-label'), w: Math.round(s.getBoundingClientRect().width), dot: Math.min(...[...s.querySelectorAll('circle')].map((c) => c.getBoundingClientRect().width)) })));
  const long = rows.find((x) => x.label === '3 dots'); const short = rows.find((x) => x.label === '5 dots');
  ok('on a 360-pixel phone the long row is clearly longer than the short row, and its dots are no smaller than the short row\'s', longAt > 0 && longAt < at && !!long && !!short && long.w >= short.w * 1.25 && long.dot >= short.dot - 0.5, { longAt, long, short });
  await toLine(/Three circles, when drawn big, take up lots of room/);
  await page.waitForTimeout(700);
  const trap = await page.evaluate(() => { const rows = [...document.querySelectorAll('svg[role="img"]')].filter((s) => /^[35] circles$/.test(s.getAttribute('aria-label') || '')); return rows.map((s) => { const r = s.getBoundingClientRect(); const items = [...s.querySelectorAll(':scope > svg')].map((k) => k.getBoundingClientRect()); return { label: s.getAttribute('aria-label'), top: r.top, span: items.length ? items[items.length - 1].right - items[0].left : 0, each: items.length ? items[0].width : 0, n: items.length }; }); });
  const big = trap.find((x) => x.label === '3 circles'); const little = trap.find((x) => x.label === '5 circles');
  ok('on a phone the size trap draws its big circles at least two and a half times as wide as the little ones, stacked, the big row no longer than the little row', at > 0 && !!big && !!little && big.n === 3 && little.n === 5 && big.each >= 2.5 * little.each && big.top < little.top && big.span <= little.span + 0.5 && big.each >= 50, { at, big, little }); }
// The course-finished page on a short phone (pass MG, the screen check): at 375 by 667, an iPhone SE or 8, Return Home sits below
// the screen while the voice says to tap the green button at the bottom, so the cue shows, and a tap brings the button into view.
{ await page.setViewportSize({ width: 375, height: 667 }); await page.evaluate(() => window.__eduTest.goTo('course-done')); await page.waitForFunction(() => window.__eduTest.screen === 'course-done'); await page.waitForTimeout(1500);
  const home = () => page.evaluate(() => { const b = document.querySelector('[data-course-done-home]'); const r = b ? b.getBoundingClientRect() : null; const badge = [...document.querySelectorAll('[role="status"]')].find((x) => /Walkthrough Mode/.test(x.textContent)); return { top: r ? Math.round(r.top) : null, bottom: r ? Math.round(r.bottom) : null, H: window.innerHeight, cue: !!document.querySelector('[data-scroll-cue]'), book: !!document.querySelector('[data-course-story-book]'), badgeTop: badge ? Math.round(badge.getBoundingClientRect().top) : null, badgeBottom: badge ? Math.round(badge.getBoundingClientRect().bottom) : null }; });
  let h = await home();
  ok('on a short phone the course-finished page opens with Return Home below the screen, and the scroll cue shows', h.book && h.top !== null && h.top > h.H - 24 && h.cue, h);
  if (h.cue) { await page.locator('[data-scroll-cue]').click({ force: true }); await page.waitForTimeout(1200); }
  h = await home();
  ok('a tap on the cue brings Return Home into view, clear of the Walkthrough Mode tab at the top (pass MR), and the cue goes away', h.top !== null && h.top >= 0 && h.bottom <= h.H + 1 && !h.cue && h.badgeTop !== null && h.badgeTop <= 1 && h.top >= h.badgeBottom, h);
  // The same at 360 by 640 and in a laptop's 1366 by 657 browser window, and never at 390 by 844, where the button shows; and a
  // course with no long story, whose button sits mid-page, shows no cue and its guide names no place (the screen check's second read).
  for (const [w, tall, want] of [[360, 640, true], [1366, 657, true], [390, 844, false]]) {
    await page.setViewportSize({ width: w, height: tall }); await page.evaluate(() => window.__eduTest.goTo('overview')); await page.waitForTimeout(300);
    await page.evaluate(() => window.__eduTest.goTo('course-done')); await page.waitForFunction(() => window.__eduTest.screen === 'course-done'); await page.waitForTimeout(1500);
    h = await home(); ok(`at ${w} by ${tall} the cue shows exactly when Return Home is below the screen`, h.book && h.cue === want && (h.top > h.H - 24) === want, h);
  }
  // The course is the first read-aloud course with no long story, read from the stories themselves (pass MM: First Sounds and
  // Letters, the course this check used, gained two, so its page shows a book now).
  const L0 = await import('../../src/logic.mjs'); const S0 = await import('../../src/stories.mjs');
  const bare = (L0.COURSES.find((c) => c.readAloud && !S0.COURSE_STORIES[c.id] && !S0.MASTERY_STORIES[c.id]) || {}).id;
  ok('a read-aloud course with no long story is left for this check (retire it once every course has one)', !!bare, bare);
  await page.setViewportSize({ width: 375, height: 667 }); await page.evaluate(() => { window.__spoken = []; window.__eduTest.goTo('overview'); }); await page.waitForTimeout(300);
  await page.evaluate((id) => window.__eduTest.goTo('course-done', id), bare); await page.waitForFunction(() => window.__eduTest.screen === 'course-done'); await page.waitForTimeout(1500);
  h = await home(); const said = await page.evaluate(() => (window.__spoken || []).join(' '));
  ok('a course with no long story shows Return Home on a short phone with no cue, and its guide names no place', !h.book && !h.cue && h.bottom <= h.H && said.includes('Tap the green button to go home.') && !said.includes('at the bottom'), { h, said }); }
// A lesson's next line opens at its top (pass NY, round one's screen read, its M1): on a short phone, and on one held sideways, a tap on
// the scroll cue scrolls the page down to Next, and Next and Go back had left it scrolled, so the next line opened with its card's top,
// and its picture, above the screen (How do friends feel?'s line 7 at 320 by 568 opened 62 pixels up; held sideways, Can I play too?'s
// lines 3 to 9 opened 22 to 112 up). After every line whose cue shows, its cue tapped and then Next, the new line's card top is at 0 or
// below, at 320 by 568 on How do friends feel? and at 667 by 375 on Can I play too? (Keep going sideways tapped first, as a grown-up
// who cannot turn the phone does), and after the cue and Go back the line opens at its top too. Its plant is the scroll taken out of
// the two buttons in a copy of the screens, which tools/undo-alone.mjs runs with this test (pass NY's fix engineer's log).
{ const cardTop = () => page.evaluate(() => { const nav = document.querySelector('[data-lesson-nav]'); const card = nav && nav.previousElementSibling; return card ? Math.round(card.getBoundingClientRect().top) : null; });
  const cueShows = () => page.evaluate(() => !!document.querySelector('[data-scroll-cue]'));
  const opened = []; const back = [];
  for (const [W, H, id] of [[320, 568, 'how-friends-feel'], [667, 375, 'join-in-play']]) {
    await page.setViewportSize({ width: W, height: H }); await page.waitForTimeout(300);
    const keep = page.locator('#edu-rotate.edu-rotate-on .edu-rotate-keep'); if (await keep.count()) { await keep.click(); await page.waitForTimeout(200); }
    await page.evaluate(() => window.__eduTest.goTo('overview')); await page.waitForTimeout(300);
    await page.evaluate((m) => window.__eduTest.openModule(m), id); await page.waitForFunction(() => window.__eduTest.screen === 'lesson'); await page.waitForTimeout(900);
    let backRead = false;
    for (let step = 0; step < 16; step++) {
      const next = page.getByRole('button', { name: 'Next', exact: true }); if (!(await next.count())) break;
      const cue = await cueShows();
      if (cue) { await page.locator('[data-scroll-cue]').click({ force: true }); await page.waitForTimeout(700); }
      // Once a size, on a line past the first whose cue shows: Go back after the cue, read, then Next again to this line.
      if (cue && step > 0 && !backRead) { backRead = true; await page.getByRole('button', { name: 'Go back', exact: true }).first().click({ force: true }); await page.waitForTimeout(900);
        back.push({ size: `${W}x${H}`, id, line: step, top: await cardTop() });
        await page.getByRole('button', { name: 'Next', exact: true }).first().click({ force: true }); await page.waitForTimeout(900);
        if (await cueShows()) { await page.locator('[data-scroll-cue]').click({ force: true }); await page.waitForTimeout(900); } }
      await page.getByRole('button', { name: 'Next', exact: true }).first().click({ force: true }); await page.waitForTimeout(700);
      if (cue) opened.push({ size: `${W}x${H}`, id, line: step + 2, top: await cardTop() });
    }
  }
  const above = [...opened, ...back].filter((x) => x.top === null || x.top < 0);
  console.log(`  (lines opened after a cue's tap: ${opened.map((x) => `${x.size} ${x.id} line ${x.line} at ${x.top}`).join('; ')}; after Go back: ${back.map((x) => `${x.size} line ${x.line} at ${x.top}`).join('; ')})`);
  ok('after the scroll cue\'s tap, Next and Go back open the next line at its top, its card at 0 or below, at 320 by 568 and held sideways at 667 by 375 (pass NY, round one\'s screen read, M1)',
    above.length === 0 && opened.filter((x) => x.size === '320x568').length >= 1 && opened.filter((x) => x.size === '667x375').length >= 5 && back.length === 2, { above, opened: opened.length, back }); }
// Every face in a group of faces is one size (pass NY, round one's screen read, its M2): three faces sit two above and one below, the
// last spanning both columns, and in the dark theme's narrower paper at 320 by 568 the two above shrank to their columns (100 pixels)
// while the one below kept its 120. Every lesson line that draws a group of faces, read from the lessons, is opened at 320 by 568 in the
// test page's own dark theme, and each group's faces are one width, within a pixel. Plant: the lone face's cell given its old width
// (the whole row, 100 percent) on the first group of three, in the page, caught.
{ await page.setViewportSize({ width: 320, height: 568 }); await page.waitForTimeout(300);
  const L1 = await import('../../src/logic.mjs');
  const grids = []; for (const m of L1.MODULES) ((m.lesson && m.lesson.script) || []).forEach((l, i) => { if (l.show && l.show.kind === 'faces') grids.push([m.id, i, (l.show.feelings || []).length]); });
  // Each face's cell by its laid-out width (offsetWidth), which the faces' grow-in animation, a scale, never changes: this walk runs with
  // motion on, and a face's drawn box mid-animation reads smaller.
  const widths = () => page.evaluate(() => [...document.querySelectorAll('[data-faces]')].map((g) => [...g.children].map((c) => c.offsetWidth)));
  const read = []; let plant = null;
  // Each lesson walked once, from its first line to its last group, reading each group on its own line (the lit dot says the line).
  for (const id of [...new Set(grids.map(([g]) => g))]) {
    await page.evaluate(() => window.__eduTest.goTo('overview')); await page.waitForTimeout(150);
    await page.evaluate((m) => window.__eduTest.openModule(m), id); await page.waitForFunction(() => window.__eduTest.screen === 'lesson'); await page.waitForTimeout(400);
    let at = 0;
    // Each Next pressed again until the next line's dot lights (since pass NZ, the lead: Feelings and what we do's first four lines grew
    // a sentence each, so at 320 by 568 their Next sits under the fold with the scroll cue showing, a first tap can go to the cue's glide,
    // and the walk read the line before the faces, no faces in it; tools/lesson-look.mjs presses again the same way).
    const litAt = () => page.evaluate(() => [...document.querySelectorAll('[data-lesson-dots] span')].findIndex((d) => d.hasAttribute('data-lit')));
    for (const [, line, n] of grids.filter(([g]) => g === id)) {
      for (; at < line; at++) { for (let t = 0; t < 5 && (await litAt()) !== at + 1; t++) { await page.getByRole('button', { name: 'Next', exact: true }).first().click({ force: true }); await page.waitForTimeout(t ? 500 : 300); } }
      await page.waitForFunction((k) => { const dots = [...document.querySelectorAll('[data-lesson-dots] span')]; return dots.findIndex((d) => d.hasAttribute('data-lit')) === k; }, line, { timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(250);
      const w = await widths(); read.push({ id, line, n, w });
    if (n % 2 && plant === null) { plant = await page.evaluate(() => { const g = document.querySelector('[data-faces]'); const last = g && g.lastElementChild; if (!last) return null; last.style.width = '100%';
      const ws = [...g.children].map((c) => c.offsetWidth); last.style.width = ''; return ws; }); }
    }
  }
  const uneven = read.filter((r) => r.w.length !== 1 || r.w[0].length !== r.n || Math.max(...r.w[0]) - Math.min(...r.w[0]) > 1);
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  console.log(`  (groups of faces at 320 by 568, ${theme}: ${read.map((r) => `${r.id} ${r.line} [${(r.w[0] || []).join(',')}]`).join('; ')}; planted: [${(plant || []).join(',')}])`);
  ok('every face in a group of faces is one size at 320 by 568 in the dark theme, a lone last face as wide as the faces above it (pass NY, round one\'s screen read, M2); planted, the lone face given the whole row, caught',
    theme === 'dark' && read.length === grids.length && grids.length >= 10 && grids.filter(([, , n]) => n % 2).length >= 4 && uneven.length === 0 && !!plant && Math.max(...plant) - Math.min(...plant) > 1, { uneven, plant, theme }); }
// A quick Next during the cue's glide keeps the cue (pass NY, round two's screen read, its M2). With motion on, a tap on the scroll cue
// glides the page down to Next, and a child who taps Next before the glide ends opens the next line where the glide's last frames left
// the page, a few pixels below its top. The cue's re-check read Next with the words' room for the cue taken out, where it showed
// enough, put the room back and left the cue off: How do friends feel?'s line 7 at 320 by 568 opened 6 to 13 pixels down, Next 68 to
// 79 percent hidden, the words narrowed for a cue that never came (16 of 18 such taps in the read). Read as the read found it, on the
// built index.html as a phone (its own viewport line, touch, light theme), since this test's page lays out otherwise and its line 7
// leaves Next in view: line 6's cue is tapped, then Next as soon as its middle shows, after 0, 10, 20 and 40 ms; 1.6 seconds later the
// cue shows wherever more than a third of Next is hidden, and at least one tap left the page below its top with Next so hidden, so the
// case is met. Its plant is the re-check's second read taken out of ScrollCue in a copy of the screens, which tools/undo-alone.mjs runs
// with this test.
// Where each tap lands (pass OA, round one's code read, its MF3, and the fix round's measure). The glide carries Next up fast, about 47
// pixels in the 20 ms between this test reading Next's place and its tap arriving, so a tap aimed at Next's middle landed on the page
// behind Next, 14 to 27 pixels below it, in two of three 10 ms tries: every press, touch and click arrived, on what lay under the point,
// and line 6 stayed open. Until the fix such a try was set aside by how the page looked after it (line 6 open, Next whole, no cue), which
// is how a Next that swallows a tap looks too. Now a listener on the window, in the capture phase, before the app hears anything, keeps
// each try's first press and click, what each landed on and Next's box at that instant; the tap aims 10 pixels below Next's top, read in
// the round trip that arms the listener (12 of 12 such taps landed, against 10 of 12 aimed at the middle); a try is taken again, up to
// three tries a wait, only when neither its press nor its click landed on Next and the press fell outside Next's box as the page stood
// when it arrived, since such a tap tests nothing of Next. Every other try counts, each wait needs one, and a counted try opens line 7
// with the cue's rule held or fails: a press on Next that opens nothing, a press inside Next's box on something drawn over it, and a try
// with no press at all. Two plants run last, judged by the same rule, and each must fail it: a click on Next stopped before the app
// hears it (a Next that swallows a tap that landed on it) and a clear layer laid over Next.
{ const ctx = await browser.newContext({ viewport: { width: 320, height: 568 }, screen: { width: 320, height: 568 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript(() => { try { localStorage.setItem('edusphere_v1_theme', 'light'); } catch (e) { /* none */ } });
  const pg = await ctx.newPage(); await pg.goto(new URL('../../index.html', import.meta.url).href); await pg.waitForTimeout(900);
  const screenIs = (n) => pg.waitForFunction((x) => window.__eduTest && window.__eduTest.screen === x, n, { timeout: 20000 });
  const tapIf = async (name) => { const b = pg.getByRole('button', { name, exact: true }); if (await b.count() && await b.first().isVisible()) { await b.first().click({ force: true }); await pg.waitForTimeout(300); } };
  await pg.getByRole('button', { name: 'Create account' }).first().click(); await screenIs('educator-setup');
  await pg.fill('input[placeholder="PIN"]', '2468'); await pg.fill('input[placeholder="PIN again"]', '2468'); await pg.fill('input[placeholder="This device\'s name"]', 'Quick'); await pg.selectOption('select[aria-label="Your state"]', 'TX');
  await pg.getByRole('button', { name: 'Create account', exact: true }).click(); await screenIs('educator-pick'); await pg.waitForTimeout(800);
  for (const n of ['Skip tour', 'Later', 'Got it', 'Later', 'Got it']) await tapIf(n);
  await pg.getByRole('button', { name: 'Walk through early years' }).first().click({ force: true }); await screenIs('overview'); await pg.waitForTimeout(500); await tapIf('Later');
  const lit = () => pg.evaluate(() => [...document.querySelectorAll('[data-lesson-dots] span')].findIndex((s) => s.hasAttribute('data-lit')));
  const NEXT = '[data-lesson-nav] button[aria-label="Next"]';
  const nextAt = () => pg.evaluate((sel) => { const e = document.querySelector(sel).getBoundingClientRect(); return { shows: e.top + e.height / 2 < innerHeight }; }, NEXT);
  const read = () => pg.evaluate(() => { const r = document.querySelector('[data-lesson-next]').getBoundingClientRect(); return { y: Math.round(scrollY), hidden: Math.round(Math.max(0, Math.min(1, (r.bottom - innerHeight) / r.height)) * 100) / 100, cue: !!document.querySelector('[data-scroll-cue]') }; });
  // The listener (pass OA): once a try arms it, it keeps the first press and the first click the window hears, each with what it landed
  // on, its point and Next's box at that instant.
  await pg.evaluate((sel) => { window.__quickTap = null;
    const keep = (e) => { const t = window.__quickTap; if (!t || t[e.type]) return; const nx = document.querySelector(sel); const r = nx ? nx.getBoundingClientRect() : null; const el = e.target;
      t[e.type] = { onNext: !!(el && el.closest && el.closest(sel)), on: el && el.tagName ? el.tagName.toLowerCase() + Object.keys(el.dataset || {}).map((k) => `[data-${k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}]`).join('') : String(el),
        x: e.clientX, y: e.clientY, next: r ? { top: r.top, bottom: r.bottom, left: r.left, right: r.right } : null }; };
    window.addEventListener('pointerdown', keep, true); window.addEventListener('click', keep, true); }, NEXT);
  // One try: line 6 open with the page at its top, its cue tapped, then Next as soon as its middle shows and the wait has passed (the
  // listener armed and Next's place read in one round trip, the tap at once), and 1.6 seconds later the line and Next read. A plant, when
  // given, is laid in the page once line 6 is open and lifted when the try ends.
  const once = async (wait, plant) => {
    await pg.evaluate(() => window.__eduTest.goTo('overview')); await screenIs('overview'); await pg.waitForTimeout(300);
    await pg.evaluate(() => window.__eduTest.openModule('how-friends-feel')); await screenIs('lesson'); await pg.waitForTimeout(1200);
    for (let i = 0; i < 5; i++) { await pg.evaluate((sel) => document.querySelector(sel).click(), NEXT); await pg.waitForTimeout(150); }
    for (let k = 0; k < 30 && (await lit()) !== 5; k++) await pg.waitForTimeout(100);
    if (plant) await plant.lay();
    try {
      await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(1700);
      const c = await pg.evaluate(() => { const e = document.querySelector('[data-scroll-cue]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      if (!c) return { wait, note: 'no cue on line 6' };
      await pg.touchscreen.tap(c.x, c.y);
      for (let k = 0; k < 80 && !(await nextAt()).shows; k++) await pg.waitForTimeout(5);
      if (wait) await pg.waitForTimeout(wait);
      const n = await pg.evaluate((sel) => { const e = document.querySelector(sel).getBoundingClientRect(); window.__quickTap = {}; return { x: e.left + e.width / 2, y: e.top + 10, yTap: Math.round(scrollY) }; }, NEXT);
      await pg.touchscreen.tap(n.x, n.y); await pg.waitForTimeout(1600);
      const hit = await pg.evaluate(() => { const t = window.__quickTap || {}; window.__quickTap = null; return t; });
      return { wait, yTap: n.yTap, press: hit.pointerdown || null, click: hit.click || null, line: (await lit()) + 1, ...(await read()) };
    } finally { if (plant) await plant.lift(); }
  };
  // One judge for every try and both plants (pass OA): what the press and the click landed on, then what opened. A try whose press and
  // click both missed Next, the press outside Next's box as the page stood when it arrived, tested nothing of Next and is taken again;
  // any other try counts, and holds only when line 7 opened with the cue's rule held.
  const inside = (p) => !!p.next && p.x >= p.next.left && p.x <= p.next.right && p.y >= p.next.top && p.y <= p.next.bottom;
  const judge = (x) => {
    if (x.note) return { counts: true, held: false, why: x.note };
    const p = x.press; const k = x.click; if (!p) return { counts: true, held: false, why: 'no press reached the page' };
    const onNext = p.onNext || !!(k && k.onNext);
    if (!onNext && !inside(p)) return { counts: false, held: false, why: `its press at ${Math.round(p.y)} fell on ${p.on}, outside Next${p.next ? `, then at ${Math.round(p.next.top)} to ${Math.round(p.next.bottom)}` : ''}` };
    if (!onNext) return { counts: true, held: false, why: `its press fell inside Next's box, on ${p.on} over it` };
    if (x.line !== 7) return { counts: true, held: false, why: `its press ${p.onNext ? 'landed on Next' : `fell on ${p.on}`}, its click ${k ? (k.onNext ? 'on Next' : `on ${k.on}`) : 'never came'}, and line ${x.line} stayed open` };
    if (x.hidden > 1 / 3 && !x.cue) return { counts: true, held: false, why: 'line 7 opened with more than a third of Next hidden and no cue' };
    return { counts: true, held: true, why: "line 7 opened with the cue's rule held" };
  };
  const tries = []; const again = [];
  for (const wait of [0, 10, 20, 40]) for (let k = 0; k < 3; k++) { const x = { ...(await once(wait)) }; Object.assign(x, judge(x)); if (x.counts) { tries.push(x); break; } again.push(x); }
  // The plants, last, each at 10 ms, the wait whose try had been set aside: a click on Next stopped in the window before the app hears it,
  // and a clear layer laid over Next inside its own box, so it moves with Next as the page glides.
  const PLANTS = [
    { name: 'a click on Next stopped before the app hears it',
      lay: () => pg.evaluate((sel) => { window.__swallow = (e) => { if (e.target && e.target.closest && e.target.closest(sel)) { e.stopImmediatePropagation(); e.preventDefault(); } }; window.addEventListener('click', window.__swallow, true); }, NEXT),
      lift: () => pg.evaluate(() => window.removeEventListener('click', window.__swallow, true)) },
    { name: 'a clear layer laid over Next',
      lay: () => pg.evaluate((sel) => { const d = document.createElement('div'); d.setAttribute('data-plant-cover', ''); Object.assign(d.style, { position: 'absolute', top: '0', left: '0', right: '0', bottom: '0', zIndex: '5' }); document.querySelector(sel).parentElement.appendChild(d); }, NEXT),
      lift: () => pg.evaluate(() => { for (const d of document.querySelectorAll('[data-plant-cover]')) d.remove(); }) },
  ];
  const plants = [];
  for (const plant of PLANTS) for (let k = 0; k < 3; k++) { const x = { plant: plant.name, ...(await once(10, plant)) }; Object.assign(x, judge(x)); if (x.counts) { plants.push(x); break; } again.push(x); }
  await ctx.close();
  const lost = tries.filter((x) => !x.held); const met = tries.filter((x) => x.y > 0 && x.hidden > 1 / 3);
  const say = (x) => `${x.plant ? x.plant + ', ' : ''}after ${x.wait} ms${x.note ? ': ' + x.note : ` tapped at ${x.yTap}, ${x.why}${x.counts ? `; line ${x.line} ${x.y} down, Next ${Math.round(x.hidden * 100)} percent hidden, cue ${x.cue ? 'shown' : 'none'}` : ''}`}`;
  console.log(`  (quick Next during the cue's glide, How do friends feel? line 6 at 320 by 568: ${tries.map(say).join('; ')}; taken again: ${again.map(say).join('; ') || 'none'}; plants: ${plants.map(say).join('; ')})`);
  ok('a quick Next during the scroll cue\'s glide opens the next line with the cue showing while more than a third of Next is hidden, How do friends feel?\'s line 7 at 320 by 568 with motion on, on the built page as a phone (pass NY, round two\'s screen read, M2); a try taken again only when its tap missed Next as the page stood when the press arrived, at most three tries a wait (pass OA)',
    tries.length === 4 && lost.length === 0 && met.length >= 1, { tries, again });
  ok('the quick Next\'s rule fails a tap that landed on Next and opened nothing, as two plants judged by it show: a click on Next stopped before the app hears it, and a clear layer laid over Next (pass OA, round one\'s code read, MF3)',
    plants.length === 2 && plants.every((x) => x.counts && !x.held), { plants, again }); }
// Next and Go back in the claude.ai preview's page-tall frame (pass NY, round two's screen read, its M1): the app in a frame 5,000 pixels
// tall under a 120-pixel header, served from another origin as the preview's is, the window a short laptop's; the window never scrolls
// inside the frame, so what shows is the band the page around it shows. Next and Go back had asked only the window to scroll, so once
// the page around had moved to reach Next, the next line opened with its card's top above the screen (12 of 24 lines at 1280 by 480 and
// 19 of 24 at 800 by 450). How do friends feel?'s first five lines at 1280 by 480: before each Next, the page around is scrolled to bring
// Next into view when it is not, and the next line's card top is then on the screen, at 0 or below; Go back after the last is read the
// same way; at least two lines needed the page around moved, so the case is met. Its plant is scrollToTop(false) put back in the two
// buttons in a copy of the screens, which tools/undo-alone.mjs runs with this test.
{ const http = await import('node:http'); const { readFileSync } = await import('node:fs');
  const html = readFileSync(new URL('./page.html', import.meta.url));
  const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); if (req.url.startsWith('/tall')) res.end(`<!doctype html><meta charset="utf-8"><body style="margin:0"><div style="height:120px"></div><iframe id="app" sandbox="allow-scripts allow-same-origin allow-forms" style="border:0;width:100%;height:5000px;display:block" src="http://127.0.0.1:${server.address().port}/page.html"></iframe><div style="height:600px"></div></body>`); else res.end(html); });
  await new Promise((r) => server.listen(0, r)); const port = server.address().port;
  const W = 1280, H = 480;
  const ctx = await browser.newContext({ viewport: { width: W, height: 1000 } }); const op = await ctx.newPage();
  await op.goto(`http://localhost:${port}/tall`);
  const fr = op.frames().find((x) => x.url().includes('127.0.0.1'));
  await fr.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome', null, { timeout: 20000 });
  await fr.getByRole('button', { name: 'Educator Login' }).click(); await op.waitForTimeout(300);
  await fr.fill('input[placeholder="PIN"]', '2468'); await fr.fill('input[placeholder="PIN again"]', '2468');
  await fr.fill('input[placeholder="This device\'s name"]', 'Tall'); await fr.selectOption('select[aria-label="Your state"]', 'TX');
  await fr.getByRole('button', { name: 'Create account', exact: true }).click();
  await fr.waitForFunction(() => window.__eduTest.screen === 'educator-pick', null, { timeout: 20000 }); await op.waitForTimeout(700);
  for (const name of ['Skip tour', 'Later', 'Got it', 'Close']) { const b = fr.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await op.waitForTimeout(200); } }
  await fr.getByRole('button', { name: 'Walk through early years' }).first().click({ force: true });
  await fr.waitForFunction(() => window.__eduTest.screen === 'overview', null, { timeout: 20000 }); await op.waitForTimeout(500);
  await op.setViewportSize({ width: W, height: H }); await op.evaluate(() => window.scrollTo(0, 0)); await op.waitForTimeout(500);
  await fr.evaluate(() => window.__eduTest.openModule('how-friends-feel')); await fr.waitForFunction(() => window.__eduTest.screen === 'lesson', null, { timeout: 20000 }); await op.waitForTimeout(1200);
  const lit = () => fr.evaluate(() => [...document.querySelectorAll('[data-lesson-dots] span')].findIndex((s) => s.hasAttribute('data-lit')));
  const onScreen = async (sel) => { const b = await fr.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel); if (!b) return null;
    const y = await op.evaluate(() => window.scrollY); return { x: b.x, y: 120 + b.y - y, top: 120 + b.top - y, bottom: 120 + b.bottom - y }; };
  const cardTop = async () => { const top = await fr.evaluate(() => { const nav = document.querySelector('[data-lesson-nav]'); const c = nav && nav.previousElementSibling; return c ? c.getBoundingClientRect().top : null; }); const y = await op.evaluate(() => window.scrollY); return top === null ? null : Math.round(120 + top - y); };
  const opened = [];
  const press = async (label, to) => {
    let b = await onScreen(`[data-lesson-nav] button[aria-label="${label}"]`); let moved = false;
    if (b && (b.bottom > H - 4 || b.top < 0)) { await op.evaluate((dy) => window.scrollBy(0, dy), Math.round(b.bottom > H - 4 ? b.bottom - H + 12 : b.top - 12)); await op.waitForTimeout(400); moved = true; b = await onScreen(`[data-lesson-nav] button[aria-label="${label}"]`); }
    await op.mouse.click(b.x, b.y); for (let k = 0; k < 40 && (await lit()) !== to; k++) await op.waitForTimeout(100); await op.waitForTimeout(700);
    opened.push({ label, line: to + 1, moved, top: await cardTop() }); };
  for (let i = 0; i < 4; i++) await press('Next', i + 1);
  await press('Go back', 3);
  await ctx.close(); server.close();
  const above = opened.filter((x) => x.top === null || x.top < 0);
  console.log(`  (in the page-tall frame at ${W} by ${H}: ${opened.map((x) => `${x.label} to line ${x.line}${x.moved ? ' after the page around moved' : ''}, card top at ${x.top}`).join('; ')})`);
  ok('in the claude.ai preview\'s page-tall frame at 1280 by 480, Next and Go back open a line with its card\'s top on the screen after the page around the frame has moved to reach them (pass NY, round two\'s screen read, M1)',
    opened.length === 5 && above.length === 0 && opened.filter((x) => x.moved).length >= 2, { opened }); }
// A pre-reader's Try again and next question in the same page-tall frame (pass NZ, round one, EARMARKS A198): they had asked only the
// frame's window to go to its top (scrollToTop(false)), which never scrolls in such a frame, so once the page around had moved to reach
// Try again or Next question, the question opened with its card's top above the screen, as a lesson's Next did until pass NY. A practice
// round of Colors (pre-K 4, read aloud) at 1280 by 480: each of its first three questions is answered wrong, then Try again, then right,
// then Next question, the page around scrolled to bring each button and each choice into view whenever it is not, as a reader scrolls;
// after each Try again and each Next question the question's card top is on the screen, at 0 or below, and at least two of them needed
// the page around moved, so the case is met. Its plant is scrollToTop(false) put back in tryAgain and nextQuestion in a copy of the
// screens, which tools/undo-alone.mjs runs with this test.
{ const http = await import('node:http'); const { readFileSync } = await import('node:fs');
  const html = readFileSync(new URL('./page.html', import.meta.url));
  const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); if (req.url.startsWith('/tall')) res.end(`<!doctype html><meta charset="utf-8"><body style="margin:0"><div style="height:120px"></div><iframe id="app" sandbox="allow-scripts allow-same-origin allow-forms" style="border:0;width:100%;height:5000px;display:block" src="http://127.0.0.1:${server.address().port}/page.html"></iframe><div style="height:600px"></div></body>`); else res.end(html); });
  await new Promise((r) => server.listen(0, r)); const port = server.address().port;
  const W = 1280, H = 480;
  const ctx = await browser.newContext({ viewport: { width: W, height: 1000 } }); const op = await ctx.newPage();
  await op.goto(`http://localhost:${port}/tall`);
  const fr = op.frames().find((x) => x.url().includes('127.0.0.1'));
  await fr.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome', null, { timeout: 20000 });
  await fr.getByRole('button', { name: 'Educator Login' }).click(); await op.waitForTimeout(300);
  await fr.fill('input[placeholder="PIN"]', '2468'); await fr.fill('input[placeholder="PIN again"]', '2468');
  await fr.fill('input[placeholder="This device\'s name"]', 'Tall'); await fr.selectOption('select[aria-label="Your state"]', 'TX');
  await fr.getByRole('button', { name: 'Create account', exact: true }).click();
  await fr.waitForFunction(() => window.__eduTest.screen === 'educator-pick', null, { timeout: 20000 }); await op.waitForTimeout(700);
  for (const name of ['Skip tour', 'Later', 'Got it', 'Close']) { const b = fr.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await op.waitForTimeout(200); } }
  await fr.getByRole('button', { name: 'Walk through early years' }).first().click({ force: true });
  await fr.waitForFunction(() => window.__eduTest.screen === 'overview', null, { timeout: 20000 }); await op.waitForTimeout(500);
  await op.setViewportSize({ width: W, height: H }); await op.evaluate(() => window.scrollTo(0, 0)); await op.waitForTimeout(500);
  await fr.evaluate(() => window.__eduTest.openModule('colours')); await fr.waitForFunction(() => window.__eduTest.screen === 'lesson', null, { timeout: 20000 }); await op.waitForTimeout(800);
  // Where an element of the frame stands on the screen, the page around's own scroll taken in, and a tap at its middle once it is on the
  // screen (the page around scrolled to it first, when it is not, and that move counted).
  const onScreen = async (sel) => { const b = await fr.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel); if (!b) return null;
    const y = await op.evaluate(() => window.scrollY); return { x: b.x, y: 120 + b.y - y, top: 120 + b.top - y, bottom: 120 + b.bottom - y }; };
  const tapAt = async (sel) => { let b = await onScreen(sel); let moved = false; if (!b) return null;
    if (b.bottom > H - 4 || b.top < 0) { await op.evaluate((dy) => window.scrollBy(0, dy), Math.round(b.bottom > H - 4 ? b.bottom - H + 12 : b.top - 12)); await op.waitForTimeout(400); moved = true; b = await onScreen(sel); }
    await op.mouse.click(b.x, b.y); return { moved }; };
  // The lesson to its last line, then its star, Start practice.
  for (let i = 0; i < 20; i++) { const star = await fr.evaluate(() => !!document.querySelector('button[aria-label="Start practice"]')); if (star) break; await fr.evaluate(() => document.querySelector('[data-lesson-nav] button[aria-label="Next"]').click()); await op.waitForTimeout(150); }
  await tapAt('button[aria-label="Start practice"]'); await fr.waitForFunction(() => window.__eduTest.screen === 'practice', null, { timeout: 20000 }); await op.waitForTimeout(900);
  const qNow = () => fr.evaluate(() => { const q = window.__eduTest.question; return q ? { choices: q.choices, answer: q.answer, prompt: q.prompt, type: q.type } : null; });
  // The row under the question holds one button at a time (Check answer, Try again or Next question): it is tapped only when its words
  // are the ones named, else the case is noted as lost.
  const ROW = '[data-practice-next] button'; const lost = [];
  const tapRow = async (name) => { const said = await fr.evaluate((s) => { const b = document.querySelector(s); return b ? b.textContent.trim() : null; }, ROW); if (said !== name) { lost.push(`${name}: the row said ${said}`); return null; } return tapAt(ROW); };
  const cardTop = async () => { const c = await onScreen('[data-question-card]'); return c ? Math.round(c.top) : null; };
  const opened = [];
  for (let k = 0; k < 3; k++) {
    const q = await qNow(); if (!q || q.type !== 'choice') { opened.push({ k, note: 'no choice question' }); break; }
    const wrong = q.choices.find((c) => c !== q.answer); const sel = (c) => `button[data-choice="${String(c).replace(/"/g, '\\"')}"]`;
    await tapAt(sel(wrong)); await op.waitForTimeout(250); await tapRow('Check answer'); await op.waitForTimeout(900);
    const t = await tapRow('Try again'); await op.waitForTimeout(900); opened.push({ k, after: 'Try again', moved: !!(t && t.moved), top: await cardTop() });
    await tapAt(sel(q.answer)); await op.waitForTimeout(250); await tapRow('Check answer'); await op.waitForTimeout(900);
    const prompt = q.prompt; const n = await tapRow('Next question');
    for (let w = 0; w < 30; w++) { const x = await qNow(); if (x && (x.prompt !== prompt || x.answer !== q.answer)) break; await op.waitForTimeout(100); } await op.waitForTimeout(700);
    opened.push({ k, after: 'Next question', moved: !!(n && n.moved), top: await cardTop() }); }
  await ctx.close(); server.close();
  const above = opened.filter((x) => x.note || x.top === null || x.top < 0); if (lost.length) console.log(`  (lost: ${lost.join('; ')})`);
  console.log(`  (a pre-reader's practice in the page-tall frame at ${W} by ${H}: ${opened.map((x) => x.note || `question ${x.k + 1}, ${x.after}${x.moved ? ' after the page around moved' : ''}, card top at ${x.top}`).join('; ')})`);
  ok('in the claude.ai preview\'s page-tall frame at 1280 by 480, a pre-reader\'s Try again and next question open with the question\'s card top on the screen after the page around the frame has moved to reach them (pass NZ, round one, EARMARKS A198)',
    opened.length === 6 && above.length === 0 && lost.length === 0 && opened.filter((x) => x.moved).length >= 2, { opened, lost }); }
await browser.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
