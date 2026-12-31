// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// -----------------------------------------------------------------------------------------------------------------
// What the long browser tests share (pass QW, engineer TLA, from the flow review of December 29, 2026; Claude's design).
//
// In plain terms: three small helpers, so each long test says them once and the same way.
//   - partsOf reads which part of a test to run. Tile edges and the drawn pictures' words read everything twice, in the light theme and in
//     the dark one, and the question screens are three walks one after another; each took over an hour whole, and a step stopped at its limit
//     gives no verdict and runs again from its start. So check.sh runs each part as a step of its own (--theme light, --part voice). With no
//     argument a test runs whole, as before, and a name it does not know is refused, since a mistyped part would read nothing and pass.
//   - onceMore tries a thing a second time when the browser was too slow for it, and says so in the output. On December 29, 2026 two passing
//     tests died at one minute, one on a 15 second wait for a screen and one on an element's picture, with the machine full. A second
//     failure is a failure; an error that is not a wait running out (a broken page, a wrong name) is never tried again.
//   - clockOf adds up where a test's seconds go, by name, and prints one NOTE line, so nobody raises a limit without knowing what grew.
//   - drawn waits until a screen has finished drawing itself: two frames, then every movement with an end, over (one that repeats, as a
//     breathing button, has none, so it is not waited for). It takes the place of a fixed wait only where both were read to give the same.
// tests/docs-sync.test.mjs proves partsOf and onceMore on made cases and holds check.sh to name every part once.
// -----------------------------------------------------------------------------------------------------------------

// The parts this run reads: the one named after the flag, or all of them.
export function partsOf(flag, all, argv = process.argv.slice(2)) {
  const at = argv.indexOf(flag); if (at < 0) { if (argv.length) throw new Error(`this test takes no argument but ${flag} <${all.join(' or ')}>; it was given: ${argv.join(' ')}`); return all; }
  const one = argv[at + 1]; if (!all.includes(one) || argv.length !== 2) throw new Error(`${flag} takes one of ${all.join(', ')}; it was given: ${argv.join(' ')}`);
  return [one];
}

// Whether an error is a wait that ran out, the only kind tried again.
const ranOut = (e) => /Timeout \d+ ?ms exceeded|TimeoutError/i.test(`${e && e.name} ${e && e.message}`);
export async function onceMore(what, tryIt, say = console.log) {
  try { return await tryIt(); } catch (e) { if (!ranOut(e)) throw e; say(`NOTE - tried once more, the machine too slow the first time: ${what} (${String(e.message).split('\n')[0].slice(0, 120)})`); return tryIt(); }
}

// Seconds by name: await clock.of('read', somePromise), then clock.line('tile edges').
export function clockOf() {
  const spent = new Map(); const began = Date.now(); const add = (name, ms) => spent.set(name, (spent.get(name) || 0) + ms);
  return { of: async (name, doing) => { const t = performance.now(); try { return await (typeof doing === 'function' ? doing() : doing); } finally { add(name, performance.now() - t); } },
    line: (test) => { const all = Date.now() - began; const known = [...spent.values()].reduce((a, b) => a + b, 0); const s = (ms) => Math.round(ms / 1000);
      return `NOTE - where ${test}'s ${s(all)} seconds went: ${[...spent].map(([n, ms]) => `${n} ${s(ms)}`).join(', ')}, the rest ${s(all - known)}`; } };
}

// The screen as it will stay: two frames, then every movement that ends (a cap keeps a movement that never says it ended from holding the test).
export const drawn = (page, cap = 1500) => page.evaluate((most) => new Promise((done) => {
  const late = setTimeout(done, most); const rest = () => Promise.allSettled(document.getAnimations().filter((a) => a.playState === 'running' && a.effect && Number.isFinite(a.effect.getComputedTiming().endTime)).map((a) => a.finished)).then(() => { clearTimeout(late); requestAnimationFrame(() => done()); });
  requestAnimationFrame(() => requestAnimationFrame(rest)); }), cap);

// -----------------------------------------------------------------------------------------------------------------
// A walk through a lesson that stands on the line it was sent to. In plain terms: on a busy machine a tap on Next can be lost, and a walk that only
// counts its taps then reads one line short and calls it the line it wanted (December 29, 2026: which-spelling's line 15 read as its line 16,
// and a passing drawing failed). The lesson's lit dot says which line shows, so the walk looks at it after every tap and taps again, forward or back,
// until it stands there. A lesson already open at an earlier line goes on from it, where every walk used to begin again at line 1.
// -----------------------------------------------------------------------------------------------------------------
export const lessonLine = (pg) => pg.evaluate(() => { const t = window.__eduTest; if (!t || t.screen !== 'lesson') return null; const at = [...document.querySelectorAll('[data-lesson-dots] > span')].findIndex((s) => s.hasAttribute('data-lit')); return at < 0 ? null : { mod: t.moduleId, line: at + 1 }; });
export async function toLessonLine(pg, mod, n, say = console.log) {
  const until = (test, arg, ms) => pg.waitForFunction(test, arg, { timeout: ms }).then(() => true, () => false);
  const moved = (was, ms) => until((w) => { const at = [...document.querySelectorAll('[data-lesson-dots] > span')].findIndex((s) => s.hasAttribute('data-lit')); return at + 1 !== w; }, was, ms);
  let now = await lessonLine(pg);
  if (!now || now.mod !== mod || now.line > n) { await pg.evaluate((m) => window.__eduTest.openModule(m), mod);
    await onceMore(`the lesson ${mod}`, () => pg.waitForFunction((m) => window.__eduTest.screen === 'lesson' && window.__eduTest.moduleId === m && document.querySelector('[data-lesson-dots] > span[data-lit]') === document.querySelector('[data-lesson-dots] > span'), mod, { timeout: 15000 }), say);
    // A new screen asks for its top again until its settle window ends (pass JM's rule), and a tap inside it can miss.
    await until(() => !window.__eduSettleUntil || Date.now() >= window.__eduSettleUntil, null, 5000); await drawn(pg); now = await lessonLine(pg); }
  for (let lost = 0; now.line !== n;) {
    await pg.locator(`[data-lesson-nav] button[aria-label="${now.line < n ? 'Next' : 'Go back'}"]`).first().click({ force: true });
    if (!(await moved(now.line, 2000))) { lost += 1; say(`NOTE - a tap was lost on ${mod}'s line ${now.line}, on the way to line ${n}, and is made again`); if (lost > 5) throw new Error(`${mod} will not go to line ${n}: it stands on line ${now.line} after ${lost} lost taps`); }
    await drawn(pg); now = await lessonLine(pg); if (!now || now.mod !== mod) throw new Error(`the lesson ${mod} closed on the way to line ${n}`);
  }
  return now.line;
}
