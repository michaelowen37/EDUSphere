// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// -----------------------------------------------------------------------------------------------------------------
// check.sh in lanes (pass QR, EARMARKS A301).
//
// In plain terms: check.sh runs about fifty checks one after another, and passes PP and QQ's run took 425 minutes, nearly all of it
// browser checks that each keep one core of the machine's four busy while the others wait. ./check.sh --lanes 3 hands its steps to this
// tool, which runs them side by side, three at most at once, and changes nothing else about them: it reads every step out of check.sh's own
// text and runs it with check.sh's own helpers, so each step keeps its command, its time limit and its verdict, and there is no second list
// of steps to fall behind. The order is:
//   1. the steps before the browser (2 to 9b) in check.sh's order, with the long rules test beside them;
//   2. the test page, made once, since every browser step reads it;
//   3. the browser steps in lanes, the longest first by docs/CHECK-TIMES.md's newest times (a step with no time yet goes first), the rules
//      test keeping one lane's place while it still runs, so three heavy programs at most share the machine's memory;
//   4. one at a time, with nothing beside them, the steps that hold real time to a limit (ALONE, below).
// Each step is a shell of its own with files of its own in the work folder, so no step sees another's exit code or notes. From the moment
// the lanes start, the built files and the test page are only read: a change to one while steps run fails the run and says so.
// The log shows one short line as each step begins and ends, and at the end every step's own lines in check.sh's order; check.sh then
// prints its notes and its verdict as after any run, and hands the record, put back in its own order, to tools/check-times.mjs.
//
// A lanes run a restart of the machine killed: every finished step is in the record in /tmp, whatever its place in check.sh, so
// ./check.sh --lanes 3 --from unfinished keeps them all and runs the rest; --from <step> runs that step again as well. A kept step that
// failed fails the resumed run, as with check.sh's plain --from, unless it is the step named. Stopping check.sh (a kill of its one process)
// stops this tool within a second, and this tool stops the steps it started.
//
// Run: ./check.sh --lanes 3                       the way to run it; check.sh gives this tool its files
//      node tools/check-lanes.mjs --plan          prints which steps run where, and in what order, and runs nothing
//      node tools/check-lanes.mjs --selftest      a made check of short steps, one failing, one stopped at its limit, one killed and
//                                                 resumed, and plants; no browser (check.sh's step 3m)
// -----------------------------------------------------------------------------------------------------------------
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, readdirSync, statSync, copyFileSync, openSync, closeSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { stepsOfScript, stepNamed, statusOf, keptNotes, parseTimes } from './check-times.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

// The browser steps that run alone, after the lanes, each by its test file (and its part, where one part of a test alone holds real time to a
// limit: since pass QW the question screens' other two parts run in the lanes), with the reason: each reads a real clock and fails when a
// thing comes too late, so a neighbor that slows the page could fail a passing step. The other browser steps read a clock only to say a
// thing did not come too early, or allow many seconds for it.
export const ALONE = {
  'tests/e2e/click-through.mjs': "a hold still up 1.6 seconds after a tap, a chip's timing (failed beside another pass's agents in pass OJ) and no task of a second or more",
  'tests/e2e/drag.mjs': "a wrong step's wobble, read frame by frame for one second",
  'tests/e2e/play-and-read.mjs': "a clock bar's first 2.2 seconds, at least 40 frames of them, and play clocks that run while it reads",
  'tests/e2e/question-screens.mjs --part clock': "a say-along's pauses, each within 450 ms of its length, and a page closed in the rest between two sentences",
  'tests/e2e/quick-look.mjs': "a cover that lifts for two seconds and is back before four",
};

// check.sh's steps with their own text: a step is its line and the indented lines under it, up to the next step, comment or the end.
export function stepBlocks(text) {
  const lines = String(text).split('\n'); const steps = stepsOfScript(text); const out = [];
  lines.forEach((l, i) => { if (!/^step "/.test(l)) return; let j = i + 1; while (j < lines.length && /^\s+\S/.test(lines[j])) j += 1; out.push(lines.slice(i, j).join('\n')); });
  return steps.map((s, i) => ({ ...s, index: i, body: out[i] }));
}

// check.sh's own helpers, taken from its text, so a step here is timed, limited and judged by the same lines as in a plain run.
const HELPERS = ['slow', 'run', 'step_end', 'step', 'failed'];
export function helpersOf(text) {
  const found = HELPERS.map((name) => (String(text).match(new RegExp(`^${name}\\(\\) \\{[\\s\\S]*?\\}$`, 'm')) || [''])[0]);
  const missing = HELPERS.filter((name, i) => !found[i]); if (missing.length) throw new Error(`check.sh has no helper named ${missing.join(', ')}`);
  return found.join('\n');
}

// Where each step runs: beside (the rules test, from the start), head (everything before the test page's step), lanes and alone.
export function planOf(steps, doc) {
  const pageAt = steps.findIndex((s) => s.page); if (pageAt < 0) throw new Error("check.sh has no step that makes the test page, so the browser steps cannot be told from the rest");
  const beside = steps.filter((s) => s.index < pageAt && s.body.includes('tests/logic.test.mjs')); const head = steps.filter((s) => s.index < pageAt && !beside.includes(s));
  const isAlone = (s) => Object.keys(ALONE).some((f) => s.body.includes(f)); const browser = steps.slice(pageAt);
  // A step's seconds from the newest run that timed it; none for a step no run has timed, which goes first.
  const secondsOf = (s) => { for (const r of doc.runs) { const x = r.steps.find((y) => y.name === s.name); if (x && x.seconds !== null) return x.seconds; } return null; };
  const timed = browser.filter((s) => !isAlone(s)).map((s) => ({ ...s, seconds: secondsOf(s) }));
  const lanes = [...timed].sort((a, b) => (b.seconds === null ? Infinity : b.seconds) - (a.seconds === null ? Infinity : a.seconds) || a.index - b.index);
  return { beside, head, lanes, alone: browser.filter(isAlone).map((s) => ({ ...s, seconds: secondsOf(s) })) };
}

// What a resumed lanes run keeps, or why it is refused (check.sh's plain --from reads its own record, tools/check-times.mjs). It keeps
// every finished step but the one named, in any order, and refuses a record with no run, another copy's, one that ended, or one with a
// step check.sh does not have. before is the seconds the run's earlier parts took, from the clock line written after each step.
export function lanesResume(recordText, steps, from, copy) {
  const f = String(recordText || '').split('\n').filter((l) => l.length).map((l) => l.split('\t')); const began = f.find((x) => x[0] === 'began'); const ended = f.find((x) => x[0] === 'ended');
  if (!began) return { error: 'the record holds no run, so there is nothing to resume' };
  if ((began[3] || '') !== copy) return { error: `the record is the run on ${began[3] || 'a copy it does not name'}, not this copy (${copy}): resume it there` };
  if (ended) return { error: `the run that began ${began[2]} ended, its verdict ${ended.slice(4).join(' ')}: --from resumes only a run killed before its end` };
  const done = f.filter((x) => x[0] === 'step'); const unknown = done.find((x) => !steps.some((s) => s.name === x[1]));
  if (unknown) return { error: `the record has a step named "${unknown[1]}", which this check.sh does not have: the record is not this check.sh's run` };
  let named = null; if (from !== 'unfinished') { const n = stepNamed(steps, from); if (n.error) return { error: `${n.error}; or --from unfinished, for every step with no line in the record` }; named = n.step.name; }
  const kept = done.filter((x) => x[1] !== named); const lanes = f.find((x) => x[0] === 'lanes'); const clocks = f.filter((x) => x[0] === 'clock');
  // A plain run's record, taken up in lanes, has no clock lines; its steps ran one after another, so their seconds are its time.
  const before = lanes ? (Number(lanes[2]) || 0) + (clocks.length ? Number(clocks[clocks.length - 1][1]) || 0 : 0) : done.reduce((n, x) => n + (Number(x[2]) || 0), 0);
  return { began, kept, before, resumed: f.filter((x) => x[0] === 'resumed'), changed: f.filter((x) => x[0] === 'changed'), from: named || 'unfinished' };
}

// The run itself. o: lanes, from, script, copy, times (the record), slow (the notes check.sh prints before its verdict), work (a folder of
// its own). Returns 0 when every step passed, 1 when one failed, 2 when it refused and ran nothing.
export async function runLanes(o) {
  const text = readFileSync(o.script, 'utf8'); const steps = stepBlocks(text); const helpers = helpersOf(text); const say = (l) => console.log(l);
  const history = join(o.copy, 'docs/CHECK-TIMES.md'); const plan = planOf(steps, existsSync(history) ? parseTimes(readFileSync(history, 'utf8')) : { runs: [] });
  const stamp = () => { const t = spawnSync('date', ['+%Y-%m-%d %H:%M %Z'], { encoding: 'utf8' }).stdout.trim(); return [String(Math.floor(Date.now() / 1000)), t]; };
  const start = Date.now(); const secs = (since = start) => Math.round((Date.now() - since) / 1000); const short = (s) => (s.name.length > 60 ? s.name.slice(0, 57) + '...' : s.name);
  // The record's head: its began line, which check.sh wrote, the lanes line, and on a resume what is kept.
  const done = new Map(); let before = 0; let changed = []; let resumed = []; let began; const note = (r) => { appendFileSync(o.times, r.join('\t') + '\n'); };
  if (o.from) {
    const back = lanesResume(existsSync(o.times) ? readFileSync(o.times, 'utf8') : '', steps, o.from, o.copy);
    if (back.error) { say(`check.sh --lanes ${o.lanes} --from: not resumed, and no step run: ${back.error}.`); return 2; }
    ({ began, before, resumed, changed } = back); for (const x of back.kept) done.set(x[1], x);
    writeFileSync(o.slow, keptNotes(existsSync(o.slow) ? readFileSync(o.slow, 'utf8') : '', steps, (i) => done.has(steps[i].name)).map((l) => l + '\n').join(''));
    say(`check.sh --lanes ${o.lanes} --from: resuming the run that began ${began[2]} on this copy; ${done.size} of its ${steps.length} steps are kept from its record (${o.times}), and ${steps.length - done.size} run now.`);
  } else began = readFileSync(o.times, 'utf8').split('\n')[0].split('\t');
  const keptNames = new Set(done.keys()); const todo = (list) => list.filter((s) => !done.has(s.name));
  const aloneCount = plan.alone.length; const headLines = () => [began, ['lanes', o.lanes, before, aloneCount], ...resumed, ...changed];
  writeFileSync(o.times, [...headLines(), ...done.values()].map((r) => r.join('\t') + '\n').join('')); note(['clock', 0]);
  rmSync(o.work, { recursive: true, force: true }); mkdirSync(o.work, { recursive: true });

  // Every step running now, by its process, and the way to stop them: each step has a session of its own, since timeout gives its command a
  // process group of its own, which a kill of the step's group would miss. A step this tool stops leaves no line in the record.
  const running = new Map(); let stopping = false;
  const stopAll = (why) => { if (stopping) return; stopping = true; try { say(`check.sh --lanes: stopped (${why}), and the steps running now with it`); } catch (e) { /* the log is gone with check.sh */ } for (const pid of running.keys()) spawnSync('pkill', ['-TERM', '-s', String(pid)]); process.exit(143); };
  for (const sig of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(sig, () => stopAll(sig)); const parent = process.ppid;
  const watch = setInterval(() => { if (process.ppid !== parent) stopAll('check.sh is gone'); }, 500);
  process.on('uncaughtException', (e) => { console.log(String(e.stack || e)); stopAll('an error of its own'); });

  // One step: its own shell, with check.sh's helpers and the step's own lines, its own record, notes and exit-code files.
  const runStep = (s, where) => new Promise((resolve) => {
    if (stopping) return; const at = (ext) => join(o.work, `${String(s.index + 1).padStart(2, '0')}.${ext}`); const q = (p) => `'${p.split("'").join("'\\''")}'`;
    // The test page is made once, before the lanes, so the step that makes it for a plain run does not make it again under the others.
    const body = s.page ? s.body.replace(/node tests\/e2e\/make-page\.mjs *> *\/dev\/null *&& */, '') : s.body;
    if (s.page && body === s.body) throw new Error("the test page's step does not make it as this tool expects (node tests/e2e/make-page.mjs >/dev/null && ...)");
    writeFileSync(at('sh'), ['set -u', `cd ${q(o.copy)} || exit 1`, `fail=0; step_name=''; slow_file=${q(at('slow'))}; times_file=${q(at('times'))}; step_run_file=${q(at('run'))}`, helpers, body, 'step_end; exit "$fail"', ''].join('\n'));
    const log = openSync(at('log'), 'w'); const t0 = Date.now(); const p = spawn('bash', [at('sh')], { cwd: o.copy, detached: true, stdio: ['ignore', log, log] }); closeSync(log); running.set(p.pid, s);
    say(`began ${short(s)} ${where}`);
    p.on('error', (e) => { throw e; });
    p.on('close', (code) => { running.delete(p.pid); if (stopping) return;
      const line = existsSync(at('times')) ? readFileSync(at('times'), 'utf8').split('\n').find((l) => l.startsWith('step\t')) : '';
      const row = line ? line.split('\t') : ['step', s.name, String(secs(t0)), '', String(code), '1', "the step's shell ended before its verdict"];
      if (existsSync(at('slow'))) appendFileSync(o.slow, readFileSync(at('slow'), 'utf8')); done.set(s.name, row); note(row); note(['clock', secs()]);
      say(`ended ${short(s)}: ${statusOf(row[4], row[5] === '1')} in ${row[2]} seconds (${done.size} of ${steps.length} steps done)`); if (pageStamp !== null) readPage(s); resolve(row[5] !== '1'); });
  });

  // The built files and the test page, by size and time, read as the lanes start and after every step.
  const pageFiles = () => ['index.html', 'app.js', 'sw.js', 'tests/e2e/page.html', 'tests/e2e/page-licensed.html', ...(existsSync(join(o.copy, 'dist')) ? readdirSync(join(o.copy, 'dist')).map((f) => `dist/${f}`) : [])]
    .map((f) => { try { const st = statSync(join(o.copy, f)); return `${f} ${st.size} ${st.mtimeMs}`; } catch (e) { return `${f} missing`; } });
  let pageStamp = null; const readPage = (s) => { const now = pageFiles(); const moved = now.filter((x) => !pageStamp.includes(x)).map((x) => x.split(' ')[0]); pageStamp = now; if (!moved.length) return;
    const words = `${moved.join(', ')} changed while the browser steps read it, seen as ${s.name} ended${running.size ? `, beside ${[...running.values()].map((x) => x.name.split(' ')[0]).join(', ')}` : ''}`; changed.push(['changed', words]); note(['changed', words]); };

  // A resumed run makes the build again first, as check.sh --from does: the steps left all read it.
  const make = (what, cmd, args) => { const t0 = Date.now(); const r = spawnSync(cmd, args, { cwd: o.copy, stdio: ['ignore', 'ignore', 'inherit'] }); say(`${what} ${r.status === 0 ? 'made' : 'FAILED'} in ${secs(t0)} seconds: ${[cmd, ...args].join(' ')}`); return r.status === 0; };
  const build = steps.find((s) => s.build); let built = true;
  if (o.from) { const t0 = Date.now(); const again = !!build && done.has(build.name) && done.size < steps.length; if (again) built = make('the build, again first,', './build.sh', []);
    resumed.push(['resumed', ...stamp(), o.from === 'unfinished' ? 'every step not finished' : `${lanesName(steps, o.from)} and every step not finished`, secs(t0), built ? 'passed' : 'failed', again ? 'the build' : '', keptNames.size]); note(resumed[resumed.length - 1]); }

  // 1. The rules test beside the steps before the browser, which run in check.sh's order.
  const beside = todo(plan.beside).map((s) => runStep(s, 'beside the others'));
  for (const s of todo(plan.head)) { const ok = await runStep(s, 'in check.sh\'s order'); if (s.build) built = ok; }
  // 2. The test page. With no build or no page the browser steps would read an old page, so none starts, and the run fails and says so.
  const left = todo(plan.lanes); const last = todo(plan.alone); let stopped = '';
  if (left.length + last.length) { if (!built) stopped = 'the build failed'; else if (!make('the test page', process.execPath, ['tests/e2e/make-page.mjs'])) stopped = 'the test page could not be made'; }
  if (!stopped) {
    pageStamp = pageFiles(); let queue = [...left];
    // 3. The lanes: the rules test keeps the first lane's place until it ends.
    const lane = async (n, wait) => { if (wait) await Promise.all(wait); while (queue.length) { const s = queue.shift(); await runStep(s, `in lane ${n}`); } };
    await Promise.all(Array.from({ length: o.lanes }, (_, i) => lane(i + 1, i === 0 ? beside : null)));
    // 4. The steps that hold real time to a limit, one at a time, with nothing beside them.
    for (const s of last) await runStep(s, 'alone');
  }
  await Promise.all(beside); clearInterval(watch);

  // The end: the record in check.sh's order, and every step's own lines in that order, a kept one as its one line.
  const rows = steps.filter((s) => done.has(s.name)).map((s) => done.get(s.name));
  writeFileSync(o.times, [...headLines(), ...rows].map((r) => r.join('\t') + '\n').join('')); say(''); say(`Every step, in check.sh's order:`);
  for (const s of steps) { const x = done.get(s.name);
    if (!x) say(`${s.name}\nnot run: ${stopped}`);
    else if (keptNames.has(s.name)) say(`${s.name}\nkept from the killed run: ${statusOf(x[4], x[5] === '1')} in ${x[2]} seconds: ${x.slice(6).join(' ') || 'no summary line'}`);
    else say(readFileSync(join(o.work, `${String(s.index + 1).padStart(2, '0')}.log`), 'utf8').replace(/\n$/, '')); }
  for (const c of changed) say(`FAIL - ${c[1]}`); if (stopped) say(`FAIL - ${stopped}, so no browser step started`);
  return stopped || changed.length || rows.some((x) => x[5] === '1') || !built ? 1 : 0;
}
const lanesName = (steps, from) => stepNamed(steps, from).step.name;

// The plan in words, for a person: which steps run where, and in what order.
export function planWords(steps, doc) {
  const p = planOf(steps, doc); const list = (l) => l.map((s) => `  ${s.name}${s.seconds === undefined ? '' : s.seconds === null ? ' (no time yet)' : ` (${s.seconds} seconds)`}`).join('\n'); const sum = (l) => Math.round(l.reduce((n, s) => n + (s.seconds || 0), 0) / 60);
  return [`Beside the first steps, keeping a lane's place until it ends:`, list(p.beside), "In check.sh's order:", list(p.head), 'The test page, once.', `In lanes, longest first (${sum(p.lanes)} minutes in all):`, list(p.lanes),
    `Alone, after them (${sum(p.alone)} minutes):`, p.alone.map((s) => `  ${s.name} (${s.seconds === null ? 'no time yet' : `${s.seconds} seconds`}): ${ALONE[Object.keys(ALONE).find((f) => s.body.includes(f))]}`).join('\n')].join('\n');
}

// -----------------------------------------------------------------------------------------------------------------
// The self-test: check.sh's own preamble (every line above its first step) over ten made steps, in a folder of its own, its /tmp files
// moved there. Each made step writes when it began and ended, so what ran beside what is read from the clock, not from this tool's word.
// -----------------------------------------------------------------------------------------------------------------
async function selftest() {
  let pass = 0; let fail = 0; const ok = (name, cond, info) => { if (cond) { pass += 1; console.log('PASS -', name); } else { fail += 1; console.log('FAIL -', name, info === undefined ? '' : JSON.stringify(info).slice(0, 1200)); } };
  const real = readFileSync(join(ROOT, 'check.sh'), 'utf8'); const T = await import('./check-times.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'edu-lanes-')); const at = (f) => join(dir, f); const target = at('TIMES.md'); const read = (f) => (existsSync(at(f)) ? readFileSync(at(f), 'utf8') : '');
  for (const d of ['tools', 'docs', 'dist', 'tests/e2e']) mkdirSync(at(d), { recursive: true }); copyFileSync(join(ROOT, 'tools/check-times.mjs'), at('tools/check-times.mjs')); const tool = readFileSync(fileURLToPath(import.meta.url), 'utf8');
  // The made steps' one program: it writes its beginning and its end, waits its milliseconds, and says its count.
  const prog = "import { appendFileSync, existsSync, writeFileSync } from 'node:fs'; import { basename } from 'node:path'; const n = basename(process.argv[1], '.mjs'); const put = (w) => appendFileSync('trace.txt', `${n} ${w} ${Date.now()}\\n`);\n"
    + "put('began'); if (n === 'eleven' && existsSync('touch-page')) writeFileSync('tests/e2e/page.html', 'spoiled'); await new Promise((r) => setTimeout(r, Number(process.argv[2]))); console.log(n === 'eleven' && existsSync('fail-eleven') ? '1 passed, 1 failed' : '2 passed, 0 failed'); put('ended');\n";
  for (const f of ['tests/logic.test.mjs', 'tests/two.mjs', 'tests/e2e/click-through.mjs', 'tests/e2e/drag.mjs', 'tests/e2e/eleven.mjs', 'tests/e2e/twelve.mjs', 'tests/e2e/restart.mjs', 'tests/e2e/longest.mjs', 'tests/e2e/newest.mjs']) writeFileSync(at(f), prog);
  writeFileSync(at('build.sh'), '#!/usr/bin/env bash\necho built >> made.txt; echo built > dist/app.txt; [ ! -e fail-build ]\n', { mode: 0o755 });
  writeFileSync(at('tests/e2e/make-page.mjs'), "import { appendFileSync, existsSync, writeFileSync } from 'node:fs'; appendFileSync('made.txt', 'page\\n'); writeFileSync('tests/e2e/page.html', 'made ' + Date.now()); if (existsSync('fail-page')) process.exitCode = 1;\n");
  const line = (name, id, cmd) => `step "${name}" '${at(`${id}.txt`)}' && { ${cmd} 2>&1 | tail -1 | tee '${at(`${id}.txt`)}'; grep -q " 0 failed" '${at(`${id}.txt`)}' || failed; }`;
  // "A restart": check.sh, the tool and every step it runs, killed at once, the step that does it last, once the failing step and the hanging one are recorded.
  const RESTART = "if [ -e restart-once ]; then rm restart-once; for n in 11 12; do until grep -q \"^step.$n/9\" edu_times.txt; do sleep 0.05; done; done; kids=$(pgrep -P $PPID | grep -v \"^$$\\$\"); kill -9 $(ps -o ppid= -p $PPID) $PPID; for k in $kids; do pkill -9 -s $k; done; kill -9 $$; fi; ";
  const STEPS = [line('1/9 the rules test', 's1', 'node tests/logic.test.mjs 1500'), line('2/9 a quick step', 's2', 'run "the quick step" 30 node tests/two.mjs 100'), 'step "3/9 the build" && { ./build.sh || failed; }',
    line('10/9 the click-through', 's10', 'X').replace('X 2>&1 | tail -1', 'node tests/e2e/make-page.mjs >/dev/null && run "the click-through" 30 node tests/e2e/click-through.mjs 300 2>&1 | tail -1'), line('10/9 dragging', 's10b', 'run "dragging" 30 node tests/e2e/drag.mjs 300'),
    line('11/9 a step that can fail', 's11', 'run "the failing step" 30 node tests/e2e/eleven.mjs 200'), line('12/9 a step that can hang', 's12', 'run "the hung step" 2 node tests/e2e/twelve.mjs $([ -e hang ] && echo 9000 || echo 100)'),
    line('13/9 a step a restart kills', 's13', 'run "the killed step" 30 node tests/e2e/restart.mjs 200').replace('&& { ', `&& { ${RESTART}`), line('13b/9 the longest step', 's13b', 'run "the longest step" 30 node tests/e2e/longest.mjs 2000'),
    `step "13c/9 a step no run has timed" '${at('s13c.txt')}' && { run "the new step" 30 node tests/e2e/newest.mjs 200 > '${at('new.log')}' 2>&1\n  tail -1 '${at('new.log')}' | tee '${at('s13c.txt')}'; grep -q " 0 failed" '${at('s13c.txt')}' || failed; }`];
  const NAMES = stepBlocks(STEPS.join('\n')).map((s) => s.name);
  // The times the longest-first order reads: the longest, the hanging step, the failing one, then the killed one; the new step has none.
  const timed = { '13b/9 the longest step': 900, '12/9 a step that can hang': 800, '11/9 a step that can fail': 700, '13/9 a step a restart kills': 100 };
  writeFileSync(at('docs/CHECK-TIMES.md'), T.renderTimes({ runs: [{ began: '2026-01-01 01:00 UTC', ended: '2026-01-01 02:00 UTC', minutes: 60, about: false, verdict: 'ALL CHECKS PASSED', note: '', steps: Object.entries(timed).map(([name, seconds]) => ({ name, seconds, limit: 1000, status: 'passed', summary: '2 passed, 0 failed' })) }], folded: { runs: 0, from: '', to: '', steps: [] } }));
  const PRE = real.slice(0, real.search(/^step "/m)).split('/tmp/edu_').join(at('edu_'));
  writeFileSync(at('check.sh'), `${PRE}${STEPS.join('\n')}\nfinish || exit 1\n`);
  const FLAGS = ['fail-eleven', 'hang', 'restart-once', 'touch-page', 'fail-build', 'fail-page'];
  // One run: its flags are files the made steps look for; tooled is the tool's text, planted or not.
  const go = (args, { flags = [], tooled = tool, keep = false, wait = 40000 } = {}) => {
    for (const f of [...FLAGS, 'trace.txt', 'made.txt', 'TIMES.md']) rmSync(at(f), { force: true }); if (!keep) for (const f of ['edu_times.txt', 'edu_slow.txt']) rmSync(at(f), { force: true }); for (const f of flags) writeFileSync(at(f), ''); writeFileSync(at('tools/check-lanes.mjs'), tooled);
    const r = spawnSync('bash', ['./check.sh', ...args], { cwd: dir, env: { ...process.env, CHECK_TIMES_FILE: target }, encoding: 'utf8', timeout: wait }); const lines = r.stdout.trim().split('\n');
    const spans = {}; for (const l of read('trace.txt').split('\n').filter(Boolean)) { const [n, w, ms] = l.split(' '); (spans[n] = spans[n] || {})[w] = Number(ms); }
    let run = null; try { if (existsSync(target)) [run] = T.parseTimes(readFileSync(target, 'utf8')).runs; } catch (e) { run = { error: e.message, steps: [] }; }
    return { status: r.status, signal: r.signal, out: r.stdout, err: r.stderr, last: lines[lines.length - 1], spans, made: read('made.txt'), record: read('edu_times.txt'), run };
  };
  const beside = (spans, n) => Object.keys(spans).filter((m) => m !== n && spans[m].began < (spans[n].ended || Infinity) && (spans[m].ended || Infinity) > spans[n].began);
  const most = (spans) => Math.max(...Object.keys(spans).map((n) => Object.keys(spans).filter((m) => spans[m].began <= spans[n].began && (spans[m].ended || Infinity) > spans[n].began).length));
  // What a run with nothing wrong must show, each fault by a word the plants name.
  const faults = (r) => { const out = []; const s = r.spans; if (Object.keys(s).length !== 9) return [`steps: ${Object.keys(s).length} of 9 ran`];
    if (['click-through', 'drag'].some((n) => beside(s, n).length)) out.push('alone'); if (most(s) > 3) out.push('three'); if (most(s) < 3 || !beside(s, 'logic.test').includes('two') || !beside(s, 'logic.test').includes('newest')) out.push('side by side');
    if (r.made !== 'built\npage\n') out.push('page once'); const pageMs = Math.min(...['newest', 'longest', 'eleven', 'twelve', 'restart'].map((n) => s[n].began)); if (s.two.ended > pageMs) out.push('head first');
    const order = Object.keys(s).filter((n) => ['newest', 'longest', 'eleven', 'twelve', 'restart'].includes(n)).sort((a, b) => s[a].began - s[b].began); if (!(order.slice(0, 2).sort().join() === 'longest,newest' && order[4] === 'restart')) out.push('longest first');
    if (!r.run || r.run.steps.map((x) => x.name).join('|') !== NAMES.join('|')) out.push('record in order'); if (!r.run || !/^Run in 3 lanes by check\.sh --lanes \(pass QR\), 2 of its browser steps alone/.test(r.run.note)) out.push('note');
    const log = r.out.slice(r.out.indexOf("Every step, in check.sh's order:")).split('\n').filter((l) => NAMES.includes(l)); if (log.join('|') !== NAMES.join('|')) out.push('log in order');
    if (r.run && r.run.steps.some((x) => x.name !== '3/9 the build' && x.summary !== '2 passed, 0 failed')) out.push('summary'); if (r.run && r.run.steps.filter((x) => x.limit !== null).length !== 8) out.push('limits'); if (r.last !== 'ALL CHECKS PASSED' || r.status !== 0) out.push('verdict'); return out; };

  const good = go(['--lanes', '3']); const goodFaults = faults(good);
  ok('ten made steps in three lanes all pass: the rules test beside the first steps and keeping a lane\'s place, three at most at once, the page made once, a new step and the longest first, the two real-time steps alone, the log and the record in check.sh\'s order, the verdict last', goodFaults.length === 0, { goodFaults, spans: good.spans, out: good.out.slice(-900), err: good.err.slice(-300) });
  // One failing, one stopped at its limit, and a restart in the middle: each keeps its own verdict, and the resume keeps what finished.
  const killed = go(['--lanes', '3'], { flags: ['fail-eleven', 'hang', 'restart-once'] }); const names = (rec) => rec.split('\n').filter((l) => l.startsWith('step\t')).map((l) => l.split('\t')[1]); const kept = names(killed.record);
  ok('a restart in one step leaves the record with the steps that finished, out of check.sh\'s order, and no verdict', killed.signal === 'SIGKILL' && !killed.run && kept.length >= 4 && kept.includes('12/9 a step that can hang') && kept.includes('11/9 a step that can fail') && !kept.includes('13/9 a step a restart kills') && !/^ended\t/m.test(killed.record), { signal: killed.signal, kept });
  const K = { record: killed.record, slow: read('edu_slow.txt') }; const back = () => { writeFileSync(at('edu_times.txt'), K.record); writeFileSync(at('edu_slow.txt'), K.slow); };
  const FILE_OF = { '1/9 the rules test': 'logic.test', '2/9 a quick step': 'two', '10/9 the click-through': 'click-through', '10/9 dragging': 'drag', '11/9 a step that can fail': 'eleven', '12/9 a step that can hang': 'twelve', '13/9 a step a restart kills': 'restart', '13b/9 the longest step': 'longest', '13c/9 a step no run has timed': 'newest' };
  const ranOnly = (r, rerun = []) => Object.keys(r.spans).sort().join() === NAMES.filter((n) => FILE_OF[n] && (!kept.includes(n) || rerun.includes(n))).map((n) => FILE_OF[n]).sort().join();
  const statusIn = (r, n) => ((r.run && r.run.steps.find((x) => x.name === n)) || {}).status;
  const resumeFaults = (r) => { const out = []; if (!ranOnly(r)) out.push('ran again'); if (r.status !== 1 || r.last !== 'CHECKS FAILED - read the lines above') out.push('verdict'); if (!r.run || r.run.steps.map((x) => x.name).join('|') !== NAMES.join('|')) out.push('record in order');
    if (statusIn(r, '11/9 a step that can fail') !== 'failed' || statusIn(r, '12/9 a step that can hang') !== 'stopped at its limit' || statusIn(r, '13/9 a step a restart kills') !== 'passed') out.push('status');
    if (r.out.split('TIMEOUT: the hung step was stopped at its 2-second limit').length < 2) out.push('notes'); if (!r.run || !/Resumed by check\.sh --from after the run was killed, at .+ from every step not finished \(\d+ steps kept from its record, the build made again first in \d+ seconds?\)/.test(r.run.note)) out.push('note'); if (r.made !== 'built\npage\n') out.push('made'); return out; };
  back(); const resumed = go(['--lanes', '3', '--from', 'unfinished'], { keep: true }); const rf = resumeFaults(resumed);
  ok(`resumed, it runs only the steps not finished (${kept.length} of 10 kept), the build and the page made again; the failed step and the one stopped at its limit keep their verdicts and the run fails`, rf.length === 0, { rf, spans: resumed.spans, note: resumed.run && resumed.run.note, out: resumed.out.slice(-900) });
  back(); const again = go(['--lanes', '3', '--from', '12'], { keep: true }); ok('--from a finished step runs that step again with the unfinished ones, and its old note goes', ranOnly(again, ['12/9 a step that can hang']) && statusIn(again, '12/9 a step that can hang') === 'passed' && again.status === 1 && !again.out.includes('TIMEOUT:'), { spans: again.spans, out: again.out.slice(-500) });
  // The steps of a killed check.sh are stopped, not left running beside whatever comes next.
  { rmSync(at('trace.txt'), { force: true }); for (const f of FLAGS) rmSync(at(f), { force: true }); const p = spawn('bash', ['./check.sh', '--lanes', '3'], { cwd: dir, stdio: 'ignore' }); for (let i = 0; i < 100 && !/longest began/.test(read('trace.txt')); i++) await new Promise((r) => setTimeout(r, 50));
    p.kill('SIGKILL'); await new Promise((r) => setTimeout(r, 3000)); const t = read('trace.txt'); ok('check.sh killed alone takes its steps with it within a second', /longest began/.test(t) && !/longest ended/.test(t) && !/(?:click-through|drag) began/.test(t), t); }
  // What fails the run by itself: a step that writes over the page, a build or a page that fails.
  const touched = go(['--lanes', '3'], { flags: ['touch-page'] }); ok('a step that changes the test page under the others fails the run, and the line names the page', touched.status === 1 && touched.last.startsWith('CHECKS FAILED') && /^FAIL - tests\/e2e\/page\.html changed while the browser steps read it, seen as /m.test(touched.out), touched.out.slice(-600));
  for (const [flag, words] of [['fail-build', 'the build failed'], ['fail-page', 'the test page could not be made']]) { const r = go(['--lanes', '3'], { flags: [flag] }); ok(`when ${words} no browser step starts, and the run fails and says why`, r.status === 1 && r.last.startsWith('CHECKS FAILED') && r.out.includes(`FAIL - ${words}, so no browser step started`) && Object.keys(r.spans).sort().join() === 'logic.test,two', r.out.slice(-500)); }
  // Refused: exit 2, no step run, the record as it was.
  const refusals = [[['--lanes', '3', '--from', 'nope'], 'no step of check.sh is named "nope"'], [['--from', '13'], 'the run was in lanes, so it is resumed in lanes: ./check.sh --lanes 3 --from unfinished'], [['--lanes'], 'check.sh takes no argument but --from <step>'], [['--lanes', '0'], 'check.sh takes no argument but --from <step>'], [['--lanes', '3', 'extra'], 'check.sh takes no argument but --from <step>'],
    [['--lanes', '3', '--from', 'unfinished'], 'not this copy', (t) => t.replace(dir, '/another/copy')], [['--lanes', '3', '--from', 'unfinished'], 'resumes only a run killed before its end', (t) => `${t}ended\t1\t2026-01-01 00:00 UTC\t60\tALL CHECKS PASSED\n`], [['--lanes', '3', '--from', 'unfinished'], 'which this check.sh does not have', (t) => t.replace('step\t2/9 a quick step', 'step\t2/9 another step')], [['--lanes', '3', '--from', 'unfinished'], 'the record holds no run', () => '']];
  const badRefusal = refusals.filter(([args, words, edit]) => { back(); if (edit) writeFileSync(at('edu_times.txt'), edit(K.record)); const was = read('edu_times.txt'); const r = go(args, { keep: true }); return !(r.status === 2 && r.out.includes(words) && r.record === was && !Object.keys(r.spans).length && r.made === ''); }).map(([args, words]) => `${args.join(' ')}: ${words}`);
  ok(`${refusals.length} runs it must refuse are refused by their own words, no step run and the record as it was`, badRefusal.length === 0, badRefusal);
  // The plants: the tool with one line undone, each caught by the reading above.
  const plants = [['the real-time steps put in the lanes', 'const isAlone = (s) => Object.keys(ALONE).some((f) => s.body.includes(f));', 'const isAlone = () => false;', 'alone'], ['a lane that does not wait for the rules test', 'i === 0 ? beside : null', 'null', 'three'],
    ['the page made again under the lanes', "const body = s.page ? s.body.replace(/node tests\\/e2e\\/make-page\\.mjs *> *\\/dev\\/null *&& */, '') : s.body;", 'const body = s.body;', 'page once', "if (s.page && body === s.body) throw", 'if (false) throw'], ['the browser steps in check.sh\'s order', 'const lanes = [...timed].sort(', 'const lanes = [...timed]; [...timed].sort(', 'longest first'],
    ['the record left in the order the steps ended', 'const rows = steps.filter((s) => done.has(s.name)).map((s) => done.get(s.name));', 'const rows = [...done.values()];', 'record in order'], ['a resume that keeps nothing', 'const kept = done.filter((x) => x[1] !== named);', 'const kept = [];', 'ran again'], ['a kept failure forgotten', "rows.some((x) => x[5] === '1')", "rows.some((x) => x[5] === '1' && !keptNames.has(x[1]))", 'verdict']];
  const uncaught = plants.filter(([, from, to, word, from2, to2]) => { const own = (t, a, b) => { const k = t.indexOf(a); return k < 0 ? null : t.slice(0, k) + b + t.slice(k + a.length); }; let t = own(tool, from, to); if (t && from2) t = own(t, from2, to2); if (!t) return true;
    const onResume = ['ran again', 'verdict'].includes(word); if (onResume) back(); const r = onResume ? go(['--lanes', '3', '--from', 'unfinished'], { tooled: t, keep: true }) : go(['--lanes', '3'], { tooled: t }); return !(onResume ? resumeFaults(r) : faults(r)).includes(word); }).map(([name]) => name);
  ok(`${plants.length} plants in the tool are each caught by the same reading: ${plants.map((x) => x[0]).join('; ')}`, uncaught.length === 0, uncaught);
  rmSync(dir, { recursive: true, force: true });

  // check.sh's own steps: every one has a place, each real-time step is there, and no two steps share a file they write.
  const steps = stepBlocks(real); const plan = planOf(steps, parseTimes(readFileSync(join(ROOT, 'docs/CHECK-TIMES.md'), 'utf8'))); const all = [...plan.beside, ...plan.head, ...plan.lanes, ...plan.alone];
  ok(`every one of check.sh's ${steps.length} steps has one place: the rules test beside ${plan.head.length} in order, ${plan.lanes.length} in lanes and ${plan.alone.length} alone, each step the list names among them`, all.length === steps.length && new Set(all.map((s) => s.name)).size === steps.length && plan.beside.length === 1 && plan.alone.length === Object.keys(ALONE).length && steps.every((s) => s.body.startsWith('step "') && /\}$/.test(s.body)), { all: all.length, steps: steps.length });
  // The names each step's text and its test file give to files outside a folder of the step's own: under /tmp, or in tests/e2e/out/.
  const written = (list, src) => { const by = new Map(); for (const s of list) { const files = [...s.body.matchAll(/\b((?:tests|tools)\/[\w/.-]+\.mjs)\b/g)].map((m) => m[1]).filter((f) => !f.endsWith('make-page.mjs')); const code = [s.body, ...files.map(src)].join('\n').split('\n').filter((l) => !/^\s*(?:\/\/|#)/.test(l)).join('\n');
    for (const n of new Set([...code.matchAll(/(\/tmp\/[\w.-]+|\.\/[\w-]+\.\w+', outDir|\bout\/[\w-]+(?:\.\w+)?|\.listen\([1-9]\d*)/g)].map((m) => m[1]))) by.set(n, [...(by.get(n) || []), s.name]); } return [...by].filter(([, who]) => who.length > 1).map(([n, who]) => `${n}: ${who.join(' and ')}`); };
  const src = (f) => readFileSync(join(ROOT, f), 'utf8'); const besides = [...plan.beside, ...plan.lanes, ...plan.alone]; const shared = written(besides, src); const planted = written(besides, (f) => (f === 'tests/e2e/game-intro.mjs' ? src(f).replace('./out/page-phone-intro.html', './out/page-phone.html') : src(f)));
  // Since pass QW two parts of one test run side by side too, so a file it writes carries its part's name.
  const partPlant = written(besides, (f) => (f === 'tests/e2e/diagram-words.mjs' ? src(f).replace("`./diagram-pictures-${THEMES.join('-')}.jsx`, outDir", "'./diagram-pictures.jsx', outDir") : src(f)));
  ok('no two of the steps that run in lanes or beside them write a file of one name under /tmp or in tests/e2e/out, or listen on one fixed port (the welcomes and the layout sweep once shared page-phone.html: put back, planted, caught; and the two themes of the drawn pictures\' words one copy of the built file, planted, caught)', shared.length === 0 && planted.length === 1 && planted[0].startsWith('out/page-phone.html') && partPlant.length === 1 && partPlant[0].startsWith('./diagram-pictures.jsx'), { shared, planted, partPlant });
  console.log(`${pass} passed, ${fail} failed`); process.exitCode = fail ? 1 : 0;
}

// Run alone: the self-test, the plan in words, or a run check.sh asks for.
if (process.argv[1] && process.argv[1].endsWith('check-lanes.mjs')) {
  const args = process.argv.slice(2); const option = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
  if (args.includes('--selftest')) await selftest();
  else if (args.includes('--plan')) console.log(planWords(stepBlocks(readFileSync(join(ROOT, 'check.sh'), 'utf8')), parseTimes(readFileSync(join(ROOT, 'docs/CHECK-TIMES.md'), 'utf8'))));
  else if (option('--lanes')) process.exitCode = await runLanes({ lanes: Number(option('--lanes')), from: option('--from'), script: option('--script'), copy: option('--copy'), times: option('--times'), slow: option('--slow'), work: option('--work') });
  else { console.log('check.sh runs this tool: ./check.sh --lanes 3 (its header says how); alone it takes --plan or --selftest'); process.exitCode = 2; }
}
