// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// The band's scoreboard (pass OA, after Mikey asked on November 29, 2026 whether the build is truly moving or only says it is).
// In plain terms: it prints, from the project's own files, the numbers that show whether the plan for pre-K 3 to grade 1 moved:
// pre-K's 2027 outcomes taught whole, in part and not yet, for each age (EARMARKS' map of the 2027 recommendations, counted
// against the outcomes in docs/standards); kindergarten's and grade 1's courses whose every lesson carries a review mark from the
// sweep's restart (pass MA, October 8, 2026) on (docs/review-status.json); grade 1's codes still waiting in E8 to E11; the lessons
// in each grade of the band (src/logic.mjs's COURSES); and the earmarks done and open. With --base <a delivered tree> it also says
// what moved since that tree, the earmarks opened and closed among it. It reads files only and writes nothing.
// Usage: node tools/scoreboard.mjs [--base <folder of the last delivered tree>] [--json] | --selftest (check.sh step 3k; its block, below,
// says what it holds)
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const BAND = ['PK3', 'PK4', 'K', '1'];
const SWEEP_START = 'MA';   // the pass whose restart of the sweep at pre-K 3 this sweep's review marks count from

// ---------- Reading the earmark tables ----------
// Every table row whose first cell is an earmark id (E12, A181, L43), with its last cell, the status, and its gap cell.
function earmarkRows(text) {
  const rows = [];
  for (const line of text.split('\n')) {
    if (!line.startsWith('| ')) continue;
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    if (/^[EAL]\d+$/.test(cells[0])) rows.push({ id: cells[0], status: cells[cells.length - 1], cells });
  }
  return rows;
}
// Done means its status opens on Done (not Done in part) or says the row is closed (E7's "E7 CLOSED"); everything else is open.
const isDone = (status) => (/^Done\b/.test(status) && !/^Done in part/.test(status)) || /\bCLOSED\b/.test(status);

// ---------- Counting codes in a cell ----------
// Words inside parentheses explain a code (what of it is taught), so they are left out before codes are read.
function withoutParentheses(s) {
  let depth = 0, out = '';
  for (const ch of s) { if (ch === '(') depth += 1; else if (ch === ')') depth = Math.max(0, depth - 1); else if (depth === 0) out += ch; }
  return out;
}
// Pre-K codes such as I.A.2, I.B.1.a, and runs such as "V.B.2 to V.B.4" or "I.B.1.a to I.B.1.c", each counted once.
function prekCodes(s) {
  const found = [];
  const re = /([IVX]+\.[A-E]\.\d+(?:\.[a-c])?)(?:\s+to\s+([IVX]+\.[A-E]\.\d+(?:\.[a-c])?))?/g;
  for (const m of withoutParentheses(s).matchAll(re)) {
    const [a, b] = [m[1], m[2]];
    if (!b) { found.push(a); continue; }
    const pa = a.split('.'), pb = b.split('.');
    if (pa.length === 4) { for (let c = pa[3].charCodeAt(0); c <= pb[3].charCodeAt(0); c++) found.push([...pa.slice(0, 3), String.fromCharCode(c)].join('.')); }
    else { for (let n = Number(pa[2]); n <= Number(pb[2]); n++) found.push(`${pa[0]}.${pa[1]}.${n}`); }
  }
  return [...new Set(found)];
}
// A map cell lists the outcomes no lesson teaches first, then "In part:" and those taught in part; the sentences after that list
// say what is taught whole, so the in-part list stops at the first new sentence.
function mapCell(cell) {
  const [before, after = ''] = cell.split(/In part:/);
  const none = /^\s*none\b/i.test(before) ? [] : prekCodes(before);
  const part = prekCodes(withoutParentheses(after).split(/\.\s+[A-Z]/)[0]);
  return { none, part };
}

// ---------- Reading a review mark ----------
// A lesson's entry in docs/review-status.json is its newest mark, opening with the two letters of the pass that made it ("MJ, the
// refined standard read again ..."), then its older marks, each after "Earlier: " (in six entries after "Before: ", left unread, since
// an older mark never names a later pass than the newest). Each mark's own pass is the two letters that open it. A pass named inside a
// mark's words ("round four of pass MO") is not the mark's pass: until round one's code read of pass OA (its SC11) such a name counted
// too, which could only flatter the sweep's count. No entry that opens before pass MA names a later pass today, so the count did not
// move; the self-test's made marks hold the reading.
const markPasses = (text) => [...String(text).matchAll(/(?:^|Earlier: )([A-Z]{2})\b/g)].map((x) => x[1]);

// ---------- Grade 1's gaps the plan cannot show ----------
// Each of E8 to E11 waits for codes of one subject. Since pass ON the plan (src/curriculum.mjs) lists the codes no lesson teaches as rows
// that wait, so the standards map and the coverage test show them. This names each earmark still waiting whose subject's grade 1 plan has
// no waiting row at all: there the plan reads as complete and is not, as all four did until pass ON. It asks only whether a row waits,
// never which codes, since an earmark can name an older edition's codes than its plan (E10's, social studies).
const G1_SUBJECTS = { E8: ['Reading', 'Writing'], E9: ['Science'], E10: ['History'], E11: ['Music'] };
function hiddenGaps(grade1, waitingBySubject) {
  return grade1.filter((r) => r.waiting && !G1_SUBJECTS[r.id].some((s) => waitingBySubject[s] > 0)).map((r) => r.id);
}

// ---------- One tree's numbers ----------
async function treeNumbers(root) {
  const earmarksText = readFileSync(join(root, 'docs/EARMARKS.md'), 'utf8');
  const rows = earmarkRows(earmarksText);
  // Pre-K: the 2027 map's table, from its heading to the next heading.
  const lines = earmarksText.split('\n');
  const start = lines.findIndex((l) => l.startsWith('## Pre-K 3 and pre-K 4 by the 2027 recommendations'));
  const end = lines.findIndex((l, i) => i > start && l.startsWith('## '));
  const prek = { PK3: { total: 0, none: 0, part: 0, whole: 0 }, PK4: { total: 0, none: 0, part: 0, whole: 0 } };
  const domains = [];
  if (start >= 0) {
    for (const l of lines.slice(start, end < 0 ? undefined : end)) {
      const m = /^\| ((?:I|II|III|IV|V|VI|VII|VIII|IX|X))\. /.exec(l);
      if (!m) continue;
      const c = l.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
      const pk3 = mapCell(c[1]), pk4 = mapCell(c[2]);
      prek.PK3.none += pk3.none.length; prek.PK3.part += pk3.part.length; prek.PK4.none += pk4.none.length; prek.PK4.part += pk4.part.length;
      domains.push({ domain: m[1], pk3None: pk3.none.length, pk3Part: pk3.part.length, pk4None: pk4.none.length, pk4Part: pk4.part.length });
    }
  }
  for (const [age, file] of [['PK3', 'tea-pk3-2027-recommended.txt'], ['PK4', 'tea-pk4-2027-recommended.txt']]) {
    const p = join(root, 'docs/standards', file);
    const codes = existsSync(p) ? new Set([...readFileSync(p, 'utf8').matchAll(/^\s*([IVX]+\.[A-E]\.\d+(?:\.[a-c])?)\t/gm)].map((x) => x[1])) : new Set();
    prek[age].total = codes.size;
    prek[age].whole = codes.size - prek[age].none - prek[age].part;
  }
  // Lessons per grade, and kindergarten's and grade 1's courses whose every lesson has a review mark from SWEEP_START on.
  const L = await import(pathToFileURL(join(root, 'src/logic.mjs')).href);
  const reviewed = (() => { try { return JSON.parse(readFileSync(join(root, 'docs/review-status.json'), 'utf8')).reviewed || {}; } catch (e) { return {}; } })();
  const sinceSweep = (text) => markPasses(text).some((p) => p >= SWEEP_START);
  const grades = {};
  for (const g of BAND) grades[g] = { courses: 0, lessons: 0, coursesReviewed: 0 };
  for (const c of L.COURSES) {
    if (!grades[c.grade]) continue;
    grades[c.grade].courses += 1; grades[c.grade].lessons += c.modules.length;
    if (c.modules.length && c.modules.every((m) => sinceSweep(reviewed[`module:${m.id}`] || ''))) grades[c.grade].coursesReviewed += 1;
  }
  // Grade 1's earmarks (E8 to E11): the codes each gap cell names, and whether the row still waits.
  const grade1 = rows.filter((r) => ['E8', 'E9', 'E10', 'E11'].includes(r.id)).map((r) => {
    const gap = r.cells[3] || '';
    const codes = new Set([...gap.matchAll(/\b1\.\d+[A-Z](?:\.[ivx]+)?\b|\(\d+\)\([A-E]\)/g)].map((x) => x[0]));
    return { id: r.id, codes: codes.size, waiting: !isDone(r.status) };
  });
  const done = rows.filter((r) => isDone(r.status)).map((r) => r.id);
  // The plan's own count (src/curriculum.mjs's coverageReport, as tests/coverage.test.mjs prints it): a code counts as covered once
  // any lesson names it, in part included, so it runs ahead of the map's whole count; Head Start's goals sit under CCSS for pre-K.
  const plan = {}; const g1PlanWaiting = {};
  try {
    const C = await import(pathToFileURL(join(root, 'src/curriculum.mjs')).href);
    for (const e of C.CURRICULUM.filter((x) => x.grade === '1')) g1PlanWaiting[e.subject] = (g1PlanWaiting[e.subject] || 0) + e.standards.filter((st) => st.framework === 'TEKS' && !st.moduleIds.length).length;
    for (const fw of ['TEKS', 'CCSS']) {
      for (const r of C.coverageReport(L.MODULES, fw).rows) {
        if (!BAND.includes(r.grade) || r.total === 0) continue;
        const k = `${r.grade} ${fw}`; plan[k] = plan[k] || { covered: 0, total: 0 };
        plan[k].covered += r.covered; plan[k].total += r.total;
      }
    }
  } catch (e) { /* an older tree without coverageReport: the plan's line is left out */ }
  return { prek, domains, grades, grade1, g1Hidden: hiddenGaps(grade1, g1PlanWaiting), plan, earmarks: { total: rows.length, done, open: rows.length - done.length, ids: rows.map((r) => r.id) } };
}

// ---------- The report ----------
function report(now, base) {
  const pk = now.prek, wholeNow = pk.PK3.whole + pk.PK4.whole, totalNow = pk.PK3.total + pk.PK4.total;
  const delta = (a, b) => (b === undefined ? '' : ` (${a - b >= 0 ? '+' : ''}${a - b})`);
  const g1Waiting = now.grade1.filter((r) => r.waiting).reduce((s, r) => s + r.codes, 0);
  const g1All = now.grade1.reduce((s, r) => s + r.codes, 0);
  const out = [];
  // Each count names its unit (since pass OA, Mikey's question of November 30: "Why are there 255 whole lessons for prek but only 13 for K
  // and 6 for G1?"): pre-K is counted in its 2027 outcomes, kindergarten and grade 1 in courses reviewed, and grade 1's untaught codes.
  out.push(`Pre-K outcomes ${wholeNow}/${totalNow} taught whole${base ? delta(wholeNow, base.prek.PK3.whole + base.prek.PK4.whole) : ''}, ${pk.PK3.part + pk.PK4.part} in part, ${pk.PK3.none + pk.PK4.none} not yet`
    + ` · K courses reviewed this sweep ${now.grades.K.coursesReviewed}/${now.grades.K.courses}`
    + ` · G1 courses reviewed ${now.grades['1'].coursesReviewed}/${now.grades['1'].courses}`
    + ` · G1 codes with no lesson (E8-E11) taught ${g1All - g1Waiting}/${g1All}`
    + (base ? ` · earmarks +${now.earmarks.ids.filter((id) => !base.earmarks.ids.includes(id)).length}/-${now.earmarks.done.filter((id) => !base.earmarks.done.includes(id)).length}` : ''));
  out.push('');
  out.push(`Pre-K by age: PK3 ${pk.PK3.whole} whole, ${pk.PK3.part} in part, ${pk.PK3.none} not yet, of ${pk.PK3.total}; PK4 ${pk.PK4.whole}, ${pk.PK4.part}, ${pk.PK4.none}, of ${pk.PK4.total}`);
  out.push('Pre-K by domain, not yet (in part): ' + now.domains.map((d) => `${d.domain} ${d.pk3None + d.pk4None} (${d.pk3Part + d.pk4Part})`).join(', '));
  out.push('Lessons: ' + BAND.map((g) => `${g === '1' ? 'G1' : g} ${now.grades[g].lessons}${base ? delta(now.grades[g].lessons, base.grades[g].lessons) : ''}`).join(', '));
  out.push('Grade 1 earmarks: ' + now.grade1.map((r) => `${r.id} ${r.codes} codes ${r.waiting ? 'waiting' : 'done'}`).join(', '));
  const planKeys = Object.keys(now.plan);
  if (planKeys.length) out.push('The plan\'s count, any lesson naming a code (in part included; CCSS holds Head Start\'s goals for pre-K): ' + planKeys.map((k) => `${k.replace(/^1 /, 'G1 ')} ${now.plan[k].covered}/${now.plan[k].total}`).join(', '));
  // An earmark that waits while its subject's plan shows nothing waiting is said here, so a full count is never read as grade 1 finished.
  if (now.g1Hidden.length) out.push(`Note: ${now.g1Hidden.join(', ')} still ${now.g1Hidden.length === 1 ? 'waits' : 'wait'} for lessons, but grade 1's plan has no waiting row in ${now.g1Hidden.flatMap((id) => G1_SUBJECTS[id]).join(', ')}, so the standards map and tests/coverage.test.mjs cannot show those gaps.`);
  out.push(`Earmarks: ${now.earmarks.done.length} done, ${now.earmarks.open} open, of ${now.earmarks.total}`);
  return out.join('\n');
}

// ---------- The self-test (pass OA, round one's code read, its SC11) ----------
// node tools/scoreboard.mjs --selftest, which check.sh runs (step 3k): the numbers a session is shown at its start, held against counts
// worked out another way, and the tool's ways of reading a map row and a review mark held on made files. On this tree: each age's
// outcomes against the codes of its standards file's coded lines, read by their two tab-parted fields (123 at pre-K 3 and 132 at pre-K
// 4 when this was written), and each grade's courses and lessons in the band against MODULES, counted by each lesson's own course. On a
// made tree in a folder with a space in its name (its src a link to this tree's, so the tool reads this tree's courses): two map rows
// planted under the map's heading and one under the next heading, which is no part of the map, each cell's codes counted by hand (a run
// of numbers and one of letters, a code inside parentheses left out, the in-part list ending at its first new sentence, a cell that says
// none); made standards files, each with a note that names a code; and made review marks on four kindergarten courses: every lesson of
// one marked by pass MO, of one by pass JW in words that name pass MN and pass MO (the reading before this fix counted it), of one by pass
// MB with an older JX after "Earlier: ", and of one all but a lesson by pass MO. Last, the tool run whole through its own entry point with
// --base on the made tree. It ends "<n> passed, <m> failed", which check.sh reads, and exits 1 when a check failed.
async function selfTest(here) {
  const { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os'); const { spawnSync } = await import('node:child_process');
  let passed = 0; let failed = 0;
  const ok = (label, cond, detail) => { if (cond) { passed += 1; console.log('PASS - ' + label); } else { failed += 1; console.log('FAIL - ' + label + (detail === undefined ? '' : '  ' + JSON.stringify(detail))); } };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const now = await treeNumbers(here);
  // This tree: each age's outcomes, a coded line being a line that is no note (#) and splits by its tabs into two fields, the first a code.
  const coded = (file) => new Set(readFileSync(file, 'utf8').split('\n').filter((l) => !l.startsWith('#')).map((l) => l.split('\t'))
    .filter((f) => f.length === 2 && /^[IVX]+\.[A-Z]\.\d+(?:\.[a-z])?$/.test(f[0].trim())).map((f) => f[0].trim()));
  for (const [age, file] of [['PK3', 'tea-pk3-2027-recommended.txt'], ['PK4', 'tea-pk4-2027-recommended.txt']]) {
    const n = coded(join(here, 'docs/standards', file)).size;
    ok(`${age}'s ${now.prek[age].total} outcomes are the codes of its standards file's coded lines, read by their fields (${n})`, n > 0 && now.prek[age].total === n, { tool: now.prek[age].total, counted: n });
  }
  // This tree: each grade's courses and lessons, from MODULES by each lesson's own course.
  const L = await import(pathToFileURL(join(here, 'src/logic.mjs')).href);
  for (const g of BAND) {
    const mods = L.MODULES.filter((m) => (L.getCourse(m.courseId) || {}).grade === g); const courses = new Set(mods.map((m) => m.courseId)).size;
    ok(`grade ${g}'s ${now.grades[g].lessons} lessons in ${now.grades[g].courses} courses are MODULES' own count by each lesson's course`, mods.length > 0 && now.grades[g].lessons === mods.length && now.grades[g].courses === courses, { tool: now.grades[g], lessons: mods.length, courses });
  }
  // Grade 1's hidden gaps, on made rows: a waiting earmark whose subject has a waiting row is seen; one whose subject has none, or no
  // plan at all, is named; one that is done is not; and either of E8's two subjects is enough.
  { const rows = [{ id: 'E8', waiting: true }, { id: 'E9', waiting: true }, { id: 'E10', waiting: true }, { id: 'E11', waiting: false }];
    ok('an earmark that waits while its subject\'s grade 1 plan has no waiting row is named, and no other', same(hiddenGaps(rows, { Reading: 0, Writing: 2, Science: 0, Music: 0 }), ['E9', 'E10']) && same(hiddenGaps(rows, { Reading: 1, Science: 3, History: 1 }), []), hiddenGaps(rows, { Reading: 0, Writing: 2, Science: 0, Music: 0 })); }
  // The same, through the plan and the report (pass ON's reads, B2's finding 10): the check above holds the rule on made counts, and this
  // one holds how a tree's counts are made and that the note is printed. The made plan's grade 1 Reading has one Texas row with a lesson and
  // one row of the other framework waiting, so E8 waits unseen; its grade 1 Science has no Texas row waiting while grade 2's has, so E9
  // does too; its grade 1 History has one waiting, so E10 is seen; and E11 is done.
  { const gap = mkdtempSync(join(tmpdir(), 'scoreboard gaps ')); const row = (framework, moduleIds) => ({ framework, code: 'made', text: 'Made.', moduleIds });
    try { mkdirSync(join(gap, 'docs', 'standards'), { recursive: true }); mkdirSync(join(gap, 'src')); symlinkSync(join(here, 'src', 'logic.mjs'), join(gap, 'src', 'logic.mjs'));
      const plans = [{ grade: '1', subject: 'Reading', standards: [row('TEKS', ['made']), row('CCSS', [])] }, { grade: '1', subject: 'Science', standards: [row('TEKS', ['made'])] }, { grade: '2', subject: 'Science', standards: [row('TEKS', [])] }, { grade: '1', subject: 'History', standards: [row('TEKS', [])] }];
      writeFileSync(join(gap, 'src', 'curriculum.mjs'), `export const CURRICULUM = ${JSON.stringify(plans)};\nexport const coverageReport = () => ({ rows: [] });\n`);
      writeFileSync(join(gap, 'docs', 'EARMARKS.md'), ['# Earmarks (made)', '', ...['E8', 'E9', 'E10'].map((id) => `| ${id} | made | made | 1.2A | Waits |`), '| E11 | made | made | 1.2A | Done |', ''].join('\n'));
      const g = await treeNumbers(gap); const note = report(g, null).split('\n').filter((l) => l.startsWith('Note: ')); const mine = report(now, null).split('\n').some((l) => l.startsWith('Note: '));
      ok('on a made tree, an earmark hidden by its grade 1 plan is found from that plan\'s own waiting Texas rows and said in the report\'s note, and this tree\'s report prints the note only when it has one', same(g.g1Hidden, ['E8', 'E9']) && note.length === 1 && note[0].startsWith('Note: E8, E9 still wait for lessons') && mine === (now.g1Hidden.length > 0), { hidden: g.g1Hidden, note });
    } finally { rmSync(gap, { recursive: true, force: true }); } }
  // The made tree.
  const dir = mkdtempSync(join(tmpdir(), 'scoreboard selftest '));
  try {
    mkdirSync(join(dir, 'docs', 'standards'), { recursive: true }); symlinkSync(join(here, 'src'), join(dir, 'src'), 'dir');
    writeFileSync(join(dir, 'docs', 'EARMARKS.md'), ['# Earmarks (made)', '', '## Pre-K 3 and pre-K 4 by the 2027 recommendations (made)', '',
      'A made paragraph that names I.A.9, which no row counts.', '',
      '| Domain | Pre-K 3 (E12) still to teach | Pre-K 4 (E13) still to teach | Lessons planned | Pass |', '|---|---|---|---|---|',
      '| I. Made | I.A.2 to I.A.4; I.B.1.a to I.B.1.c; I.C.2 (not I.C.9, which a parenthesis names). In part: I.D.1 (beyond I.D.2), I.C.1. I.C.3 is taught whole since pass MR | none (no outcome waits at this age) | made | made |',
      '| V. Made | V.A.1. In part: V.A.5 (0 and 5) | V.B.3 and V.B.4. In part: V.C.1 (lower and same). V.B.1 is taught whole | made | made |',
      '', '## The next section (made)', '', '| X. No part of the map | X.A.1 | X.A.1 | made | made |', ''].join('\n'));
    const file = (codes) => ['# A made standards file', '# I.A.9\ta note that names a code is no outcome', ...codes.map((c) => `${c}\tA made outcome.`), ''].join('\n');
    writeFileSync(join(dir, 'docs', 'standards', 'tea-pk3-2027-recommended.txt'), file(['I.A.1', 'I.A.2', 'I.A.3', 'I.A.4', 'I.B.1.a', 'I.B.1.b', 'I.B.1.c', 'I.C.1', 'I.C.2', 'I.C.3', 'I.D.1', 'V.A.1', 'V.A.5']));
    writeFileSync(join(dir, 'docs', 'standards', 'tea-pk4-2027-recommended.txt'), file(['V.B.1', 'V.B.3', 'V.B.4', 'V.C.1', 'X.A.1']));
    const k = L.COURSES.filter((c) => c.grade === 'K').slice(0, 4); const reviewed = {};
    const mark = (c, words, unmarked = -1) => c.modules.forEach((m, i) => { if (i !== unmarked) reviewed[`module:${m.id}`] = words; });
    mark(k[0], 'MO, a made mark of the whole lesson'); mark(k[1], "JW, a made older mark that follows pass MN's rule, in pass MO's words");
    mark(k[2], 'MB: a made mark. Earlier: JX, a made older one'); mark(k[3], 'MO, a made mark of the whole lesson', 0);
    writeFileSync(join(dir, 'docs', 'review-status.json'), JSON.stringify({ reviewed }));
    const made = await treeNumbers(dir);
    // By hand: pre-K 3's row I waits for 7 (I.A.2 to I.A.4, I.B.1.a to I.B.1.c and I.C.2; I.C.9 is inside parentheses) and holds 2 in part
    // (I.D.1 and I.C.1; I.D.2 is inside parentheses and I.C.3 after the new sentence); its row V, 1 and 1 (V.A.1; V.A.5). Pre-K 4's row I
    // says none; its row V waits for 2 (V.B.3 and V.B.4) and holds 1 in part (V.C.1; V.B.1 is after the new sentence).
    ok('two planted map rows are read as the tool reads them, each cell\'s codes counted by hand, and a row under the next heading is no part of the map', same(made.domains, [{ domain: 'I', pk3None: 7, pk3Part: 2, pk4None: 0, pk4Part: 0 }, { domain: 'V', pk3None: 1, pk3Part: 1, pk4None: 2, pk4Part: 1 }]), made.domains);
    ok('the made map\'s totals: pre-K 3 13 outcomes, 8 not yet, 3 in part, 2 whole; pre-K 4 5, 2, 1, 2 (a note naming a code counted in neither file)', same(made.prek, { PK3: { total: 13, none: 8, part: 3, whole: 2 }, PK4: { total: 5, none: 2, part: 1, whole: 2 } }), made.prek);
    ok(`a review mark counts by its own pass: of the four marked kindergarten courses, ${k[0].id} (pass MO) and ${k[2].id} (pass MB, an older JX) count, ${k[1].id} (pass JW, its words naming pass MN and pass MO) and ${k[3].id} (a lesson unmarked) do not`, made.grades.K.coursesReviewed === 2 && made.grades['1'].coursesReviewed === 0, made.grades);
    const words = "JW, a mark that follows pass MN's rule. Earlier: KY, in pass MO's words";
    ok("a mark's passes are the one that opens it and the one that opens each older mark, never a pass its words name", same(markPasses(words), ['JW', 'KY']), markPasses(words));
    // The tool whole, through its own entry point, with --base on the made tree (a folder with a space in its name).
    const run = spawnSync(process.execPath, [fileURLToPath(import.meta.url), '--base', dir, '--json'], { encoding: 'utf8' });
    let both = null; try { both = JSON.parse(run.stdout); } catch (e) { /* no JSON: the check below fails and shows the error */ }
    ok('the tool run whole with --base on the made tree, in a folder with a space in its name, gives the made tree\'s numbers beside this tree\'s', run.status === 0 && !!both && same(both.base.prek, made.prek) && both.base.grades.K.coursesReviewed === 2 && same(both.now.prek, now.prek), { status: run.status, err: String(run.stderr || '').slice(0, 200) });
  } finally { rmSync(dir, { recursive: true, force: true }); }
  console.log(`\n${passed} passed, ${failed} failed`);
  return failed ? 1 : 0;
}

if (process.argv[1] && process.argv[1].endsWith('scoreboard.mjs')) {
  const here = resolve(fileURLToPath(new URL('..', import.meta.url)));
  const args = process.argv.slice(2);
  if (args.includes('--selftest')) process.exitCode = await selfTest(here);
  else {
    const bi = args.indexOf('--base');
    const baseDir = bi >= 0 ? args[bi + 1] : null;
    if (bi >= 0 && (!baseDir || !existsSync(join(baseDir, 'docs/EARMARKS.md')))) { console.error('--base needs a folder holding a delivered tree (its docs/EARMARKS.md)'); process.exit(2); }
    const now = await treeNumbers(here);
    const base = baseDir ? await treeNumbers(resolve(baseDir)) : null;
    if (args.includes('--json')) console.log(JSON.stringify({ now, base }, null, 1));
    else console.log(report(now, base));
  }
}

export { treeNumbers, report, prekCodes, mapCell, isDone, hiddenGaps };
