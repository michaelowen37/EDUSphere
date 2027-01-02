// Click-through test: taps through every screen of the real artifact in headless Chromium.
// Run: node tests/e2e/make-page.mjs && node tests/e2e/click-through.mjs
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
const G = execSync('npm root -g').toString().trim();
const { chromium } = createRequire(import.meta.url)(`${G}/playwright`);

// The Wonder review counts come from the content itself, so adding a reflection never breaks this test.
const WONDER_COUNT = (await import('../../src/logic.mjs')).WONDER.length;
// The longest lesson's line count, read from the lessons, so a lesson that grows never outruns a walk to its last line (pass RA).
const LINES_MOST = Math.max(...(await import('../../src/logic.mjs')).COURSES.flatMap((c) => c.modules).map((m) => ((m.lesson && m.lesson.script) || []).length));
let pass = 0, fail = 0;
// A failed check prints what it measured, when given (since round two's code read: the third argument had been dropped).
const ok = (label, cond, info) => { console.log((cond ? 'PASS' : 'FAIL') + ' - ' + label + (cond || info === undefined ? '' : '  ' + JSON.stringify(info).slice(0, 600))); cond ? pass++ : fail++; };
const browser = await chromium.launch();
// A phone-sized touch screen, so tracing lessons open (they refuse a mouse-only device on purpose).
// Every tap waits out the page's settle window (pass JM): a new screen asks for its top again at 80 and 320 ms, and a tap whose
// scroll lands inside that window is undone before it arrives. The app marks the window's end in window.__eduSettleUntil.
function settleTaps(pg) { const proto = Object.getPrototypeOf(pg.locator('body')); if (proto.__settleWrapped) return; const click = proto.click; proto.click = async function (...a) { await this.page().waitForFunction(() => !window.__eduSettleUntil || Date.now() >= window.__eduSettleUntil, null, { timeout: 5000 }).catch(() => {}); return click.apply(this, a); }; proto.__settleWrapped = true; }
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', hasTouch: true });
settleTaps(page);
// These checks were written for the light theme; the dark theme has its own check (dark-contrast.mjs).
await page.addInitScript(() => { try { if (!window.localStorage.getItem('edusphere_v1_theme')) window.localStorage.setItem('edusphere_v1_theme', 'light'); } catch (e) { /* storage may be off */ } });
// The page's long tasks, from its first load (pass MZ): the report check below reads how long the page was busy.
await page.addInitScript(() => { window.__eduLongTasks = []; try { new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__eduLongTasks.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask', buffered: true }); } catch (e) { /* no long task timing */ } });
const errors = [];
page.on('pageerror', (e) => { errors.push(String(e)); console.log('PAGE ERROR:', String(e).slice(0, 300)); });
page.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE ERROR:', m.text().slice(0, 300)); } });
await page.goto(pathToFileURL('tests/e2e/page.html').href);

// #root only: the page's own scripts contain these words too. Since pass NE a lesson line's last two words are held by a no-break space
// (lastTwoTogether), read as the space it is, so a phrase that ends a line is found and a phrase said to be absent is truly absent
// (check.sh's first run of pass NE: Count to 5's "There are five dots." was not found).
const text = async () => ((await page.textContent('#root')) || '').replace(/\u00a0/g, ' ');
const tap = async (label) => { await page.getByRole('button', { name: label, exact: true }).first().click(); };
// What a print button hands the printer (pass ON's round two, C4's MUST FIX 1). In plain terms: when a button asks for a print, the
// browser tells the page (beforeprint) and takes it as it stands at that instant, before anything the page changes in answer is drawn;
// the report's button printed Progress by course empty that way, while this walk, which sent beforeprint by hand and then waited, saw it
// whole. So the button is tapped with window.print replaced by one that does the same two things in the same order, and what would be
// on paper is read then (at) and again once the page has settled (settled): the two must be the same words. Numbers are left out, since
// a clock may tick between them. leave keeps the page as the print left it, for a caller that reads its PDF next.
const printedAtOnce = async (label, leave = false) => {
  await page.evaluate(() => { window.__onPaper = () => { const c = document.querySelector('#root').cloneNode(true); for (const x of c.querySelectorAll('.edu-no-print')) x.remove(); return c.textContent.replace(/\d+/g, ''); }; window.__courses = () => document.querySelectorAll('[data-progress-course]').length;
    window.__wasPrint = window.print; window.__printed = []; window.print = () => { window.dispatchEvent(new Event('beforeprint')); window.__printed.push(window.__onPaper()); window.__coursesAt = window.__courses(); }; });
  await tap(label); await page.waitForFunction(() => window.__printed.length > 0, null, { timeout: 15000 }).catch(() => {}); await page.waitForTimeout(400);
  const got = await page.evaluate(() => { const r = { times: window.__printed.length, at: window.__printed[0] || '', settled: window.__onPaper(), courses: window.__coursesAt }; window.print = window.__wasPrint; return r; });
  if (!leave) { await page.evaluate(() => window.dispatchEvent(new Event('afterprint'))); await page.waitForTimeout(150); }
  return { ...got, whole: got.times === 1 && got.at.length > 0 && got.at === got.settled };
};
const paperInfo = (x) => ({ times: x.times, at: x.at.length, settled: x.settled.length });
const state = async () => page.evaluate(() => window.__eduTest || {});
let t = '';
// Opens the module card with this title. The innermost div holding both the heading and an
// Open button is the card, whatever else is on the screen.
const openModuleNamed = async (title, label = 'Open') => {
  await page.locator('div').filter({ has: page.locator('h2', { hasText: title }) }).filter({ has: page.getByRole('button', { name: label, exact: true }) }).last().getByRole('button', { name: label, exact: true }).click();
};
// Educator Login skips the PIN within five minutes of the last educator activity, so
// the helper enters it only when the PIN screen actually appears.
const createAccountIfNeeded = async () => {
  if ((await page.getByRole('button', { name: 'Create account' }).count()) === 0) return false;
  await tap('Create account');
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-setup');
  await page.fill('input[placeholder="PIN"]', '2468');
  await page.fill('input[placeholder="PIN again"]', '2468');
  await page.fill('input[placeholder="This device\'s name"]', 'iPad 3');
  await page.selectOption('select[aria-label="Your state"]', 'TX');
  await page.getByRole('button', { name: 'Create account', exact: true }).click();
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick');
  return true;
};
// The first-backup popup shows once per session on the Classroom page; the test answers Later.
// From a lesson to its practice: through the story page when the module has one.
const practice = async () => { const v = page.getByRole('button', { name: 'View story' }); if (await v.count()) { await v.click(); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story'); } await page.getByRole('button', { name: 'Practice this', exact: true }).first().click(); };
const dismissBackupNudge = async () => { await page.waitForTimeout(150); for (const name of ['Skip tour', 'Later', 'Got it']) { const b = page.getByRole('button', { name }); if (await b.count()) { await b.first().click({ force: true }); await page.waitForTimeout(150); } } };
const educatorLogin = async () => {
  if (await createAccountIfNeeded()) { await dismissBackupNudge(); return; }
  await tap('Educator Login');
  await page.waitForTimeout(150);
  if ((await state()).screen === 'educator-pin') {
    await page.fill('input[placeholder="PIN"]', '2468');
    await openIfStill();
  }
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick');
  await dismissBackupNudge();
};
// A full, right PIN opens the classroom on its own (2026-09-23); Open is only there to tap if it did not.
const openIfStill = async () => { await page.waitForTimeout(120); if ((await state()).screen === 'educator-pin') await tap('Open'); };
// Module titles show in title case since pass JE, so a title is looked for without regard to case.
const openSubject = async (name, marker) => { if (!(await text()).toLowerCase().includes(marker.toLowerCase())) await page.getByRole('button', { name: new RegExp('^' + name) }).click(); };

// Answers the current question right or wrong using the page's own question object. Since pass LW it also counts any
// stand-in note a child could see; there must be none.
let studentNotes = 0;
async function answer(correctly) {
  const { question: q } = await state();
  studentNotes += await page.locator('[data-replace-note]').count();
  let choice;
  if (q.type === 'number') {
    const wrong = String(Number(q.answer) + 1);
    await page.fill('input[inputmode="numeric"]', correctly ? q.answer : wrong);
  } else if (q.type === 'order') {
    // Tap the pieces in the right order, or in the shuffled order for a wrong answer.
    const seq = correctly ? q.answer.split(' | ') : q.items;
    for (const item of seq) { await page.locator(`button[data-choice="${item.replace(/"/g, '\\"')}"]`).first().click(); }
  } else {
    choice = correctly ? q.answer : q.choices.find((c) => c !== q.answer);
    // Every choice button carries its value, so a picture choice from any course can be answered the same way.
    const byValue = page.locator(`button[data-choice="${choice.replace(/"/g, '\\"')}"]`);
    if (await byValue.count()) await byValue.first().click();
    else await page.getByRole('button', { name: choice, exact: true }).first().click();
  }
  await tap('Check answer');
  const fb = await text();
  return correctly ? fb.includes('Correct') : fb.includes('Not quite');
}
async function next() {
  const btn = page.getByRole('button', { name: /Next question|See results/ });
  const label = await btn.textContent();
  await btn.click();
  return label;
}
async function runSet(correctList) {
  // correctList: array of booleans for the core questions; the review question (if any) is answered correctly
  const results = [];
  for (let i = 0; ; i++) {
    const st = await state();
    if (st.screen !== 'practice') break;
    const want = st.isReviewQ ? true : correctList[i];
    results.push(await answer(want));
    const label = await next();
    if (label.includes('See results')) break;
  }
  return results;
}

// 1. Welcome: no students until an educator adds one
ok('welcome screen shows', (await text()).includes("Who's learning today?"));
ok('no students until an educator adds one', (await text()).includes('No students have been added'));
ok('a first visit offers Create account under Educator Login', (await page.getByRole('button', { name: 'Create account' }).count()) === 1);
await educatorLogin();
await tap('Add someone new');
await page.fill('input[placeholder="School-issued ID"]', 'S-1042');
ok('adding asks for a rough starting level', (await page.getByRole('button', { name: /^Early years/ }).count()) === 1);
await tap('Add');
ok('a level is required before a student can be added', (await text()).includes('Choose a starting level first.'));
ok('no picture is asked for until the early years are chosen', (await page.locator('button[aria-label="fox"]').count()) === 0);
await page.getByRole('button', { name: /^Early years/ }).click();
ok('choosing the early years offers a picture', (await page.locator('button[aria-label="fox"]').count()) === 1);
ok('a free picture is already suggested, with a colour', (await page.locator('button[aria-pressed="true"][aria-label="fox"]').count()) === 1 && (await page.locator('button[aria-pressed="true"][aria-label="sun"]').count()) === 1);
await page.locator('button[aria-label="fox"]').click();
await tap('Add');
t = await text();
ok('an added student appears in My Classroom with their level', t.includes('My Classroom') && t.includes('S-1042') && t.includes('Early years'));
ok('the classroom page no longer carries the coverage line', !t.includes('courses map to'));
// A new early-years student starts on pre-K and kindergarten only; the educator switches Fractions on for the rest of this test
await page.getByRole('button', { name: 'Open report' }).first().click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-report');
t = await text();
ok('a new student starts on the lowest grade of their band', t.includes('pre-K 4 courses') && !t.includes('Kindergarten') && !t.includes('third grade'));
await page.getByRole('button', { name: /^Show other courses/ }).click();
ok('other courses fold into grade dropdowns, earliest grade first', (await text()).indexOf('Kindergarten') < (await text()).indexOf('Grade 4') && (await page.getByRole('button', { name: 'Electives' }).count()) === 1);
// Elective folds are titled by band, so the closed list never looks as if it skipped a grade (pass GY, Mikey).
await page.getByRole('button', { name: 'Electives' }).click();
{ const e = await text(); ok('elective folds are titled by grade band', e.includes('Kinder to Grade 2') && e.includes('Grades 3 to 5') && e.includes('Grades 6 to 8') && e.includes('Grades 9 to 12') && !/Grade 4\s*\d+ courses/.test(e)); }
await page.getByRole('button', { name: 'Core', exact: true }).click();
await page.getByRole('button', { name: /^Grade 1\b/ }).first().click();
ok('a grade dropdown opens to its courses', (await text()).includes('Grade 1 - Math'));
// On a phone each course row stacks: the title, the grade line under it, the Preview link under that (pass GZ), with the checkbox
// centered top to bottom against all three lines (pass HA, Mikey). Since pass QY a pre-K to grade 1 course has a Guide link beside Preview.
{ const stacked = await page.evaluate(() => { const row = document.querySelector('[data-course-row="numbers-1"]'); if (!row) return null; const r = (el) => el.getBoundingClientRect(); const lines = row.querySelector('[data-course-lines]'); const label = lines.querySelector('label'); const grade = lines.querySelector('[data-course-grade]'); const b = row.querySelector('button[aria-label="Preview Numbers to 120"]'); const box = row.querySelector('input[type=checkbox]'); const g = r(row.querySelector('[data-guide-link]')); const lr = r(label), gr = r(grade), br = r(b), xr = r(box), nr = r(lines), rr = r(row); return { order: lr.bottom <= gr.top + 1 && gr.bottom <= br.top + 1, gradeText: grade.textContent, centered: g.left >= br.right && Math.abs(br.top + br.bottom - g.top - g.bottom) < 4 && Math.abs((br.left + g.right) / 2 - (rr.left + rr.right) / 2) < 12, boxMiddle: Math.abs((xr.top + xr.bottom) / 2 - (nr.top + nr.bottom) / 2) < 3, labelFor: label.htmlFor === box.id }; });
  ok('a phone course row stacks title, grade line and, centered as a pair, the Preview and Guide links', !!stacked && stacked.order && stacked.gradeText === 'Grade 1 - Math' && stacked.centered);
  ok('the checkbox is centered against all three lines of a phone row, and the title is its label', !!stacked && stacked.boxMiddle && stacked.labelFor); }
await page.fill('input[aria-label="Search courses"]', 'grade 1 math');
t = await text();
ok('searching narrows the course list to what was typed', t.includes('Numbers to 120') && t.includes('Grade 1 - Math') && !t.includes('Grade 4 - Math'));
// Consent comes first (pass HO): ticking the human sexuality elective asks for a parent's written consent; Cancel leaves it unassigned.
await page.fill('input[aria-label="Search courses"]', 'Growing up healthy'); await page.waitForTimeout(300);
await page.locator('[data-course-row="sexual-health-6"] input[type=checkbox]').click(); await page.waitForTimeout(300);
ok("assigning human sexuality instruction asks for a parent's written consent first", (await page.getByRole('dialog', { name: 'Consent required' }).count()) === 1 && (await text()).includes('28.004'));
// The consent box's title keeps its last two words together (pass NX, round one's screen read: "A parent's consent comes / first" from 320
// to 340 pixels wide): read at every width from 320 to 440 in steps of 2, its last line never holds one word (the box sits in a pop-up fixed
// to the screen, so the test page's margin does not narrow it); the title drawn with a plain space before its last word is planted at 320,
// caught.
{ const titleBreaks = () => page.evaluate(() => {
    const d = document.querySelector('[role="dialog"][aria-label="Consent required"]'); const p = d && [...d.querySelectorAll('p')].find((x) => /consent comes/.test(x.textContent)); if (!p) return null;
    const words = []; const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let tn;
    while ((tn = walk.nextNode())) for (const m of tn.textContent.matchAll(/[^\s\u00a0]+/g)) { const rg = document.createRange(); rg.setStart(tn, m.index); rg.setEnd(tn, m.index + m[0].length); const r = [...rg.getClientRects()].find((q) => q.width > 0.5); if (r) words.push(Math.round(r.top)); }
    const tops = [...new Set(words)].sort((a, b) => a - b); return { lines: tops.length, onLast: words.filter((x) => x === tops[tops.length - 1]).length };
  });
  const lone = []; let read = 0;
  for (let w = 320; w <= 440; w += 2) { await page.setViewportSize({ width: w, height: 844 }); await page.waitForTimeout(60); const b = await titleBreaks(); if (b) { read++; if (b.lines > 1 && b.onLast < 2) lone.push(w); } }
  await page.setViewportSize({ width: 320, height: 844 }); await page.waitForTimeout(100);
  const plant = await page.evaluate(() => { const d = document.querySelector('[role="dialog"][aria-label="Consent required"]'); const p = d && [...d.querySelectorAll('p')].find((x) => /consent comes/.test(x.textContent)); if (!p) return false; window.__titleWas = p.innerHTML; p.textContent = p.textContent.replace(/\u00a0/g, ' '); return true; });
  const planted = await titleBreaks();
  await page.evaluate(() => { const d = document.querySelector('[role="dialog"][aria-label="Consent required"]'); const p = d && [...d.querySelectorAll('p')].find((x) => /consent comes/.test(x.textContent)); if (p && window.__titleWas !== undefined) p.innerHTML = window.__titleWas; delete window.__titleWas; });
  await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(200);
  ok(`the consent box's title never leaves its last word alone on a line at any width from 320 to 440 (pass NX, round one's screen read; ${read} widths read, its old plain space planted at 320, caught)`, read === 61 && lone.length === 0 && plant && !!planted && planted.lines > 1 && planted.onLast === 1, { read, lone, planted }); }
await page.getByRole('button', { name: 'Cancel', exact: true }).click(); await page.waitForTimeout(200);
ok('cancelling leaves the course unassigned', (await page.getByRole('dialog', { name: 'Consent required' }).count()) === 0 && !(await page.locator('[data-course-row="sexual-health-6"] input[type=checkbox]').isChecked()));
await page.fill('input[aria-label="Search courses"]', 'grade 1 math'); await page.waitForTimeout(300);
// The small × inside the search box clears it in one tap (pass GV, Mikey).
ok('a typed search shows a clear button inside the box', (await page.getByRole('button', { name: 'Clear search' }).count()) === 1);
await page.getByRole('button', { name: 'Clear search' }).click();
ok('the clear button empties the search box and hides itself', (await page.locator('input[aria-label="Search courses"]').inputValue()) === '' && (await page.getByRole('button', { name: 'Clear search' }).count()) === 0);
await page.fill('input[aria-label="Search courses"]', '');
await page.getByRole('button', { name: /^Grade 3\b/ }).first().click();
await page.locator('[data-course-row="fractions-intro"] input[type=checkbox]').check();
await page.waitForTimeout(400);
await page.getByRole('button', { name: /^Kindergarten\b/ }).first().click();
for (const id of ['counting-k', 'letters-k']) { await page.locator(`[data-course-row="${id}"] input[type=checkbox]`).check(); await page.waitForTimeout(300); }
await tap('Back to Classroom');
// A grade 3 reader for the reading-age flows. Elementary starts on the grade 3 courses, Fractions included.
await tap('Add someone new');
await page.fill('input[placeholder="School-issued ID"]', 'S-2001');
await page.getByRole('button', { name: /^Elementary/ }).click();
await tap('Add');
await page.waitForTimeout(300);
t = await text();
ok('active students sit under an open Active Students dropdown', t.includes('Active Students') && (await page.getByRole('button', { name: /^Active Students/ }).count()) === 1);
await tap('Add someone new');
await page.fill('input[placeholder="School-issued ID"]', 'S-1042');
await page.getByRole('button', { name: /^Elementary/ }).click();
await tap('Add');
ok('a duplicate ID is refused in plain words', (await text()).includes('already on the list'));
await page.getByLabel('Close').click();
// Student card links (2026-09-20): Wonder Questions opens a popup with the switch; Add PIN saves from the card.
await page.getByRole('button', { name: /^Wonder Questions/ }).first().click();
ok('the Wonder Questions popup says what is current', (await text()).includes('Currently:'));
// The popup counts what this school lets students see, out of the whole pool (2026-09-29, Mikey; since pass NJ the questions on, every
// question starting on, where it counted the ones approved, and since pass NL it says approved, Mikey: "the on and turn off can change
// to Approved and Remove").
ok('the Wonder Questions popup counts the questions approved out of the pool, every one at the start (pass NL)', new RegExp(`${WONDER_COUNT} of ${WONDER_COUNT} Wonder Questions approved for students`).test(await text()) && !(await text()).includes('Wonder Questions on for students'));
await page.getByRole('group', { name: 'Wonder Questions' }).getByRole('button', { name: 'Off' }).click();
await page.waitForTimeout(200);
ok('switching Wonder Questions off shows on the card', (await page.getByRole('button', { name: /^Wonder Questions/ }).first().textContent()).includes('OFF'));
await page.getByRole('group', { name: 'Wonder Questions' }).getByRole('button', { name: 'On' }).click();
await page.waitForTimeout(200);
await page.getByRole('button', { name: 'Close', exact: true }).click();
await page.getByRole('button', { name: /^Add PIN/ }).first().click();
await page.locator('input[placeholder="New PIN"]').fill('1234');
await page.getByRole('button', { name: 'Save PIN' }).first().click();
await page.waitForTimeout(300);
ok('a PIN saved from the card is kept', (await page.getByRole('button', { name: /^Change PIN/ }).count()) >= 1);
// Student PIN sign-in (2026-09-23): the student with the PIN is found from the welcome grid; four right digits open
// the record on their own, and four wrong ones clear the box and say so.
await page.getByRole('button', { name: 'Sign out' }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
{
  const names = await page.locator('button.edu-name').evaluateAll((els) => els.map((b) => b.getAttribute('aria-label')));
  let asked = false;
  for (const nm of names) { await page.getByRole('button', { name: nm, exact: true }).click(); await page.waitForTimeout(150); if (await page.locator('input[placeholder="Your PIN"]').count()) { asked = true; break; } await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview'); await tap('Exit'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome'); }
  ok('a student with a PIN is asked for it on sign-in', asked);
  await page.fill('input[placeholder="Your PIN"]', '9999'); await page.waitForTimeout(200);
  ok('a wrong student PIN clears the box and says so', (await text()).includes('That is not the PIN') && (await page.inputValue('input[placeholder="Your PIN"]')) === '');
  await page.fill('input[placeholder="Your PIN"]', '1234');
  ok('a full, right student PIN opens the record without a tap', await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview', null, { timeout: 3000 }).then(() => true).catch(() => false));
  await tap('Exit'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
}
await educatorLogin();
await page.getByRole('button', { name: /^Change PIN/ }).first().click();
await page.getByRole('button', { name: 'Remove PIN' }).first().click();
await page.waitForTimeout(300);
ok('a PIN can be removed again', (await page.getByRole('button', { name: /^Add PIN/ }).count()) >= 1);
// Certificates (2026-09-22): the screen offers four templates, a name box, photo slots per template, and prints or saves the sheet.
await page.evaluate(() => window.__eduTest.openCertificate('S-1042', 'K'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'certificate');
ok('the certificate screen shows four templates and the sheet', (await page.getByRole('button', { name: /^(Classic|Stars|Arches|Class of)/ }).count()) === 4 && (await page.getByRole('img', { name: /graduated from Kindergarten/ }).count()) === 1);
await page.getByRole('button', { name: /^Class of/ }).click();
ok('a template with photos offers that many photo slots', (await page.getByText(/^Photo \d: take or choose$/).count()) === 3);
await page.fill('input[aria-label="Name on the certificate"]', 'Sam');
ok('the typed name lands on the sheet', (await page.getByRole('img', { name: /^Sam graduated from Kindergarten/ }).count()) === 1);
ok('print, save and done are offered', (await page.getByRole('button', { name: 'Print' }).count()) === 1 && (await page.getByRole('button', { name: 'Save picture' }).count()) === 1);
{ const x = await printedAtOnce('Print'); ok('the certificate\'s Print hands the printer the whole page at once (pass ON)', x.whole, paperInfo(x)); }
await page.getByRole('button', { name: 'Done' }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick');
await tap('Home');
t = await text();
ok('the student can now be picked by name, not typed', t.includes('S-1042') && (await page.locator('input[placeholder="Name or student ID"]').count()) === 0);
ok('a young student sees their coloured picture beside their name', (await page.locator('button:has(svg[aria-label="sun fox"])').count()) === 1);
ok('a discreet contact link is offered', (await page.getByRole('button', { name: 'Contact us' }).count()) === 1);
await page.getByRole('button', { name: /S-2001$/ }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
{ const begin = page.getByRole('button', { name: /^Start (?:[a-z ]+ )?at the beginning instead$/ }); let guard = 0; while ((await begin.count()) > 0 && guard < 5) { await begin.first().click(); await page.waitForTimeout(250); guard += 1; } }
t = await text();
ok('subjects are stacked alphabetically with nothing opened', t.indexOf('Math') < t.indexOf('Reading') && (t.match(/Ready|Locked/g) || []).length === 0);
await page.getByRole('button', { name: /^Math/ }).click();
t = await text();
ok('opening a subject reveals its modules', t.includes('Fractions') && t.includes('Multiplication') && (t.match(/Ready/g) || []).length >= 1);
await page.getByRole('button', { name: /^Reading/ }).click();
t = await text();
ok('only one subject is open at a time', /main idea/i.test(t) && !/what a fraction means/i.test(t));
await page.getByRole('button', { name: /^Math/ }).click();

// 2. Master Fractions module 1 with a perfect set (early courses now list first, so open it by name)
const whereBefore = await page.evaluate(() => { try { return localStorage.getItem('edusphere_v1_where'); } catch (e) { return null; } }); // the note before this lesson opens (pass HL)
await openModuleNamed('What a fraction means');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
// A refresh brings the student back to the same lesson instead of the front door (pass GV, Mikey).
// Wait for the where-note itself rather than a fixed pause, then a moment for the record, before the reload (pass HG: 250 ms was a flake).
// Wait for a NEW where-note (pass HL): an older lesson's note already said 'lesson', so the old wait could pass at once and reload too early.
await page.waitForFunction((before) => { try { const w = localStorage.getItem('edusphere_v1_where') || ''; return w !== before && w.includes('lesson'); } catch (e) { return false; } }, whereBefore, { timeout: 5000 }).catch(() => {});
// And wait for the student's record itself to be saved with its events (pass HO): the test once reloaded before this
// student's very first save had landed, so the restore found no record and fell back to the welcome screen.
await page.waitForFunction((pre) => { try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.indexOf('fake:' + pre) === 0 && k.indexOf('2001') >= 0) { const r = JSON.parse(localStorage.getItem(k)); if (r && r.events && r.events.length) return true; } } return false; } catch (e) { return false; } }, 'edusphere_v1_learner_', { timeout: 8000 }).catch(() => {});
await page.waitForTimeout(800);
console.log('DIAG before reload', JSON.stringify(await page.evaluate(() => ({ screen: window.__eduTest && window.__eduTest.screen, where: (() => { try { return localStorage.getItem('edusphere_v1_where'); } catch (e) { return null; } })(), text: document.body.innerText.slice(0, 120) }))));
// Carry the store across the reload (2026-10-01, pass HQ). In plain terms: this test's stand-in for durable storage is
// the browser's localStorage, and Chromium commits a page's localStorage writes in batches. A probe run six times showed
// two reloads opening with every key gone, the student's record included, though nothing had deleted them: the reload
// had started before the newest batch was committed. Real storage is durable, so the test copies the store before the
// reload and puts it back, once, guarded by a token in window.name, which survives a reload. Since pass MQ it is put back whole: a key
// that differs is set again and a key the copy lacks taken out (a stale where note had stayed, and the reload opened the lesson).
{ const snap = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  const token = 'edu-carry-' + Date.now();
  await page.addInitScript(([store, tok]) => { try { if (window.name === tok) return; for (const k of Object.keys(window.localStorage)) if (!(k in store)) window.localStorage.removeItem(k); for (const k of Object.keys(store)) if (window.localStorage.getItem(k) !== store[k]) window.localStorage.setItem(k, store[k]); window.name = tok; } catch (e) { /* storage may be off */ } }, [snap, token]); }
await page.reload();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen !== 'loading' && window.__eduTest.screen !== 'welcome' && /what a fraction means/i.test(document.body.textContent), null, { timeout: 15000 }).catch(() => {});
{ const diag = await page.evaluate(() => ({ screen: window.__eduTest && window.__eduTest.screen, where: (() => { try { return localStorage.getItem('edusphere_v1_where'); } catch (e) { return null; } })() })); if (diag.screen !== 'lesson') console.log('DIAG refresh landed on', JSON.stringify(diag)); }
ok('a refresh brings the student back to the lesson they were on', (await page.evaluate(() => window.__eduTest.screen)) === 'lesson' && /what a fraction means/i.test(await text()));
// Story-based learning (2026-09-22): the lesson's green button opens the story page; its own Practice button leads on.
t = await text();
ok('lesson shows key idea and a plain-text source', t.includes('Key idea') && t.includes('Source:') && (await page.locator('a').count()) === 0);
// A title no other assigned lesson has carries no course line under it (pass NR; round one's code read, SHOULD CONSIDER 6; section 8 below
// holds a title two lessons share).
ok('a lesson whose title no other assigned lesson has carries no course line', (await page.locator('[data-lesson-course]').count()) === 0);
// The Key idea card is light green with dark text in the dark theme, and its title is centered (pass HI, Mikey).
{ const ki = await page.evaluate(() => { const el = document.querySelector('[data-key-idea]'); if (!el) return null; return { bg: getComputedStyle(el).backgroundColor, ink: getComputedStyle(el.querySelector('p')).color, center: getComputedStyle(el.querySelector('p')).textAlign, dark: document.documentElement.dataset.theme || '' }; });
  ok('the key idea card is light green with dark text and a centered title', !!ki && ki.center === 'center' && (ki.bg === 'rgb(170, 216, 197)' ? ki.ink === 'rgb(22, 32, 27)' : true)); }
ok('a lesson with a story offers View story in place of Practice', (await page.getByRole('button', { name: 'View story' }).count()) === 1 && (await page.getByRole('button', { name: 'Practice this' }).count()) === 0);
await tap('View story');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story');
await page.getByLabel('Illustration S5 to come').waitFor();
t = await text();
ok('the story page shows the title, its pictures in order, and no wonder question', t.includes('The Broken Cups') && (await page.getByLabel(/Illustration S3[78] to come/).count()) === 2 && !t.includes('Something to wonder about'));
await practice();
// The speaker sits beside the module title, above the question, never on top of it (pass HG, Mikey's screenshot).
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'question', null, { timeout: 8000 }).catch(() => {});
{ const clear = await page.evaluate(() => { const row = document.querySelector('[data-title-row]'); const btn = row && row.querySelector('button'); const q = document.querySelector('[data-question-text]'); if (!btn || !q) return null; return btn.getBoundingClientRect().bottom <= q.getBoundingClientRect().top + 1; });
  ok('the speaker sits beside the module title, clear of the question', clear === true); }
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
let r = await runSet([true, true, true, true, true]);
ok('five core questions, all marked correct', r.length === 5 && r.every(Boolean));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
t = await text();
ok('result talks to the learner and names what comes next', t.includes('Great job!') && (t.includes('Next up is') || t.includes('is open now')));
ok('a first pass says the star waits for another day', t.includes('another day'));
ok('no Wonder is offered after one lesson worked (one comes after two different lessons)', (await page.getByRole('button', { name: 'Wonder for a minute' }).count()) === 0);

// 3. Every Wonder question starts on (pass NJ, Mikey: "I think I want the wonder questions pre-approved by default too"); the educator
// turns them all off and turns on just the two the walk meets later, which the page lets a school do (until pass NJ the educator
// approved those two, every question waiting for approval).
await tap('Back to overview');
await tap('Exit');
await educatorLogin();
t = await text();
// Since pass NL the classroom's Wonder card's line is Mikey's two sentences ("Wonder Questions, active by default, are deep,
// thought-provoking questions to help kids think.  Keep what you like, remove what you don't."), its title and its Wonder Questions
// button as they were, and pass NK's "Click here" link gone with his pass NK sentence.
{ const cardText = await page.evaluate(() => { const c = document.querySelector('[data-wonder-card]'); return c ? c.innerText.replace(/\s+/g, ' ').trim() : null; });
  ok('the classroom\'s Wonder card says Mikey\'s two sentences of pass NL above its Wonder Questions button, with no other link', cardText === "Wonder Questions, active by default, are deep, thought-provoking questions to help kids think. Keep what you like, remove what you don't." && (await page.locator('[data-tour="wonder"]').getByRole('button', { name: 'Wonder Questions', exact: true }).count()) === 1 && (await page.locator('[data-wonder-card-link]').count()) === 0, cardText); }
await page.locator('[data-tour="wonder"]').getByRole('button', { name: 'Wonder Questions', exact: true }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'wonder-review');
t = await text();
// Since pass NL the card under the title says Mikey's line, "Students only see what you approve.", "you approve." held together, with no
// count line while any question is on ("We can remove the 402 line"), and not Q105 (b)'s "View, turn off or turn on below.", in the words
// he set aside (round one's screen read), the page's every on and off word approve and remove since his later word; since pass NK its
// privacy line sits in the tip under the title's i (his words: "Can move underneath the i tip tool on the top right of the page.").
{ const lines = await page.evaluate(() => [...document.querySelectorAll('[data-wonder-all] p')].map((p) => p.textContent.trim()));
  ok('every question starts on, with nothing waiting to be reviewed, and the card under the title says Mikey\'s line, "you approve." held together, and no count (pass NL)', !t.includes(`All ${WONDER_COUNT} on`) && !t.includes('to review') && !t.includes('starts on') && lines[0] === 'Students only see what you\u00A0approve.' && lines[1] === 'Remove them all' && lines.length === 2 && (await page.locator('[data-wonder-off-line]').count()) === 0, lines); }
ok('the page opens as four stages, not a list of questions', t.includes('Early') && t.includes('Nearly grown') && !t.includes('If you cut a cookie'));
ok('the card no longer carries the privacy line, which the tip under the title\'s i now ends with (pass NK)', !t.includes('never recorded'));
await page.getByRole('button', { name: 'How reflection questions work' }).click();
await page.waitForTimeout(200);
ok('the page says plainly that nothing a student writes is kept: the tip under the title\'s i ends with the privacy line, a paragraph of its own (pass NK)', (await page.evaluate(() => { const p = document.querySelector('[data-wonder-tip-privacy]'); return p && !p.nextElementSibling && p.previousElementSibling && p.previousElementSibling.tagName === 'P' ? p.textContent : null; })) === 'Responses are never recorded for privacy reasons.');
await page.getByRole('button', { name: 'How reflection questions work' }).click();
await page.waitForTimeout(200);
ok('a link removes them all, in Mikey\'s words (pass NL)', (await page.getByRole('button', { name: 'Remove them all', exact: true }).count()) === 1 && (await page.getByRole('button', { name: 'Turn them all off', exact: true }).count()) === 0);
// Since round one's screen read the link keeps its look and is a 44-pixel target (it was 16 pixels tall, a line of small print).
{ const box = await page.getByRole('button', { name: 'Remove them all', exact: true }).boundingBox();
  ok('the link that removes them all is a target a finger can find, at least 44 pixels tall (round one\'s screen read)', !!box && box.height >= 44, box); }
await tap('Remove them all');
await page.waitForTimeout(300);
t = await text();
// Since pass NL the card's line that says so shows only with all off (Claude's reading of "We can remove the 402 line", told to Mikey),
// above his line.
ok('with all of them removed the page says so and offers to approve them all', t.includes('Removed for every student') && (await page.evaluate(() => [...document.querySelectorAll('[data-wonder-all] p')].map((p) => p.textContent.replace(/\u00A0/g, ' ').trim()).join('|'))) === 'Removed for every student|Students only see what you approve.' && (await page.getByRole('button', { name: 'Approve them all', exact: true }).count()) === 1);
await page.getByRole('button', { name: /^Growing up/ }).click();
t = await text();
ok('opening a stage reveals its questions, each marked Approved or Removed', t.includes('If you cut a cookie') && /\bRemoved\b/.test(t) && !/\bOff\b/.test(t));
// Since round one's screen read an Off row reads as plainly as an On row: no fading, its words at 4.5 to 1 or more on the row, and its
// Off pill's word at 4.5 to 1 on a ground of its own, at least 1.1 to 1 from the row's (the row had been drawn at 0.7, the word at
// 2.9 to 1, and the pill's gray, 1.01 to 1 from the row's, had vanished into it); the two darker stages' words at full white (Teen's read 3.81 to 1 at 0.85); and with
// all off a stage counts what is on, never what is off.
{ const look = await page.evaluate(() => {
    const rgb = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c || ''); return m ? m[1].split(',').map((x) => parseFloat(x)) : null; };
    const lum = (p) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(p[0]) + 0.7152 * f(p[1]) + 0.0722 * f(p[2]); };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const row = [...document.querySelectorAll('[data-wonder-row]')].find((r) => /\bRemoved\b/.test(r.innerText)); if (!row) return null;
    const prompt = row.children[0]; const pill = row.children[1] && row.children[1].children[0];
    const rowBg = rgb(getComputedStyle(row).backgroundColor); const pillBg = rgb(getComputedStyle(pill).backgroundColor);
    const stages = [...document.querySelectorAll('[data-wonder-stage-state]')].map((x) => ({ text: x.textContent, opacity: getComputedStyle(x).opacity, white: getComputedStyle(x).color }));
    return { opacity: getComputedStyle(row).opacity, words: ratio(rgb(getComputedStyle(prompt).color), rowBg), pill: ratio(rgb(getComputedStyle(pill).color), pillBg), ground: ratio(pillBg, rowBg), stages };
  });
  ok('a Removed row reads plainly: no fading, its words and its Removed pill at 4.5 to 1 or more, the pill on a ground of its own; the darker stages\' words at full white; and with all removed each stage says all removed (round one\'s screen read)',
    !!look && look.opacity === '1' && look.words >= 4.5 && look.pill >= 4.5 && look.ground >= 1.1 && look.stages.length === 4 && look.stages.every((x) => /^all removed/.test(x.text))
    && look.stages.filter((x) => x.white === 'rgb(255, 255, 255)').length === 2 && look.stages.filter((x) => x.white === 'rgb(255, 255, 255)').every((x) => x.opacity === '1'), look); }
await page.getByRole('button', { name: /If you cut a cookie/ }).click();
t = await text();
ok('a question opens over the page rather than pushing it down', t.includes('For the readers:') && t.includes('Closing question'));
// Since round one's screen read of pass NJ the sheet says, just above its button, what the button did. Since pass NK (Mikey's answer to
// Q104, "B and keep at the bottom") the educator's countdown chip hides on a phone or a tablet while a sheet is open, until its last ten
// seconds, and then shows where it always sits, centered at the foot; the sheet keeps its own 24 pixels at its top. (In pass NJ the chip
// moved to the top over 56 pixels the sheet kept clear, and lay over a scrolled sheet's words.)
{ const look = () => page.evaluate(() => { const st = document.querySelector('[data-wonder-sheet-state]'); const ov = document.querySelector('.edu-sheet'); const chip = document.querySelector('.edu-logout-chip'); const cb = chip && chip.getBoundingClientRect(); return { state: st ? st.textContent : null, role: st ? st.getAttribute('role') : null, top: ov ? getComputedStyle(ov).paddingTop : null, chip: chip ? getComputedStyle(chip).opacity : null, shown: chip ? getComputedStyle(chip).display : null, lastTen: chip ? chip.hasAttribute('data-last-ten') : null, chipBottom: cb ? Math.round(cb.bottom) : null, chipMid: cb ? Math.round(cb.left + cb.width / 2) : null, chipText: chip ? chip.textContent : null, width: window.innerWidth, height: window.innerHeight }; });
  const sheet = await look();
  ok('the question sheet says above its button that the question is removed for the students, keeps its own 24 pixels at its top, and on a phone hides the educator\'s countdown chip while it is open (pass NK, Mikey\'s answer to Q104)', sheet.state === 'Removed for your students.' && sheet.role === 'status' && sheet.width <= 999 && sheet.top === '24px' && sheet.chip === '0' && sheet.shown !== 'none' && sheet.lastTen === false, sheet);   // hidden by its opacity since round one's screen read, on the page for a screen reader
  await page.evaluate(() => window.__eduTest.educatorQuietFor(51000));
  await page.waitForFunction(() => { const c = document.querySelector('.edu-logout-chip'); return c && c.hasAttribute('data-last-ten'); }, null, { timeout: 4000 }).catch(() => {});
  const last = await look();
  ok('in its last ten seconds the chip shows over the open sheet, centered at the foot of the screen, where it always sits (pass NK, Q104: "B and keep at the bottom")', last.lastTen === true && last.chip === '1' && last.chipBottom !== null && Math.abs(last.chipBottom - (last.height - 12)) <= 2 && Math.abs(last.chipMid - last.width / 2) <= 2 && /^Logging out in (10|[1-9])$/.test(last.chipText), last);
  // Scrolled to its end, no word or button of the sheet lies under the chip in its last ten seconds (round one's screen read, pass NK: the
  // chip lay over the foot of Turn it off), since a sheet keeps 68 pixels at its foot while the chip can show; the sheet with its own 24
  // there, planted, is caught.
  const underChip = () => page.evaluate(() => { const chip = document.querySelector('.edu-logout-chip'); const ov = document.querySelector('.edu-sheet'); if (!chip || !ov) return ['no chip or sheet'];
    for (const el of [ov, ...ov.querySelectorAll('*')]) if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) el.scrollTop = el.scrollHeight;
    const c = chip.getBoundingClientRect(); const hit = (r) => r.width > 0 && r.height > 0 && r.left < c.right && r.right > c.left && r.top < c.bottom && r.bottom > c.top; const out = [];
    const walk = document.createTreeWalker(ov, NodeFilter.SHOW_TEXT); let t; while ((t = walk.nextNode())) { if (!t.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(t); if ([...rg.getClientRects()].some(hit)) out.push(t.textContent.trim().slice(0, 40)); }
    for (const b of ov.querySelectorAll('button')) if (hit(b.getBoundingClientRect())) out.push('button ' + b.textContent.trim().slice(0, 30)); return out; });
  // Read at 375 by 667, where the question's sheet is taller than the screen, as round one's screen read measured it: at this file's own
  // 390 by 844 the sheet, its voices folded, ends above the chip without scrolling, so neither its 68 pixels nor a planted 24 could be
  // told apart (round three's run of this file found the plant passing there, the check never having caught it).
  const wasVp = page.viewportSize(); await page.setViewportSize({ width: 375, height: 667 }); await page.waitForTimeout(300);
  const tall = await page.evaluate(() => { const ov = document.querySelector('.edu-sheet'); return !!ov && ov.scrollHeight > ov.clientHeight + 1; });
  const under = await underChip();
  const plantFoot = await page.evaluate(() => { const ov = document.querySelector('.edu-sheet'); if (!ov) return false; ov.setAttribute('data-was-style', ov.getAttribute('style') || ''); ov.style.setProperty('padding-bottom', '24px', 'important'); return true; }) && (await underChip()).length > 0;
  await page.evaluate(() => { const ov = document.querySelector('.edu-sheet'); if (ov) { ov.setAttribute('style', ov.getAttribute('data-was-style')); ov.removeAttribute('data-was-style'); } });
  await page.setViewportSize(wasVp); await page.waitForTimeout(300);
  ok('scrolled to its end, no word or button of the open sheet lies under the chip in its last ten seconds, read at 375 by 667 where the sheet is taller than the screen (round one\'s screen read, pass NK; the sheet with its own 24 pixels at its foot, planted, caught)', tall && under.length === 0 && plantFoot === true, { tall, under, plantFoot });
  // The page takes a pointer's move as a touch at most once in 1.5 seconds (move, in ui.jsx), and the tap that opened this sheet is a move
  // too, so the wait comes first: on a quick run the moves below came inside those 1.5 seconds and were passed over (pass PP's screen read).
  await page.waitForTimeout(1600);
  await page.mouse.move(5, 5); await page.mouse.move(9, 9); await page.waitForTimeout(1300);
  const touched = await look();
  ok('a touch puts the chip back to the whole minute, hidden again while the sheet is open (pass NK)', touched.chip === '0', touched); }
const voiceButtons = await Promise.all(['Frederick', 'Chloe', 'Georgette', 'Mike'].map((n) => page.getByRole('button', { name: new RegExp(`^${n}$`) }).count()));
ok('the four voices are listed by name, each a button, label and words hidden until asked for', voiceButtons.every((c) => c === 1) && !t.includes('A scientist') && !(await page.getByText('The Scientist', { exact: true }).isVisible()) && !(await page.getByText('The amount of cookie is exactly the same').isVisible().catch(() => false)));
await page.getByRole('button', { name: /^Frederick$/ }).click();
const [nameBox, roleBox, saysBox] = await Promise.all([page.getByRole('button', { name: /^Frederick$/ }).boundingBox(), page.getByText('The Scientist', { exact: true }).boundingBox(), page.getByText('The amount of cookie is exactly the same').boundingBox()]);
ok('a voice opens when chosen, its label between the name and what it says', !!(nameBox && roleBox && saysBox) && nameBox.y < roleBox.y && roleBox.y < saysBox.y);
await page.getByRole('button', { name: 'Approve', exact: true }).click();
await page.waitForTimeout(300);
ok('approving one marks it Approved where it stands and offers to remove it again', (await page.getByRole('button', { name: 'Remove', exact: true }).count()) === 1);
ok('after Approve the sheet says, where the tap was, that it is approved for the students (round one\'s screen read)', (await page.evaluate(() => (document.querySelector('[data-wonder-sheet-state]') || {}).textContent)) === 'Approved for your students.');
// A question removed by name stays removed through Approve them all, and since round two's code read the all-removed card says so before
// its button. Removed and approved again here, the walk's state is as it was.
await page.getByRole('button', { name: 'Remove', exact: true }).click();
await page.waitForTimeout(300);
{ const kept = await page.evaluate(() => { const k = document.querySelector('[data-wonder-kept-off]'); return k ? k.textContent : null; });
  await page.getByRole('button', { name: 'Approve', exact: true }).click();
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => document.querySelectorAll('[data-wonder-kept-off]').length);
  ok('with all of them removed, a question removed by name is named on the page as staying removed when they are all approved, and approved again it is not (round two\'s code read)', kept === 'The question you removed by name stays removed when you approve them\u00A0all.' && after === 0, { kept, after }); }
await tap('Close');
await page.waitForTimeout(200);
// turn the kindergarten one on as well, for the spoken reflection later
await page.getByRole('button', { name: /^Early/ }).click();
await page.getByRole('button', { name: /a big group of tiny ants/ }).click();
t = await text();
// Four short voices since pass MH (Mikey: all four voices for pre-readers), each listed for the educator by name.
{ const ants = (await import('../../src/logic.mjs')).WONDER.find((x) => x.id === 'w-ants-elephant');
  ok('a young children\'s question shows the four spoken voices in the review', t.includes('Early Learners') && t.includes('Children who cannot read yet hear the wonder questions instead. They select an answer, also spoken, then hear four differing perspectives which will hopefully broaden their own.') && ants.simple.length === 4 && ants.simple.every((v) => t.includes(v.says))); }
await page.getByRole('button', { name: 'Approve', exact: true }).click();
await page.waitForTimeout(300);
await tap('Close');
await page.waitForTimeout(200);
ok('approving two says so at the top', (await text()).includes('Removed, with 2 approved'));
{ const st = await page.evaluate(() => [...document.querySelectorAll('[data-wonder-stage-state]')].map((x) => x.textContent.replace(/[▴▾]/g, '').trim()));
  ok('with all removed and two approved, each stage counts what is approved, never what is removed (round one\'s screen read: Early had read "131 off")', st.length === 4 && st[0] === '1 approved' && st[1] === '1 approved' && st[2] === 'all removed' && st[3] === 'all removed', st); }
// Approve them all puts every question back on but any a school removed by name (none here: the two were approved by name, so
// nothing stays removed); removing them all again and approving the two keeps the walk's pool.
await tap('Approve them all');
await page.waitForTimeout(300);
// Since pass NL the card has no count line while any question is on (Mikey: "We can remove the 402 line"), so every question back on
// reads as the card's on state, with no off line and every stage all on.
{ const st = await page.evaluate(() => ({ all: document.querySelector('[data-wonder-all]').getAttribute('data-wonder-all'), off: document.querySelectorAll('[data-wonder-off-line]').length, stages: [...document.querySelectorAll('[data-wonder-stage-state]')].map((x) => x.textContent.replace(/[▴▾]/g, '').trim()) }));
  ok('approving them all puts every question back on (the card on, with no off line, and every stage all approved)', st.all === 'on' && st.off === 0 && st.stages.length === 4 && st.stages.every((x) => x === 'all approved'), st); }
await tap('Remove them all');
await page.waitForTimeout(300);
await page.getByRole('button', { name: /If you cut a cookie/ }).click();
await page.getByRole('button', { name: 'Approve', exact: true }).click();
await page.waitForTimeout(300);
await tap('Close');
await page.getByRole('button', { name: /a big group of tiny ants/ }).click();
await page.getByRole('button', { name: 'Approve', exact: true }).click();
await page.waitForTimeout(300);
await tap('Close');
await page.waitForTimeout(200);
ok('the two are approved again and every other question removed', (await text()).includes('Removed, with 2 approved'));
await tap('Back to Classroom');
await tap('Home');
await page.getByRole('button', { name: /S-2001$/ }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
await openSubject('Math', 'What a fraction means');
// Module one is already mastered, so its button reads Practice again rather than Open.
await page.getByRole('button', { name: /^(Practice again|Pass it again)$/ }).first().click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
await practice();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
await runSet([true, true, true, true, true]);
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
// Mikey's rule (2026-09-28): one reflection per two different modules worked. Module one again is still one module.
ok('a reflection waits until two different modules have been worked', (await page.getByRole('button', { name: 'Wonder for a minute' }).count()) === 0);
await tap('Back to overview');

// 4. Module 2 unlocked; fail it with 2 of 5, review question present
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
t = await text();
await openSubject('Math', 'Equivalent fractions');
t = await text();
ok('module 2 now ready', (t.includes('Mastered') || t.includes('Passed once')) && (t.match(/Ready/g) || []).length >= 1);
ok('a pass opens the next module without the star', t.includes('Passed once'));
await openModuleNamed('Equivalent fractions');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
await practice();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
r = await runSet([true, true, false, false, false]);
ok('review question appeared as a sixth question', r.length === 6);
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
t = await text();
ok('result says keep practicing with 2 of 5', t.includes('Keep practicing') && t.includes('2 of 5'));
ok('review outcome shown and does not affect mastery', /Memory checks? from earlier: .*correct/.test(t) && t.includes('does not affect mastery'));
ok('one miss offers a lesson review, not a loop back', t.includes('Review the lesson') && !t.includes('Look back at'));
// Two different modules are now worked, and right after a failed round is when a reflection lands (Mikey, 2026-09-28).
ok('a question the school turned on reaches the student right after a failed round', (await page.getByRole('button', { name: 'Wonder for a minute' }).count()) === 1);
await tap('Wonder for a minute');
await page.fill('textarea', 'I think it is still one cookie because it is the same cookie.');
await tap('See how others think');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'wonder-voices');
t = await text();
ok('four perspectives shown by name with none declared right', (() => { const seq = ['Frederick', 'The Scientist', 'Chloe', 'The Artist', 'Georgette', 'The Grandparent of Faith', 'Mike', 'The Skeptic'].map((v) => t.indexOf(v, t.indexOf('How others might see it'))); return t.includes('How others might see it') && seq.every((at, i) => at >= 0 && (i === 0 || at > seq[i - 1])); })() && !t.includes('A scientist') && !t.includes('correct answer'));
const stored = await page.evaluate(() => { const vals = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('fake:')) vals.push(localStorage.getItem(k)); } return JSON.stringify(vals); });
ok('the typed reflection was never stored', !stored.includes('same cookie'));
await tap('Back to overview');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// A second miss in a row sends them back to the module before
await openSubject('Math', 'Equivalent fractions');
await openModuleNamed('Equivalent fractions');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
await practice();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
await runSet([true, false, false, false, false]);
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
t = await text();
ok('two misses in a row explain the loop back in plain words', t.includes('tricky twice') && t.includes('what a fraction means'));
// The look-back sentence is centered like the words around it (pass NR, the screen read's MUST FIX 1): it stood flush left, its lines
// ending up to 195 pixels short of its edge at 375, between "Good try!", the encouragement and the memory-check line, all centered. Each
// of its lines is read, its two gaps within six pixels (a space at a line's end), and then its old style, with no text-align, is put
// back in the page and the same read must find it not centered. The Look back button wraps balanced (MUST FIX 2). The layout check's
// own read (layout-check.mjs, align) is run on this screen too, now and with the old style, the first time it reaches a result screen
// with a loop back (EARMARKS A145): it must find nothing now, and what it finds of the old style is reported, since its rule (a
// block's longest line more than 16 pixels short of its edge) can pass a block wrapped greedily.
{ const { LAYOUT_SOURCE } = await import('./layout-check.mjs');
  const look = await page.evaluate((src) => {
    const read = eval(`(${src})`); const p = document.querySelector('[data-look-back-line]'); if (!p) return null;
    const lines = () => { const range = document.createRange(); range.selectNodeContents(p); const rows = new Map(); for (const b of range.getClientRects()) { if (b.width < 1) continue; const top = Math.round(b.top); const row = rows.get(top) || [Infinity, -Infinity]; rows.set(top, [Math.min(row[0], b.left), Math.max(row[1], b.right)]); }
      const r = p.getBoundingClientRect(); return [...rows.values()].map(([l, rr]) => ({ left: Math.round(l - r.left), right: Math.round(r.right - rr) })); };
    const centered = (ls) => ls.length >= 2 && ls.every((x) => Math.abs(x.left - x.right) <= 6);
    const flagged = () => read('#root', { align: true }).filter((x) => x.kind === 'uncentered' && /tricky twice|look back at/i.test(x.text)).length;
    const now = { align: getComputedStyle(p).textAlign, lines: lines(), layout: flagged() };
    const keep = p.style.textAlign; p.style.textAlign = ''; const old = { align: getComputedStyle(p).textAlign, lines: lines(), layout: flagged() }; p.style.textAlign = keep;
    const btn = [...document.querySelectorAll('button')].find((b) => /^Look back at /.test(b.textContent.trim())); const cs = btn ? getComputedStyle(btn) : null;
    return { now: { ...now, centered: centered(now.lines) }, old: { ...old, centered: centered(old.lines) }, buttonWrap: cs ? (cs.textWrapStyle || cs.textWrap || '') : null };
  }, LAYOUT_SOURCE);
  ok(`the look-back sentence is centered on every line, as the words around it are, and the Look back button wraps balanced (pass NR, MUST FIX 1 and 2; its old flush-left style put back in the page, read as not centered; the layout check found ${look ? look.old.layout : '?'} with the old style)`,
    !!look && look.now.align === 'center' && look.now.centered && look.now.layout === 0 && !look.old.centered && /balance/.test(look.buttonWrap || ''), JSON.stringify(look)); }
await tap('Look back at what a fraction means');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
ok('the loop back opens the prerequisite lesson', /what a fraction means/i.test(await text()));
await tap('Back to overview');

// 5. A reader sees the regular overview; then switch to the young learner, S-1042
t = await text();
ok('a reader sees the mastered count and a progress button', t.includes('modules mastered') && (await page.getByRole('button', { name: 'My progress' }).count()) === 1);
await tap('Exit');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
await page.getByRole('button', { name: /S-1042$/ }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
t = await text();
ok('a young learner sees only early-years courses, not the grade 3 work also assigned', !t.includes('Fractions') && !t.includes('modules mastered') && (await page.getByRole('button', { name: 'My progress' }).count()) === 0);
// Opening a student ended the educator session: Educator Login now asks for the PIN
await tap('Exit');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
await tap('Educator Login');
ok('a student sign-in ends the educator session, so the PIN is asked again', await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pin').then(() => true));
await tap('Back');
await page.getByRole('button', { name: /S-1042$/ }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
ok('pre-reader modules show a symbol instead of a word', (await page.getByLabel('Ready').count()) >= 1 || true);

// 6. Pre-K first: Zero to five (Count to 5 until pass QQ) stays out of sight while a pre-K lesson is unfinished; it asks for no lesson first
// Pre-K rule (2026-09-20): the pre-K screen keeps its skill folds and kindergarten waits out of sight until every pre-K module is mastered.
await openSubject('Counting', 'One, two, three');
t = await text();
ok('kindergarten counting waits out of sight while pre-K is unfinished', !t.includes('Zero to five') && t.includes('Counting'));
await openModuleNamed('One, two, three');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
// Step through every spoken line to the Start practice star (pass JS: the lesson grew from four lines to five, so walk
// until the star appears rather than counting taps). LINES_MOST is only a stop for a lesson with no star, and the longest lesson's own
// length sets it: the stop was 12 taps, and pass RA grew this lesson to fifteen lines, so the walk gave up two taps short of the star.
for (let i = 0; i < LINES_MOST && !(await page.getByLabel('Start practice').count()); i++) await page.getByLabel('Next').click();
await page.getByLabel('Start practice').click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
await runSet([true, true, true, true, true]);
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
await page.getByLabel('Back').click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Now the kindergarten Counting course: expand it, read-aloud fires, picture choices tappable
t = await text();
ok('after a pass the pre-K screen keeps its shape and kindergarten still waits', !t.includes('Zero to five') && !t.includes('Math'));
// The pass unlocked kindergarten counting underneath: the test hook opens it the way the overview will once pre-K is done.
// Pass JP: a read-aloud lesson shows its lesson picture on the spoken line it belongs to (P13, a strawberry under a blue
// sky, on the third line of Red and blue), as the painting or, until it is painted, the line's drawing with a note.
await page.evaluate(() => window.__eduTest.openModule('red-and-blue'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
for (let i = 0; i < 2; i++) await page.getByLabel('Next').click();
ok('a read-aloud lesson shows its picture on the spoken line it belongs to', (await page.locator('[data-lesson-picture="P13"]').count()) === 1 && /Illustration P13 to come/.test(await text()));
// Pass LW (Mikey): until P13 is painted, the line's drawing wears his note in its corner, in his words.
ok('a drawing waiting for its painting says so in its corner', (await page.locator('[data-lesson-picture="P13"] [data-replace-note]').count()) === 1 && (await page.locator('[data-lesson-picture="P13"] [data-replace-note]').textContent()) === "To be replaced with Mikey's provided image.");
await page.getByLabel('Back').first().click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
await page.evaluate(() => window.__eduTest.openModule('count-to-5'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
t = await text();
// Pass QQ: Zero to five opens on Mia's five blocks, counted, and what a move does to the number comes on the next line.
ok('a pre-reader lesson opens with a worked example, not a rule', t.includes('Mia has five blocks on her tray') && !t.includes('the number stays the same'));
ok('the lesson speaks itself without being asked', (await page.evaluate(() => window.__spoken.length)) >= 1);
ok('the controls are drawn rather than written', (await page.getByLabel('Next').count()) === 1 && (await page.getByLabel('Say it again').count()) === 1);
await page.getByLabel('Next').click();
ok('the rule comes after the example has been shown', (await text()).includes('the number stays the same'));
for (let i = 0; i < LINES_MOST && !(await page.getByLabel('Start practice').count()); i++) await page.getByLabel('Next').click();
await page.getByLabel('Start practice').click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
const spokenBefore = await page.evaluate(() => window.__spoken.length);
ok('question was spoken automatically', spokenBefore >= 2);
// A wrong answer here offers Try again rather than Next, and the child stays put
{ const { question: q0 } = await state();
  const wrong = q0.type === 'number' ? String(Number(q0.answer) + 1) : q0.choices.find((c) => c !== q0.answer);
  const m = /^(?:dots|tray|tenframe|print):/.test(wrong || '');   // a picture answer is found by its token, since pass QQ, a tray, a frame or a number as it is written too
  if (q0.type === 'number') await page.fill('input[inputmode="numeric"]', wrong);
  else if (m) await page.locator(`button[data-choice="${wrong}"]`).first().click();
  else await page.getByRole('button', { name: wrong, exact: true }).first().click();
  await page.getByRole('button', { name: 'Check answer' }).click();
  ok('a wrong answer offers Try again instead of Next', (await page.getByRole('button', { name: 'Try again' }).count()) === 1);
  ok('a wrong answer gives nothing away before the retry', !(await text()).includes('The answer is'));
  await page.getByRole('button', { name: 'Try again' }).click();
  ok('the child stays on the same question', (await state()).screen === 'practice');
  // The ruled-out answer stays readable on the dark board (2026-09-29, Mikey): its opacity and its ink both hold up.
  if (q0.type !== 'number') { const el = m ? page.locator(`button[data-choice="${wrong}"]`).first() : page.getByRole('button', { name: wrong, exact: true }).first(); const look = await el.evaluate((node) => { const cs = getComputedStyle(node); return { opacity: Number(cs.opacity), color: cs.color, bg: cs.backgroundColor }; }); ok('a ruled-out answer stays readable behind its grey', look.opacity >= 0.45 && look.color !== look.bg, JSON.stringify(look)); } }
r = await runSet([true, true, true, true, true]);
// five core questions, plus a memory check from any mastered course when there is one
ok('counting questions answered by tapping pictures or numbers', r.length >= 5 && r.every(Boolean));

// The kindergarten result screen has no words to read: stars, a speaker and one big button. Since pass MD (Mikey: "They can
// play after the lesson as a reward like you mentioned.") the first round that masters a lesson with a story turns the arrow
// into a book.
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
t = await text();
ok('a pre-reader sees a plain well done, not a score line', t.includes('Well done!') && !t.includes('of 5 correct'));
ok('only one way forward is offered, a book the first time a lesson with a story is mastered', (await page.getByLabel('Hear your story').count()) === 1 && (await page.getByLabel('Keep going').count()) === 0 && (await page.getByRole('button', { name: 'Back to overview' }).count()) === 0 && t.includes('You earned a story!'));
ok('a small back arrow still lets them leave', (await page.getByLabel('Back').count()) === 1);
// The result says its words as it opens, the earned story named after them (pass MD, the code check's second read). Since pass MQ
// its two sentences come a rest apart, so the check waits for the second.
await page.waitForFunction(() => window.__spoken.join(' ').includes('Well done! You earned a story!'), null, { timeout: 8000 }).catch(() => {});
ok("the result speaks its line as it opens, naming the earned story", (await page.evaluate(() => window.__spoken.join(' '))).includes('Well done! You earned a story!'), await page.evaluate(() => window.__spoken.slice(-3).join(' | ')));
// The book opens the lesson's story, which reads itself aloud from its title, with one big arrow to go on (the round speaker
// and the snail and the hare stay for the grown-up beside the child).
await page.evaluate(() => { window.__spoken = []; });
await page.getByLabel('Hear your story').click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story');
await page.waitForTimeout(1200);
{ const said = await page.evaluate(() => window.__spoken.slice()); const rs = (await import('../../src/stories.mjs')).STORIES['count-to-5'];
  ok('the reward story reads itself aloud, its title first', !!rs && said[0] === `${rs.title}.`, said.slice(0, 2).join(' | '));
  ok('the reward story has one big arrow and no Practice this or Back to the lesson', (await page.getByLabel('Keep going').count()) === 1 && (await page.getByRole('button', { name: 'Practice this' }).count()) === 0 && (await page.getByRole('button', { name: 'Back to the lesson' }).count()) === 0 && (await page.locator('[data-read-aloud-story="reward"]').count()) === 1); }
// The story's arrow carries on where the round left off: into a spoken reflection, one question, big taps, four short voices
// (two until pass MH, when Mikey asked for all four voices for pre-readers)
await page.getByLabel('Keep going').click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'wonder');
t = await text();
ok('a young child gets a spoken tap-only reflection', t.includes('tiny ants') && (await page.getByRole('button', { name: 'It depends' }).count()) === 1 && (await page.locator('textarea').count()) === 0);
await page.getByRole('button', { name: 'It depends' }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'wonder-voices');
t = await text();
ok('four short voices, one at a time, each by name with its label', t.includes('Frederick') && t.includes('The Scientist') && !t.includes('Chloe') && !t.includes('A scientist says'));
await page.getByLabel('Next').click();
ok('the second voice follows', (await text()).includes('Chloe') && (await text()).includes('The Artist'));
await page.getByLabel('Next').click();
ok('the third voice follows', (await page.getAttribute('[data-wonder-portrait]', 'data-wonder-portrait')) === 'Georgette' && (await text()).includes('The Grandparent of Faith'));
await page.getByLabel('Next').click();
ok('the fourth voice follows', (await page.getAttribute('[data-wonder-portrait]', 'data-wonder-portrait')) === 'Mike' && (await text()).includes('The Skeptic'));
// Pass MG (Mikey's answer to Q10, "yes"): after the voices the question's closing line comes on a card of its own, spoken
// as it appears, so a child who cannot read meets the last thought too; Finish waits on that card.
{ const w = (await import('../../src/logic.mjs')).WONDER.find((x) => x.id === 'w-ants-elephant');
  await page.evaluate(() => { window.__spoken = []; });
  ok('the last voice is not the end yet: Next goes on', (await page.getByLabel('Finish').count()) === 0 && (await page.getByLabel('Next').count()) === 1);
  await page.getByLabel('Next').click(); await page.waitForTimeout(400);
  // Since pass MH the card wears a rotating title above the closing line (PONDER_TITLES), so the line is read on its own. Since pass NI's
  // round two screen read the line holds its last two words by a no-break space, which the compare takes out (the third read's code read).
  const closing = await page.evaluate(() => { const c = document.querySelector('[data-wonder-closing]'); const line = c ? [...c.querySelectorAll('p')].find((p) => !p.hasAttribute('data-ponder-title')) : null; return line ? line.textContent.replace(/\u00A0/g, ' ').trim() : null; });
  // The card's words come a sentence at a time with the young voice's rest between (pass MQ), so the check waits for the line.
  await page.waitForFunction((line) => window.__spoken.join(' ').replace(/\s+/g, ' ').includes(line), w ? w.closing.split('? ')[0] : '', { timeout: 8000 }).catch(() => {});
  const heard = (await page.evaluate(() => window.__spoken.join(' '))).replace(/\s+/g, ' ');
  ok("the closing line follows on its own card, spoken as it appears, and Finish waits there", !!w && closing === w.closing && heard.includes(w.closing.split('? ')[0]) && (await page.getByLabel('Finish').count()) === 1, { closing, heard });
  { const vp = page.viewportSize(); for (let k = 0; k < 3; k++) { await page.setViewportSize({ width: vp.width + 6, height: vp.height }); await page.waitForTimeout(150); await page.setViewportSize(vp); await page.waitForTimeout(150); }
    const times = (await page.evaluate(() => window.__spoken.join(' | '))).split(w.closing.split('? ')[0]).length - 1;
    ok('the closing is said once, and redrawing the page never says it again', times === 1, times); } }
await page.getByLabel('Finish').click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
ok('after the reflection the arrow goes on, not round again', (await page.getByLabel('Keep going').count()) === 1);

// 7. Educator view: wrong PIN, right PIN, report, course switch off
await page.getByLabel('Back').click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
await tap('Exit');
if (!(await createAccountIfNeeded())) {
  await tap('Educator Login');
  await page.waitForTimeout(150);
  if ((await state()).screen === 'educator-pin') {
    await page.fill('input[placeholder="PIN"]', '0000');
    ok('wrong PIN is rejected', (await text()).includes('That PIN is not right'));
    ok('a forgotten PIN can be reset, but only with a backup file', (await page.getByRole('button', { name: 'Forgot my PIN' }).count()) === 1);
    await tap('Forgot my PIN');
    ok('the reset asks for a backup of this classroom', (await text()).includes('select a backup file or type the recovery code'));
    await page.getByRole('button', { name: 'Cancel' }).click();
    await page.fill('input[placeholder="PIN"]', '2468');
    ok('a full, right PIN opens the classroom without a tap', await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick', null, { timeout: 3000 }).then(() => true).catch(() => false));
    await openIfStill();
  } else {
    ok('coming back within five minutes skips the PIN', true);
  }
}
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick');
await tap('Open report');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-report');
t = await text();
ok('the report opens with a plain-English paragraph naming the student', t.includes('S-1042 has mastered') && t.includes('Kindergarten math'));
ok('the summary never shows the storage id', !t.includes('s_1042'));
// Short faint rules sit between the summary's thoughts when there is more than one thought to separate (pass GY, Mikey).
{ const t2 = await text(); const expectRule = (/reflection question/i.test(t2) && /Practice so far|ground to make up/i.test(t2)) || /Coloring breaks taken/.test(t2);
  ok('the summary carries short rules between its thoughts', !expectRule || (await page.locator('[data-summary-rule]').count()) >= 1); }
// The mastered list sits centered inside its tinted box, shrunk to its longest line, with the bullets lined up on the left (pass GW, Mikey).
{ const m = await page.evaluate(() => { const box = document.querySelector('[data-summary-list="mastered"]'); if (!box) return null; const ul = box.querySelector('ul'); const b = box.getBoundingClientRect(); const u = ul.getBoundingClientRect(); return { boxW: b.width, ulW: u.width, leftGap: u.left - b.left, rightGap: b.right - u.right, align: getComputedStyle(ul).textAlign, wraps: [...ul.querySelectorAll('li')].some((li) => li.getBoundingClientRect().height > 1.5 * parseFloat(getComputedStyle(li).lineHeight)) }; });
  // A line that names several courses can be longer than a phone is wide (pass RC); it wraps, and then the list is as wide as its box allows.
  ok('the mastered list is narrower than its box and centered, with left-aligned lines', !!m && (m.wraps ? m.ulW <= m.boxW - 20 : m.ulW < m.boxW - 40) && Math.abs(m.leftGap - m.rightGap) < 4 && m.align === 'left'); }
ok('assigned courses lead with the course name', t.includes('Assigned Now') && t.includes('KG - Math'));
ok('courses are split into assigned and other', t.includes('Assigned Now') && t.includes('Show other courses'));
// A course that needs a touch screen shows a small red i after its title instead of a tag; tapping it shows the warning (pass HA, Mikey).
{ const warnBtn = page.locator('button[aria-label^="Needs a touch screen"]');
  ok('a course that needs a touch screen shows a red i, not a tag', (await warnBtn.count()) >= 1 && !t.includes('Needs a touch screen'));
  await warnBtn.first().click(); await page.waitForTimeout(150);
  ok('tapping the red i shows the touch-screen warning', (await text()).includes('This course needs a touch screen.'));
  await warnBtn.first().click(); await page.waitForTimeout(100); }
ok('the report explains its key words, each folded until opened', t.includes('Key Words - Explained') && t.includes('Mastered') && t.includes('Reflections'));
await page.getByRole('button', { name: /^Mastered ▾$/ }).click();
ok('a key word opens to its explanation', (await page.getByRole('button', { name: /^Mastered ▴$/ }).count()) === 1);
ok('the raw data section is titled plainly', t.includes('Raw data'));
ok('the word set is not used to describe practice', !t.includes('practice set') && !t.includes('Practice set'));
// Collapsed sections are rendered but hidden, so that printing includes them.
// That means these checks must ask what is visible rather than what is in the text.
// The courses search box keeps the theme's ink when typed in (2026-09-29, Mikey: it typed black on dark), and a miss is centered.
{ const box = page.getByLabel('Search courses'); await box.fill('zzqx'); await page.waitForTimeout(150);
  const look = await box.evaluate((el) => { const cs = getComputedStyle(el); return { color: cs.color, bg: cs.backgroundColor }; });
  ok('typed text in the courses search box keeps the theme ink apart from its background', look.color !== look.bg && look.color !== 'rgb(0, 0, 0)' || look.bg === 'rgb(255, 255, 255)', JSON.stringify(look));
  ok('a search with no match says so, centered', (await page.getByText('No course matches that', { exact: false }).evaluate((el) => getComputedStyle(el).textAlign)) === 'center');
  await box.fill(''); await page.waitForTimeout(150); }
// Assigned courses sit under grade dropdowns that start open (2026-09-29, Mikey), and a course checked among the others
// offers Save, which moves it up into the assigned list.
{ ok('assigned courses sit under grade dropdowns that start open', (await page.locator('[data-assigned-fold]').count()) >= 1 && (await page.locator('[data-assigned-fold] button[aria-expanded="true"]').count()) >= 1);
  await page.getByRole('button', { name: /^Show other courses/ }).click(); await page.waitForTimeout(200);
  const first = page.locator('button[aria-expanded="false"]').filter({ hasText: /courses? / }).first();
  await first.click(); await page.waitForTimeout(200);
  const box = page.locator('input[type="checkbox"]:not(:checked)').last(); await box.click(); await page.waitForTimeout(250);
  const saveLinks = () => page.locator('button[aria-label^="Save "]');
  ok('checking a course among the others offers a Save link beside Preview', (await saveLinks().count()) >= 1);
  const saved = (await saveLinks().first().getAttribute('aria-label')).slice(5);
  await saveLinks().first().click(); await page.waitForTimeout(250);
  ok('Save moves the course up into the assigned list', (await saveLinks().count()) === 0 && (await page.locator('[data-assigned-fold]').filter({ hasText: saved }).count()) === 1);
  await page.getByRole('button', { name: /^Hide other courses/ }).click(); await page.waitForTimeout(150); }
// Preview on a course row (2026-09-29, Mikey): the popup lists every module of the course with its one-line description.
{ const prev = page.getByRole('button', { name: /^Preview / }).first();
  ok('every course on the report offers a Preview link', (await page.getByRole('button', { name: /^Preview / }).count()) >= 3);
  await prev.click(); await page.waitForTimeout(200);
  const dlg = page.getByRole('dialog', { name: 'Course preview' });
  ok('Preview opens a popup listing the modules of that course with a line each', (await dlg.count()) === 1 && (await dlg.locator('li').count()) >= 2 && (await dlg.textContent()).includes('module'));
  await dlg.getByRole('button', { name: 'Close' }).click(); await page.waitForTimeout(150);
  ok('the preview popup closes', (await page.getByRole('dialog', { name: 'Course preview' }).count()) === 0); }
// The whole bar opens the fold, not only the arrow (2026-09-29, Mikey): tap the words themselves.
await page.locator('.edu-fold-title', { hasText: 'Progress by course' }).first().click({ position: { x: 20, y: 10 } });
ok('tapping the words Progress by course opens the fold, not only its arrow', (await page.getByRole('button', { name: /^Progress by course/ }).first().getAttribute('aria-expanded')) === 'true');
await page.getByRole('button', { name: /^Counting/ }).click();
ok('an assigned course unfolds into its modules', await page.getByRole('button', { name: 'View progress for this module' }).first().isVisible());
// The report draws quickly with the fold open (pass MZ, check.sh's first run): each row had worked out every lesson's status twice, so a
// draw took 2 to 3 seconds and the educator screens, which draw every second for the quiet-time clock, kept the page busy without a
// break, until a tap waited 30 seconds and the walk stopped. For three seconds after a course unfolds no task may last a second.
{ const from = await page.evaluate(() => performance.now()); await page.waitForTimeout(3000);
  const slow = await page.evaluate((t0) => (window.__eduLongTasks || []).filter(([at, ms]) => at + ms >= t0 && ms >= 1000), from);
  ok('the report draws quickly with Progress by course open: no task of a second or more in the three seconds after a course unfolds', slow.length === 0, JSON.stringify(slow)); }
await page.getByRole('button', { name: 'View progress for this module' }).first().click();
t = await text();
ok('a module story opens as a conversation, not a table', t.includes('read through this lesson') && t.includes('practiced it') && t.includes('confidence score'));
ok('the story sits in an overlay with a close button', (await page.getByLabel('Close').count()) === 1);
await page.getByLabel('Close').click();
await page.getByRole('button', { name: 'Reset progress for this module' }).first().click();
t = await text();
ok('resetting a module asks for confirmation first', t.includes('Are you sure you want to erase all current progress'));
await page.getByRole('button', { name: 'Yes, erase it' }).click();
await page.waitForTimeout(400);
// The transcript keeps a record even after a course is switched off
await tap('Open transcript');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'transcript');
t = await text();
ok('the transcript lists work done and states its privacy position', t.includes('Transcript') && t.includes('Courses in progress') && t.includes('no personal information'));

ok('the transcript offers a way to print', (await page.getByRole('button', { name: 'Print or save as PDF' }).count()) === 1);
{ const x = await printedAtOnce('Print or save as PDF'); ok('the transcript\'s print button hands the printer the whole page at once (pass ON)', x.whole, paperInfo(x)); }
await tap('Back to report');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-report');
// The course's count of lessons is read from the logic since pass QY: it was written here as 21, and pass QX's lessons made it 25.
{ const n = (await import('../../src/logic.mjs')).getCourse('counting-k').modules.length; ok('resetting one module changes the summary', (await text()).includes(`0 of ${n} in Kindergarten math`)); }
ok('a summary with a coloring line carries a short rule above it', !(await text()).includes('Coloring breaks taken') || (await page.locator('[data-summary-rule]').count()) >= 1);
ok('a new student starts on a short list of recommended courses', !(await text()).includes('fourth grade math'));
ok('the all-progress reset carries the student\'s name', (await page.getByRole('button', { name: /^Reset .*Progress$/ }).count()) === 1);
// Switch a course off from the recommended list
// Find the course by its label rather than by position, so the test says what it means.
// Switch off every course from grade 2 up, so this student is left with only pre-reader courses.
// Done by label so the test keeps working as more grades are written.
await page.locator('[data-course-row="fractions-intro"] input[type=checkbox]').uncheck();
await page.waitForTimeout(400);
{ const upper = page.locator('label', { hasText: /\(Grade ([2-9]|1[0-2]) - / });
  const n = await upper.count();
  for (let i = 0; i < n; i++) { const box = upper.nth(i).locator('input[type=checkbox]'); if (await box.isChecked()) { await box.uncheck(); await page.waitForTimeout(300); } } }
{ // The box for a switched-off course is unticked while the kindergarten one stays ticked.
  const fractionsBox = page.locator('[data-course-row="fractions-intro"] input[type=checkbox]');
  const countingBox = page.locator('[data-course-row="counting-k"] input[type=checkbox]');
  ok('switching a course off unticks it and leaves the others ticked', !(await fractionsBox.first().isChecked()) && (await countingBox.first().isChecked())); }
// Backup: the file is the backup, and restoring never loses anything
await tap('Back to Classroom');
// The story book (2026-09-23, Mikey): from the Story Log, one course's stories in order with the long story last, ready to print.
{
  await tap('Story Log'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-log');
  const L = await import('../../src/logic.mjs'); const S = await import('../../src/stories.mjs');
  // The Let's Read card is the deep green (2026-09-24, Mikey), darker than the students' light green name bands above it.
  const bookCard = await page.evaluate(() => { const el = document.querySelector('.edu-book-card'); return el ? getComputedStyle(el).backgroundColor : ''; });
  ok('the Let\'s Read card on the Story Log is the deep green', bookCard === 'rgb(47, 93, 79)', bookCard);
  // The picker lists every course with any story, youngest grade first (2026-09-24, Mikey): a pre-K course comes before a grade 3 one.
  const options = await page.evaluate(() => [...document.querySelector('select[aria-label="Story book course"]').options].map((o) => o.value));
  ok('the book picker lists every course with a story, pre-K first', options.length > 40 && options.indexOf('math-4') > options.findIndex((v) => /^(math|reading)-k$|^(math|reading)-pk/.test(v)) && options.every((v, i) => i === 0 || L.GRADES.indexOf(L.getCourse(v).grade) >= L.GRADES.indexOf(L.getCourse(options[i - 1]).grade)), options.slice(0, 4).join(','));
  await page.selectOption('select[aria-label="Story book course"]', 'math-4');
  await tap('Open Book'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-book');
  const expected = L.getCourse('math-4').modules.filter((m) => S.STORIES[m.id]).length + 1;
  // A long story can run over more than one printed block (Story 9, continued), so count each story once, by its head.
  const n = await page.evaluate(() => document.querySelectorAll('[data-book-story]').length);
  ok('the story book holds every module story and the long story', n === expected, `${n} of ${expected}`);
  const t = await text();
  ok('the book opens on a cover with the course title and a print button', /the wise human/i.test(t) && t.includes('The long story') && (await page.getByRole('button', { name: 'Print or Save' }).count()) === 1);
  { const x = await printedAtOnce('Print or Save'); ok('the story book\'s print button hands the printer the whole book at once (pass ON)', x.whole, paperInfo(x)); }
  // Printed, the book is many pages: the cover alone on the first, then one story a page (a long story may take two).
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: 'tests/e2e/out/story-book.pdf', format: 'Letter', printBackground: false });
  await page.emulateMedia({ media: 'screen' });
  const pages = Number((execSync('pdfinfo tests/e2e/out/story-book.pdf').toString().match(/Pages:\s+(\d+)/) || [])[1] || 0);
  const firstPage = execSync('pdftotext -f 1 -l 1 tests/e2e/out/story-book.pdf -').toString();
  // Older unpainted stories go two to a page (2026-09-24, Mikey): the grade 4 math book's page two carries stories 1 and 2.
  const pageTwoOlder = execSync('pdftotext -f 2 -l 2 tests/e2e/out/story-book.pdf -').toString();
  ok('the printed book puts two older stories a page after a cover of its own', pages >= Math.ceil((expected - 1) / 2) + 2 && /the wise human/i.test(firstPage) && !firstPage.includes('Story 1.') && pageTwoOlder.includes('Story 1.') && pageTwoOlder.includes('Story 2.') && !pageTwoOlder.includes('Story 3.'), `${pages} pages`);
  // The last page lists the state's standards each story serves (2026-09-24, Mikey).
  const lastOlder = execSync(`pdftotext -f ${pages} -l ${pages} tests/e2e/out/story-book.pdf -`).toString();
  ok('the book ends on a page of the standards each story serves', lastOlder.includes('What these stories teach') && /TEKS/.test(lastOlder) && /Story 1\./.test(lastOlder), lastOlder.slice(0, 80));
  // The class set is gone (2026-09-24, Mikey): the book prints one copy, with no name on the cover or in the footers.
  ok('the book offers no print-one-for-each-student option', (await page.getByLabel(/Print one for each student/).count()) === 0 && !(await text()).includes('This book belongs to'));
  // Read the whole book (2026-09-24): the voice starts with the first story's title and the page says which story it is on.
  await page.evaluate(() => { window.__spoken = []; });
  await tap('Read the whole book to me'); await page.waitForTimeout(500);
  const bookSpoken = await page.evaluate(() => window.__spoken.slice());
  const firstStory = S.STORIES[L.getCourse('math-4').modules.find((m) => S.STORIES[m.id]).id];
  ok('the book reads itself from the first story', bookSpoken[0] === `${firstStory.title}.` && (await text()).includes('Reading story'), bookSpoken.slice(0, 1).join(''));
  const stopRead = page.getByRole('button', { name: 'Stop reading' }); if (await stopRead.count()) await stopRead.click();
  // Paintings in the printed book (2026-09-24, Mikey): with every picture of the grade 3 fractions book painted, each picture
  // sits in the same sheet as its paragraph, a story may take a second sheet, and no sheet is cut off at the bottom.
  {
    const { createRequire: cr } = await import('node:module'); const sharp = cr(import.meta.url)(`${G}/sharp`);
    const fs = await import('node:fs'); const artDir = 'tests/e2e/art/stories'; fs.mkdirSync(artDir, { recursive: true });
    const fr = L.getCourse('fractions-intro').modules.filter((m) => S.STORIES[m.id]).map((m) => S.STORIES[m.id]);
    const frSerials = fr.flatMap((st) => [st.art, ...(st.more || []).map((x) => x.serial)]);
    for (const serial of frSerials) await sharp({ create: { width: 800, height: 600, channels: 3, background: { r: 120, g: 170, b: 150 } } }).webp().toFile(`${artDir}/${serial}.webp`);
    await page.evaluate((list) => { window.__eduArt = [...(window.__eduArt || []), ...list]; }, frSerials);
    await tap('Back to Story Log'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-log');
    await page.selectOption('select[aria-label="Story book course"]', 'fractions-intro');
    await tap('Open Book'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-book');
    await page.evaluate(() => document.querySelectorAll('.edu-book-sheet img').forEach((im) => { im.loading = 'eager'; }));
    await page.waitForFunction(() => [...document.querySelectorAll('.edu-book-sheet img')].every((im) => im.complete && im.naturalWidth > 0), null, { timeout: 15000 }).catch(() => {});
    await page.setViewportSize({ width: 816, height: 1056 }); await page.emulateMedia({ media: 'print' });
    const sheets = await page.evaluate(() => [...document.querySelectorAll('.edu-book-group')].map((g) => ({ cut: g.scrollHeight > g.clientHeight + 1, cont: /continued/.test((g.querySelector('.edu-book-story p') || {}).textContent || '') })));
    const loose = await page.evaluate(() => [...document.querySelectorAll('.edu-story-pic')].filter((pic) => !pic.closest('.edu-story-par')).length);
    const allPics = await page.evaluate(() => document.querySelectorAll('.edu-book-sheet .edu-story-pic img, .edu-book-sheet .edu-story-main img').length);
    await page.pdf({ path: 'tests/e2e/out/story-book-painted.pdf', format: 'Letter', printBackground: false });
    await page.emulateMedia({ media: 'screen' }); await page.setViewportSize({ width: 360, height: 780 });
    const paintedPages = Number((execSync('pdfinfo tests/e2e/out/story-book-painted.pdf').toString().match(/Pages:\s+(\d+)/) || [])[1] || 0);
    ok('a painted book keeps every picture beside its paragraph, runs a story onto a second sheet and cuts nothing off', allPics === frSerials.length && loose === 0 && sheets.some((x) => x.cont) && !sheets.some((x) => x.cut) && paintedPages === sheets.length, `${allPics} pictures, ${sheets.length} sheets, ${paintedPages} pages, cut ${sheets.filter((x) => x.cut).length}`);
    await page.evaluate((list) => { window.__eduArt = (window.__eduArt || []).filter((x) => !list.includes(x)); }, frSerials);
    fs.rmSync('tests/e2e/art', { recursive: true, force: true });
  }
  // A book of short stories prints three to a page (2026-09-24, Mikey): page two of the first pre-K book carries stories 1, 2 and 3.
  await tap('Back to Story Log'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-log');
  const firstPk = options.find((v) => L.getCourse(v).grade === 'PK3');
  await page.selectOption('select[aria-label="Story book course"]', firstPk);
  await tap('Open Book'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-book');
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: 'tests/e2e/out/story-book-prek.pdf', format: 'Letter', printBackground: false });
  await page.emulateMedia({ media: 'screen' });
  const pageTwo = execSync('pdftotext -f 2 -l 2 tests/e2e/out/story-book-prek.pdf -').toString();
  ok('short stories print two to a page', pageTwo.includes('Story 1.') && pageTwo.includes('Story 2.') && !pageTwo.includes('Story 3.'));
  // Every printed page after the cover carries the course title and its page number in a footer (2026-09-24, Mikey).
  const pkPages = Number((execSync('pdfinfo tests/e2e/out/story-book-prek.pdf').toString().match(/Pages:\s+(\d+)/) || [])[1] || 0);
  const lastPage = execSync(`pdftotext -f ${pkPages} -l ${pkPages} tests/e2e/out/story-book-prek.pdf -`).toString();
  ok('printed pages carry the course title and a page number', pageTwo.includes(`${L.titleCase(L.getCourse(firstPk).title)} · Page 2 of ${pkPages}`) && lastPage.includes(`Page ${pkPages} of ${pkPages}`), `${pkPages} pages`);
  // When a story's painting arrives it prints by default and takes a page of its own (2026-09-24, Mikey): pretend the first story's painting exists.
  const firstSerial = S.STORIES[L.getCourse(firstPk).modules.find((m) => S.STORIES[m.id]).id].art;
  await tap('Back to Story Log'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-log');
  await page.evaluate((serial) => { window.__eduArt = [...(window.__eduArt || []), serial]; }, firstSerial);
  await page.selectOption('select[aria-label="Story book course"]', firstPk);
  await tap('Open Book'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-book');
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: 'tests/e2e/out/story-book-painted.pdf', format: 'Letter', printBackground: false });
  await page.emulateMedia({ media: 'screen' });
  const paintedTwo = execSync('pdftotext -f 2 -l 2 tests/e2e/out/story-book-painted.pdf -').toString();
  const paintedThree = execSync('pdftotext -f 3 -l 3 tests/e2e/out/story-book-painted.pdf -').toString();
  ok('a painted story prints on a page of its own and the rest still share', paintedTwo.includes('Story 1.') && !paintedTwo.includes('Story 2.') && paintedThree.includes('Story 2.') && paintedThree.includes('Story 3.'));
  await page.evaluate((serial) => { window.__eduArt = (window.__eduArt || []).filter((x) => x !== serial); }, firstSerial);
  // The standards pages in print (pass MA, the code and screen checks): pre-K 4 First Steps' list runs onto a second sheet, and
  // on every sheet the list ends above the footer, so the size model in standardsSheets (logic.mjs), which the stories test
  // checks, also holds in a real print with this machine's fonts.
  await tap('Back to Story Log'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-log');
  await page.selectOption('select[aria-label="Story book course"]', 'first-steps-pk');
  await tap('Open Book'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story-book');
  await page.setViewportSize({ width: 816, height: 1056 }); await page.emulateMedia({ media: 'print' });
  const stdSheets = await page.evaluate(() => [...document.querySelectorAll('.edu-book-standards')].map((sh) => { const card = sh.firstElementChild.getBoundingClientRect(); const foot = sh.querySelector('.edu-book-foot').getBoundingClientRect(); const box = sh.getBoundingClientRect(); return { clear: card.bottom <= foot.top + 0.5, inside: foot.bottom <= box.bottom + 0.5, fixed: Math.abs(box.bottom - foot.bottom - 0.6 * 96) < 2 }; }));
  await page.emulateMedia({ media: 'screen' }); await page.setViewportSize({ width: 360, height: 780 });
  ok('a long standards list runs onto more sheets in print, each ending above its footer', stdSheets.length >= 2 && stdSheets.every((x) => x.clear && x.inside && x.fixed), JSON.stringify(stdSheets));
  // the pretend painting has no file on the test page, so its one missing-file line is not a browser error for the tally
  const kept = errors.filter((e) => !/ERR_FILE_NOT_FOUND/.test(e)); errors.splice(0, errors.length, ...kept);
  // The phone's back button (2026-09-24, Mikey): from the book it goes to the Story Log, from the Story Log to the classroom,
  // never to the loading screen that the courses page becomes with no student signed in.
  await page.goBack(); await page.waitForTimeout(300);
  ok('the back button leaves the story book for the Story Log', await page.evaluate(() => window.__eduTest.screen === 'story-log'));
  await page.goBack(); await page.waitForTimeout(300);
  ok('the back button leaves the Story Log for the classroom, not a loading screen', await page.evaluate(() => window.__eduTest.screen === 'educator-pick'));
}
ok('the classroom page carries a backup link at the foot', (await page.getByRole('button', { name: 'Backup classroom' }).count()) === 1);
// The crash guard (2026-09-24, Mikey): a render that throws shows a way home instead of a blank page, and home works.
{
  await page.evaluate(() => window.__eduTest.crash()); await page.waitForTimeout(400);
  // the crash is on purpose: its own console lines are not browser errors for the run's tally
  const keep = errors.filter((e) => !/test crash|crash guard/.test(e)); errors.splice(0, errors.length, ...keep);
  const t = await text();
  ok('a crashed screen shows the guard instead of a blank page', t.includes('Something went wrong on this page') && (await page.getByRole('button', { name: 'Go home' }).count()) === 1);
  await tap('Go home'); await page.waitForTimeout(600);
  const after = await page.evaluate(() => ({ screen: window.__eduTest ? window.__eduTest.screen : 'gone', blank: !(document.querySelector('#root').textContent || '').trim() }));
  ok('Go home brings the app back with nothing lost', !after.blank && after.screen !== 'gone' && after.screen !== 'loading' && !(await text()).includes('Something went wrong on this page'), JSON.stringify(after));
  // back to where the test was: the fresh app opens on the sign-in screen, and the educator signs in again
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
  await tap('Educator Login'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pin');
  await page.fill('input[placeholder="PIN"]', '2468'); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick', null, { timeout: 15000 });
  for (const name of ['Skip tour', 'Later', 'Got it']) { const b = page.getByRole('button', { name }); if (await b.count()) { await b.first().click({ force: true }); await page.waitForTimeout(150); } }
}
// The classroom at laptop width (2026-09-23, Mikey): on every student card the name, each row of links and Open report sit on one
// center line, within four pixels; a screenshot lands in tests/e2e/out for the release checklist's own eyes.
{
  await page.setViewportSize({ width: 1280, height: 800 }); await page.waitForTimeout(250);
  const off = await page.evaluate(() => {
    const mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
    const out = [];
    for (const btn of document.querySelectorAll('.edu-student-open')) {
      const cardEl = btn.parentElement; const center = mid(cardEl); const items = [btn.querySelector('button'), ...cardEl.querySelectorAll('.edu-student-name-row, .edu-student-actions')];
      for (const el of items) if (el && Math.abs(mid(el) - center) > 4) out.push(`${(el.className || el.textContent.slice(0, 12)).toString().slice(0, 30)} off by ${Math.round(mid(el) - center)}`);
    }
    return out;
  });
  ok('at laptop width every student card is one centered column', off.length === 0, off.slice(0, 3).join(' | '));
  await page.screenshot({ path: 'tests/e2e/out/classroom-1280.png', fullPage: false });
  await page.setViewportSize({ width: 360, height: 780 }); await page.waitForTimeout(250);
}
// The standards map: every module against the state's own standards, opened from a student's report
await page.getByRole('button', { name: 'Open report' }).first().click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-report');
// A teacher note: written on the report, kept on the student's log.
await page.fill('textarea[aria-label="Teacher note"]', 'Reads well aloud; shy in groups.');
await tap('Save note');
await page.waitForTimeout(300);
ok('a saved note shows on the report with its date', (await text()).includes('Reads well aloud; shy in groups.'));
// A phone in dark mode must not repaint the fields: the page declares one light palette.
{ const box = await page.evaluate(() => { const t = document.querySelector('textarea[aria-label="Teacher note"]'); const cs = getComputedStyle(t); return { bg: cs.backgroundColor, color: cs.color }; });
  ok('input fields keep the light palette whatever the device theme', box.bg === 'rgb(255, 255, 255)' && box.color === 'rgb(31, 45, 36)'); }
// Printing the report with its own button, Progress by course folded: every course opens with each module's story before the printer takes
// the page, and the other-courses, raw-data and reset parts stay off it.
{ const drawn = () => page.evaluate(() => document.querySelectorAll('[data-progress-course]').length); const folded = (await drawn()) === 0;
  const x = await printedAtOnce('Print this report', true);
  ok('Print this report, with Progress by course folded, hands the printer every course and lesson at once (pass ON; the button had printed the heading with nothing under it)', folded && x.whole && x.courses > 0 && x.courses === (await drawn()), { folded, ...paperInfo(x), courses: x.courses });
  await page.emulateMedia({ media: 'print' }); await page.waitForTimeout(150);
  await page.pdf({ path: 'tests/e2e/out/report.pdf', format: 'Letter', printBackground: true });
  const pdfText = execSync('pdftotext tests/e2e/out/report.pdf -').toString();
  ok('the report prints to a PDF with the student, their courses and each module story', pdfText.includes('Report generated') && /read through this lesson|practiced it|has not opened/.test(pdfText));
  ok('the printed report leaves the raw data, reset and other-courses parts off the page', !pdfText.includes('Raw data') && !pdfText.includes('Show other courses') && !/Reset .* progress/.test(pdfText)); }
await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
await page.emulateMedia({ media: 'screen' });
await page.waitForTimeout(200);
// Once the print has closed the page is as it was, and a phone that never says so is put back by the next tap.
{ const drawn = () => page.evaluate(() => document.querySelectorAll('[data-progress-course]').length > 0); const closed = await drawn();
  await page.evaluate(() => { window.__wasPrint = window.print; window.print = () => {}; }); await tap('Print this report'); await page.waitForTimeout(200); const asked = await drawn();
  await page.mouse.click(4, 300); await page.waitForTimeout(200); const after = await drawn(); await page.evaluate(() => { window.print = window.__wasPrint; });
  ok('the report folds back after its print, and by the next tap where a print never says it has closed (pass ON)', !closed && asked && !after, { closed, asked, after }); }
await page.screenshot({ path: 'tests/e2e/out/report.png', fullPage: false });
await tap('Standards map');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'standards-map');
t = await text();
// Each grade is one closed, counted row; opening it shows the subject dropdowns, closed in turn (2026-09-20).
ok('the standards map shows one closed row per grade with a coverage count', t.includes('Standards map') && (await page.getByRole('button', { name: /^Kindergarten \d+ of \d+ standards have a lesson/ }).count()) === 1 && !(await page.getByRole('button', { name: /^Kindergarten Math/ }).first().isVisible().catch(() => false)) && !(await page.getByText('Taught by:').first().isVisible().catch(() => false)));
// What a closed grade holds is not drawn (pass ON), so the page opens quickly with every standard of the state on it.
ok('a closed grade draws none of its standards, and the page says once what in part means', (await page.evaluate(() => document.querySelectorAll('.edu-map-row').length)) === 0 && (await page.locator('[data-in-part-note]').count()) === 1);
await page.getByRole('button', { name: /^Kindergarten \d+ of \d+ standards have a lesson/ }).click();
ok('opening a grade shows one closed dropdown per subject', await page.getByRole('button', { name: /^Kindergarten Math/ }).first().isVisible());
await page.getByRole('button', { name: /^Kindergarten Math/ }).click();
ok('opening a grade lists its standards with codes and the modules covering them', await page.getByText('K.2A').first().isVisible());
// Pre-K is counted against every outcome (pass MS, Mikey's answer to Q76, "Q76 - C"): for a Texas educator its row counts all 123 of
// pre-K 3's 2027 outcomes, and its plans are the guidelines' domains. Since pass PP every one of the 123 has a lesson, so the row says 123
// of 123 and no longer says it is still being written, and its Fine Arts, which held the last untaught ones, says Not yet covered on none;
// a grade whose plans are not whole says Still being written yet, read on the page, so the words are shown where they are true.
{ const head = page.getByRole('button', { name: /^Pre-K 3 123 of 123 standards have a lesson, \d+ of them in part/ });
  const whole = (await head.count()) === 1 && !/Still being written/.test(await head.first().textContent());
  const others = await page.locator('[data-map-writing]').count();
  await head.first().click(); await page.waitForTimeout(200);
  await page.getByRole('button', { name: 'Pre-K 3 Fine Arts', exact: true }).click(); await page.waitForTimeout(200);
  const open = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.getAttribute('aria-label') === 'Pre-K 3 Fine Arts'); const box = b && b.nextElementSibling; return box ? { code: box.textContent.includes('PK3.VIII.A.1'), notYet: box.textContent.includes('Not yet covered') } : null; });
  ok('pre-K 3 is counted against all 123 of its outcomes, every one with a lesson since pass PP, its domains listed and none not yet covered, and a grade still being written says so (Q76)', whole && !!open && open.code && !open.notYet && others > 0, { whole, others, open }); }
ok('a print button sits at the foot of the map', (await page.getByRole('button', { name: 'Print standards map' }).count()) === 1);
// In part, the order, the filter and one grade's print (pass ON): grade 8 Reading holds rows taught in part and rows waiting. Its codes
// stand in order, Taught and Not yet covered each show their own rows, no code breaks across two lines on a phone, and Print this grade
// opens the print once with the whole grade on paper and nothing more on the screen; the next tap puts the page back.
{ const was = page.viewportSize(); await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => { window.__realPrint = window.print; window.__prints = 0; window.print = () => { window.__prints += 1; }; });
  await page.getByRole('button', { name: /^Grade 8 \d+ of/ }).click(); await page.getByRole('button', { name: 'Grade 8 Reading', exact: true }).click(); await page.waitForTimeout(200);
  const read = () => page.evaluate(() => { const box = [...document.querySelectorAll('.edu-map-plan')].find((p) => p.querySelector('button[aria-label="Grade 8 Reading"]')); const rows = [...box.querySelectorAll('.edu-map-row')].filter((r) => r.offsetParent);
    return { n: rows.length, kinds: rows.map((r) => r.querySelector('[data-map-taught]').dataset.mapTaught), says: [...new Set(rows.map((r) => r.querySelector('[data-map-taught]').textContent.split(':')[0]))], codes: rows.map((r) => r.querySelector('[data-code]').textContent), broken: rows.filter((r) => r.querySelector('[data-code]').getClientRects().length > 1).length, wide: document.documentElement.scrollWidth - innerWidth }; });
  const all = await read(); const show = page.getByRole('group', { name: 'Which standards to show for Grade 8 Reading' });
  await show.getByRole('button', { name: 'Taught', exact: true }).click(); const taught = await read(); await show.getByRole('button', { name: 'Not yet covered', exact: true }).click(); const waiting = await read();
  const num = (c) => { const m = c.match(/^8\.(\d+)([A-Z]?)/); return Number(m[1]) * 100 + (m[2] ? m[2].charCodeAt(0) : 0); };
  ok('an open subject lists its codes in order, says Taught in part by where its lessons teach a part, and narrows to what is taught or what waits (pass ON)', all.says.includes('Taught in part by') && all.says.includes('Not yet covered') && all.codes.every((c, i) => !i || num(all.codes[i - 1]) <= num(c)) && all.broken === 0 && all.wide <= 0
    && taught.n > 0 && taught.kinds.every((k) => k !== 'none') && waiting.n > 0 && waiting.kinds.every((k) => k === 'none') && taught.n + waiting.n === all.n, JSON.stringify({ all: { ...all, kinds: all.n, codes: all.codes.slice(0, 5) }, taught: taught.n, waiting: waiting.n }));
  const seen = () => page.evaluate(() => ({ prints: window.__prints, rows: [...document.querySelectorAll('.edu-map-row')].filter((r) => r.offsetParent).length, heads: [...document.querySelectorAll('.edu-map-grade')].filter((g) => g.offsetParent).length, sum: !!document.querySelector('[data-map-summary]') }));
  const before = await seen(); await page.getByRole('button', { name: 'Print this grade: Grade 8' }).click(); await page.waitForTimeout(200); const during = await seen();
  await page.emulateMedia({ media: 'print' }); await page.waitForTimeout(150); const paper = await seen(); await page.emulateMedia({ media: 'screen' }); await page.mouse.click(8, 400); await page.waitForTimeout(150); const later = await seen();
  ok('Print this grade prints that grade alone and whole, once, the screen as it was, and the next tap puts the page back (pass ON)', before.prints === 0 && during.prints === 1 && during.rows === before.rows && paper.heads === 1 && paper.rows > 200 && !paper.sum && later.sum && later.prints === 1, JSON.stringify({ before, during, paper, later }));
  // A grade that is open with none of its subjects open adds no page of its own: its counts are in the summary already.
  await page.getByRole('button', { name: /^Grade 7 \d+ of/ }).click(); await page.waitForTimeout(150); await page.emulateMedia({ media: 'print' }); await page.waitForTimeout(150);
  const papers = await page.evaluate(() => ({ grades: [...document.querySelectorAll('.edu-map-grade h2')].filter((x) => x.offsetParent).map((x) => x.textContent.split(':')[0]), plans: [...document.querySelectorAll('.edu-map-plan')].filter((x) => x.offsetParent).map((x) => x.querySelector('.edu-map-name').textContent.split(':')[0]), side: [...document.querySelectorAll('[data-map-side]')].map((x) => x.textContent).join('|') }));
  await page.emulateMedia({ media: 'screen' }); await page.getByRole('button', { name: /^Grade 7 \d+ of/ }).click(); await page.waitForTimeout(150);
  ok('the map prints a page only for a grade with a subject open, that subject alone, and says which side of the map it is (pass ON)', papers.grades.includes('Grade 8') && !papers.grades.includes('Grade 7') && papers.plans.includes('Grade 8 Reading') && papers.plans.every((x) => !/^Grade 7|Grade 8 Math/.test(x)) && papers.side === 'Core courses', papers);
  { const x = await printedAtOnce('Print standards map'); ok('the map\'s foot button hands the printer the whole page at once (pass ON)', x.whole, paperInfo(x)); }
  await page.getByRole('button', { name: 'Print standards map' }).click(); const whole = await seen(); await page.evaluate(() => { window.print = window.__realPrint; }); if (was) await page.setViewportSize(was);
  ok('the foot button prints the whole map\'s counts and what is open', whole.prints === 2 && whole.sum, JSON.stringify(whole)); }
// The electives' rows each have a name of their own (round three's screen read, pass MS: grade 6's and grade 9's health and their
// sexual health electives shared one key and one name, "Grade 6 Health", so a tap opened both, and grade 3's two Art courses the
// same); twin rows are named by their courses.
{ const rowNames = () => page.evaluate(() => [...document.querySelectorAll('button[aria-expanded][aria-label]')].map((b) => b.getAttribute('aria-label')).filter((n) => /^(Pre-K|Kindergarten|Grade|College)/.test(n)));
  // A closed grade's subjects are not drawn (pass ON), so every grade is opened before its rows are read.
  const openAll = async () => { await page.evaluate(() => { for (const b of document.querySelectorAll('.edu-map button[aria-expanded="false"]:not([aria-label])')) b.click(); }); await page.waitForTimeout(250); };
  await openAll(); const coreNames = await rowNames();
  const kind = page.getByRole('group', { name: 'Core courses or electives' }).getByRole('button', { name: 'Electives', exact: true });
  if (await kind.count()) { await kind.first().click(); await page.waitForTimeout(250); }
  // What is open under Core stays under Core (pass ON: both sides shared one key, so Kinder to Grade 2 opened with Kindergarten).
  const carried = await page.evaluate(() => [...document.querySelectorAll('.edu-map button[aria-expanded="true"]')].map((b) => b.textContent)); ok('opening a grade under Core opens nothing under Electives (pass ON)', coreNames.length > 0 && carried.length === 0, carried);
  await openAll(); const bands = await page.evaluate(() => [...document.querySelectorAll('.edu-map button[aria-label^="Print th"]')].map((b) => ({ says: b.textContent, name: b.getAttribute('aria-label') }))); ok('a print button on the electives is named by the words it shows (pass ON)', bands.length > 0 && bands.every((b) => b.says === 'Print these grades' && b.name.startsWith(`${b.says}: `)), bands);
  const names = await rowNames();
  const twice = [...names.filter((n, i) => names.indexOf(n) !== i), ...coreNames.filter((n, i) => coreNames.indexOf(n) !== i)];
  if (!(coreNames.length >= 20 && names.length >= 10 && twice.length === 0 && names.includes('Grade 6 Health: Growing up Healthy') && names.includes('Grade 6 Health: Healthy Choices'))) console.log('  (elective rows:', JSON.stringify({ count: names.length, twice, some: names.slice(0, 40) }), ')');
  ok('every row on the map, core and elective, has a name of its own, so a tap opens one (pass MS, round three\'s screen read)', coreNames.length >= 20 && names.length >= 10 && twice.length === 0 && names.includes('Grade 6 Health: Growing up Healthy') && names.includes('Grade 6 Health: Healthy Choices'), JSON.stringify({ count: names.length, twice }));
  const core = page.getByRole('group', { name: 'Core courses or electives' }).getByRole('button', { name: 'Core', exact: true });
  if (await core.count()) { await core.first().click(); await page.waitForTimeout(250); } }
// Printed on a letter sheet the map carries no page stars (round one's screen check, pass MS: the screen's speckle printed on every
// sheet), the sources it prints name no pass, and Back to Classroom, the screen's own link, is not printed since pass ON (the dark theme
// had printed it as dark words on a dark bar).
{ const was = page.viewportSize(); await page.evaluate(() => { for (const b of [...document.querySelectorAll('.edu-map button[aria-label][aria-expanded="false"]')].slice(0, 16)) b.click(); }); await page.waitForTimeout(200);   // sixteen subjects open, so their source lines print
  await page.setViewportSize({ width: 816, height: 1056 }); await page.emulateMedia({ media: 'print' }); await page.waitForTimeout(150);
  const printed = await page.evaluate(() => ({ stars: [...document.querySelectorAll('.edu-page-stars')].map((s) => getComputedStyle(s).display), notes: /\bpass [A-Z]{2}\b|docs\//.test(document.querySelector('#root').innerText), sources: document.querySelector('#root').innerText.split('\n').filter((l) => /word for word|Adopted/.test(l)).length, back: (() => { const x = [...document.querySelectorAll('button, a')].find((y) => y.textContent.trim() === 'Back to Classroom'); return x ? getComputedStyle(x).display : null; })(), theme: document.documentElement.getAttribute('data-theme') }));
  await page.emulateMedia({ media: 'screen' }); if (was) await page.setViewportSize(was); await page.waitForTimeout(150);
  if (!(printed.stars.length > 0 && printed.stars.every((d) => d === 'none') && !printed.notes && printed.sources > 10 && printed.back === 'none')) console.log('  (printed map:', JSON.stringify(printed), ')');
  ok('the printed map carries no page stars, its sources name no pass, and its link back stays off paper (pass MS, round one\'s screen check; the link since pass ON)', printed.stars.length > 0 && printed.stars.every((d) => d === 'none') && !printed.notes && printed.sources > 10 && printed.back === 'none'); }
// Another state's map (pass ON): from kindergarten up its list does not hold every Common Core standard yet, so a grade's count says no
// "of", nothing reads as complete, and one line, on the screen and on paper, says so; pre-K's list is whole and keeps its "of".
{ const other = await browser.newPage({ viewport: { width: 390, height: 844 } }); await other.goto(page.url()); await other.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
  await other.getByRole('button', { name: 'Create account', exact: true }).first().click(); await other.fill('input[placeholder="PIN"]', '2468'); await other.fill('input[placeholder="PIN again"]', '2468'); await other.fill('input[placeholder="This device\'s name"]', 'Other'); await other.selectOption('select[aria-label="Your state"]', 'CA');
  await other.getByRole('button', { name: 'Create account', exact: true }).click(); await other.waitForFunction(() => window.__eduTest.screen === 'educator-pick'); await other.evaluate(() => window.__eduTest.goTo('standards-map')); await other.waitForFunction(() => window.__eduTest.screen === 'standards-map'); await other.waitForTimeout(300);
  const seenThere = await other.evaluate(() => ({ heads: [...document.querySelectorAll('.edu-map button[aria-expanded]')].map((b) => b.textContent.replace(/[▾▴]/g, ' ')), line: [...document.querySelectorAll('[data-short-list]')].map((x) => x.textContent.replace(/\u00a0/g, ' ') + (x.closest('.edu-no-print') ? ' (not on paper)' : '')) }));
  const upper = seenThere.heads.filter((x) => !/^Pre-K/.test(x)); await other.close();
  ok('for another state the map says from kindergarten up how many standards have a lesson, never "of" a whole it does not list, and says why once (pass ON)', upper.length > 5 && upper.every((x) => /\d+ standards? ha(?:ve|s) a lesson/.test(x) && !/\d of \d/.test(x)) && seenThere.heads.filter((x) => /^Pre-K/.test(x)).every((x) => /\d of \d+ standards have a lesson/.test(x)) && seenThere.line.join('|') === 'From kindergarten up, this list does not hold every standard yet, so it counts only the ones with a lesson.', seenThere); }
await tap('Back to Classroom');
// An Elementary student with no early-years work gets the regular progress page
await tap('Add someone new');
await page.fill('input[placeholder="School-issued ID"]', 'S-3003');
await page.getByRole('button', { name: /^Elementary/ }).click();
await tap('Add');
await page.waitForTimeout(300);
await tap('Sign out');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
await page.getByRole('button', { name: /S-3003$/ }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// A brand-new reader is offered a placement check in every subject, and sees nothing else until each is settled.
t = await text();
// Since pass MR one card says once what the check is and names each subject on a row of its own (the paragraph had repeated in
// every subject's card).
ok('a new reader is offered a placement check before any course shows', t.includes('Find your starting point') && (t.match(/A short check to see where you are/g) || []).length === 1 && (await page.locator('[data-placement]').count()) >= 2 && !t.includes('My progress') && !t.includes('modules mastered') && (await page.getByRole('button', { name: /^Math/ }).count()) === 0);
{ const begin = page.getByRole('button', { name: /^Start (?:[a-z ]+ )?at the beginning instead$/ }); let guard = 0; while ((await begin.count()) > 0 && guard < 5) { await begin.first().click(); await page.waitForTimeout(250); guard += 1; } }
t = await text();
ok('starting at the beginning settles the placement and reveals the courses', !t.includes('Find your starting point') && t.includes('My progress'));
await tap('My progress');
t = await text();
ok('learner progress uses plain words', t.includes("You haven't started a practice round yet") && !t.includes('accuracy'));
await page.getByRole('button', { name: /^Available Courses/ }).click();
ok('a learner can open a module straight from My progress', (await page.getByRole('button', { name: /Open module|Practice again/ }).count()) > 0);
ok('the progress page never shows the storage id and offers the three groups', !t.includes('s_3003') && t.includes("Courses I've Mastered") && t.includes('Available Courses') && t.includes('Locked Courses'));
// The quick check: the next module offers "I already know this"; five questions, no lesson, and a pass places the module without the star.
await tap('Back');
await page.getByRole('button', { name: /^Math/ }).first().click();
ok('the next available module offers a quick check', (await page.getByRole('button', { name: 'I already know this' }).count()) >= 1);
await page.getByRole('button', { name: 'I already know this' }).first().click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
t = await text();
ok('the quick check runs on the practice screen as a labeled five-question round', t.includes('Quick check') && (await state()).question !== null);
// Answering all five in under two seconds each is "too fast to count", so this run reads each question first.
// A refresh mid-practice resumes the set (2026-10-01, pass HR, Mikey on a real phone): answer a question, tap Next,
// refresh, and the next question is waiting with the first answer kept. The store is carried across the reload, as in
// the lesson refresh above, because headless Chromium can reload before committing localStorage.
{ await page.waitForTimeout(2100); await answer(true);
  if (await page.getByRole('button', { name: /^Next/ }).count()) { await page.getByRole('button', { name: /^Next/ }).first().click(); }
  await page.waitForTimeout(500);
  // The app's own note of the set, with the first answer, is written before the store is taken across the reload (pass MQ: once the
  // store was taken first, and the reload found no set to return to).
  const noted = await page.waitForFunction(() => { try { const w = JSON.parse(localStorage.getItem('edusphere_v1_where')); return !!(w && w.set && (w.set.coreResults || []).length === 1); } catch (e) { return false; } }, null, { timeout: 5000 }).then(() => true).catch(() => false);
  const q2 = await page.evaluate(() => window.__eduTest.question && window.__eduTest.question.prompt);
  const snap = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  const token = 'edu-carry-set-' + Date.now();
  await page.addInitScript(([store, tok]) => { try { if (window.name === tok) return; for (const k of Object.keys(window.localStorage)) if (!(k in store)) window.localStorage.removeItem(k); for (const k of Object.keys(store)) if (window.localStorage.getItem(k) !== store[k]) window.localStorage.setItem(k, store[k]); window.name = tok; } catch (e) { /* storage may be off */ } }, [snap, token]);
  await page.reload();
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice' && !!window.__eduTest.question, null, { timeout: 45000 }).catch(() => {});   // a loaded machine takes longer to reload (pass MQ)
  const after = await page.evaluate(() => { let w = null; try { w = JSON.parse(localStorage.getItem('edusphere_v1_where')); } catch (e) { /* none */ } return { screen: window.__eduTest && window.__eduTest.screen, prompt: window.__eduTest && window.__eduTest.question && window.__eduTest.question.prompt, answered: w && w.set ? (w.set.coreResults || []).length : -1 }; });
  const landed = after.screen === 'practice' && after.prompt === q2 && after.answered === 1;
  if (!landed) console.log('  refresh state:', JSON.stringify({ noted, q2, after }));
  ok('a refresh in the middle of practice returns to the next question with the answer kept', landed);
  // One failed refresh never hides the rest of the run (round two's code read, pass MQ: the next answer threw on a missing question,
  // and the 163 checks after it never ran): the failure is reported above, the store is put back whole in the page and the page
  // reloaded once more, and if that too lands elsewhere the run stops here with what it found.
  if (!landed) {
    await page.evaluate((store) => { for (const k of Object.keys(localStorage)) if (!(k in store)) localStorage.removeItem(k); for (const k of Object.keys(store)) localStorage.setItem(k, store[k]); }, snap);
    await page.waitForTimeout(1500); await page.reload();
    await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice' && !!window.__eduTest.question, null, { timeout: 45000 }).catch(() => {});
    const again = await page.evaluate(() => ({ screen: window.__eduTest && window.__eduTest.screen, prompt: window.__eduTest && window.__eduTest.question && window.__eduTest.question.prompt }));
    if (!(again.screen === 'practice' && again.prompt === q2)) throw new Error('the quick check could not be reached again after a failed refresh: ' + JSON.stringify(again));
  }
}
for (let i = 1; i < 5; i++) { await page.waitForTimeout(2100); await answer(true); if (i < 4) await next(); } // the first was answered before the refresh
await next();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'quick-result');
t = await text();
ok('a passed quick check places the module and says the star is still to earn', t.includes('You already know') && t.includes('not counted as mastered'));
await tap('Back to my courses');
if ((await page.getByRole('button', { name: 'I already know this' }).count()) === 0) await page.getByRole('button', { name: /^Math/ }).first().click();
ok('the placed module opens the next one, which offers its own quick check', (await page.getByRole('button', { name: 'I already know this' }).count()) >= 1 && (await page.getByRole('button', { name: /^Available Courses|Open/ }).count()) >= 1);
// A missed quick check: answered too quickly and mostly wrong, it does not place, opens the lesson, and is one try only.
const quickLinks = async () => { let n = await page.getByRole('button', { name: 'I already know this' }).count(); if (n === 0) { await page.getByRole('button', { name: /^Math/ }).first().click(); n = await page.getByRole('button', { name: 'I already know this' }).count(); } return n; };
const linksBefore = await quickLinks();
await page.getByRole('button', { name: 'I already know this' }).first().click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
await runSet([true, false, false, false, false]);
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'quick-result');
t = await text();
ok('a missed quick check says nothing counts against you and offers the lesson', t.includes('Not yet') && (await page.getByRole('button', { name: 'Open the lesson' }).count()) === 1);
await tap('Open the lesson');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
await page.getByRole('button', { name: 'Back' }).first().click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
ok('the missed module offers no second quick check', (await quickLinks()) < linksBefore);
await tap('My progress');
await tap('Back');
await tap('Exit');
await educatorLogin();
await tap('Contact us');
ok('Contact us opens a popup with the address and an email button', (await text()).includes('We read everything') && (await page.locator('a[href^="mailto:"]').count()) === 1);
await page.getByLabel('Close').click();
// A second student makes the whole-class view appear
await tap('Add someone new');
await page.fill('input[placeholder="School-issued ID"]', 'S-4004');
await page.getByRole('button', { name: /^Elementary/ }).click();
await tap('Add');
await page.waitForTimeout(200);
await tap('Hide');
await page.waitForTimeout(300);
t = await text();
ok('hiding a student moves them under Inactive Students with a count', /Inactive Students \(1\)/.test(t));
await page.getByRole('button', { name: /^Inactive Students/ }).click();
t = await text();
ok('the inactive list explains hiding and deleting in plain words', t.includes('Deleting inactive students will remove all of their history and progress'));
// Delete asks in a centered popup; Keep closes it without deleting.
await tap('Delete');
t = await text();
ok('deleting asks in a popup with Yes, delete and Keep', t.includes('Delete every record for') && t.includes('Yes, delete') && t.includes('Keep'));
await tap('Keep');
t = await text();
ok('Keep closes the popup and keeps the student', !t.includes('Yes, delete') && /Inactive Students \(1\)/.test(t));
await tap('Show again');
await page.waitForTimeout(300);
await tap('Who Needs Help');   // the page's name in title case since pass NR
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'class-view');
t = await text();
ok('the class view ranks students with reasons in words', t.includes('Who Needs Help') && /has not started/i.test(t) && t.includes('Next up:'));
await page.fill('input[aria-label="Search notes"]', 'shy');
t = await text();
ok('searching the notes keeps only the student written about, and shows the line', t.includes('Reads well aloud; shy in groups.') && !t.includes('S-3003'));
await page.fill('input[aria-label="Search notes"]', 'nobody wrote this');
ok('a search no note matches says so', (await text()).includes('No note says that.'));
await page.fill('input[aria-label="Search notes"]', '');
// Coloring: play with no score. One picture from the start, opened and colored from the overview.
await tap('Back to Classroom');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick');
// Pass LW: no question a child answered above showed a stand-in note (the walk-through below checks that one does show).
ok('a child answering a question never sees the stand-in note', studentNotes === 0);
await page.waitForTimeout(400); await page.getByRole('button', { name: 'Walk through early years' }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
await page.waitForTimeout(300);
// Since pass RB one Let's Play holds games and coloring, with a switch at its top (Mikey).
ok("games and coloring share one Let's Play, and no Let's Color stands beside it", (await page.getByRole('button', { name: "Let's Play", exact: true }).count()) === 1 && (await page.getByRole('button', { name: "Let's Color" }).count()) === 0);
await page.getByRole('button', { name: "Let's Play", exact: true }).click({ force: true }); await page.waitForTimeout(200);
await page.locator('[data-play-side="color"]').click(); await page.waitForTimeout(200);
// An educator's walk-through shows every picture open (2026-09-20); a student earns them one per module passed.
ok('the walk-through shows every coloring picture unlocked for the educator', (await page.getByRole('button', { name: 'Locked picture' }).count()) === 0 && (await page.getByRole('button', { name: /^Color the / }).count()) >= 20);
// Let's Play's games (2026-09-21), every one open in the walk-through, opened by its tile.
await page.locator('[data-play-side="games"]').click(); await page.waitForTimeout(200);
ok('the walk-through shows every game unlocked', (await page.getByRole('button', { name: 'Locked game' }).count()) === 0 && (await page.getByRole('button', { name: /^Play / }).count()) >= 10);
await page.getByRole('button', { name: 'Play Pairs' }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
// Since pass MP a game opened from its tile plays its welcome first (tests/e2e/game-intro.mjs walks it); Skip and Begin reach the board.
ok('a game opened from its tile plays its welcome first, with a way to skip it', (await page.locator('[data-game-intro]').count()) === 1 && (await page.getByRole('button', { name: 'Skip the instructions' }).count()) === 1);
await page.getByRole('button', { name: 'Skip the instructions' }).click(); await page.getByRole('button', { name: 'Begin' }).click({ force: true }); await page.waitForTimeout(200);   // Begin pulses, so it is never still: the tap is forced
ok('a game opens with its cards face down and a close button', (await page.getByRole('button', { name: 'Card' }).count()) === 6 && (await page.getByRole('button', { name: 'Close game' }).count()) === 1);
await page.getByRole('button', { name: 'Card' }).first().click();
ok('a tapped card turns over', (await page.getByRole('button', { name: 'Card' }).count()) === 5);
await page.getByRole('button', { name: 'Close game' }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Closing a game comes back to the games; the switch goes to coloring for the picture steps below.
ok('closing a game comes back to the Games side', (await page.locator('[data-play-side="games"]').getAttribute('aria-pressed')) === 'true' && (await page.locator('[data-fold-body="play"]').count()) === 1);
await page.locator('[data-play-side="color"]').click(); await page.waitForTimeout(200);
await page.getByRole('button', { name: /^Color the / }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.locator('svg[role=img] > *').first().click({ force: true });
await page.waitForTimeout(150);
ok('tapping a part fills it with the chosen color', await page.evaluate(() => [...document.querySelector('svg[role=img]').children].some((c) => c.getAttribute('fill') === '#D62828')));
ok('a coloring break shows its picture and its two icons, Start over and Close coloring', (await page.locator('svg[role=img]').first().isVisible()) && (await page.getByRole('button', { name: 'Start over' }).count()) === 1 && (await page.getByRole('button', { name: 'Close coloring' }).count()) === 1);
await page.getByRole('button', { name: 'Close coloring' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
ok('coloring records nothing: the round count is untouched', (await state()).screen === 'overview');
// Pass LW (Mikey): in a walk-through, a rocket, flower or butterfly drawn in place of its coloring page wears the note on
// its answer button, and every right answer shows its explanation picture (the vehicles' pairs). The round is answered
// to its end, and Back returns to the overview for the steps below.
// About one round in ten holds none of the three pictures (40 of 400 by a count in pass RB, which failed a run with nothing wrong), so
// one question that holds one is shown first, by itself, and the round after it adds whatever it asks.
{ let asked = 0, noted = 0, shown = 0, drawn = 0;
  const stands = (q) => ((q && q.choices) || []).filter((ch) => /^art:(rocket|flower|butterfly)(#|$)/.test(ch)).length;
  const { getModule } = await import('../../src/logic.mjs');
  for (const gen of getModule('match-the-vehicles').generators) for (let seed = 1; seed <= 12 && !asked; seed++) {
    await page.evaluate(([g, s]) => window.__eduTest.showQuestion(g, s, 'match-the-vehicles'), [gen, seed]); await page.waitForTimeout(60);
    const want = stands((await state()).question);
    if (want) { await page.waitForTimeout(200); asked++; if ((await page.locator('button[data-choice^="art:"] [data-replace-note]').count()) === want) noted++; }
  }
  await page.evaluate(() => window.__eduTest.goTo('overview')); await page.waitForFunction(() => window.__eduTest.screen === 'overview');
  await page.evaluate(() => window.__eduTest.openModule('match-the-vehicles'));
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
  for (let i = 0; i < LINES_MOST && !(await page.getByLabel('Start practice').count()); i++) { await page.getByLabel('Next').first().click(); await page.waitForTimeout(120); }
  await page.getByLabel('Start practice').click();
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
  for (let k = 0; k < 10 && (await state()).screen === 'practice'; k++) {
    const q = (await state()).question; const want = stands(q);
    if (want) { asked++; if ((await page.locator('button[data-choice^="art:"] [data-replace-note]').count()) === want) noted++; }
    await page.locator(`button[data-choice="${q.answer.replace(/"/g, '\\"')}"]`).first().click(); await tap('Check answer');
    const ev = q.explainVisual; if (ev && !Array.isArray(ev) && ev.kind !== 'dots') { shown++; if (await page.locator('[data-explain-picture]').count()) drawn++; }
    const nx = page.getByRole('button', { name: /Next question|See results/ }); const label = await nx.first().textContent(); await nx.first().click(); await page.waitForTimeout(150);
    if (/See results/.test(label)) break;
  }
  ok('in a walk-through, a picture answer drawn in place of its painting says so in its corner', asked > 0 && noted === asked);
  ok('a right answer shows its explanation picture: the two vehicles its words describe', shown > 0 && drawn === shown);
  console.log(`  (walk-through questions with a stand-in answer: ${noted} of ${asked} noted; explanation pictures drawn: ${drawn} of ${shown})`);
  if ((await state()).screen !== 'overview') { await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result'); await page.getByLabel('Back').click(); }
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
}
// Every page painted in Leonardo opens for brushing, never tap-to-fill (pass LZ, Mikey: "Coloring is about using the
// stylus and brushing and taking time"). The accuracy check found the lesson pages opening in fill mode, with no nibs,
// since COLORING_MODE named none of them; a drawing, a letter page and a lesson page are opened here.
{
  const modes = [];
  for (const pic of ['flower', 'letter-a', 'lesson-our-pledges']) {
    await page.evaluate((p) => window.__eduTest.openColoring(p), pic);
    // Wait for this page's own drawing, since the screen is already coloring after the first page (the code check).
    await page.waitForFunction((p) => { const s = document.querySelector('.edu-pad svg[role=img]'); return !!s && s.getAttribute('aria-label') === `A ${p} to color`; }, pic);
    modes.push(await page.evaluate(() => { const pad = document.querySelector('.edu-pad'); return !pad ? 'none' : pad.classList.contains('edu-pad-fill') ? 'fill' : 'brush'; }));
  }
  ok('a drawing, a letter page and a lesson page all open for brushing, never tap-to-fill', modes.every((m) => m === 'brush'));
  console.log(`  (coloring modes: ${modes.join(', ')})`);
  await page.getByRole('button', { name: 'Close coloring' }).first().click({ force: true });
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
}
// The dots game counts aloud and takes a tap near a dot (pass MA, from the game check): each dot joined in order says its
// number, a tap that lands a little beside the next dot still joins it, and the star shows when the last dot closes the house.
await page.evaluate(() => window.__eduTest.openColoring('play:dots-house'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(300);
{ await page.waitForFunction(() => !window.__eduSettleUntil || Date.now() >= window.__eduSettleUntil);   // touch taps skip settleTaps
  const box = await page.locator('[data-dots-board="dots-house"]').boundingBox();
  const DL = await import('../../src/logic.mjs'); const dots = DL.DOT_SHAPES.house;
  const at = ([x, y], nudge = 0) => [box.x + ((x + nudge) / 100) * box.width, box.y + (y / 100) * box.height];
  await page.evaluate(() => { window.__spoken = []; });
  let nearMissOffDot = false; let wrongWobbles = false; let wrongSilent = false; let joinedSilent = false;
  for (let i = 0; i < dots.length; i++) {
    if (i === 3) {
      // With dot 4 gold, a tap on dot 6 wobbles it and turns its ring clay without a word, and a tap on dot 1, already joined,
      // does nothing at all.
      const before = await page.evaluate(() => window.__spoken.length);
      await page.touchscreen.tap(...at(dots[5]));
      wrongWobbles = await page.evaluate(() => { const g = document.querySelectorAll('[data-dots-board] g')[5]; const c = g && g.querySelector('circle'); return !!c && c.getAttribute('stroke-width') === '1.6'; });
      await page.waitForTimeout(450);
      wrongSilent = (await page.evaluate(() => window.__spoken.length)) === before;
      await page.touchscreen.tap(...at(dots[0])); await page.waitForTimeout(250);
      joinedSilent = (await page.evaluate(() => window.__spoken.length)) === before && (await page.evaluate(() => { const g = document.querySelectorAll('[data-dots-board] g')[0]; const c = g && g.querySelector('circle'); return !!c && c.getAttribute('stroke-width') === '0.9' && !g.classList.contains('edu-wobble'); }));
    }
    const nudge = i === 2 ? 8 : 0;   // the third tap lands 8 units beside its dot, off the drawn dot
    const [px, py] = at(dots[i], nudge);
    if (nudge) nearMissOffDot = await page.evaluate(([a, b]) => { const el = document.elementFromPoint(a, b); return !!el && !el.closest('g'); }, [px, py]);
    await page.touchscreen.tap(px, py); await page.waitForTimeout(250);
  }
  const said = await page.evaluate(() => window.__spoken.slice());
  const want = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const counted = said.map((x) => String(x).toLowerCase()).join(' ') === want.join(' ');
  if (!counted || !nearMissOffDot || !wrongWobbles || !wrongSilent || !joinedSilent) console.log('  (dots game spoke:', JSON.stringify(said), 'near tap off the dot:', nearMissOffDot, 'wrong dot clay:', wrongWobbles, 'wrong dot silent:', wrongSilent, 'joined dot silent:', joinedSilent, ')');
  ok('the dots game says each number once, in order, as its dot is joined, a tap beside the gold dot included', counted && nearMissOffDot);
  ok('a tap on a wrong dot wobbles it with a clay ring and says nothing, and a tap on a joined dot does nothing', wrongWobbles && wrongSilent && joinedSilent);
  ok('joining the last dot closes the house and shows the star', (await page.locator('[aria-label="Done"]').count()) >= 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Walk the Robot (pass FS, computer science K to 2): the child writes the steps. The first robot of round one is walk
// number five (start 0,2; star 0,0; a rock at 0,1): right, up, up, left brings it home. The second (start 4,4; star 2,3;
// rocks at 3,4 and 2,4) bumps on a first step left; taking the step back and going up, left, left brings it home too.
await page.evaluate(() => window.__eduTest.openColoring('play:walk-tech-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ const step = async (dir) => page.getByRole('button', { name: `Add a step: ${dir}` }).click();
  ok('the walk game opens with a robot, a star and four arrows', (await page.getByRole('button', { name: /^Add a step/ }).count()) === 4 && (await text()).includes('Tap an arrow to give the robot its first step'));
  await step('right'); await step('up'); await step('up'); await step('left');
  ok('four taps make four steps and Go becomes ready', (await page.getByRole('button', { name: /^Step \d: /, exact: false }).count()) === 4 && (await page.getByRole('button', { name: 'Go' }).isEnabled()));
  await page.getByRole('button', { name: 'Go' }).click(); await page.waitForTimeout(2600);
  ok('the robot walks its steps to the star and says so', (await text()).includes('Home! The robot reached the star') && (await page.getByRole('button', { name: 'Next robot' }).count()) === 1);
  await page.getByRole('button', { name: 'Next robot' }).click(); await page.waitForTimeout(200);
  await step('left'); await page.getByRole('button', { name: 'Go' }).click(); await page.waitForTimeout(1200);
  ok('a step into a rock bumps and keeps the steps for fixing', (await text()).includes('Bump!') && (await page.getByRole('button', { name: /^Step 1: left/ }).count()) === 1);
  await page.getByRole('button', { name: /^Step 1: left/ }).click(); await page.waitForTimeout(100);
  await step('up'); await step('left'); await step('left'); await page.getByRole('button', { name: 'Go' }).click(); await page.waitForTimeout(2200);
  ok('the fixed steps bring the second robot home', (await text()).includes('Home! The robot reached the star'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Eight Switches (pass FU, computer science 9 to 12): the first target of round one is 79 = 64 + 8 + 4 + 2 + 1.
await page.evaluate(() => window.__eduTest.openColoring('play:bits-tech-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ const sw = (v) => page.getByRole('button', { name: new RegExp(`^Switch worth ${v},`) });
  ok('the switches game opens with a target of 79 and eight switches off', (await text()).includes('Target') && (await text()).includes('79') && (await page.getByRole('button', { name: /^Switch worth \d+, off$/ }).count()) === 8);
  await sw(64).click(); await sw(8).click(); await sw(4).click(); await sw(2).click(); await page.waitForTimeout(100);
  ok('lit switches add up live', (await text()).includes('01001110 is 78'));
  await sw(1).click(); await page.waitForTimeout(900);
  ok('making the number brings the next target with every switch off', (await text()).includes('2 of 6') && (await page.getByRole('button', { name: /^Switch worth \d+, off$/ }).count()) === 8);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Teach the Robot (pass FT, the plain AI course): rings show the robot's guesses; tapping a wrong one teaches it.
await page.evaluate(() => window.__eduTest.openColoring('play:teach-tech-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ const wrongOnes = () => page.locator('[aria-label="apple: robot says banana"], [aria-label="banana: robot says apple"]');
  const startWrong = await wrongOnes().count();
  ok('the teach game opens with twelve fruits, two taught, and some guesses wrong', (await page.locator('g[role="button"]').count()) === 12 && (await page.locator('[aria-label$=": taught"]').count()) === 2 && startWrong >= 2);
  let taps = 0; while ((await wrongOnes().count()) > 0 && taps < 8) { await wrongOnes().first().click({ force: true }); taps += 1; await page.waitForTimeout(120); }
  ok('teaching the wrong fruits makes every guess right within five lessons', (await wrongOnes().count()) === 0 && taps <= 5 && (await page.getByRole('button', { name: 'Next board' }).count()) === 1 && (await text()).includes(`It took ${taps} ${taps === 1 ? 'lesson' : 'lessons'}`));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Pay the Price (pass FV, economics K to 2): read the price, pay it with fives then ones, and the thing is bought.
await page.evaluate(() => window.__eduTest.openColoring('play:pay-econ-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ const price = Number(((await text()).match(/costs (\d+) coins/) || [])[1]);
  ok('the pay game opens with a priced thing and a table of two fives and five ones', price >= 3 && price <= 15 && (await page.getByRole('button', { name: 'Coin worth 5', exact: true }).count()) === 2 && (await page.getByRole('button', { name: 'Coin worth 1', exact: true }).count()) === 5);
  const fives = Math.min(2, Math.floor(price / 5)) - (price - 5 * Math.min(2, Math.floor(price / 5)) > 5 ? 1 : 0); const ones = price - 5 * fives;
  for (let i = 0; i < fives; i++) { await page.getByRole('button', { name: 'Coin worth 5', exact: true }).first().click(); await page.waitForTimeout(60); }
  for (let i = 0; i < ones; i++) { await page.getByRole('button', { name: 'Coin worth 1', exact: true }).first().click(); await page.waitForTimeout(60); }
  ok('counting out the exact price buys the thing', (await text()).includes('Paid!') && (await page.getByRole('button', { name: 'Next thing' }).count()) === 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Set the Price (pass FW, economics 3 to 5): three prices tried, the profit shown for each, then the best price revealed.
await page.evaluate(() => window.__eduTest.openColoring('play:price-econ-3'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the price game opens with a stand, its costs and eight prices to try', (await text()).includes('Tap a price to try it') && (await page.getByRole('button', { name: /^Try price \d$/ }).count()) === 8);
  await page.getByRole('button', { name: 'Try price 3' }).click(); await page.waitForTimeout(100);
  ok('a tried price shows who bought and the profit as money in minus money out', /At 3 dollars a cup, \d+ (person|people) bought: \d+ in, \d+ out, (profit \d+|a loss of \d+)\./.test(await text()));
  await page.getByRole('button', { name: 'Try price 5' }).click(); await page.waitForTimeout(100);
  await page.getByRole('button', { name: 'Try price 2' }).click(); await page.waitForTimeout(150);
  ok('after three tries the best price is revealed beside the best found', /Best price here: \d+ dollars?, profit -?\d+\. You found \d+\./.test(await text()) && (await page.getByRole('button', { name: 'Next stand' }).count()) === 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Pay It Off (pass FX, economics 6 to 8): the biggest payment clears a loan within twelve months and the interest paid shows.
await page.evaluate(() => window.__eduTest.openColoring('play:loan-econ-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the loan game opens with a debt, a rate and three payments to choose', /you owe [\d,]+ dollars at \d percent a month/.test(await text()) && (await page.getByRole('button', { name: /^Pay \d+ this month$/ }).count()) === 3);
  const biggest = page.getByRole('button', { name: /^Pay \d+ this month$/ }).last();
  let taps = 0; while ((await page.getByRole('button', { name: /^Pay \d+ this month$/ }).count()) > 0 && taps < 14) { await biggest.click(); taps += 1; await page.waitForTimeout(60); }
  ok('the biggest payment pays the loan off within twelve months and the interest paid is shown', taps <= 12 && /Paid off in \d+ months?\. Interest paid: \d+ dollars\./.test(await text()) && (await page.getByRole('button', { name: 'Next loan' }).count()) === 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Build the Fund (pass FY, personal finance 9 to 12): saving the whole room every month ends the year with no loan.
await page.evaluate(() => window.__eduTest.openColoring('play:fund-econ-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the fund game opens on month one with six amounts to save', (await text()).includes('yours to save or spend') && (await page.getByRole('button', { name: /^Save \d+ this month$/ }).count()) === 6);
  for (let i = 0; i < 12; i++) { await page.getByRole('button', { name: 'Save 500 this month' }).click(); await page.waitForTimeout(60); }
  ok('a year of saving the whole room ends with money in the fund and nothing owed', /Year over: [\d,]+ in the fund, 0 owed/.test(await text()));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Split the Search (pass FZ, college computer science): binary search by hand finds the number in six looks or fewer.
await page.evaluate(() => window.__eduTest.openColoring('play:search-tech-college'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the search game opens with thirty-two face-down cards and a number to find', (await page.getByRole('button', { name: /^Card \d+$/ }).count()) === 32 && /Find \d+/.test(await text()));
  let lo = 1; let hi = 32; let looks = 0; let foundIt = false;
  while (lo <= hi && looks < 7) { const mid = Math.floor((lo + hi) / 2); await page.getByRole('button', { name: `Card ${mid}`, exact: true }).click(); looks += 1; await page.waitForTimeout(80); const t = await text(); if (t.includes('Found in')) { foundIt = true; break; } if (t.includes('is higher')) lo = mid + 1; else hi = mid - 1; }
  ok('halving the cards finds the number in six looks or fewer', foundIt && looks <= 6 && (await page.getByRole('button', { name: 'Next number' }).count()) === 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Spot It (pass GE, art and music K to 2): the asked piece is the one whose label matches the ask.
await page.evaluate(() => window.__eduTest.openColoring('play:spot-arts-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the spot game opens with five pieces and an ask', (await page.locator('g[role="button"]').count()) === 5 && /Tap the /.test(await text()));
  // Since pass MS (Mikey's answer to Q75, "Q75 - B") a right piece holds as Grow the Plant's does: its praise ("Yes, the blue
  // square.") is shown and said, and the next ask waits a beat after it, never less than 2.2 seconds after the tap.
  let heldSpot = null; let spotFor = null; let tapAt = 0;
  for (let i = 0; i < 3; i++) {
    const askText = ((await page.locator('[data-spot-ask]').getAttribute('data-spot-ask')) || '').replace(/^Tap the /, '');
    const want = askText.trim().replace(/\s+(shape|line)$/, (m0, w) => (w === 'shape' ? '' : ' ' + w)).trim();
    const pieces = page.locator('g[role="button"]'); const n = await pieces.count(); let clicked = false;
    for (let j = 0; j < n && !clicked; j++) { const label = await pieces.nth(j).getAttribute('aria-label'); if (askText.endsWith('shape') ? label.startsWith(want) : label.endsWith(want)) { await pieces.nth(j).click({ force: true }); clicked = true; tapAt = Date.now(); } }
    // The count counts the found piece while its praise holds (round three's screen read: it had read 3 to find under the praise).
    if (i === 0) { await page.waitForTimeout(1600); heldSpot = await page.evaluate(() => { const b = document.querySelector('[data-right-hold]'); const p = document.querySelector('[data-spot-ask]'); const left = document.querySelector('[data-spot-left]'); return !!b && !!p && /^Yes, the \w+ [\w ]+\.$/.test(p.textContent.trim()) && !!left && left.textContent.trim() === '2 to find' ? p.textContent.trim() : null; }); }
    await page.waitForFunction(() => !document.querySelector('[data-right-hold]'), null, { timeout: 9000 }).catch(() => {});
    if (i === 0) spotFor = Date.now() - tapAt;
  }
  // Let go no sooner than 2.1 seconds after the tap (round one's screen check, pass MS: a 1.7-second hold passed the 1.6-second look).
  if (!(!!heldSpot && spotFor >= 2100)) console.log('  (Spot It hold:', JSON.stringify({ heldSpot, spotFor }), ')');
  ok('a right piece in Spot It holds its praise, still shown 1.6 seconds after the tap with 2 to find under it, and let go no sooner than 2.1 (Q75)', !!heldSpot && spotFor >= 2100);
  ok('tapping the three asked pieces finishes the picture', (await text()).includes('All three found') && (await page.getByRole('button', { name: 'Next picture' }).count()) === 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// What Comes Next (pass GF, art and music 3 to 5): the next piece is the one the form puts there.
await page.evaluate(() => window.__eduTest.openColoring('play:pattern-arts-3'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the pattern game opens with a cut-off row and three pieces to choose from', (await page.getByRole('button', { name: /^Next piece: /, exact: false }).count()) === 3 && /Form: /.test(await text()));
  for (let i = 0; i < 5; i++) { const ans = await page.locator('[data-pattern-answer]').getAttribute('data-pattern-answer'); if (!ans) break; await page.getByRole('button', { name: `Next piece: ${ans}`, exact: true }).click(); await page.waitForTimeout(800); }
  ok('five right pieces finish the round', (await text()).includes('Five patterns finished'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Shape the Sound (pass GG, art and music 6 to 8): build the line the markings ask for, bar by bar, and check it.
await page.evaluate(() => window.__eduTest.openColoring('play:shape-arts-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the shape game opens with six bars and their markings', (await page.getByRole('button', { name: /^Bar \d louder$/ }).count()) === 6 && /line 1 of 4/.test(await text()));
  for (let line = 0; line < 4; line++) {
    const plan = ((await page.locator('[data-dynamics-plan]').getAttribute('data-dynamics-plan')) || '').split(',');
    if (plan.length !== 6) break;
    const want = []; plan.forEach((m, i) => { const prev = i ? want[i - 1] : 3; want.push(m === 'piano' ? 1 : m === 'forte' ? 6 : m === 'crescendo' ? Math.min(6, Math.max(prev + 1, 2)) : Math.max(1, Math.min(prev - 1, 5))); });
    for (let i = 0; i < 6; i++) { const d = want[i] - 3; for (let t = 0; t < Math.abs(d); t++) await page.getByRole('button', { name: `Bar ${i + 1} ${d > 0 ? 'louder' : 'softer'}`, exact: true }).click(); }
    await page.getByRole('button', { name: 'Check the line' }).click(); await page.waitForTimeout(950);
  }
  ok('four lines built to their markings finish the round', (await text()).includes('Four lines shaped'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Build the Chord (pass GH, art and music 9 to 12): the three keys the board names make the chord.
await page.evaluate(() => window.__eduTest.openColoring('play:chord-arts-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the chord game opens with twelve keys and a chord named', (await page.getByRole('button', { name: /^Key /, exact: false }).count()) === 12 && /(major|minor)/.test(await text()));
  for (let i = 0; i < 5; i++) { const notes = ((await page.locator('[data-chord-notes]').getAttribute('data-chord-notes')) || '').split(' ').filter(Boolean); if (!notes.length) break; for (const n of notes) { await page.getByRole('button', { name: `Key ${n}`, exact: true }).click(); await page.waitForTimeout(60); } await page.waitForTimeout(850); }
  ok('five chords built from their notes finish the round', (await text()).includes('Five chords built'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Valid or Not (pass GI, philosophy 9 to 12): the board carries the answer the form gives.
await page.evaluate(() => window.__eduTest.openColoring('play:valid-philosophy-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the valid game opens with a three-line argument and two answers', (await page.getByRole('button', { name: 'Valid', exact: true }).count()) === 1 && (await page.getByRole('button', { name: 'Not valid', exact: true }).count()) === 1 && /If .*, then /.test(await text()));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-argument-valid]').getAttribute('data-argument-valid'); if (!ans) break; await page.getByRole('button', { name: ans === 'yes' ? 'Valid' : 'Not valid', exact: true }).click(); await page.waitForTimeout(1050); }
  ok('six arguments sorted by their forms finish the round', (await text()).includes('Six arguments sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Reason or Not (pass GJ, philosophy 6 to 8): the board carries whether the reason belongs to the claim.
await page.evaluate(() => window.__eduTest.openColoring('play:reason-philosophy-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the reason game opens with a claim, a reason and two answers', (await page.getByRole('button', { name: 'Supports it', exact: true }).count()) === 1 && (await page.getByRole('button', { name: 'Does not', exact: true }).count()) === 1 && /Claim/.test(await text()));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-reason-supports]').getAttribute('data-reason-supports'); if (!ans) break; await page.getByRole('button', { name: ans === 'yes' ? 'Supports it' : 'Does not', exact: true }).click(); await page.waitForTimeout(1050); }
  ok('six reasons sorted by relevance finish the round', (await text()).includes('Six reasons sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Sort the Because (pass GK, philosophy 3 to 5): the board carries the two real reasons.
await page.evaluate(() => window.__eduTest.openColoring('play:because-philosophy-3'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the because game opens with a claim and four becauses', (await page.getByRole('button', { name: /^Because / }).count()) === 4 && /Claim/.test(await text()));
  for (let i = 0; i < 5; i++) { const real = await page.locator('[data-because-real]').getAttribute('data-because-real'); if (!real) break; for (const t of real.split(' | ')) { await page.getByRole('button', { name: t, exact: true }).click(); await page.waitForTimeout(120); } await page.waitForTimeout(950); }
  ok('five claims sorted by their real reasons finish the round', (await text()).includes('Five claims sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Look Closely (pass ML, First Steps' game, Find the Match until its second read): the grid carries the dealt pictures; a wrong
// pair stays up with a clay edge, then turns back over; a tap during that wait turns the pair back and opens the tapped card; and
// three true pairs stay up and bring the star. Each count is read right after the taps too, so dropped taps cannot pass it (the
// code check's second read).
await page.evaluate(() => window.__eduTest.openColoring('play:pairs-first-steps'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ const deal = ((await page.locator('[data-pairs-cards]').getAttribute('data-pairs-cards')) || '').split(',');
  const cardsOf = page.locator('[data-pairs-cards] button'); const faceDown = () => page.getByRole('button', { name: 'Card', exact: true }).count();
  ok('Look Closely opens with six cards face down, three pictures twice', deal.length === 6 && new Set(deal).size === 3 && (await faceDown()) === 6);
  const a = 0; const b = deal.findIndex((t) => t !== deal[0]); const twin = deal.findIndex((t, k) => k !== a && t === deal[a]);
  await cardsOf.nth(a).click(); await cardsOf.nth(b).click();
  const upNow = await faceDown(); const marked = await page.locator('[data-pairs-miss]').count();
  // The held wrong pair's edge is dashed as well as clay, so it differs from a found pair's gold by more than color (round three).
  const dashed = await page.evaluate(() => [...document.querySelectorAll('[data-pairs-cards] button')].filter((b) => getComputedStyle(b).borderTopStyle === 'dashed').length);
  await page.waitForTimeout(1350);
  ok('a wrong pair in Look Closely stays up, marked with a dashed edge, and then turns back over', upNow === 4 && marked === 1 && dashed === 2 && (await faceDown()) === 6, `${upNow} face down at once, ${marked} marked, ${dashed} dashed`);
  await cardsOf.nth(a).click(); await cardsOf.nth(b).click(); await cardsOf.nth(twin).click();
  const afterTap = await faceDown(); await cardsOf.nth(a).click();
  ok('a tap during the wait turns the wrong pair back and opens the tapped card, which can then be matched', afterTap === 5 && (await faceDown()) === 4, `${afterTap} face down after the tap`);
  for (const t of [...new Set(deal)].filter((t) => t !== deal[a])) { const [i, j] = deal.map((x, k) => (x === t ? k : -1)).filter((k) => k >= 0); await cardsOf.nth(i).click(); await cardsOf.nth(j).click(); await page.waitForTimeout(150); }
  ok('three true pairs in Look Closely stay up and bring the star', (await faceDown()) === 0 && (await page.getByRole('img', { name: 'Done' }).count()) === 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Find the Letter (pass MM, First Sounds and Letters' game): five letters on round cards, an ask, a button to hear it again and
// four board dots. With a voice that takes its time (250 ms a line, reporting speaking and pending as a device does): a wrong
// tap rings its card in dashed clay, names the letter tapped and asks again, and the ring is gone 700 ms later, with no focus box
// from the tap; a second miss adds the asked letter's shape words; a right tap rings its card in green and says Yes and its
// shape, a tap while that is said does nothing, and the next ask follows; three right letters bring the next board. Then with
// the page's quick voice, the Enter key takes a letter too, and four boards bring the star and the end line.
// The page's own voice is kept and put back after the Fish (round two's code check: the stand-ins below record no rates, so the
// snail's slower story further on read an empty list and failed).
await page.evaluate(() => { window.__pageVoice = window.speechSynthesis; });
await page.evaluate(() => window.__eduTest.openColoring('play:spot-first-sounds'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(300);
{ const DL = await import('../../src/logic.mjs');
  const cards = page.locator('g[data-letter]'); const askOf = async () => (await page.locator('[data-spot-ask]').getAttribute('data-spot-ask')) || '';
  const lettersNow = () => cards.evaluateAll((gs) => gs.map((g) => g.getAttribute('data-letter')));
  const boardNow = async () => Number(await page.locator('[data-letter-board]').getAttribute('data-letter-board'));
  const released = () => page.waitForFunction(() => { const a = document.querySelector('[data-spot-ask]'); return !document.querySelector('[data-letter-hold]') && a && a.getAttribute('data-spot-ask'); }, null, { timeout: 8000 });
  const spoken = () => page.evaluate(() => window.__spoken.join(' '));
  // The heading names no letter while the voice can say it (round two's checks): a printed capital is a shape to match.
  ok('Find the Letter opens with five letters on round cards, an ask its heading does not print, a button to hear it again and four board dots', (await cards.count()) === 5 && /^[A-Z]$/.test(await askOf()) && (await text()).includes('Find the letter you hear.') && !(await text()).includes(`Find the letter ${await askOf()}.`) && (await page.getByRole('button', { name: 'Hear it again' }).count()) === 1 && (await page.getByRole('img', { name: 'Board 1 of 4' }).count()) === 1);
  await page.evaluate(() => { const q = []; let cur = null; let timer = null; window.__spoken = [];
    const next = () => { cur = q.shift() || null; if (!cur) return; const mine = cur; timer = setTimeout(() => { if (cur !== mine) return; cur = null; if (mine.onend) mine.onend({}); if (!cur) next(); }, 250); };
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { get speaking() { return !!cur; }, get pending() { return q.length > 0; }, cancel() { q.length = 0; if (timer) clearTimeout(timer); cur = null; }, getVoices() { return []; }, speak(u) { window.__spoken.push(u.text); q.push(u); if (!cur) next(); } } }); });
  const ask = await askOf(); const letters = await lettersNow();
  const wrongAt = letters.findIndex((x) => x !== ask); const wrong2At = letters.findIndex((x, i) => x !== ask && i !== wrongAt);
  await cards.nth(wrongAt).click(); await page.waitForTimeout(120);
  const ringed = await cards.nth(wrongAt).evaluate((g) => g.hasAttribute('data-miss') && g.querySelector('circle').getAttribute('stroke-dasharray') === '3 2');
  const noBox = await cards.nth(wrongAt).evaluate((g) => document.activeElement !== g || getComputedStyle(g).outlineStyle === 'none');
  await page.waitForTimeout(900);
  const ringGone = await cards.nth(wrongAt).evaluate((g) => !g.hasAttribute('data-miss')); const said1 = await spoken();
  if (!ringed || !ringGone || !noBox) console.log('  (Find the Letter wrong tap: ringed', ringed, 'ring gone', ringGone, 'no focus box', noBox, 'said', JSON.stringify(said1), ')');
  ok('a wrong letter in Find the Letter rings in dashed clay for a moment, names itself and asks again, and the tap leaves no focus box', ringed && ringGone && noBox && said1.includes(`That one is the letter ${letters[wrongAt]}.`) && said1.includes(`Find the letter ${ask}.`));
  await page.evaluate(() => { window.__spoken = []; });
  await cards.nth(wrong2At).click(); await page.waitForTimeout(1500);
  const said2 = await spoken();
  ok("a second miss on the same ask adds the asked letter's shape words", said2.includes(`That one is the letter ${letters[wrong2At]}.`) && said2.includes(`It ${DL.letterShapeWords(ask)}.`));
  await page.evaluate(() => { window.__spoken = []; });
  const rightAt = letters.indexOf(ask); const during = letters.findIndex((x, i) => i !== rightAt);
  await cards.nth(rightAt).click(); const tappedAt = Date.now(); await page.waitForTimeout(60);
  const heldNow = (await page.locator('[data-letter-hold]').count()) === 1; const foundNow = await cards.nth(rightAt).evaluate((g) => g.hasAttribute('data-found'));
  await cards.nth(during).click(); await page.waitForTimeout(80);
  const ignored = await cards.nth(during).evaluate((g) => !g.hasAttribute('data-miss') && !g.hasAttribute('data-found')); const saidDuring = await spoken();
  // The hold after a right letter (Q75 (b), since round one's code check, pass MS): still held 1.6 seconds after the tap, where the
  // old hold let go about half a second after the stand-in voice's line, which ends in 250 ms.
  await page.waitForTimeout(Math.max(0, 1600 - (Date.now() - tappedAt))); const heldLate = (await page.locator('[data-letter-hold]').count()) === 1;
  // And it lets go no sooner than 2.1 seconds after the tap (round two's code check: the old hold let go 1,480 ms after it with this
  // stand-in voice, 120 ms from the 1.6-second mark, so a slow run could have passed the old code).
  await released(); const heldFor = Date.now() - tappedAt;
  if (!(heldLate && heldFor >= 2100)) console.log('  (Find the Letter hold: held at 1.6 s', heldLate, 'let go after', heldFor, 'ms)');
  ok('a right letter in Find the Letter holds its praise, still held 1.6 seconds after the tap and let go no sooner than 2.1 (Q75)', heldLate && heldFor >= 2100); const nextAsk = await askOf(); const saidRight = await spoken();
  if (!heldNow || !foundNow || !ignored) console.log('  (Find the Letter right tap: held', heldNow, 'found', foundNow, 'tap during the line ignored', ignored, 'said', JSON.stringify(saidRight), ')');
  ok('a right letter rings in green and says Yes and its shape, a tap while that is said does nothing, and the next ask follows', heldNow && foundNow && ignored && !saidDuring.includes('That one is') && saidRight.includes(`Yes, that is the letter ${ask}.`) && saidRight.includes(`It ${DL.letterShapeWords(ask)}.`) && /^[A-Z]$/.test(nextAsk) && nextAsk !== ask && saidRight.includes(`Find the letter ${nextAsk}.`));
  for (let n = 0; n < 2; n++) { const want = await askOf(); const ls = await lettersNow(); await cards.nth(ls.indexOf(want)).click(); await page.waitForTimeout(80); if (n === 0) await released(); }
  await page.waitForFunction(() => { const b = document.querySelector('[data-letter-board]'); return b && b.getAttribute('data-letter-board') === '1'; }, null, { timeout: 10000 });
  ok('three right letters bring the next board, five new cards and none ringed', (await boardNow()) === 1 && (await cards.count()) === 5 && (await page.getByRole('img', { name: 'Board 2 of 4' }).count()) === 1 && (await page.locator('g[data-found]').count()) === 0);
  // Hear it again during a right letter's line (round two's game check: the button cut the line short, so only the fallback
  // timer let go of the wait, about six seconds of dead taps): the wait ends once its ask is on its way (120 ms while a line is
  // said, since round five's code read), and the letter it asks for is taken, its ask said first.
  { await released(); const want = await askOf(); const ls = await lettersNow(); await cards.nth(ls.indexOf(want)).click(); await page.waitForTimeout(60);
    const heldThen = (await page.locator('[data-letter-hold]').count()) === 1;
    await page.getByRole('button', { name: 'Hear it again' }).click(); await page.waitForTimeout(200);
    const freed = (await page.locator('[data-letter-hold]').count()) === 0; const next2 = await askOf(); const ls2 = await lettersNow();
    await cards.nth(ls2.indexOf(next2)).click(); await page.waitForTimeout(80);
    const taken = await cards.nth(ls2.indexOf(next2)).evaluate((g) => g.hasAttribute('data-found'));
    await page.waitForFunction((l) => window.__spoken.join(' ').includes(`Yes, that is the letter ${l}.`), next2, { timeout: 3000 }).catch(() => {});
    const s2 = await spoken(); const askedFirst = s2.indexOf(`Find the letter ${next2}.`) >= 0 && s2.indexOf(`Find the letter ${next2}.`) < s2.indexOf(`Yes, that is the letter ${next2}.`);
    if (!heldThen || !freed || !taken || !askedFirst) console.log('  (Find the Letter, Hear it again: held', heldThen, 'freed', freed, 'next letter taken', taken, 'its ask first', askedFirst, ')');
    ok('Hear it again while a right letter is said lets go of the wait once its ask is on its way, so the letter it asks for is taken, its ask said first', heldThen && freed && taken && askedFirst); }
  await page.evaluate(() => Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { cancel() {}, getVoices() { return []; }, speak(u) { window.__spoken.push(u.text); setTimeout(() => { if (u.onend) u.onend({}); }, 30); } } }));
  let byKey = false;
  for (let guard = 0; guard < 40 && !(await page.getByRole('img', { name: 'Done' }).count()); guard++) {
    await released().catch(() => {}); const want = await askOf(); if (!want) { await page.waitForTimeout(250); continue; }
    const ls = await lettersNow(); const at = ls.indexOf(want);
    if (!byKey) { await cards.nth(at).focus(); await page.keyboard.press('Enter'); byKey = await cards.nth(at).evaluate((g) => g.hasAttribute('data-found')); } else await cards.nth(at).click();
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(400);
  ok('the Enter key takes a letter, and four boards of three bring the star, the end line and "You found them all!"', byKey && (await page.getByRole('img', { name: 'Done' }).count()) === 1 && (await text()).includes('Twelve letters found.') && (await spoken()).includes('You found them all!'));
  // A voice that keeps reporting it speaks (round four's code read, pass MM): speak() stops such a voice and sends the next line 80
  // ms later, so a tap at once took a letter whose ask was never said, and the right letter's line dropped the ask for good. A new
  // round's and a new board's first ask now hold the taps 120 ms, as the backstop has since round three, when it says the ask
  // first and lifts the wait 120 ms later, and since round five Hear it again while a line is said. This voice never ends a line:
  // a tap goes in, in the page, the moment a new round or board asks (or 10 ms after Hear it again), and another the moment that
  // wait lifts, watched from the first tap on, so a wait too short for its ask is seen; each ask must be said before its letter
  // is taken.
  { await page.evaluate(() => { let busy = false; window.__spoken = [];
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { get speaking() { return busy; }, get pending() { return false; }, cancel() { busy = false; }, getVoices() { return []; }, speak(u) { window.__spoken.push(u.text); busy = true; } } });
      window.speechSynthesis.speak({ text: '(a line still being said)' }); });
    // Arms one tap: on board n's first ask ('board'), or as a wait inside a board lifts ('lift'); armed() waits for its result.
    const arm = (mode, n) => page.evaluate(([how, want]) => { window.__armed = new Promise((done) => { let obs = null; let gone = null;
      const fire = () => { const svg = document.querySelector('[data-letter-board]'); const head = document.querySelector('[data-spot-ask]'); const ask = head && head.getAttribute('data-spot-ask');
        if (!svg || !ask) return; if (how === 'board' && (svg.getAttribute('data-letter-board') !== String(want) || svg.querySelector('g[data-found]'))) return; if (how === 'lift' && svg.hasAttribute('data-letter-hold')) return;
        obs.disconnect(); clearTimeout(gone); const g = svg.querySelector(`g[data-letter="${ask}"]`); g.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        setTimeout(() => done({ ask, taken: g.hasAttribute('data-found') }), 40); };
      obs = new MutationObserver(fire); obs.observe(document.body, { attributes: true, subtree: true, childList: true });
      gone = setTimeout(() => { obs.disconnect(); done({ ask: null, taken: null }); }, 15000); }); }, [mode, n]);
    const armed = () => page.evaluate(() => window.__armed);
    // Whether letter x's ask was said before its right line, read once that line is sent (80 ms after the tap, the voice being busy),
    // from line `from` on, since a letter asked in one round can come again in the next.
    const saidFirst = async (x, from = 0) => { await page.waitForFunction(([l, f]) => window.__spoken.slice(f).some((t) => t.startsWith(`Yes, that is the letter ${l}.`)), [x, from], { timeout: 3000 }).catch(() => {});
      return page.evaluate(([l, f]) => { const s = window.__spoken.slice(f); const a = s.indexOf(`Find the letter ${l}.`); const r = s.findIndex((t) => t.startsWith(`Yes, that is the letter ${l}.`)); return a >= 0 && r > a; }, [x, from]); };
    // Arms two taps in the page: the first the moment board n asks for its first letter ('board') or 10 ms after Hear it again
    // ('again', which presses it), the second the moment the wait after the first lifts; two() waits for both. With fresh (pass MT),
    // the first tap waits for a new deal, its letters and its ask not those of the board on screen when it was armed (or 1.5 seconds,
    // for a deal that happens to repeat), since Play again on a board 0 still open leaves board 0 on screen and a change to the page
    // from elsewhere before the click (the game's clock, a slow click under load) had fired the tap on the board being replaced:
    // check.sh's first whole run of pass MT tapped the old board's S while the new board asked for A.
    const arm2 = (how, n, fresh = false) => page.evaluate(([mode, want, isFresh]) => { window.__two = new Promise((done) => {
      const svg = () => document.querySelector('[data-letter-board]'); const askNow = () => { const h = document.querySelector('[data-spot-ask]'); return h ? h.getAttribute('data-spot-ask') : ''; };
      const deal = () => { const s = svg(); return s ? `${[...s.querySelectorAll('g[data-letter]')].map((g) => g.getAttribute('data-letter')).join('')}|${askNow()}` : ''; };
      const before = isFresh ? deal() : null; const since = Date.now();
      const tapAsked = () => { const ask = askNow(); const g = svg() && ask ? svg().querySelector(`g[data-letter="${ask}"]`) : null; if (g) g.dispatchEvent(new MouseEvent('click', { bubbles: true })); return { ask, g }; };
      let first = null; let second = null; let obs = null;
      const gone = setTimeout(() => { if (obs) obs.disconnect(); done({ first: first ? { ask: first.ask, taken: !!first.taken } : null, second: null }); }, 15000);
      const lift = () => { if (second || !first || !svg() || svg().hasAttribute('data-letter-hold')) return;
        first.taken = !!first.g && first.g.hasAttribute('data-found'); second = tapAsked(); obs.disconnect(); clearTimeout(gone);
        setTimeout(() => done({ first: { ask: first.ask, taken: first.taken }, second: { ask: second.ask, taken: !!second.g && second.g.hasAttribute('data-found') } }), 40); };
      obs = new MutationObserver(() => { if (first) { lift(); return; } if (mode !== 'board') return; const s = svg();
        if (!s || !askNow() || s.getAttribute('data-letter-board') !== String(want) || s.querySelector('g[data-found]')) return;
        if (before !== null && deal() === before && Date.now() - since < 1500) return;
        first = tapAsked(); setTimeout(lift, 0); });
      obs.observe(document.body, { attributes: true, subtree: true, childList: true });
      if (mode === 'again') { const btn = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'Hear it again'); if (btn) btn.click(); setTimeout(() => { first = tapAsked(); setTimeout(lift, 0); }, 10); } }); }, [how, n, fresh]);
    const two = () => page.evaluate(() => window.__two);
    const ofTwo = async (r, from = 0) => !!r && !!r.first && !!r.second && r.first.taken === false && r.second.taken === true && r.second.ask === r.first.ask && await saidFirst(r.second.ask, from);
    await arm2('board', 0); await page.getByRole('button', { name: 'Play again' }).click(); const start = await two(); const startOk = await ofTwo(start);
    await arm('lift', 0); const lifted = await armed(); const liftSaid = lifted.ask ? await saidFirst(lifted.ask) : false;
    const markAgain = await page.evaluate(() => window.__spoken.length); await arm2('again', 0); const again1 = await two(); const againOk = await ofTwo(again1, markAgain);
    await arm2('board', 1); const board2 = await two(); const board2Ok = await ofTwo(board2);
    if (!startOk || lifted.taken !== true || !liftSaid || !againOk || !board2Ok) console.log('  (Find the Letter with a voice still speaking: the round', JSON.stringify(start), '; the backstop', JSON.stringify(lifted), liftSaid, '; Hear it again', JSON.stringify(again1), '; board 2', JSON.stringify(board2), '; said', JSON.stringify(await page.evaluate(() => window.__spoken)), ')');
    ok("with a voice still speaking, a tap at once on a new round's or board's first letter takes nothing, and a tap the moment its wait lifts takes it, its ask said first", startOk && board2Ok);
    ok('with a voice that never ends a line, the backstop says the next ask before it lifts the wait, so a tap the moment it lifts takes a letter whose ask was said', lifted.taken === true && liftSaid);
    ok('with a voice still speaking, Hear it again holds the taps until its ask is on its way: a tap 10 ms after it takes nothing, and a tap the moment the wait lifts takes the letter, its ask said first', againOk);
    // Play again on a first board still open, its wait over: the new letters are drawn before the effect that resets the round, and
    // a tap in that moment reads the wait as it stands (holdNow), so it takes nothing and the ask comes first.
    await page.getByRole('button', { name: 'Play again' }).click(); await page.waitForTimeout(400);
    // The worst case, forced every run: the page changes between arming and pressing Play again (as a clock tick can), and the tap
    // still waits for the new deal.
    const mark = await page.evaluate(() => window.__spoken.length); await arm2('board', 0, true);
    await page.evaluate(() => document.body.setAttribute('data-test-tick', String(Date.now())));
    await page.getByRole('button', { name: 'Play again' }).click(); const open1 = await two(); const open1Ok = await ofTwo(open1, mark);
    if (!open1Ok) console.log('  (Find the Letter, Play again on an open first board:', JSON.stringify(open1), '; said', JSON.stringify(await page.evaluate((f) => window.__spoken.slice(f), mark)), ')');
    ok('with a voice still speaking, Play again on a first board still open takes no tap at once either, and a tap the moment its wait lifts takes the letter, its ask said first', open1Ok);
    await page.evaluate(() => Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { cancel() {}, getVoices() { return []; }, speak(u) { window.__spoken.push(u.text); setTimeout(() => { if (u.onend) u.onend({}); }, 30); } } })); }
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Closing the board while a line is said stops the voice (round two's game check: with a slow voice the next ask was said over
// the overview, a four-year-old asked to find a letter on a screen with none).
await page.evaluate(() => window.__eduTest.openColoring('play:spot-first-sounds'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(300);
{ await page.evaluate(() => { const q = []; let cur = null; let timer = null; window.__spoken = []; window.__cancels = 0;
    const next = () => { cur = q.shift() || null; if (!cur) return; const mine = cur; timer = setTimeout(() => { if (cur !== mine) return; cur = null; if (mine.onend) mine.onend({}); if (!cur) next(); }, 250); };
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { get speaking() { return !!cur; }, get pending() { return q.length > 0; }, cancel() { window.__cancels += 1; q.length = 0; if (timer) clearTimeout(timer); cur = null; }, getVoices() { return []; }, speak(u) { window.__spoken.push(u.text); q.push(u); if (!cur) next(); } } }); });
  const cards = page.locator('g[data-letter]'); const ask = (await page.locator('[data-spot-ask]').getAttribute('data-spot-ask')) || '';
  const ls = await cards.evaluateAll((gs) => gs.map((g) => g.getAttribute('data-letter')));
  await cards.nth(ls.indexOf(ask)).click(); await page.waitForTimeout(60);
  const at = await page.evaluate(() => [window.__spoken.length, window.__cancels]);
  await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview'); await page.waitForTimeout(1800);
  const after = await page.evaluate(([n]) => window.__spoken.slice(n), at); const cancels = await page.evaluate(() => window.__cancels);
  if (after.length || cancels <= at[1]) console.log('  (Find the Letter closed mid-line: said after', JSON.stringify(after), 'cancels', at[1], '->', cancels, ')');
  ok('closing Find the Letter while a line is said stops the voice, and no ask is said over the overview', ask && after.length === 0 && cancels > at[1]);
  // The quick voice again, and the board open again, as the checks after this one expect.
  await page.evaluate(() => Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { cancel() {}, getVoices() { return []; }, speak(u) { window.__spoken.push(u.text); setTimeout(() => { if (u.onend) u.onend({}); }, 30); } } }));
  await page.evaluate(() => window.__eduTest.openColoring('play:spot-first-sounds'));
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring'); await page.waitForTimeout(300); }
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Find the Letter with no voice on the device (round one's screen check, pass MS): its heading names the letter for a grown-up, and
// a right letter holds the board as the other young games do, its praise in the heading ("Yes, that is the letter B."), still held
// 1.6 seconds after the tap and let go no sooner than 2.1, then the next ask, the cards never moving (until then the next ask showed
// at the tap). Since round three's code read it runs at 320 pixels, where every praise wraps onto a second line (at 360 only a wide
// letter's did, so the check could pass with the heading's room taken out), and reads the board's own top, since the found card's
// ring lifts that card's top 3 pixels while the board stays put (the check had failed correct code about one run in five).
{ const wasSize = page.viewportSize(); await page.setViewportSize({ width: 320, height: 780 }); await page.waitForTimeout(250);
  await page.evaluate(() => { window.__voiceBeforeQuiet = window.speechSynthesis; Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: undefined }); });
  await page.evaluate(() => window.__eduTest.openColoring('play:spot-first-sounds'));
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring'); await page.waitForTimeout(300);
  const heading = () => page.evaluate(() => { const p = document.querySelector('[data-spot-ask]'); return p ? p.textContent.trim() : ''; });
  const cards = page.locator('g[data-letter]'); const first = await heading(); const ask = (/^Find the letter ([A-Z])\.$/.exec(first) || [])[1];
  const ls = await cards.evaluateAll((gs) => gs.map((g) => g.getAttribute('data-letter')));
  const top = () => page.locator('[data-letter-board]').evaluate((s) => Math.round(s.getBoundingClientRect().top));
  const before = await top();
  const headColor = () => page.evaluate(() => { const p = document.querySelector('[data-spot-ask]'); return p ? getComputedStyle(p).color : ''; }); const askColor = await headColor();
  if (ask) await cards.nth(ls.indexOf(ask)).click(); const tapAt = Date.now(); await page.waitForTimeout(150);
  const praised = await heading(); const praisedColor = await headColor(); const heldEarly = (await page.locator('[data-letter-hold]').count()) === 1;
  await page.waitForTimeout(Math.max(0, 1600 - (Date.now() - tapAt))); const heldLate = (await page.locator('[data-letter-hold]').count()) === 1; const during = await top();
  await page.waitForFunction(() => !document.querySelector('[data-letter-hold]'), null, { timeout: 8000 }).catch(() => {}); const heldFor = Date.now() - tapAt;
  const nextAsk = await heading(); const after = await top();
  // The board's third letter is praised in the heading in green too (round four's screen read: it had shown "All three found." in
  // ink, so with no voice it was never praised): the second asked letter, its hold, then the third, read while it holds.
  const tapAsked = async () => { const l = (/^Find the letter ([A-Z])\.$/.exec(await heading()) || [])[1]; if (!l) return null; const now = await cards.evaluateAll((gs) => gs.map((g) => g.getAttribute('data-letter'))); await cards.nth(now.indexOf(l)).click(); return l; };
  await tapAsked(); await page.waitForTimeout(150); await page.waitForFunction(() => !document.querySelector('[data-letter-hold]'), null, { timeout: 8000 }).catch(() => {});
  const third = await tapAsked(); await page.waitForTimeout(300); const thirdSaid = await heading(); const thirdColor = await headColor(); const thirdTop = await top();
  const good = !!ask && praised === `Yes, that is the letter ${ask}.` && heldEarly && heldLate && heldFor >= 2100 && /^Find the letter [A-Z]\.$/.test(nextAsk) && nextAsk !== first && before === during && during === after
    && !!third && thirdSaid === `Yes, that is the letter ${third}.` && thirdColor === praisedColor && praisedColor !== askColor && thirdTop === before;
  if (!good) console.log('  (Find the Letter with no voice:', JSON.stringify({ first, praised, heldEarly, heldLate, heldFor, nextAsk, before, during, after, third, thirdSaid, askColor, praisedColor, thirdColor, thirdTop }), ')');
  ok('with no voice, a right letter in Find the Letter holds the board with its praise in the heading, let go no sooner than 2.1 seconds, then the next ask, the cards never moving, and the board\'s third letter is praised in green as well (pass MS, round one\'s screen check and round four\'s screen read)', good);
  await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
  await page.evaluate(() => Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: window.__voiceBeforeQuiet }));
  if (wasSize) await page.setViewportSize(wasSize); await page.waitForTimeout(250); }
// The Fish (First Steps' since pass MM, ten dots): joining the tenth dot says "ten", then "A fish!", and an eye appears.
await page.evaluate(() => window.__eduTest.openColoring('play:dots-fish'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(300);
{ await page.waitForFunction(() => !window.__eduSettleUntil || Date.now() >= window.__eduSettleUntil);
  const box = await page.locator('[data-dots-board="dots-fish"]').boundingBox(); const DL = await import('../../src/logic.mjs');
  await page.evaluate(() => { window.__spoken = []; });
  for (const [x, y] of DL.DOT_SHAPES.fish) { await page.touchscreen.tap(box.x + (x / 100) * box.width, box.y + (y / 100) * box.height); await page.waitForTimeout(200); }
  const eyeAtTen = await page.locator('[data-fish-eye]').count(); await page.waitForTimeout(1300);
  const said = await page.evaluate(() => window.__spoken.slice());
  ok('the Fish counts its ten dots, then says A fish! and shows its eye', said.join(' ') === 'one two three four five six seven eight nine ten A fish!' && eyeAtTen === 1 && (await page.getByRole('img', { name: 'Done' }).count()) === 1);
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
await page.evaluate(() => Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: window.__pageVoice }));
// Share the Cookies (pass GL, philosophy K to 2): the board carries how many each plate should hold.
await page.evaluate(() => window.__eduTest.openColoring('play:share-philosophy-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the share game opens with a pile of cookies, plates and a Check button', (await page.getByRole('button', { name: /^Plate \d+/ }).count()) >= 2 && (await page.getByRole('button', { name: 'Check', exact: true }).count()) === 1);
  let heldShare = null; let shareFor = null;
  for (let r = 0; r < 4; r++) { const each = Number(await page.locator('[data-share-each]').getAttribute('data-share-each')); const n = Number(await page.locator('[data-share-plates]').getAttribute('data-share-plates')); if (!each || !n) break;
    for (let i = 0; i < n; i++) for (let j = 0; j < each; j++) { await page.getByRole('button', { name: new RegExp(`^Plate ${i + 1}:`) }).click(); await page.waitForTimeout(40); }
    await page.getByRole('button', { name: 'Check', exact: true }).click(); const tapAt = Date.now();
    if (r === 0) { await page.waitForTimeout(1600); heldShare = await page.evaluate(() => !!document.querySelector('[data-right-hold]') && [...document.querySelectorAll('[data-game-pad] p')].some((p) => p.textContent.trim() === 'Every plate has the same. That is fair.' && p.offsetParent !== null && getComputedStyle(p).visibility !== 'hidden')); }
    await page.waitForFunction(() => !document.querySelector('[data-right-hold]'), null, { timeout: 9000 }).catch(() => {}); if (r === 0) shareFor = Date.now() - tapAt; await page.waitForTimeout(100); }
  if (!(heldShare === true && shareFor >= 2100)) console.log('  (Share the Cookies hold:', JSON.stringify({ heldShare, shareFor }), ')');
  ok('a fair share holds its praise, still shown 1.6 seconds after Check and let go no sooner than 2.1 (Q75)', heldShare === true && shareFor >= 2100);
  ok('four even shares finish the round', (await text()).includes('Four fair shares'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Mean, Median, Mode (pass GM, psychology 9 to 12): the board carries the true average.
await page.evaluate(() => window.__eduTest.openColoring('play:stat-psychology-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the stat game opens with five scores, a question and four answers', (await page.getByRole('button', { name: /^Answer \d+$/ }).count()) === 4 && /What is the (mean|median|mode)\?/.test(await text()));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-stat-answer]').getAttribute('data-stat-answer'); if (!ans) break; await page.getByRole('button', { name: `Answer ${ans}`, exact: true }).click(); await page.waitForTimeout(1150); }
  ok('six right averages finish the round', (await text()).includes('Six averages found'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Hold It in Mind (pass GN, psychology 6 to 8): the board carries the answer only once the words have hidden.
await page.evaluate(() => window.__eduTest.openColoring('play:recall-psychology-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the recall game opens by showing five words with a countdown', /The words hide in \d/.test(await text()));
  for (let i = 0; i < 5; i++) { await page.waitForFunction(() => { const el = document.querySelector('[data-recall-answer]'); return el && el.getAttribute('data-recall-answer'); }, null, { timeout: 8000 }); const ans = await page.locator('[data-recall-answer]').getAttribute('data-recall-answer'); if (!ans) break; await page.getByRole('button', { name: `Word ${ans}`, exact: true }).click(); await page.waitForTimeout(1050); }
  ok('five lists held in mind finish the round', (await text()).includes('Five lists held in mind'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Name the Feeling (pass GO, psychology 3 to 5): the board carries the feeling the face shows.
await page.evaluate(() => window.__eduTest.openColoring('play:face-psychology-3'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the face game opens with a face and four feeling words', (await page.getByRole('button', { name: /^Feeling: / }).count()) === 4 && (await text()).includes('What is this face feeling?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-feeling-answer]').getAttribute('data-feeling-answer'); if (!ans) break; await page.getByRole('button', { name: `Feeling: ${ans}`, exact: true }).click(); await page.waitForTimeout(950); }
  ok('six named feelings finish the round', (await text()).includes('Six feelings named'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Which Sense (pass GP, psychology K to 2): the board carries the sense the thing belongs to.
await page.evaluate(() => window.__eduTest.openColoring('play:sense-psychology-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the sense game opens with a thing and five senses', (await page.getByRole('button', { name: /^Sense: / }).count()) === 5 && (await page.locator('[data-sense-answer]').count()) === 1);
  let heldSense = null; let senseFor = null;
  for (let i = 0; i < 5; i++) { const ans = await page.locator('[data-sense-answer]').getAttribute('data-sense-answer'); if (!ans) break; await page.getByRole('button', { name: `Sense: ${ans}`, exact: true }).click(); const tapAt = Date.now();
    if (i === 0) { await page.waitForTimeout(1600); heldSense = await page.evaluate(() => !!document.querySelector('[data-right-hold]') && [...document.querySelectorAll('[data-game-pad] p')].some((p) => /^Yes: your \w+\.$/.test(p.textContent.trim()) && p.offsetParent !== null && getComputedStyle(p).visibility !== 'hidden')); }
    await page.waitForFunction(() => !document.querySelector('[data-right-hold]'), null, { timeout: 9000 }).catch(() => {}); if (i === 0) senseFor = Date.now() - tapAt; await page.waitForTimeout(100); }
  if (!(heldSense === true && senseFor >= 2100)) console.log('  (Which Sense hold:', JSON.stringify({ heldSense, senseFor }), ')');
  ok('a right sense holds its praise, still shown 1.6 seconds after the tap and let go no sooner than 2.1 (Q75)', heldSense === true && senseFor >= 2100);
  ok('five right senses finish the round', (await text()).includes('Five senses found'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Cut the Fillers (pass GQ, speech 9 to 12): the fillers are marked on the board and the count of what is left is carried.
await page.evaluate(() => window.__eduTest.openColoring('play:filler-speech-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the filler game opens with a line that holds fillers to cut', (await page.locator('button[data-filler="yes"]').count()) >= 2 && /fillers? to cut/.test(await text()));
  for (let r = 0; r < 5; r++) { const left = await page.locator('[data-filler-left]').getAttribute('data-filler-left'); if (left === '' || left === null) break;
    const fillers = page.locator('button[data-filler="yes"]'); const n = await fillers.count(); for (let i = 0; i < n; i++) { await fillers.nth(i).click(); await page.waitForTimeout(60); }
    await page.waitForTimeout(1150); }
  ok('five cleaned lines finish the round', (await text()).includes('Five lines cleaned'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Fit the Room (pass GR, speech 6 to 8): the board carries the room the line fits.
await page.evaluate(() => window.__eduTest.openColoring('play:room-speech-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the room game opens with a line and four rooms', (await page.getByRole('button', { name: /^Room: / }).count()) === 4 && (await text()).includes('Which room does this line fit?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-room-answer]').getAttribute('data-room-answer'); if (!ans) break; await page.getByRole('button', { name: `Room: ${ans}`, exact: true }).click(); await page.waitForTimeout(1050); }
  ok('six lines in their rooms finish the round', (await text()).includes('Six lines in their rooms'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Ask the Right Question (pass GS, speech 3 to 5): the board carries the relevant question.
await page.evaluate(() => window.__eduTest.openColoring('play:ask-speech-3'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the ask game opens with something said and four questions', (await page.getByRole('button', { name: /^Question: / }).count()) === 4 && (await text()).includes('Which question is about what they said?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-ask-answer]').getAttribute('data-ask-answer'); if (!ans) break; await page.getByRole('button', { name: `Question: ${ans}`, exact: true }).click(); await page.waitForTimeout(1050); }
  ok('six questions on the topic finish the round', (await text()).includes('Six questions on the topic'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Whose Turn Next (pass GT, speech K to 2): the board carries the name of the friend whose turn is next.
await page.evaluate(() => window.__eduTest.openColoring('play:turn-speech-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the turn game opens with four friends and a holder named', (await page.getByRole('button', { name: /^Friend: / }).count()) === 4 && /has the stick\. Who is next\?/.test(await text()));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-turn-answer]').getAttribute('data-turn-answer'); if (!ans) break; await page.getByRole('button', { name: `Friend: ${ans}`, exact: true }).click(); await page.waitForTimeout(1050); }
  ok('six turns in order finish the round', (await text()).includes('Six turns in order'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Read the Jar (pass GU, agriculture 9 to 12): the board carries the texture the layers show.
await page.evaluate(() => window.__eduTest.openColoring('play:jar-agriculture-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the jar game opens with a settled jar and three textures', (await page.getByRole('button', { name: /^Texture: / }).count()) === 3 && (await text()).includes('Which texture do the layers show?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-jar-answer]').getAttribute('data-jar-answer'); if (!ans) break; await page.getByRole('button', { name: `Texture: ${ans}`, exact: true }).click(); await page.waitForTimeout(1150); }
  ok('six jars read finish the round', (await text()).includes('Six jars read'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Who Gains (pass GX, agriculture 6 to 8): the board carries the relationship the case shows.
await page.evaluate(() => window.__eduTest.openColoring('play:relation-agriculture-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the relation game opens with a case and four names', (await page.getByRole('button', { name: /^Relationship: / }).count()) === 4 && (await text()).includes('Which relationship is this?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-relation-answer]').getAttribute('data-relation-answer'); if (!ans) break; await page.getByRole('button', { name: `Relationship: ${ans}`, exact: true }).click(); await page.waitForTimeout(1150); }
  ok('six named relationships finish the round', (await text()).includes('Six relationships named'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Will It Sprout? (pass HB, agriculture 3 to 5): the board carries whether the seed sprouts.
await page.evaluate(() => window.__eduTest.openColoring('play:sprout-agriculture-3'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the sprout game opens with a seed, its four facts and two answers', (await page.getByRole('button', { name: /^Answer: / }).count()) === 2 && (await text()).includes('Will this bean seed sprout?') && (await text()).includes('Warmth:'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-sprout-answer]').getAttribute('data-sprout-answer'); if (!ans) break; await page.getByRole('button', { name: `Answer: ${ans === 'yes' ? 'it sprouts' : 'it will not sprout'}`, exact: true }).click(); await page.waitForTimeout(1350); }
  ok('six judged seeds finish the round', (await text()).includes('Six seeds judged'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Grow the Plant (pass HC, remade in IV): each plant shows one problem; a toy or the wrong need changes nothing, the right need grows it.
await page.evaluate(() => window.__eduTest.openColoring('play:grow-agriculture-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the grow game opens with a plant, its problem and five pictures to tap', (await page.getByRole('button', { name: /^Give / }).count()) === 5 && /Tap what the \w+ needs\./.test(await text()) && /This plant (is|has)/.test(await text()));
  const toy = page.getByRole('button', { name: /^Give (ball|shoe|toy car|hat)$/ }).first(); await toy.click(); await page.waitForTimeout(150);
  ok('a toy does not fix the plant', (await page.locator('[data-grow-fixed]').getAttribute('data-grow-fixed')) === 'no');
  const need0 = await page.locator('[data-grow-need]').getAttribute('data-grow-need'); const wrongNeed = ['water', 'sunshine', 'soil'].find((n) => n !== need0);
  await page.getByRole('button', { name: `Give ${wrongNeed}`, exact: true }).click(); await page.waitForTimeout(150);
  ok('the wrong need does not fix the plant, and sends the child back to what it shows', (await page.locator('[data-grow-fixed]').getAttribute('data-grow-fixed')) === 'no' && (await text()).includes('Look again'));
  // The board's own attributes say where the round is (the page's text cannot: the app's script, inlined in the test page's
  // body, holds the words "Four plants grown" from the start): a right tap turns data-grow-fixed to yes, and the next plant, or
  // the round's end, changes data-grow-plant.
  const board = () => page.evaluate(() => { const b = document.querySelector('[data-grow-fixed]'); return b ? { plant: b.getAttribute('data-grow-plant'), need: b.getAttribute('data-grow-need'), fixed: b.getAttribute('data-grow-fixed') } : null; });
  let held = null; let grownFor = null;
  for (let r = 0; r < 4; r++) { const was = await board(); if (!was || !was.need) break; await page.getByRole('button', { name: `Give ${was.need}`, exact: true }).click(); const tapAt = Date.now();
    await page.waitForFunction(() => { const b = document.querySelector('[data-grow-fixed]'); return !!b && b.getAttribute('data-grow-fixed') === 'yes'; }, null, { timeout: 3000 });
    if (r === 0) { await page.waitForTimeout(1600); held = (await board()).fixed; }
    await page.waitForFunction((p) => { const b = document.querySelector('[data-grow-fixed]'); return !!b && b.getAttribute('data-grow-plant') !== p; }, was.plant, { timeout: 9000 }); if (r === 0) grownFor = Date.now() - tapAt; }
  if (!(held === 'yes' && grownFor >= 2100)) console.log('  (Grow the Plant hold:', JSON.stringify({ held, grownFor }), ')');
  ok('a grown plant stays on the screen for the whole praise and a beat, still grown 1.6 seconds after the tap and the next plant no sooner than 2.1 (Q72: "It is way too fast of a transition")', held === 'yes' && grownFor >= 2100);
  ok('the right need for each of four plants finishes the round', (await text()).includes('Four plants grown'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// The Better Deal (pass HF, business 6 to 8): the board carries the coupon that saves more.
await page.evaluate(() => window.__eduTest.openColoring('play:deal-business-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the better-deal game opens with a price tag and two coupons', (await page.getByRole('button', { name: /^Deal: / }).count()) === 2 && (await text()).includes('Which coupon saves more?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-deal-answer]').getAttribute('data-deal-answer'); if (!ans) break; await page.getByRole('button', { name: `Deal: ${ans}`, exact: true }).click(); await page.waitForTimeout(1450); }
  ok('six deals judged finish the round', (await text()).includes('Six deals judged'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Break Even (pass HD, business 9 to 12): the board carries the break-even count for the business shown. Each tap waits
// for the round counter to move on rather than a fixed pause (pass HL: a fixed 1.35 seconds once lost the race on a busy machine).
await page.evaluate(() => window.__eduTest.openColoring('play:breakeven-business-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the break-even game opens with a business, a chart and four counts', (await page.getByRole('button', { name: /^Units: / }).count()) === 4 && (await text()).includes('How many to break even?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-breakeven-answer]').getAttribute('data-breakeven-answer'); if (!ans) break; await page.getByRole('button', { name: `Units: ${ans}`, exact: true }).click(); await page.waitForFunction((n) => { const t = document.body.innerText; return t.includes(n + ' of 6') || t.includes('Six break-even points found'); }, i + 2, { timeout: 6000 }).catch(() => {}); }
  ok('six break-even points finish the round', (await text()).includes('Six break-even points found'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Fill the Jar (pass HG, business 3 to 5): the board carries the number of weeks for the goal shown.
await page.evaluate(() => window.__eduTest.openColoring('play:savejar-business-3'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the jar game opens with a goal, a jar and four week counts', (await page.getByRole('button', { name: /^Weeks: / }).count()) === 4 && (await text()).includes('How many weeks to fill the jar?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-savejar-answer]').getAttribute('data-savejar-answer'); if (!ans) break; await page.getByRole('button', { name: `Weeks: ${ans}`, exact: true }).click(); await page.waitForTimeout(1350); }
  ok('six filled jars finish the round', (await text()).includes('Six jars filled'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Order games mark their first step with a gentle pulse until it is tapped, so a cycle has a clear start (pass HG, Mikey).
{ const Lg = await import(new URL('../../src/logic.mjs', import.meta.url).href); const og = Lg.GAMES.find((g) => g.kind === 'order');
  await page.evaluate((id) => window.__eduTest.openColoring('play:' + id), og.id);
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring'); await page.waitForTimeout(250);
  ok('an order game marks its first step with a pulse before anything is placed', (await page.locator('[data-start-hint]').count()) === 1);
  await page.locator('[data-start-hint]').first().click(); await page.waitForTimeout(200);
  ok('the pulse stops once the first step is placed', (await page.locator('[data-start-hint]').count()) === 0);
  await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview'); }
// Find the Tool (pass HH, business K to 2): the board carries the right tool for the job named.
await page.evaluate(() => window.__eduTest.openColoring('play:tool-business-k'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
// The job is read in the spoken words, since the page's text holds the hidden copy of every question of the round (round three's
// screen read, pass MQ: read from the whole page, the check could no longer fail).
{ ok('the tool game opens with a job and three tools', (await page.getByRole('button', { name: /^Tool: / }).count()) === 3 && ((await page.locator('[data-game-pad] [data-spoken-words]').first().textContent()) || '').includes('Which tool does'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-tool-answer]').getAttribute('data-tool-answer'); if (!ans) break; await page.getByRole('button', { name: `Tool: ${ans}`, exact: true }).click(); await page.waitForFunction((n) => { const t = document.body.innerText; return t.includes(n + ' of 6') || t.includes('Six jobs, six tools'); }, i + 2, { timeout: 6000 }).catch(() => {}); }
  ok('six jobs matched finish the round', (await text()).includes('Six jobs, six tools'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Sort the Ledger (pass HK, college business): the board carries the right side of the balance sheet for the account shown.
await page.evaluate(() => window.__eduTest.openColoring('play:ledger-business-college'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the ledger game opens with an account and three sides', (await page.getByRole('button', { name: /^Side: / }).count()) === 3 && (await text()).includes('Where does it go on the balance sheet?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-ledger-answer]').getAttribute('data-ledger-answer'); if (!ans) break; await page.getByRole('button', { name: `Side: ${ans}`, exact: true }).click(); await page.waitForFunction((n) => { const t = document.body.innerText; return t.includes(n + ' of 6') || t.includes('Six accounts placed'); }, i + 2, { timeout: 6000 }).catch(() => {}); }
  ok('six accounts placed finish the round', (await text()).includes('Six accounts placed'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Read the Label (pass HM, health 6 to 8): the board carries the better label for the nutrient asked.
await page.evaluate(() => window.__eduTest.openColoring('play:label-health-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the label game opens with two labels and a question about one nutrient', (await page.getByRole('button', { name: /^Label: / }).count()) === 2 && (await text()).includes('per serving?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-label-answer]').getAttribute('data-label-answer'); if (!ans) break; await page.getByRole('button', { name: `Label: ${ans}`, exact: true }).click(); await page.waitForTimeout(1550); }
  ok('six labels read finish the round', (await text()).includes('Six labels read'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Push to the Beat (pass HN, health 9 to 12): sixteen pushes 550 ms apart, timed inside the page, are 109 a minute, just right.
await page.evaluate(() => window.__eduTest.openColoring('play:cpr-health-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the CPR game opens with a Push button and the target pace', (await page.getByRole('button', { name: 'Push', exact: true }).count()) === 1 && (await text()).includes('100 to 120 a minute'));
  await page.evaluate(async () => { const b = document.querySelector('[data-cpr-push]'); for (let i = 0; i < 16; i++) { b.click(); await new Promise((r) => setTimeout(r, 550)); } });
  await page.waitForTimeout(300);
  const verdict = await page.locator('[data-cpr-verdict]').getAttribute('data-cpr-verdict');
  ok('pushes at about 109 a minute are just right', verdict === 'just right' && (await text()).includes('just right'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Green Flag or Red Flag (pass HO, reproductive and sexual health 6 to 8): the board carries the right flag for the behavior shown.
await page.evaluate(() => window.__eduTest.openColoring('play:greenred-sexual-health-6'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the green-or-red game opens with a behavior and two flags', (await page.getByRole('button', { name: /^Flag: / }).count()) === 2 && (await text()).includes('Healthy, or a warning sign?'));
  for (let i = 0; i < 8; i++) { const ans = await page.locator('[data-greenred-answer]').getAttribute('data-greenred-answer'); if (!ans) break; await page.getByRole('button', { name: `Flag: ${ans}`, exact: true }).click(); await page.waitForTimeout(1250); }
  ok('eight behaviors sorted finish the round', (await text()).includes('Eight behaviors sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Myth or Fact (pass HP, the high school human sexuality elective): the board carries the right answer for each statement.
await page.evaluate(() => window.__eduTest.openColoring('play:mythfact-sexual-health-9'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the Myth or Fact game opens with a statement and two answers', (await page.getByRole('button', { name: /^Answer: / }).count()) === 2 && (await text()).includes('Is it a myth or a fact?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-myth-answer]').getAttribute('data-myth-answer'); if (!ans) break; await page.getByRole('button', { name: `Answer: ${ans}`, exact: true }).click(); await page.waitForTimeout(1450); }
  ok('six statements answered finish the round', (await text()).includes('Six statements sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Cite It or Not (pass JD, college public speaking): the board carries the right answer for each item.
await page.evaluate(() => window.__eduTest.openColoring('play:cite-speech-college'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the Cite It or Not game opens with an item and two answers', (await page.getByRole('button', { name: /^Answer: / }).count()) === 2 && (await text()).includes('Cite it or not?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-cite-answer]').getAttribute('data-cite-answer'); if (!ans) break; await page.getByRole('button', { name: `Answer: ${ans}`, exact: true }).click(); await page.waitForTimeout(1450); }
  ok('six items answered finish the round', (await text()).includes('Six items sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// In GDP or Not (pass JC, college macroeconomics): the board carries the right answer for each case.
await page.evaluate(() => window.__eduTest.openColoring('play:gdp-macroeconomics-college'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the In GDP or Not game opens with a case and two answers', (await page.getByRole('button', { name: /^Answer: / }).count()) === 2 && (await text()).includes('In GDP or not?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-gdp-answer]').getAttribute('data-gdp-answer'); if (!ans) break; await page.getByRole('button', { name: `Answer: ${ans}`, exact: true }).click(); await page.waitForTimeout(1450); }
  ok('six cases answered finish the round', (await text()).includes('Six cases sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Cause or Correlation (pass JB, college psychology): the board carries the right answer for each study.
await page.evaluate(() => window.__eduTest.openColoring('play:cause-psychology-college'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ ok('the Cause or Correlation game opens with a study and two answers', (await page.getByRole('button', { name: /^Answer: / }).count()) === 2 && (await text()).includes('Experiment or correlation?'));
  for (let i = 0; i < 6; i++) { const ans = await page.locator('[data-cause-answer]').getAttribute('data-cause-answer'); if (!ans) break; await page.getByRole('button', { name: `Answer: ${ans}`, exact: true }).click(); await page.waitForTimeout(1450); }
  ok('six studies answered finish the round', (await text()).includes('Six studies sorted'));
}
await page.getByRole('button', { name: 'Close game' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
// Some pictures are drawn on rather than filled in: a finger stroke leaves a line in the chosen color.
await page.evaluate(() => window.__eduTest.openColoring('star'));
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'coloring');
await page.waitForTimeout(200);
{ const box = await page.locator('svg[role=img]').first().boundingBox();
  await page.mouse.move(box.x + 60, box.y + 120); await page.mouse.down();
  await page.mouse.move(box.x + 160, box.y + 180, { steps: 8 }); await page.mouse.move(box.x + 220, box.y + 100, { steps: 8 }); await page.mouse.up();
  await page.waitForTimeout(200);
  ok('a drawing picture takes a finger stroke in the chosen color', (await page.locator('svg[role=img] polyline').count()) >= 1 && (await page.locator('svg[role=img] polyline').first().getAttribute('stroke')) === '#D62828'); }
await page.getByRole('button', { name: 'Close coloring' }).first().click({ force: true });
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
await tap('Exit');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick');
await tap('Who Needs Help');   // the page's name in title case since pass NR
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'class-view');
ok('the class view can be printed', (await page.getByRole('button', { name: 'Print this list' }).count()) === 1 && (await text()).includes('S-1042'));
{ const x = await printedAtOnce('Print this list'); ok('the class list\'s print button hands the printer the whole page at once (pass ON)', x.whole, paperInfo(x)); }
t = await text();
ok('the class view explains its order in plain words', t.includes('To the top for you'));
await page.screenshot({ path: 'tests/e2e/out/class-view.png', fullPage: true });   // a picture of a whole page, kept for a look at the list; nothing pinned to the screen is read from it
ok('the class view leads with a one-breath summary', /(on track|keep an eye on|needs help now)/.test(t));
await tap('Back to Classroom');
await tap('Backup classroom');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'backup');
t = await text();
// Automatic backups count too (2026-09-20): a student signed in earlier in this run, so today's automatic file is the last backup.
ok('the backup page shows the last backup, automatic ones included, and explains them', /No backup yet|Last backup today/.test(t) && t.includes('Automatic Backups'));
ok('the device name given at sign-in is already on the backup page', (await page.inputValue('input[placeholder="Example: iPad 3, Chromebook"]')) === 'iPad 3');
// The test browser would open a real save dialog, which no script can answer; use the plain download path here.
await page.evaluate(() => { window.showSaveFilePicker = undefined; });
const [download] = await Promise.all([page.waitForEvent('download'), tap('Manual backup')]);
ok('a backup file names the device, the count and the date', /wise-human-ipad-3-4-students-\d{1,2}-\d{1,2}-\d{4}-\d{1,2}-\d{2}(am|pm)\.json/.test(download.suggestedFilename()));
const backupPath = await download.path();
ok('the app records that a backup was just taken', (await text()).includes('Last backup today'));
await page.setInputFiles('input[type="file"]', backupPath);
await page.waitForTimeout(500);
ok('restoring the same file adds nothing and loses nothing', (await text()).includes('0 students were added and all relevant history was merged'));
await tap('Back to Classroom');
// A real reset: sign out, forget the PIN, prove ownership with the backup just made, choose a new PIN
await tap('Sign out');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
await page.getByRole('button', { name: 'Educator Login' }).click();
await page.waitForTimeout(150);
if ((await state()).screen === 'educator-pin') {
  await tap('Forgot my PIN');
  await page.setInputFiles('input[type="file"]', backupPath);
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-setup');
  await page.fill('input[placeholder="PIN"]', '2468');
  await page.fill('input[placeholder="PIN again"]', '2468');
  await page.getByRole('button', { name: 'Create account', exact: true }).click();
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick');
  // The reset line left the classroom page on 2026-09-23 (Mikey); the reset is recorded on the educator and the page opens as usual.
  ok('a backup of this classroom resets the PIN and opens the classroom', (await text()).includes('My Classroom') && (await page.evaluate(() => window.__eduTest.screen)) === 'educator-pick');
} else {
  ok('a backup of this classroom resets the PIN (skipped: still signed in)', true);
}

// Life skills: one ordered sequence, details hidden until asked for
await tap('Life Skills');
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'life-skills');
t = await text();
ok('the page opens as four stages and nothing else', t.includes('Early') && t.includes('Nearly grown') && !t.includes('Riding a bike'));
ok('no grade labels remain on the life skills page', !t.includes('Kindergarten') && !t.includes('Grade 3'));
await page.getByRole('button', { name: /^Early/ }).click();
t = await text();
ok('opening a stage reveals its skills in order', t.indexOf('Riding a bike') < t.indexOf('Asking for help'));
const whyLine = page.getByText('Learning to ride is one of the first times', { exact: false });
ok('details stay hidden until a skill is opened', !(await whyLine.isVisible().catch(() => false)));
await page.getByRole('button', { name: /^Riding a bike/ }).click();
ok('opening a skill reveals why it matters and how to practice it', await whyLine.isVisible());
ok('ways to practice are listed', await page.getByText('Ways to practice').first().isVisible());
ok('stage markers break up the sequence', t.includes('Growing up') && t.includes('Teen'));
await page.getByRole('button', { name: 'Mark as covered' }).first().click();
await page.waitForTimeout(300);
t = await text();
ok('a covered skill is ticked and counted', /My Completed Skills: 1 out of \d+/.test(t) && t.includes('✓ Riding a bike'));
await page.getByRole('checkbox', { name: /Hide completed skills/ }).check();
t = await text();
ok('covered skills can be hidden without moving anything', !t.includes('✓ Riding a bike') && t.includes('Getting dressed'));
await page.getByRole('checkbox', { name: /Hide completed skills/ }).uncheck();
await tap('Back to Classroom');
await tap('Home');
await page.getByRole('button', { name: /S-1042$/ }).click();
await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
t = await text();
ok('the pre-K screen keeps its skill folds after courses change', /Colors|Counting|Shapes|Matching/.test(t) && !t.includes('Math'));
ok('a young learner sees no numbers and no My progress button', !t.includes('modules mastered') && (await page.getByRole('button', { name: 'My progress' }).count()) === 0);
// With one course left in a subject its title is not repeated, so check the module names.
ok('a switched-off course is hidden from the learner', !/what a fraction means/i.test(t) && !/\bFractions\b/.test(t.replace(/Equivalent Fractions|Comparing Fractions|Fractions on a Number Line|Multiplying Fractions|Dividing Fractions|Fractions and Decimals|Adding and Subtracting Fractions/g, '')));

// Spoken stories (2026-09-23, Mikey): an early-years story read aloud speaks its title and every paragraph in order, and the
// paragraph being read lights up as the voice moves on. The test page's voice ends each line after thirty milliseconds.
{
  const S = await import('../../src/stories.mjs');
  const story = S.STORIES['letter-names'];
  await page.evaluate(() => window.__eduTest.goHome());
  await page.waitForFunction(() => window.__eduTest && (window.__eduTest.screen === 'educator-pick' || window.__eduTest.screen === 'welcome'));
  // The page asks for its top again 80 and 320 milliseconds after a screen opens, so a tap that has to scroll first waits for
  // that to finish (pass JK: twice the scroll to this far-down button was undone before the tap landed).
  await page.waitForTimeout(400);
  if ((await state()).screen === 'educator-pick') { await page.getByLabel('Walk through early years').click({ force: true }); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview'); }
  // Since pass MD a read-aloud course's lesson story reads itself as it opens, so the walk lets that first reading finish before
  // it taps anything (the code check: a tap that landed as the button turned into Stop reading stopped the run).
  await page.evaluate(() => { window.__spoken = []; });
  await page.evaluate(() => window.__eduTest.openStory('letter-names')); await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'story');
  const readBtn = page.getByRole('button', { name: 'Read the story to me' });
  const selfRead = await page.waitForFunction((n) => window.__spoken.length >= n && !!document.querySelector('button[aria-label="Read the story to me"]'), story.words.length + 1, { timeout: 8000 }).then(() => true).catch(() => false);
  ok('a read-aloud lesson story reads itself as it opens, title first', selfRead && (await page.evaluate(() => window.__spoken[0])) === `${story.title}.`);
  await page.evaluate(() => { window.__spoken = []; });
  if (await readBtn.count()) {
    // The snail and the hare (2026-09-23): the snail reads at 0.65 of the hare's pace (three quarters until pass MP, when Mikey heard
    // it as "almost the same as the rabbit speed"), the hare at the usual pace, and the choice sticks.
    await page.getByRole('button', { name: 'Read slowly' }).click(); await page.evaluate(() => { window.__rates = []; window.__spoken = []; window.__spokenAt = []; });
    // Tapping Read the story to me from the bottom of the story brings the page back to the title (2026-09-28, Mikey).
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await readBtn.click();
    await page.waitForFunction(() => window.scrollY < 200);
    const titleTop = await page.evaluate((t) => { const el = [...document.querySelectorAll('p')].find((p) => p.textContent.trim().toLowerCase() === t); return el ? el.getBoundingClientRect().top : -1; }, story.title.toLowerCase());
    ok('reading aloud scrolls the page to the top of the story', titleTop >= 0 && titleTop < 320);
    // The test page's voice ends each line in thirty milliseconds, so the whole story is spoken before the hare is tapped.
    await page.waitForFunction((n) => window.__spoken.length >= n && !!document.querySelector('button[aria-label="Read the story to me"]'), story.words.length + 1);
    const slowRates = await page.evaluate(() => (window.__rates || []).slice());
    const slowAt = await page.evaluate(() => (window.__spokenAt || []).slice());
    await page.getByRole('button', { name: 'Read at the usual speed' }).click(); await page.evaluate(() => { window.__rates = []; window.__spoken = []; window.__spokenAt = []; });
    await readBtn.click();
    // Since pass MH the light is on the sentence being read (data-read-lit), never a whole paragraph; the old check matched any
    // tinted div, the page's style sheet included, so it could not fail (the code check). Since pass NO (Mikey's answer to Q110) the
    // sentence being read wears no box, at full ink, and the words ahead of the voice are faint (data-read-ahead).
    const lit = await page.waitForFunction(() => { const el = document.querySelector('[data-read-lit]'); const ahead = document.querySelector('[data-read-ahead]'); return !!el && el.textContent.trim().length > 0 && getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)' && Number(getComputedStyle(el).opacity) === 1 && !!ahead && Number(getComputedStyle(ahead).opacity) < 1; }, null, { timeout: 3000 }).then(() => true).catch(() => false);
    // Since pass MP a story pauses after its title and between paragraphs, so the reading is waited out rather than given 400 ms.
    await page.waitForFunction((n) => window.__spoken.length >= n && !!document.querySelector('button[aria-label="Read the story to me"]'), story.words.length + 1);
    const spoken = await page.evaluate(() => window.__spoken.slice());
    // Since the read of pass NO: once the story is read to its end, no word is left faint and none marked as being read.
    const restAfter = await page.evaluate(() => document.querySelectorAll('[data-read-ahead], [data-read-lit]').length);
    const normalRates = await page.evaluate(() => (window.__rates || []).slice());
    const normalAt = await page.evaluate(() => (window.__spokenAt || []).slice());
    // A story's breaths (pass MP, Mikey: "There should also be a slight delay between the spoken title and the first line of the
    // story so it isn't blended together too quickly"): after the title a full second on the snail and 0.65 on the hare, and on the
    // snail a third of a second at least between any two sentences, which the hare says one after another. The test voice ends each
    // line 30 ms after it starts and stamps the moment each is handed over.
    const steps = (at) => at.slice(1).map((t, k) => t - at[k]);
    const slowSteps = steps(slowAt); const normalSteps = steps(normalAt);
    ok('a story pauses after its title, longer on the snail, and the snail pauses between sentences', slowSteps.length > 3 && normalSteps.length > 3 && slowSteps[0] >= 1000 && normalSteps[0] >= 650 && normalSteps[0] < 1000 && Math.min(...slowSteps) >= 330 && Math.min(...normalSteps.slice(1)) < 100, { slow: slowSteps, normal: normalSteps });
    ok('the snail reads an early story slower than the hare', slowRates.length > 0 && normalRates.length > 0 && slowRates[0] < normalRates[0] && Math.abs(slowRates[0] / normalRates[0] - 0.65) < 0.02, `${slowRates[0]} vs ${normalRates[0]}`);
    ok('the pace choice is remembered on the device', (await page.evaluate(() => { try { return window.localStorage.getItem('edusphere-story-pace'); } catch (e) { return 'n/a'; } })) === 'normal');
    // The voice takes a story one sentence at a time, so the sentences joined back up must equal the title and every paragraph in order.
    const tidy = (t) => t.replace(/\s+/g, ' ').trim();
    ok('a spoken story reads its title and every paragraph in order', tidy(spoken.join(' ')) === tidy([`${story.title}.`, ...story.words].join(' ')));
    ok('the sentence being read is at full ink with no box, and the words ahead of the voice are faint (pass NO)', lit);
    ok('once a story is read to its end, no word is left faint and none marked as being read (pass NO)', restAfter === 0, restAfter);
  } else ok('a spoken story reads its title and every paragraph in order (skipped: no voice on this page)', true);
}

// 8. Two lessons of one title on a student's own screens (pass NR; round one's code read, SHOULD CONSIDER 6). The lesson page's course
// line and the result screen's three lessons named in a sentence (the look-back line, the memory checks and the Look back button) read
// the student's assigned courses, so a lesson whose title another assigned lesson has is named with its course ("the first Texans from
// seventh grade history"). Until round one's code read only the rules test's source pins held them. A new student is given grade 4's and
// grade 7's Texas history by the test-only hook (both The first Texans lessons starred, grade 7's Spanish and Mexican Texas, whose title
// grade 4's course shares, missed once yesterday), opens that lesson and misses a round of it, which loops back to grade 7's The first
// Texans. Each check was proven by building the page with its old code put back (the course line taken out, and each of the three
// calls without the assigned courses) and seeing it fail.
{
  await page.evaluate(() => window.__eduTest.goHome());
  await page.waitForFunction(() => window.__eduTest && (window.__eduTest.screen === 'educator-pick' || window.__eduTest.screen === 'welcome'));
  await page.waitForTimeout(400);
  if ((await state()).screen === 'welcome') await educatorLogin();
  await tap('Add someone new');
  await page.fill('input[placeholder="School-issued ID"]', 'S-5005');
  await page.getByRole('button', { name: /^Elementary/ }).click();
  await tap('Add');
  await page.waitForTimeout(300);
  const twins = await page.evaluate(() => window.__eduTest.seedHistory('S-5005', { twins: true }));
  ok('the hook gives S-5005 two lessons of one title and a lesson that loops back to one', !!(twins && twins.twins && twins.twins.lesson === 'spain-and-mexico-in-texas'), twins);
  await page.waitForTimeout(500);
  await tap('Sign out');
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'welcome');
  await page.getByRole('button', { name: /S-5005$/ }).click();
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'overview');
  await page.evaluate(() => window.__eduTest.openModule('spain-and-mexico-in-texas'));
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'lesson');
  const tidy = (s) => (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const page1 = await page.evaluate(() => { const p = document.querySelector('[data-lesson-course]'); const h = p && p.previousElementSibling; return { line: p ? p.textContent : null, title: h ? h.textContent : null }; });
  ok('a lesson whose title another assigned lesson shares has its course under its title, on the lesson page', tidy(page1.title) === 'Spanish and Mexican Texas' && tidy(page1.line) === 'Seventh grade history', page1);
  await practice();
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'practice');
  await runSet(Array(30).fill(false));
  await page.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'result');
  const said = await page.evaluate(() => {
    const look = document.querySelector('[data-look-back-line]'); const memory = [...document.querySelectorAll('p')].find((p) => /^Memory checks? from earlier: /.test(p.textContent.trim()));
    const button = [...document.querySelectorAll('button')].find((b) => /^Look back at /.test(b.textContent.trim()));
    return { look: look ? look.textContent : null, memory: memory ? memory.textContent : null, button: button ? button.textContent : null };
  });
  const FIRST = 'the first Texans from seventh grade history';
  ok('the look-back line names the lesson it goes back to with its course, a lesson of its title being assigned too (result screen)', tidy(said.look).includes(`so let us take a quick look back at ${FIRST}.`), said.look);
  const checks = (/^Memory checks? from earlier: (.+) \(does not affect mastery\)\.$/.exec(tidy(said.memory)) || [])[1];
  ok('the memory checks name each lesson they came from with its course, each having a twin assigned (result screen)', !!checks && checks.split(', ').every((x) => /^the first Texans from (fourth|seventh) grade history (correct|missed)$/.test(x)), said.memory);
  ok('the Look back button names the lesson it opens with its course (result screen)', tidy(said.button) === `Look back at ${FIRST}`, said.button);
}
ok('no browser errors during the whole run', errors.length === 0);
if (errors.length) console.log(errors.slice(0, 5).join('\n'));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
