// The curriculum map, checked. Fails only for grades marked ready; reports gaps for the rest.
import * as L from '../src/logic.mjs';
import { readFileSync } from 'node:fs';
import { CURRICULUM, FRAMEWORKS, STATES, coverageReport, frameworkForState } from '../src/curriculum.mjs';

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('PASS -', name); } else { fail++; console.log('FAIL -', name); } };

const { rows, orphans } = coverageReport(L.MODULES);

// Since pass MS a pre-K plan is one framework's domain (Q76 (c)), so a plan names the publisher of each framework it carries.
const carries = (p, fw) => p.standards.some((st) => st.framework === fw);
ok('every plan names its published sources', CURRICULUM.every((p) => (carries(p, 'TEKS') || carries(p, 'CCSS')) && (!carries(p, 'TEKS') || /TEKS|Texas/.test(p.source)) && (!carries(p, 'CCSS') || /Common Core|Head Start|Next Generation Science|National Council for the Social Studies|American Psychological Association|Council for Economic Education|National Communication Association/.test(p.source))));
// A plan's source is printed on the educator's map and its printout, so it names the published document and nothing of how the app
// was built: no pass, no person, no file or earmark (pass MS, round one's screen check: every pre-K domain's list opened with "adopted
// by the app in pass MR at Mikey's word" and a repository path, and five older sources named their pass and docs/EARMARKS.md). Two
// near misses, the sources as round one's check found them, must fail it.
// Since round three's screen read the names are read as they are written (a pass as two capitals, a file by its lowercase ending), so
// a standard's code (K.MD.A.1) or a course that asks a student to pass an exam is no build note, and how a standard was read ("read in
// full", "read complete") is a note too, kept in the plan's comment; "as printed in" a catalog stays, a citation of where to find it.
const buildNote = (s) => /\bpass(?:es)? [A-Z]{2}\b|\bMikey\b|\bClaude\b|docs\/|\.(?:md|txt|mjs|json)\b|RULES-AUDIT/.test(s) || /\bearmarks?\b|\bread in full\b|\bread complete\b/i.test(s);
const notesIn = (sources) => sources.filter((s) => buildNote(s));
const notNotes = ['Common Core State Standards, Kindergarten, Measurement and Data (K.MD.A.1)', 'a course that prepares a student to pass an exam'];
const SOURCE_NEAR = ["Texas Prekindergarten Guidelines as the 2027 Pre-K Guidelines Review Committee recommends them (TEA, five documents posted for public feedback in September 2026, adopted by the app in pass MR at Mikey's word), PK3 outcomes, Mathematics Domain: every outcome, word for word (docs/standards/tea-pk3-2027-recommended.txt).",
  'Texas Essential Knowledge and Skills, Science, Grade 1 (19 TAC §112.3, Adopted 2021, read in full in pass KV; the 2021 grade 1 standard has no Sun and Moon expectation, and the codes no lesson teaches are earmark E9 in docs/EARMARKS.md); Next Generation Science Standards, Grade 1',
  'Texas Essential Knowledge and Skills for Health Education, Grade 6, Adopted 2020 (§115.26), the reproductive and sexual health strand, (b)(20) to (23), read in full in the Texas Administrative Code.'];
ok('no plan source the map prints names a pass, a person, a file, an earmark or how it was read, the three old sources fail it, and a code or a pass an exam does not (pass MS)', notesIn(CURRICULUM.map((p) => p.source || '')).length === 0 && notesIn(SOURCE_NEAR).length === 3 && notesIn(notNotes).length === 0, notesIn(CURRICULUM.map((p) => p.source || '')).map((s) => s.slice(0, 120)).join(' | '));
ok('every standard names a framework the platform knows', CURRICULUM.every((p) => p.standards.every((st) => FRAMEWORKS[st.framework])));
// A lesson's own Source line is printed for the educator too (pass MV, round two's alignment read: round one found "Mikey's say-it-together
// game" on one, and nothing read the lessons' lines): none names a pass, a person or a file. The earmark sixty-nine pre-K lines name is
// EARMARKS A65, for the next citations read. Near miss: round one's clause as it was printed. Since the third read it reads the lines
// the educator sees, each lesson's sources, the field the screen prints (held below), and counts the lines it read: as round two wrote
// it, it read a lesson's own sources, which no lesson has, and passed on anything.
const lessonNote = (s) => /\bpass(?:es)? [A-Z]{2}\b|\bMikey\b|\bClaude\b|docs\/|\.(?:md|txt|mjs|json)\b|RULES-AUDIT/.test(s);
const lessonLines = L.MODULES.flatMap((m) => m.sources || []); const lessonNotes = L.MODULES.flatMap((m) => (m.sources || []).filter(lessonNote).map(() => m.id));
const printsSources = readFileSync(new URL('../src/ui.jsx', import.meta.url), 'utf8').includes("Source: {mod.sources.join(' ')}");
ok(`no lesson's Source line names a pass, a person or a file (pass MV, round two's alignment read; ${lessonLines.length} Source lines of ${L.MODULES.length} lessons read, the lines the educator screen prints; round one's "Mikey's say-it-together game" caught)`, lessonNotes.length === 0 && lessonLines.length >= 690 && printsSources && lessonNote("its color words said along in Mikey's say-it-together game"), `${lessonNotes.join(', ')}${printsSources ? '' : ' (the screen no longer prints mod.sources)'}`);
ok('every state and the District of Columbia are listed with a framework', STATES.length === 51 && STATES.every((st) => FRAMEWORKS[st.framework]));
ok('Texas builds to TEKS and California to Common Core', frameworkForState('TX') === 'TEKS' && frameworkForState('CA') === 'CCSS');
// Every plan carries both frameworks, except pre-K's since pass MS (Q76 (c)): each pre-K plan is one domain of the Texas guidelines or
// of Head Start's framework and carries that one, and each pre-K grade carries both.
const PREK = (p) => p.grade === 'PK3' || p.grade === 'PK4';
ok('every plan carries both frameworks, and every pre-K grade both across its domain plans', CURRICULUM.every((p) => (PREK(p) ? carries(p, 'TEKS') !== carries(p, 'CCSS') : carries(p, 'TEKS') && carries(p, 'CCSS'))) && ['PK3', 'PK4'].every((g) => ['TEKS', 'CCSS'].every((fw) => CURRICULUM.some((p) => p.grade === g && carries(p, fw)))));
ok('every module a plan names really exists', rows.every((r) => r.unknown.length === 0));
ok('every module belongs to at least one standard', orphans.length === 0);
ok('no prerequisite is missing and no chain loops back on itself', L.checkPrerequisiteGraph().length === 0);
for (const fw of Object.keys(FRAMEWORKS)) {
  for (const r of coverageReport(L.MODULES, fw).rows) {
    // A pre-K plan carries one framework since pass MS (above), so the other framework's report lists it with nothing in it; a
    // note there ("TEKS Pre-K 3 Approaches to Learning: 0 of 0") would name a domain that framework does not have, so it is skipped.
    if (r.total === 0 && (r.grade === 'PK3' || r.grade === 'PK4')) continue;
    const label = `${fw} ${L.gradeLabel(r.grade)} ${r.subject}: ${r.covered} of ${r.total} standards covered`;
    // Ready is enforced against TEKS, the first framework we build to; Common Core gaps are reported.
    if (r.status === 'ready' && fw === 'TEKS') ok(label + ' (marked ready, so all must be)', r.missing.length === 0);
    // A plan listed whole can wait for sixty codes, so a note names the first eight and counts the rest (pass ON).
    else console.log('NOTE -', label, r.missing.length ? `still needs: ${r.missing.slice(0, 8).join(', ')}${r.missing.length > 8 ? ` and ${r.missing.length - 8} more (node tools/teks-plans.mjs --waiting)` : ''}` : '');
  }
}
if (orphans.length) console.log('orphans:', orphans.join(', '));
// Reflections keep pace with the curriculum: a note for every stage where the pool is
// thinner than one question per module, and a check that every theme is represented.
for (const stage of ['early', 'growing', 'teen', 'grown']) {
  const modules = L.MODULES.filter((m) => L.stageForGrade(L.getCourse(m.courseId).grade) === stage).length;
  const questions = L.WONDER.filter((w) => (w.stage || 'early') === stage).length;
  if (modules === 0) continue;
  const line = `reflections for the ${stage} stage: ${questions} questions for ${modules} modules`;
  if (questions >= modules) ok(line, true); else console.log('NOTE -', line, `(write ${modules - questions} more to reach one per module)`);
  const themes = new Set(L.WONDER.filter((w) => (w.stage || 'early') === stage).map((w) => w.theme));
  ok(`every theme is represented in the ${stage} pool`, Object.keys(L.WONDER_THEMES).every((t) => themes.has(t)));
}
ok('every reflection carries a known theme', L.WONDER.every((w) => L.WONDER_THEMES[w.theme]));
// The transcript names the standards a finished course satisfied; every course must map to at least one code in each framework.
for (const c of L.COURSES) for (const fw of ['TEKS', 'CCSS']) {
  const ids = c.modules.map((m) => m.id);
  const codes = CURRICULUM.flatMap((e) => e.standards.filter((st) => st.framework === fw && st.moduleIds.some((id) => ids.includes(id))).map((st) => st.code));
  ok(`${c.id} has standards satisfied to show on a transcript (${fw})`, codes.length > 0);
}

// Pre-K, counted against every outcome (pass MS, Mikey's answer to Q76, "Q76 - C": "list every outcome of the 2027 recommendations
// in the pre-K plans, the untaught ones shown as not yet covered, and mark pre-K as still being written until every one is taught"):
// the copy of the outcomes in src/curriculum.mjs is the standards files' (tools/prek-outcomes.mjs writes it); each pre-K grade lists
// every 2027 outcome of its age (123 and 132) and every Head Start preschool goal (59) once, in its domain's plan, in the files'
// words; every lesson the plans named before pass MS is still named on its row; and a plan is still being written (planned) while
// any row has no lesson, ready only when every row has one. Near misses: a copy one word off, a lesson dropped, a planned plan marked
// ready.
{ const PO = await import('../tools/prek-outcomes.mjs'); const { readFileSync: rd } = await import('node:fs'); const CUR = await import('../src/curriculum.mjs');
  const held = PO.heldBlock(rd(new URL('../src/curriculum.mjs', import.meta.url), 'utf8')); const block = PO.prekOutcomesBlock(); const files = PO.prekOutcomesFromFiles();
  const prekProblems = (plans, outcomes) => { const bad = [];
    for (const g of ['PK3', 'PK4']) {
      const rows = plans.filter((p) => p.grade === g).flatMap((p) => p.standards.map((st) => ({ ...st, plan: p })));
      const want = [...outcomes[g].map(([code, text]) => ({ fw: 'TEKS', code: `${g}.${code}`, text })), ...outcomes.ELOF.map(([code, text]) => ({ fw: 'CCSS', code: `ELOF.${code.replace(' ', '.')}`, text }))];
      for (const w of want) { const hit = rows.filter((r) => r.framework === w.fw && r.code === w.code);
        const words = (t) => String(t).replace(/^Child /, '').replace(/^./, (ch) => ch.toLowerCase());
        if (hit.length !== 1) bad.push(`${g} ${w.code} listed ${hit.length} times`); else if (words(hit[0].text) !== words(w.text)) bad.push(`${g} ${w.code} is not the file's words`); }
      if (rows.length !== want.length) bad.push(`${g} lists ${rows.length} rows, not ${want.length}`);
      for (const p of plans.filter((x) => x.grade === g)) { const full = p.standards.every((st) => st.moduleIds.length); if (p.status !== (full ? 'ready' : 'planned')) bad.push(`${g} ${p.subject} is ${p.status} with ${full ? 'every' : 'not every'} row taught`); }
    }
    return bad; };
  // Every row the plans held before pass MS reads the same on the map (its words exactly) and keeps every lesson it named.
  const taughtBefore = (plans) => { const bad = []; for (const p of CUR.PREK_TAUGHT_FOR_TEST) for (const st of p.standards) { const row = plans.filter((x) => x.grade === p.grade).flatMap((x) => x.standards).find((r) => r.framework === st.framework && r.code === st.code); if (!row || st.moduleIds.some((id) => !row.moduleIds.includes(id))) bad.push(`${p.grade} ${st.code} lost a lesson`); else if (row.text !== st.text) bad.push(`${p.grade} ${st.code} reads "${row.text}", not "${st.text}"`); } return bad; };
  const prekPlans = CURRICULUM.filter(PREK);
  const real = [...prekProblems(prekPlans, files), ...taughtBefore(prekPlans)];
  const counts = files.PK3.length === 123 && files.PK4.length === 132 && files.ELOF.length === 59 && files.TEKS_DOMAINS.length === 10 && files.ELOF_DOMAINS.length === 7;
  const tally = (g, fw) => { const rows = prekPlans.filter((p) => p.grade === g).flatMap((p) => p.standards).filter((st) => st.framework === fw); return `${rows.filter((st) => st.moduleIds.length).length} of ${rows.length}`; };
  const plants = [
    prekProblems(prekPlans, { ...files, PK3: files.PK3.map(([c, t], i) => (i === 0 ? [c, t.replace(/\.$/, ' too.')] : [c, t])) }).length > 0,
    taughtBefore(prekPlans.map((p) => ({ ...p, standards: p.standards.map((st) => (st.code === 'PK3.V.D.1' ? { ...st, moduleIds: st.moduleIds.slice(1) } : st)) }))).length > 0,
    prekProblems(prekPlans.map((p) => (p.status === 'planned' && p.grade === 'PK4' ? { ...p, status: 'ready' } : p)), files).length > 0,
  ];
  ok(`pre-K is counted against every outcome: the copy is the standards files', each grade lists all ${files.PK3.length} and ${files.PK4.length} outcomes and ${files.ELOF.length} Head Start goals once in their words, every lesson named before is kept, and a plan is still being written while a row waits (Texas ${tally('PK3', 'TEKS')} and ${tally('PK4', 'TEKS')}, Head Start ${tally('PK3', 'CCSS')} and ${tally('PK4', 'CCSS')}; near misses caught)`,
    held === block && counts && real.length === 0 && plants.every(Boolean));
  if (real.length || held !== block) console.log(held !== block ? 'the copy differs: run node tools/prek-outcomes.mjs --write' : '', real.slice(0, 6).join('\n'), `plants ${plants}`); }
// A plan never repeats a code: two lines with one code print twice on the map and split the modules that satisfy it.
const repeats = [];
for (const plan of CURRICULUM) { const seen = new Set(); for (const st of plan.standards) { const key = `${st.framework}:${st.code}`; if (seen.has(key)) repeats.push(`${plan.grade} ${plan.subject} ${key}`); seen.add(key); } }
ok('no plan repeats a code', repeats.length === 0, repeats.join(', '));
// Plans follow the citations (pass ML, First Steps' review): in a pre-K course reviewed at the refined standard, every Texas
// Prekindergarten Guidelines outcome and Head Start goal a lesson cites, written as a code and then its words in parentheses
// ("V.E.1 (sorts objects ...)", "Goal P-MATH 8 (measures ...)"), is a plan row for its grade that names the lesson, and every plan
// row that names the lesson is one it cites, so the standards map and the transcript never claim what a lesson does not teach.
// A code only mentioned ("heights and lengths (V.D.1) are taught in Bigger and smaller") is not a citation. First Sounds and
// Letters joined the list in its review (pass MM), so every pre-K course is on it.
{
  const REVIEWED_PREK = ['very-first-steps-pk3', 'listen-and-point-pk3', 'first-steps-pk', 'first-sounds-pk'];   // First Sounds and Letters since pass MM
  const cited = (mod) => { const txt = (mod.sources || []).join(' '); const out = new Set();
    for (const m of txt.matchAll(/\b((?:IX|IV|V?I{0,3}|X)\.[A-F]\.\d+(?:\.[a-c])?) \(/g)) if (/^[IVX]+\./.test(m[1])) out.add(m[1]);
    for (const m of txt.matchAll(/\bP-([A-Z]+) (\d+) \(/g)) out.add(`P-${m[1]}.${m[2]}`);
    return out; };
  const off = [];
  for (const cid of REVIEWED_PREK) {
    const c = L.getCourse(cid); const planned = new Map();
    for (const p of CURRICULUM.filter((x) => x.grade === c.grade)) for (const st of p.standards) for (const mid of st.moduleIds) { if (!planned.has(mid)) planned.set(mid, new Set()); planned.get(mid).add(st.code.replace(/^PK[34]\./, '').replace(/^ELOF\./, '')); }
    for (const m of c.modules) { const cs = cited(L.MODULES.find((x) => x.id === m.id)); const ps = planned.get(m.id) || new Set();
      for (const code of cs) if (!ps.has(code)) off.push(`${m.id} cites ${code}, which no plan row gives it`);
      for (const code of ps) if (!cs.has(code)) off.push(`${m.id} is planned for ${code}, which it does not cite`); }
  }
  ok('every reviewed pre-K lesson\'s citations and its plan rows agree both ways (pass ML)', off.length === 0);
  if (off.length) console.log(off.slice(0, 6).join('\n'));
  // Quoted word for word (pass MM, the review of the workflow: a mistake class the checks found by reading in passes MK and ML,
  // held by no machine until now). A citation names a code and quotes its words in parentheses after it: a Texas outcome
  // (III.B.6 (identifies rhyming words)) or a Head Start goal (P-LIT 1 (demonstrates ...)), and a goal's progression after
  // "month progression reads" in quotation marks. Each quote must be the plan row's words for that code, which are TEA's and
  // Head Start's (the row keeps "Child" and the period; a quote starts after Child), and a progression quoted twice in one age
  // must be quoted the same. Proven on pass ML's copy: pre-K 3's lessons had turned "(e.g., ...)" into ", for example ..." four
  // times and "(receptive)" into ", receptive," twice.
  const balanced = (s, i) => { let d = 0; for (let k = i; k < s.length; k++) { if (s[k] === '(') d += 1; else if (s[k] === ')') { d -= 1; if (d === 0) return s.slice(i + 1, k); } } return null; };
  const quotesIn = (text) => { const out = [];
    for (const m of text.matchAll(/\b((?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.[A-F]\.\d+(?:\.[a-z])?) \(/g)) out.push({ kind: 'tpg', code: m[1], text: balanced(text, m.index + m[0].length - 1) });
    for (const m of text.matchAll(/\b(P-[A-Z]+ \d+) \(/g)) out.push({ kind: 'goal', code: m[1], text: balanced(text, m.index + m[0].length - 1) });
    for (const m of text.matchAll(/(\d\d) to (\d\d) month progression reads "([^"]+)"/g)) { const g = [...text.slice(0, m.index).matchAll(/\b(P-[A-Z]+ \d+)\b/g)].pop(); out.push({ kind: `${m[1]}-${m[2]}`, code: g ? g[1] : null, text: m[3] }); }
    return out; };
  const norm = (t) => String(t || '').trim().replace(/^Child /, '').replace(/\.$/, '').replace(/^./, (ch) => ch.toLowerCase());
  const misquoted = []; const progressions = new Map(); let quoted = 0;
  for (const cid of REVIEWED_PREK) {
    const c = L.getCourse(cid); const rows = new Map(CURRICULUM.filter((x) => x.grade === c.grade).flatMap((x) => x.standards).map((st) => [st.code, st.text]));
    for (const m of c.modules) for (const q of (L.MODULES.find((x) => x.id === m.id).sources || []).flatMap(quotesIn)) {
      if (!q.text || !q.code) continue; quoted += 1;
      if (q.kind === 'tpg' || q.kind === 'goal') { const key = q.kind === 'tpg' ? `${c.grade}.${q.code}` : `ELOF.${q.code.replace(' ', '.')}`;
        if (rows.has(key) && norm(rows.get(key)) !== norm(q.text)) misquoted.push(`${m.id}: ${q.code} quotes "${q.text}" where its plan row reads "${rows.get(key)}"`); }
      else { const k = `${c.grade} ${q.code} ${q.kind}`; if (progressions.has(k) && progressions.get(k).text !== q.text) misquoted.push(`${m.id}: ${q.code}'s ${q.kind} month progression is quoted differently in ${progressions.get(k).mod}`); else progressions.set(k, { text: q.text, mod: m.id }); }
    }
  }
  ok('every quote in a reviewed pre-K lesson\'s citations is word for word its plan row\'s, and a progression is quoted the same everywhere in its age (pass MM)', quoted >= 150 && misquoted.length === 0, `${quoted} quotes; ${misquoted.slice(0, 4).join(' | ')}`);
  if (misquoted.length) console.log(misquoted.slice(0, 8).join('\n'));
}
// Quoted as published (pass MM): the 2022 Texas Prekindergarten Guidelines (PK3 and PK4) and the Head Start ELOF preschool goals
// and progressions are kept word for word in docs/standards/ (read by five independent readers; its README says how), and every
// quote in every pre-K lesson's citations must be their words: a Texas outcome after its code, whole; a Head Start goal after its
// code, whole; and a progression, after "month progression reads" or named by its sentences ("while its second, "..."" or "its
// first sentence, "...""), the whole cell or a run of its sentences, tied to the nearest goal before it and to the age the
// citation names (pre-K 3's 36 to 48 months and pre-K 4's 48 to 60 months when it names none). Proven on pass ML's copy: it
// fails the six pre-K 3 misquotes the plan-row check above was written for and First Sounds and Letters' four short quotes, and
// nothing else in the 219 quotes there (208 of pre-K 3 and First Steps, two of them indicators, and First Sounds and Letters' 11). An indicator quote is held to an indicators file once one is transcribed, and is listed until then.
{
  const { readFileSync: read, readdirSync } = await import('node:fs');
  const dir = new URL('../docs/standards/', import.meta.url);
  // Two editions of the Texas guidelines (pass MR): the 2022 guidelines, and the 2027 Pre-K Guidelines Review Committee's
  // recommendations, which Mikey adopted in pass MR. A citation names its edition ("Texas Prekindergarten Guidelines (2027
  // recommendations)"), and its quotes are held to that edition's file; one that names none is read as 2022's.
  const tea = { 2022: { PK3: new Map(), PK4: new Map() }, 2027: { PK3: new Map(), PK4: new Map() } }; const elof = new Map();
  for (const f of readdirSync(dir).filter((f) => /^(tea-pk[34]-(?:2022|2027)|elof-preschool)-.*\.txt$/.test(f))) {
    const grade = /^tea-pk3/.test(f) ? 'PK3' : /^tea-pk4/.test(f) ? 'PK4' : null; const ed = /^tea-pk[34]-2027-/.test(f) ? 2027 : 2022;
    for (const line of read(new URL(f, dir), 'utf8').split('\n')) { let m;
      if (grade && (m = /^([IVX]+\.[A-Z]\.\d+(?:\.[a-z])?)\t(.+)$/.exec(line))) tea[ed][grade].set(m[1], m[2]);
      else if ((m = /^(P-[A-Z]+ \d+)\t(GOAL|36-48|48-60|INDICATOR)\t(.+)$/.exec(line))) { const k = `${m[1]}|${m[2]}`; elof.set(k, m[2] === 'INDICATOR' ? [...(elof.get(k) || []), m[3]] : m[3]); } } }
  const plain = (t) => String(t || '').replace(/[\u2010\u2011]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
  const bare = (t) => plain(t).replace(/^Child /, '').replace(/\.$/, '');
  const balanced = (s, i) => { let d = 0; for (let k = i; k < s.length; k++) { if (s[k] === '(') d += 1; else if (s[k] === ')') { d -= 1; if (d === 0) return s.slice(i + 1, k); } } return null; };
  const runsOf = (cell) => { const s = plain(cell).split(/(?<=\.)\s+(?=[A-Z])/); const out = []; for (let i = 0; i < s.length; i += 1) for (let j = i; j < s.length; j += 1) out.push(s.slice(i, j + 1).join(' ')); return out.sort((a, b) => b.length - a.length); };
  const off = []; const waiting = []; let quotes = 0;
  const EDITION_2027 = 'Texas Prekindergarten Guidelines (2027 recommendations)';
  const check = (grade, id, src) => { const ed = src.includes(EDITION_2027) ? 2027 : 2022; const named = ed === 2027 ? 'the 2027 recommendations' : 'the 2022 guidelines';
    for (const k of src.matchAll(/\b((?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.[A-F]\.\d+(?:\.[a-z])?) \(/g)) { quotes += 1; const q = balanced(src, k.index + k[0].length - 1); const t = tea[ed][grade].get(k[1]);
      if (t === undefined) off.push(`${id}: ${k[1]} is no ${grade} outcome of ${named}`); else if (bare(t) !== bare(q)) off.push(`${id}: ${k[1]} quotes "${q}" where TEA prints, in ${named}, "${t}"`); }
    for (const k of src.matchAll(/\b(P-[A-Z]+ \d+) \(/g)) { quotes += 1; const q = balanced(src, k.index + k[0].length - 1); const t = elof.get(`${k[1]}|GOAL`);
      if (t === undefined) off.push(`${id}: ${k[1]} is no Head Start preschool goal`); else if (bare(t) !== bare(q)) off.push(`${id}: ${k[1]} quotes "${q}" where Head Start prints "${t}"`); }
    for (let p = src.indexOf('"'); p >= 0; p = src.indexOf('"', p + 1)) {
      const before = src.slice(Math.max(0, p - 90), p); if (!/[A-Z]/.test(src[p + 1] || '')) continue;
      const indicator = /indicators reads $/.test(before);
      const prog = /progression(?: reads| names)?,? $|\bits (?:first|second|third|fourth|last|first two|first three)(?: sentence)?, $|it reads $/.test(before) && /progression|it reads/.test(src.slice(Math.max(0, p - 400), p));
      if (!prog && !indicator) continue;
      const head = src.slice(0, p); const g = [...head.matchAll(/\b(P-[A-Z]+ \d+)\b/g)].pop(); if (!g) { off.push(`${id}: a quoted progression with no goal before it`); continue; }
      quotes += 1;
      if (indicator) { const list = elof.get(`${g[1]}|INDICATOR`); const hit = (list || []).map(plain).find((r) => src.startsWith(r + '"', p + 1));
        if (!list) waiting.push(`${id}: an indicator of ${g[1]}`); else if (!hit) off.push(`${id}: ${g[1]}'s indicator is quoted "${src.slice(p + 1, p + 120)}..." where Head Start prints none such`); else p += hit.length + 1; continue; }
      const named = [...head.slice(g.index).matchAll(/\b(36 to 48|48 to 60) month\b/g)].pop();
      const band = named ? named[1].replace(' to ', '-') : /three-year-olds it reads $/.test(before) ? '36-48' : grade === 'PK3' ? '36-48' : '48-60';
      const cell = elof.get(`${g[1]}|${band}`); const hit = cell && runsOf(cell).find((r) => src.startsWith(r + '"', p + 1));
      if (!hit) off.push(`${id}: ${g[1]}'s ${band} month progression is quoted "${src.slice(p + 1, p + 140)}..." where Head Start prints "${cell}"`); else p += hit.length + 1; }
  };
  for (const c of L.COURSES.filter((x) => x.grade === 'PK3' || x.grade === 'PK4')) for (const m of c.modules) check(c.grade, m.id, plain((L.MODULES.find((x) => x.id === m.id).sources || []).join(' ')));
  ok(`every quote in a pre-K lesson's citations is the standard's own words as its publisher prints them, kept in docs/standards (pass MM; ${quotes} quotes)`, quotes >= 200 && tea[2022].PK3.size === 88 && tea[2022].PK4.size === 128 && tea[2027].PK3.size === 123 && tea[2027].PK4.size === 132 && off.length === 0, off.slice(0, 4).join(' | '));
  // Mikey adopted the 2027 recommendations (pass MR: "I think we should go ahead and implement the new recommendations from the
  // 2027 Pre-K Guidelines Review Committee."), so every pre-K lesson that quotes a Texas outcome names that edition.
  const old = []; for (const c of L.COURSES.filter((x) => x.grade === 'PK3' || x.grade === 'PK4')) for (const m of c.modules) { const s = (L.MODULES.find((x) => x.id === m.id).sources || []).join(' ');
    if (/\b(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.[A-F]\.\d+(?:\.[a-z])? \(/.test(s) && !s.includes(EDITION_2027)) old.push(m.id); }
  ok('every pre-K lesson that cites a Texas outcome quotes the 2027 recommendations, which Mikey adopted (pass MR)', old.length === 0, old.join(', '));
  // Pass NK's six lessons quote each Texas outcome whole, its final period too, as 66 later quotes do and 137 older ones do not (the bare
  // reading above lets those stand): round two's lesson read, pass NK, found Small letters' III.C.1 without it, round one's finding again,
  // and Any size, any turn's and Rectangles' V.B.1 were found the same way. Since pass NL its two lessons, Almost the same and More
  // small letters, are held the same way.
  const NK_SIX = ['a-e-and-i', 'o-and-u', 'any-size-any-turn', 'rectangles-too', 'small-letters', 'end-marks', 'almost-the-same', 'more-small-letters']; const cut = []; let nkQuotes = 0;
  const nkCheck = (id, src, grade) => { for (const k of src.matchAll(/\b((?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.[A-F]\.\d+(?:\.[a-z])?) \(/g)) { const q = balanced(src, k.index + k[0].length - 1); const t = tea[2027][grade].get(k[1]); nkQuotes += 1; if (t === undefined || plain(t) !== plain(q)) cut.push(id + ' ' + k[1]); } };
  for (const id of NK_SIX) { const m = L.MODULES.find((x) => x.id === id); nkCheck(id, plain((m.sources || []).join(' ')), L.getCourse(m.courseId).grade); }
  const nkFound = cut.length; nkCheck('plant', plain('Aligned with Texas Prekindergarten Guidelines (2027 recommendations) III.C.1 (recognizes and names at least 18 uppercase letters and 15 lowercase letters), in part'), 'PK4');
  ok(`pass NK's six lessons and pass NL's two quote each Texas outcome whole, its final period too (${nkQuotes - 1} quotes; Small letters' III.C.1 without its period, planted, caught)`, nkFound === 0 && cut.length === 1 && nkQuotes >= 12, cut.join(', '));
  if (off.length) console.log(off.slice(0, 8).join('\n'));
  if (waiting.length) console.log(`NOTE - Head Start indicator quotes not yet held to a transcribed text: ${waiting.length} (${waiting.join('; ')})`);
  // Near misses: the check fails a quote one word off, a code the 2022 text lacks, a progression sentence reworded and a goal
  // quoted short, and passes a progression quoted sentence by sentence.
  const before = off.length; const q = (s) => plain(s);
  check('PK4', 'near-1', q('Texas Prekindergarten Guidelines III.B.6 (identifies rhyming word)'));
  check('PK4', 'near-2', q('Texas Prekindergarten Guidelines III.B.10 (identifies rhyming words)'));
  check('PK4', 'near-3', q('Head Start ELOF Goal P-LIT 1 (demonstrates awareness that spoken language is composed of smaller segments of sound), whose 48 to 60 month progression reads "Identifies rhyming words."'));
  check('PK4', 'near-4', q('Head Start ELOF Goal P-LIT 1 (demonstrates awareness that spoken language is composed of smaller segments)'));
  const fails = off.length - before;
  const fine = off.length; check('PK3', 'near-5', q('Head Start ELOF Goal P-SCI 3 (compares and categorizes observable phenomena), in part, since the lesson teaches the first sentence of its 36 to 48 month progression, "Sorts objects into groups based on simple attributes, such as color.", while its second waits.'));
  ok('the published-words check fails a word off, a 2015 code, a reworded progression and a short goal, and passes a progression quoted by its sentences', fails === 4 && off.length === fine, `${fails} near misses failed`);
  // The edition is read too (pass MR): under the 2027 label, a 2022 code that the committee renumbered, an outcome it deleted and
  // an outcome quoted without the words it added each fail, and the renumbered code with its 2027 words passes.
  const e27 = off.length; const lab = (t) => q(`Aligned with ${EDITION_2027} ${t}`);
  check('PK4', 'near-6', lab('III.B.6 (identifies rhyming words)'));
  check('PK3', 'near-7', lab('II.E.4 (understands increasingly longer sentences that combine two ideas)'));
  check('PK3', 'near-8', lab('II.A.2 (shows understanding by following two-step verbal directions)'));
  const fails27 = off.length - e27; const fine27 = off.length; check('PK4', 'near-9', lab('III.B.5 (identifies rhyming words)'));
  ok('under the 2027 label the check fails a renumbered 2022 code, a deleted outcome and a quote missing the committee\'s words, and passes the 2027 words', fails27 === 3 && off.length === fine27, `${fails27} near misses failed`);
  off.length = before;
}
// TEKS rows quoted as published (pass ON). Kindergarten to grade 8's English language arts and science TEKS are kept word for word
// in docs/standards/ (tea-teks-elar-k-8-2017.txt and tea-teks-science-k-8-2021.txt, read from the Texas Administrative Code; the
// README says how), and every TEKS row of the Reading, Writing and Science plans of those grades is its code's words there in the
// row form written above grade 2 Science's plan: the words as printed, the first letter a capital and the ending ("; and", ";",
// ",", ".") made one period. A row at a numbered part (2.2B.iii) is that part's words, a row at a lettered standard (5.9E) the whole
// standard. Proven on the plans as they stood before pass ON: 103 of their 147 rows fail it, 55 that the lists of codes to recheck
// named (6 Reading's 6.10D quoted 6.9D's words, and 3 Reading's 3.10D.iv is no code) and 48 more, three of those codes that do
// not exist; those two past rows are held below as they stood. Every failing row is named.
{
  const read = (f) => readFileSync(new URL(`../docs/standards/${f}`, import.meta.url), 'utf8');
  const saved = (f) => new Map(read(f).split('\n').filter((l) => l && !l.startsWith('#') && l.includes('\t')).map((l) => [l.slice(0, l.indexOf('\t')), l.slice(l.indexOf('\t') + 1)]));
  const ELAR = saved('tea-teks-elar-k-8-2017.txt'); const SCI = saved('tea-teks-science-k-8-2021.txt');
  // The row form of a standard's printed words: first letter a capital, the ending made one period.
  const rowForm = (w) => { let t = w.trim(); for (let m; (m = t.match(/(;\s*and|;|,|\.)$/)); ) t = t.slice(0, -m[0].length).trimEnd(); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; };
  const offRow = (where, subject, row) => { const words = (subject === 'Science' ? SCI : ELAR).get(row.code);
    if (words === undefined) return `${where} ${row.code} is no code of the saved TEKS ("${row.text}")`;
    if (row.text !== rowForm(words)) return `${where} ${row.code} reads "${row.text}" where the TEKS print "${words}"`;
    return null; };
  const k8 = CURRICULUM.filter((p) => /^(K|[1-8])$/.test(p.grade) && /^(Reading|Writing|Science)$/.test(p.subject));
  // Every row is read, whatever its framework label (pass ON's second fix round, the accuracy read A2's S7): a TEKS row must be in
  // the form, and a row filed under another framework whose code is a code of the saved TEKS fails, so a TEKS row cannot leave the
  // check by its label. The floor is the 134 TEKS rows that stand.
  const relabeledRow = (where, subject, row) => ((subject === 'Science' ? SCI : ELAR).has(row.code) ? `${where} ${row.code} carries a TEKS code under ${row.framework}` : null);
  const judgeRow = (where, subject, row) => (row.framework === 'TEKS' ? offRow(where, subject, row) : relabeledRow(where, subject, row));
  const off = []; let held = 0;
  for (const p of k8) for (const row of p.standards) { if (row.framework === 'TEKS') held += 1; const o = judgeRow(`${p.grade} ${p.subject}:`, p.subject, row); if (o) off.push(o); }
  ok(`every TEKS row of the kindergarten to grade 8 Reading, Writing and Science plans is its code's words as the Texas Administrative Code prints them, in the row form, and no row there files a TEKS code under another framework (pass ON; ${held} rows in ${k8.length} plans, ${ELAR.size} ELAR and ${SCI.size} science lines saved)`, off.length === 0 && held >= 134 && k8.length === 25 && ELAR.size === 809 && SCI.size === 408);
  if (off.length) console.log(off.join('\n'));
  // Planted: 3 Science's 3.6B row filed under CCSS, caught; the CCSS row NGSS 2-PS1-1, passed.
  const relabelPlant = judgeRow('plant:', 'Science', { framework: 'CCSS', code: '3.6B', text: 'Describe and classify samples of matter as solids, liquids, and gases and demonstrate that solids have a definite shape and that liquids and gases take the shape of their container.' });
  const ccssFine = judgeRow('plant:', 'Science', { framework: 'CCSS', code: 'NGSS 2-PS1-1', text: 'Plan and conduct an investigation to describe and classify different kinds of materials by their observable properties.' });
  ok('the kindergarten to grade 8 row check fails a TEKS code filed under CCSS (3.6B, planted) and passes a CCSS row', Boolean(relabelPlant) && ccssFine === null, `${relabelPlant} | ${ccssFine}`);
  // Near misses it must fail: a row one word off, a code that names another standard, a numbered part quoting the words that lead
  // into its parts, and two rows as they stood before pass ON; and a row in the form, which it must pass.
  const plant = (subject, row) => offRow('plant:', subject, row);
  const nearMisses = [
    plant('Reading', { code: '2.2B.ii', text: 'Decoding words with silent letters such as knife and gate.' }),
    plant('Reading', { code: '2.2B.ii', text: 'Decoding words with short, long, or variant vowels, trigraphs, and blends.' }),
    plant('Reading', { code: '5.9E.i', text: 'Recognize characteristics and structures of argumentative text by.' }),
    plant('Science', { code: '2.6A', text: 'Classify matter by observable physical properties, including texture, flexibility, and relative temperature, and identify whether a material is a solid or liquid;' }),
    plant('Reading', { code: '6.10D', text: "Describe how the author's use of imagery, literal and figurative language, and sound devices achieves specific purposes." }),
    plant('Reading', { code: '3.10D.iv', text: 'Recognize characteristics of persuasive text, including distinguishing facts from opinion.' }),
  ];
  const inForm = plant('Reading', { code: '2.2B.ii', text: 'Decoding words with silent letters such as knife and gnat.' });
  ok('the TEKS row check fails a word changed, a code naming another standard, a numbered part quoting its stem, an ending left unchanged and two rows as they stood before pass ON (6.10D quoting 6.9D, 3.10D.iv no code), and passes a row in the form', nearMisses.every(Boolean) && inForm === null);
  if (!nearMisses.every(Boolean) || inForm) console.log(nearMisses.map((x, i) => `near miss ${i + 1}: ${x || 'PASSED'}`).join('\n'), '\nrow in form:', inForm || 'passes');
}
// The saved TEKS held to the agency's own words, offline (pass ON, the accuracy read A1). Pass ON first read the TEKS from Cornell's
// mirror, which joined words TEA prints apart ("textevidence", "andgenre", "contrastingideas", "andtheories"), broke accented letters
// ("dÃ©jÃ vu") and wrote two symbols as words; three plan rows quoted the slips, and the row check above then required them. The
// files were held line by line to TEA's chapter PDFs (tools/teks-pdf-check.mjs, which needs the PDFs and the network), and that
// tool wrote docs/standards/tea-teks-pdf-words.txt, every word TEA prints in the saved sections' knowledge and skills. Here, with no
// network: every word of every saved line is in that list, and each saved file and the list are held by a digest, so a saved line
// cannot change, nor a word be added to the list, unless the PDFs are read again (the README says how) and the digests changed with
// it. Planted: "textevidence", "andgenre" and the broken "dÃ©jÃ", each caught; "text evidence", passed.
{
  const { createHash } = await import('node:crypto');
  const { wordsOf, savedSections, SAVED_TEKS, WORDS_FILE } = await import('../tools/teks-pdf-check.mjs');
  const at = (f) => new URL(`../docs/standards/${f}`, import.meta.url);
  const TEA_WORDS = new Set(readFileSync(at(WORDS_FILE), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')));
  const notTea = (words) => wordsOf(words).filter((w) => !TEA_WORDS.has(w));
  const off = []; let lines = 0;
  for (const f of SAVED_TEKS()) for (const [, rows] of savedSections(readFileSync(at(f), 'utf8'))) for (const r of rows) { lines += 1; const bad = notTea(r.words); if (bad.length) off.push(`${f} ${r.code}: ${bad.join(', ')}`); }
  ok(`every word of every saved TEKS line is a word TEA's own PDFs print (pass ON; ${lines} lines in ${SAVED_TEKS().length} files, ${TEA_WORDS.size} words)`, off.length === 0 && lines >= 3959 && SAVED_TEKS().length >= 15 && TEA_WORDS.size >= 4800, off.slice(0, 6).join(' | '));
  const planted = [notTea('infer multiple themes within a text using textevidence;'), notTea('using a clear central idea andgenre characteristics and craft;'), notTea('such as pas de deux, status quo, dÃ©jÃ vu, avant-garde')];
  ok('the TEA words check catches the mirror\'s slips ("textevidence", "andgenre", "dÃ©jÃ"), planted, and passes "text evidence"', planted.every((b) => b.length === 1) && notTea('infer multiple themes within a text using text evidence;').length === 0, JSON.stringify(planted));
  // The digests of the files as they were last held to TEA's PDFs (pass ON, December 22, 2026). A change here goes with a new read.
  // (FP2, the same day: five files' notes corrected, note (6) and the math file's section line; no code line changed, and the
  // PDF check read all 2,477 lines again, 0 differing.)
  const HELD = {
    'tea-teks-elar-english-i-iv-2017.txt': '3a041694cfa5ad293d5eac82d0ab8b49df1488b595b1b2dbd29515c765f9ab9f',
    'tea-teks-elar-k-8-2017.txt': '0356404288dedc4c26d1a9f9f09b2596cbd881f138580b8434fced192cd3a259',
    'tea-teks-health-grade-4-2020.txt': '49c5675853e824afdad8a4712a1e8fe0c53d660860c52f0ccbfd230b87b1e8df',
    'tea-teks-math-grade-6-precalculus-2012.txt': 'f00d95c015ca37103b3237cf4051771e95bebc979fb369b18dceeb042400bf13',
    'tea-teks-music-grade-4-2013.txt': '610751186682e781d3cae23676558622db3bf1ce88bd8e28d72e7f8d604ac66a',
    'tea-teks-pdf-words.txt': 'd759f7c105f88bf44b4571f0534e031751397570dcceb488b02be78c6009ed3f',
    'tea-teks-science-high-school.txt': 'cea0cbba0ed6900c93f8dac3d1e0a818ebcfcd8daefcae11070b6f0fdf1eb56b',
    'tea-teks-science-k-8-2021.txt': '7bf3a4898ea139a269ab014388b7984334a04459a4560dac9304f66d971e936e',
    'tea-teks-technology-applications-grades-3-7-2022.txt': 'e2d540d49301f453f72c868039f6e2303a96f4cb9806ef532dce158aa2d96897',
    // The seven files of pass ON's second half (every kindergarten to grade 12 plan but social studies listed whole), read from TEA's
    // PDFs the same day; Precalculus' P.5F got its raised n back, "(a + b)^n", and the word list grew with the new sections.
    'tea-teks-career-courses.txt': '080a321b8b335040c189d3c62c8fa27d5b70d67672b2a84ca5d3e834e95ef576',
    'tea-teks-communication-applications.txt': '90ba42ae584e9e6b8b8000fe74ebf4214743b83fc55b6a5fddeb35dc1c95655a',
    'tea-teks-fine-arts-2013.txt': '95e05d4c45c6c196e780ccc413c6d3f67d19495abbd9bcb794c369ecbdc93268',
    'tea-teks-health-k-3-6-health-i-2020.txt': '012c2489c4ba0f7881aba08a220063b36e6f8d606c767bc052fc58dd79859cdb',
    'tea-teks-math-algebra-geometry-2012.txt': 'c61f4c968c845a152310f3fad275fc4b15fdd0995c0ad990a7e5238ff5dae325',
    'tea-teks-math-k-5-7-8-2012.txt': '73edbf4eda028368cfd1b162551b2ef64d622ded872515df8dd5670b905499a5',
    'tea-teks-technology-kindergarten-2022.txt': '987a3929e24808e4ef727f4de423d189ac4a6c96cdd7d37311de46887d06f71d',
  };
  const drift = [...SAVED_TEKS(), WORDS_FILE].filter((f) => HELD[f] !== createHash('sha256').update(readFileSync(at(f))).digest('hex'));
  ok('each saved TEKS file and the TEA word list is byte for byte the copy last held to TEA\'s PDFs (pass ON; a change is read against the PDFs again with tools/teks-pdf-check.mjs, then its digest is changed here)', drift.length === 0 && Object.keys(HELD).length === SAVED_TEKS().length + 1, drift.join(', '));
}
// Every other plan whose TEKS text is saved (pass ON, the accuracy read A1): the high school Reading, Writing and Science plans,
// grade 6 and Precalculus math, grade 4 health and music, and grades 3, 5, 6 and 7 Technology Applications. Each TEKS row is its
// code's saved words in the row form, as the kindergarten to grade 8 check above holds its plans, except the rows named in
// STILL_SHORT, which still paraphrase or cut their standard short and wait for a read of their lessons (empty since pass ON's second
// fix round). That list may only shrink:
// a listed row now in the form fails until it is taken off the list, and any other row out of the form fails. A row in these plans
// filed under another framework with a code of the saved TEKS fails too, so a TEKS row cannot leave the check by its label. Proven on
// the plans as A1 read them, with the files held to TEA's text: eleven rows outside the list failed (momentum's Phys.5D, satire's
// E3.8D, music's (b)(1)(D), grade 6 Technology's six (b) rows, grade 3's 126.8(b)(1)(A), no standard, and grade 6 math's 6.2E,
// which wrote the mirror's "is not equal to" for TEA's sign).
{
  const read = (f) => readFileSync(new URL(`../docs/standards/${f}`, import.meta.url), 'utf8');
  const saved = (f) => new Map(read(f).split('\n').filter((l) => l && !l.startsWith('#') && l.includes('\t')).map((l) => [l.slice(0, l.indexOf('\t')), l.slice(l.indexOf('\t') + 1)]));
  const FILE = { ENG: saved('tea-teks-elar-english-i-iv-2017.txt'), HSS: saved('tea-teks-science-high-school.txt'), MATH: saved('tea-teks-math-grade-6-precalculus-2012.txt'),
    HEALTH: saved('tea-teks-health-grade-4-2020.txt'), MUSIC: saved('tea-teks-music-grade-4-2013.txt'), TECH: saved('tea-teks-technology-applications-grades-3-7-2022.txt') };
  // Which saved file a plan's TEKS rows quote, by its grade and subject.
  const fileOf = (p) => (/^(9|10|11|12)$/.test(p.grade) && /^(Reading|Writing)$/.test(p.subject) ? 'ENG' : /^(9|10|11|12)$/.test(p.grade) && p.subject === 'Science' ? 'HSS'
    : (p.grade === '6' || p.grade === '12') && p.subject === 'Math' ? 'MATH' : p.grade === '4' && p.subject === 'Health' ? 'HEALTH' : p.grade === '4' && p.subject === 'Music' ? 'MUSIC'
      : /^(3|5|6|7)$/.test(p.grade) && p.subject === 'Technology' ? 'TECH' : null);
  const rowForm = (w) => { let t = w.trim(); for (let m; (m = t.match(/(;\s*and|;|,|\.)$/)); ) t = t.slice(0, -m[0].length).trimEnd(); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; };
  // Emptied in pass ON's second fix round: each of its eight rows was read against its lesson and requoted whole (P.2I became P.2J
  // and Chem.5A became Chem.5B, the codes the lessons teach). It stays, empty, so a row cut short can never be listed again.
  const STILL_SHORT = [];
  const offRow = (key, map, row) => { const words = map.get(row.code); return words === undefined ? `${key} is no code of the saved TEKS ("${row.text}")` : row.text !== rowForm(words) ? `${key} reads "${row.text}" where the TEKS print "${words}"` : null; };
  // One row judged: a TEKS code under another framework, a TEKS row out of the form (listed or not), or null for a row in order.
  const judge = (p, row) => { const key = `${p.grade} ${p.subject} ${row.code}`; const map = FILE[fileOf(p)];
    if (row.framework !== 'TEKS') return map.has(row.code) ? { relabeled: `${key} (${row.framework})` } : null;
    const o = offRow(key, map, row); return o ? (STILL_SHORT.includes(key) ? { short: key } : { off: o }) : null; };
  const plans = CURRICULUM.filter(fileOf); const off = []; const shortNow = []; const relabeled = []; let held = 0;
  for (const p of plans) for (const row of p.standards) { if (row.framework === 'TEKS') held += 1; const j = judge(p, row);
    if (j && j.off) off.push(j.off); if (j && j.short) shortNow.push(j.short); if (j && j.relabeled) relabeled.push(j.relabeled); }
  const shrunk = STILL_SHORT.filter((k) => !shortNow.includes(k));
  ok(`every TEKS row of the other plans whose text is saved is its code's words in the row form, but ${STILL_SHORT.length} listed rows that may only shrink (pass ON; ${held} rows in ${plans.length} plans)`,
    off.length === 0 && shrunk.length === 0 && relabeled.length === 0 && held >= 120 && plans.length === 20, [...off, ...shrunk.map((k) => `${k} is in the form now: take it off STILL_SHORT`), ...relabeled.map((k) => `${k} carries a TEKS code under another framework`)].join(' | '));
  // Near misses it must fail: the momentum row as it stood (a code naming another standard), a grade 6 Technology row under (b), the
  // introduction, and a row filed under the other framework with a TEKS code; and a row in the form, which it must pass.
  const physics = { grade: '11', subject: 'Science' }; const tech6 = { grade: '6', subject: 'Technology' };
  const near = [judge(physics, { framework: 'TEKS', code: 'Phys.5D', text: 'Calculate and describe the conservation of momentum in one dimension.' }),
    judge(tech6, { framework: 'TEKS', code: '126.17(b)(8)(A)', text: 'Identify the impact of a digital footprint.' }),
    judge(tech6, { framework: 'CCSS', code: '126.17(c)(8)(A)', text: 'Identify the impact of a digital footprint.' })];
  const inForm = judge(tech6, { framework: 'TEKS', code: '126.17(c)(8)(A)', text: 'Identify the impact of a digital footprint.' });
  ok('the other plans\' row check fails a code naming another standard (Phys.5D as momentum had it), a Technology row under subsection (b) and a TEKS code filed under another framework, and passes a row in the form', Boolean(near[0] && near[0].off && near[1] && near[1].off && near[2] && near[2].relabeled) && inForm === null, JSON.stringify(near));
}
// Plans listed whole (pass ON, Mikey's answer of December 22, 2026: "All at once, this pass"; before it, on December 9, "we can mark as
// not ready until we fulfill the standards"). Every plan from kindergarten to grade 12 that cites a Texas section saved in
// docs/standards lists every student expectation of it, so the standards map never reads as complete when it is not:
//   - each expectation has a row in some plan, or sits in a statement the section's own headings name as process or practice standards
//     (tools/teks-plans.mjs says how a code is read, and counts what is left out);
//   - a row that waits, with no lesson, is the only row of its expectation;
//   - every row is its code's saved words in the row form, its framework's label its own; the rows on CUT_SHORT still cut their standard
//     short or reword it, as they did before the sections were saved, and each waits for a read of its lesson. That list may only
//     shrink, and no row that waits may be on it;
//   - a plan is planned while a Texas row in it waits, and ready when none does.
// Planted, each caught: a waiting row taken out, a numbered part taken out, a waiting row said twice, the listening row of another subject's
// plan listed again, a planned plan marked ready, a ready one marked planned, a word changed, and a TEKS row filed under the Common Core.
{
  const T = await import('../tools/teks-plans.mjs'); const saved = T.savedExpectations();
  const rowForm = (w) => { let t = w.trim(); for (let m; (m = t.match(/(;\s*and|;|,|\.)$/)); ) t = t.slice(0, -m[0].length).trimEnd(); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; };
  const CUT_SHORT = [
    '2 Math 2.2A', '2 Math 2.4B', '2 Math 2.9G',
    '5 Math 5.3I', '5 Math 5.3C', '5 Math 5.8A', '5 Math 5.3E', '5 Math 5.9A',
    '7 Math 7.4D',
    '8 Math 8.4C', '8 Math 8.2B', '8 Math 8.5I',
    '9 Math A.5A', '9 Math A.10E', '9 Math A.9A',
    '10 Math G.5A', '10 Math G.9A', '10 Math G.12B',
    '6 Economics Math 8.12(B)',
    '4 Math 4.3E', '4 Math 4.4B', '4 Math 4.4D', '4 Math 4.4E', '4 Math 4.4F', '4 Math 4.5D', '4 Math 4.6C',
    '3 Math 3.3A', '3 Math 3.3B', '3 Math 3.3C', '3 Math 3.3D', '3 Math 3.3E', '3 Math 3.3F', '3 Math 3.3G', '3 Math 3.3H', '3 Math 3.4A', '3 Math 3.4D', '3 Math 3.4F', '3 Math 3.4K', '3 Math 3.7B', '3 Math 3.8A'];
  // The kindergarten to grade 12 plans; pre-K's have their own check above, and a college plan cites no TEKS.
  const texas = (plans) => plans.filter((p) => !PREK(p) && p.grade !== 'C');
  const problems = (plans) => { const { missing, twice, rows } = T.judgePlans(plans, saved); const bad = []; const short = [];
    missing.forEach((e) => bad.push(`${e.code} (§${e.sec}) is in no plan's row`)); twice.forEach((e) => bad.push(`${e.code} (§${e.sec}) waits in one row and is listed in another`));
    for (const p of plans) for (const row of p.standards) { const key = T.teksKey(p.subject, row.code); const e = key && saved.get(key); const at = `${p.grade} ${p.subject} ${row.code}`;
      if (row.framework !== 'TEKS') { if (e) bad.push(`${at} files a TEKS code under ${row.framework}`); continue; }
      if (!key || T.NOT_HERE.test(key)) continue; if (!e) { bad.push(`${at} is no code of the saved TEKS`); continue; }
      if (row.text !== rowForm(e.words)) { if (CUT_SHORT.includes(at) && row.moduleIds.length) short.push(at); else bad.push(`${at} reads "${row.text}" where TEA prints "${e.words}"`); } }
    for (const p of plans) { const texasRows = p.standards.filter((r) => r.framework === 'TEKS'); const waits = texasRows.some((r) => !r.moduleIds.length); if (texasRows.length && p.status !== (waits ? 'planned' : 'ready')) bad.push(`${p.grade} ${p.subject} is ${p.status} with ${waits ? 'a row' : 'no row'} waiting`); }
    return { bad, short: [...new Set(short)], rows, unlisted: plans.flatMap((p) => p.standards.filter((r) => r.framework === 'TEKS' && !r.moduleIds.length)).length }; };
  const now = problems(texas(CURRICULUM)); const shrunk = CUT_SHORT.filter((k) => !now.short.includes(k));
  const cited = [...T.judgePlans(texas(CURRICULUM), saved).cited].filter((s) => [...saved.values()].some((e) => e.sec === s));
  const inSections = [...saved.values()].filter((e) => !e.part && cited.includes(e.sec)); const leftOut = inSections.filter((e) => e.process && !now.rows.has(e.key));
  ok(`every plan from kindergarten to grade 12 lists every expectation of the Texas sections it cites, in TEA's words, and is planned while one waits (pass ON; ${cited.length} sections, ${inSections.length} expectations, ${leftOut.length} of them process or practice standards left out, ${now.unlisted} rows waiting for a lesson, ${CUT_SHORT.length} rows cut short that may only shrink)`,
    now.bad.length === 0 && shrunk.length === 0 && cited.length >= 60 && inSections.length >= 2900, [...now.bad, ...shrunk.map((k) => `${k} is in TEA's words now: take it off CUT_SHORT`)].slice(0, 6).join(' | '));
  if (now.bad.length) console.log(now.bad.slice(0, 40).join('\n')); if (shrunk.length) console.log(`off CUT_SHORT now: ${shrunk.join(', ')}`);
  // The plants: each changes one thing of the plans as they stand and must add a problem that was not there.
  const change = (grade, subject, how) => problems(texas(CURRICULUM).map((p) => (p.grade === grade && p.subject === subject && !p.courseId ? how({ ...p, standards: p.standards.map((r) => ({ ...r })) }) : p))).bad.filter((b) => !now.bad.includes(b));
  const drop = (code) => (p) => ({ ...p, standards: p.standards.filter((r) => r.code !== code) }); const put = (row) => (p) => ({ ...p, standards: [...p.standards, row] });
  const near = [change('1', 'Reading', drop('1.2C')), change('2', 'Reading', drop('2.2B.i')), change('9', 'Science', put({ framework: 'TEKS', code: 'Bio.5B', text: rowForm(saved.get('112.42|5|B|').words), moduleIds: [] })),
    change('K', 'Reading', put({ framework: 'TEKS', code: 'K.1A', text: rowForm(saved.get('110.2|1|A|').words), moduleIds: [] })), change('7', 'Science', (p) => ({ ...p, status: 'ready' })), change('K', 'Science', (p) => ({ ...p, status: 'planned' })),
    change('5', 'Science', (p) => { p.standards.find((r) => r.framework === 'TEKS' && !r.moduleIds.length).text += ' Too.'; return p; }), change('5', 'Science', (p) => { p.standards.find((r) => r.framework === 'TEKS' && !r.moduleIds.length).framework = 'CCSS'; return p; })];
  ok('the whole-list check catches a waiting row taken out (1.2C), a numbered part taken out (2.2B.i), a waiting row said twice (Bio.5B), a standard the Speech plan holds listed again (K.1A), a planned plan marked ready, a ready one marked planned, a word changed and a TEKS row filed under the Common Core',
    near.every((b) => b.length >= 1), near.map((b, i) => (b.length ? '' : `plant ${i + 1} passed`)).filter(Boolean).join(', '));
}
// A lesson's sources cite exactly its plan rows (pass ON's fix round; CLAUDE-PART-2: a citation is taught, not only quoted). In every
// plan whose TEKS text is saved, the TEKS codes of the lesson's own grade or course that its sources line names are exactly the codes
// of its TEKS rows in that plan, and a code of that grade's shape that the saved TEKS lack (7.9D.i, which has no parts) is named too.
// A code of another grade may be named in passing ("Texas teaches the Sun and the Moon in grade 2, 2.9A"). Until pass ON's fix round
// nothing held this: on the tree the accuracy read A1 read, it names 27 lessons, among them the kindergarten lines that wrote K.2.A.i
// for the plans' K.2A.i, read-the-sentence (its row 1.2B.i not cited), series-and-parallel (Phys.5F, no row and the wrong standard),
// point-of-view (5.8B), hot-and-cold (K.5B), text-structures-7 (7.9D.i) and grade 6 Technology's (b) codes.
{
  const read = (f) => readFileSync(new URL(`../docs/standards/${f}`, import.meta.url), 'utf8');
  const saved = (f) => new Map(read(f).split('\n').filter((l) => l && !l.startsWith('#') && l.includes('\t')).map((l) => [l.slice(0, l.indexOf('\t')), l.slice(l.indexOf('\t') + 1)]));
  const FILE = { ELAR: saved('tea-teks-elar-k-8-2017.txt'), SCI: saved('tea-teks-science-k-8-2021.txt'), ENG: saved('tea-teks-elar-english-i-iv-2017.txt'), HSS: saved('tea-teks-science-high-school.txt'),
    MATH: saved('tea-teks-math-grade-6-precalculus-2012.txt'), HEALTH: saved('tea-teks-health-grade-4-2020.txt'), MUSIC: saved('tea-teks-music-grade-4-2013.txt'), TECH: saved('tea-teks-technology-applications-grades-3-7-2022.txt') };
  // Which saved file a plan quotes, and the start every code of its own grade or course has there.
  const fileOf = (p) => { const g = p.grade; const s = p.subject; const k8 = /^(K|[1-8])$/.test(g); const hs = /^(9|10|11|12)$/.test(g);
    if (k8 && /^(Reading|Writing)$/.test(s)) return ['ELAR', `${g}.`]; if (k8 && s === 'Science') return ['SCI', `${g}.`];
    if (hs && /^(Reading|Writing)$/.test(s)) return ['ENG', `E${+g - 8}.`]; if (hs && s === 'Science') return ['HSS', { 9: 'Bio.', 10: 'Chem.', 11: 'Phys.', 12: 'ESS.' }[g]];
    if (s === 'Math' && (g === '6' || g === '12')) return ['MATH', g === '6' ? '6.' : 'P.']; if (g === '4' && s === 'Health') return ['HEALTH', '4.']; if (g === '4' && s === 'Music') return ['MUSIC', '117.115('];
    if (s === 'Technology' && /^(3|5|6|7)$/.test(g)) return ['TECH', { 3: '126.8(', 5: '126.10(', 6: '126.17(', 7: '126.18(' }[g]]; return null; };
  const esc = (c) => c.replace(/[.()]/g, (x) => '\\' + x);
  // The codes of its own grade a sources line names: every saved code with that start found as a whole code, and any other code of
  // that start's shape (a lettered code, 7.9D.i, or a paragraph code, 126.17(b)(9)(A)) that the TEKS lack.
  const citedIn = (src, file, start) => { const known = [...FILE[file].keys()].filter((c) => c.startsWith(start) && new RegExp(`(?<![\\w.])${esc(c)}(?![\\w(]|\\.\\w)`).test(src));
    const shape = /\($/.test(start) ? `${esc(start)}[a-d]\\)(?:\\(\\w+\\))+` : `${esc(start)}\\d{1,2}[A-Z](?:\\.[ivx]+)?(?![\\w(]|\\.\\w)`;
    const shaped = [...src.matchAll(new RegExp(`(?<![\\w.])${shape}`, 'g'))].map((m) => m[0]).filter((c) => !FILE[file].has(c));
    return { known: new Set(known), unknown: [...new Set(shaped)] }; };
  // A quote after a cited code, "5.8A (infer ...)" or "5.8A in part (infer ...; this lesson teaches ...)", is the code's saved words,
  // its first letter and its ending aside. A code cited bare (the writing ladder's whole citations) has no quote to hold.
  const bare = (w) => { let t = String(w).replace(/\s+/g, ' ').trim(); for (let m; (m = t.match(/(;\s*and|;|,|\.)$/)); ) t = t.slice(0, -m[0].length).trimEnd(); return t.charAt(0).toLowerCase() + t.slice(1); };
  const balanced = (t, i) => { let d = 0; for (let k = i; k < t.length; k += 1) { if (t[k] === '(') d += 1; else if (t[k] === ')') { d -= 1; if (d === 0) return t.slice(i + 1, k); } } return null; };
  const quotesOff = (src, file, codes) => [...codes].flatMap((c) => { const m = new RegExp(`(?<![\\w.])${esc(c)}( in part)? \\(`).exec(src); if (!m) return [];
    const q = balanced(src, m.index + m[0].length - 1); const quote = (q || '').split('; this lesson')[0];
    return bare(quote) === bare(FILE[file].get(c)) ? [] : [`${c} quotes "${quote.slice(0, 90)}" where the TEKS print "${FILE[file].get(c).slice(0, 90)}"`]; });
  const judge = (src, file, start, rows) => { const { known, unknown } = citedIn(src, file, start);
    return [...[...rows].filter((c) => !known.has(c)).map((c) => `row ${c} not cited`), ...[...known].filter((c) => !rows.has(c)).map((c) => `cites ${c}, no row`), ...unknown.map((c) => `cites ${c}, no such code`)]; };
  // The quotes still in an older form or cut short, which wait for a read of their lessons, keyed lesson and code. The list may only
  // shrink: grade 1's lines that add a note after the standard's words in place of "in part" ("the VCe syllable is taught here and
  // the rest are earmarked"); the math and chemistry lines that stood here with their rows on STILL_SHORT came off in pass ON's second
  // fix round.
  // (Pass ON's second fix round took off the nine math and chemistry quotes, each now its code's words with what the lesson leaves out.)
  const OLDER_QUOTES = ['silent-e 1.2B.iii', 'read-the-word 1.2B.iii', 'read-the-sentence 1.4', 'sh-ch-th 1.2B.ii', 'tracing-more-small-letters 1.2F', 'trace-small-letters-3 1.2F',
    'trace-small-letters-4 1.2F', 'trace-small-letters-5 1.2F', 'what-happened 1.8B', 'what-happened 1.8C', 'sun-moon-patterns 1.5A'];
  const lessons = new Map();
  for (const p of CURRICULUM) { const fs = fileOf(p); if (!fs) continue; for (const r of p.standards) for (const id of r.moduleIds) { const k = `${p.grade} ${p.subject} ${id}`; if (!lessons.has(k)) lessons.set(k, { fs, id, rows: new Set() }); if (r.framework === 'TEKS') lessons.get(k).rows.add(r.code); } }
  const off = []; const misquoted = []; const olderNow = new Set(); let quotes = 0;
  for (const [k, { fs, id, rows }] of lessons) { const src = (L.MODULES.find((m) => m.id === id).sources || []).join(' '); const d = judge(src, fs[0], fs[1], rows); if (d.length) off.push(`${k}: ${d.join(', ')}`);
    for (const c of rows) { if (!new RegExp(`(?<![\\w.])${esc(c)}( in part)? \\(`).test(src)) continue; quotes += 1; const q = quotesOff(src, fs[0], [c]);
      if (q.length && OLDER_QUOTES.includes(`${id} ${c}`)) olderNow.add(`${id} ${c}`); else if (q.length) misquoted.push(`${k}: ${q[0]}`); } }
  const olderFixed = OLDER_QUOTES.filter((k) => !olderNow.has(k));
  ok(`every lesson in a plan whose TEKS text is saved cites exactly its TEKS rows' codes of its own grade, and no code the TEKS lack (pass ON's fix round; ${lessons.size} lessons)`, off.length === 0 && lessons.size >= 230, off.slice(0, 6).join(' | '));
  if (off.length) console.log(off.join('\n'));
  ok(`every quote after a TEKS code in those lessons' sources is the code's saved words, but ${OLDER_QUOTES.length} listed quotes that may only shrink (pass ON's fix round; ${quotes} quotes)`, misquoted.length === 0 && olderFixed.length === 0 && quotes >= 150,
    [...misquoted, ...olderFixed.map((k) => `${k} quotes the TEKS now: take it off OLDER_QUOTES`)].slice(0, 6).join(' | '));
  if (misquoted.length) console.log(misquoted.join('\n'));
  // Near misses, three lines as they stood on A1's tree, each caught, and the line as it reads now, passed.
  const near = [judge('Aligned with TEKS 7.9D.i (analyze characteristics and structural elements of informational text, including organizational patterns) and CCSS RI.7.5.', 'ELAR', '7.', new Set()),
    judge('Aligned with Texas TEKS Phys.5F (design, construct, and calculate) and NGSS HS-PS3-5.', 'HSS', 'Phys.', new Set(['Phys.6E'])),
    judge('Aligned with Texas TEKS 1.4 (use appropriate fluency) and 1.6I (monitor comprehension), and Common Core RF.1.1.a.', 'ELAR', '1.', new Set(['1.2B.i', '1.4', '1.6I']))];
  near.push(judge('Aligned with TEKS Technology Applications 126.17(b)(9)(A) (practice safe, ethical, and positive online behaviors) and CSTA K-12 CS Standards 2-IC-21.', 'TECH', '126.17(', new Set()));
  const now = judge((L.MODULES.find((m) => m.id === 'read-the-sentence').sources || []).join(' '), 'ELAR', '1.', new Set(['1.2B.i', '1.4', '1.6I']));
  ok('the citation check catches a code the TEKS lack (7.9D.i), a code with no row (Phys.5F), a row the line leaves out (1.2B.i) and a subsection (b) code (fair-examples\' 126.17(b)(9)(A)), each as it stood, and passes read-the-sentence\'s line now', near.every((d) => d.length >= 1) && now.length === 0, JSON.stringify(near));
  // The quote check's near misses: sequence-and-cause's and theme's quotes as they stood (words Texas does not print, and the mirror's
  // joined word), each caught; the quote as it reads now, passed.
  const qNear = [quotesOff('Aligned with Texas TEKS 3.9D.iii (organizational patterns such as cause and effect and chronological order) and Common Core RI.3.3.', 'ELAR', ['3.9D.iii']),
    quotesOff('Aligned with Texas TEKS 5.8A (infer multiple themes within a text using textevidence) and Common Core RL.5.2.', 'ELAR', ['5.8A'])];
  const qNow = quotesOff((L.MODULES.find((m) => m.id === 'sequence-and-cause').sources || []).join(' '), 'ELAR', ['3.9D.iii']);
  ok('the quote check catches 3.9D.iii\'s "chronological order" and 5.8A\'s "textevidence", as they stood, and passes sequence-and-cause\'s quote now', qNear.every((q) => q.length === 1) && qNow.length === 0, JSON.stringify(qNear));
}
// A lesson's sources name its NGSS and CSTA rows (pass ON's second fix round; the accuracy read A2's MUST 1 and S8). Every lesson
// in a row of a plan filed under NGSS or CSTA names that row's code in its sources line, so row and line cannot say two different
// standards. Until this round nothing held it: states-of-matter's row gave NGSS 5-PS1-3 while its line was read for 2-PS1-1, and
// fair-examples sat in the CSTA 2-DA-09 row with a line that cites only 2-IC-21. NGSS_UNCITED lists the five rows on this tree
// whose lessons' lines name another NGSS code (each waits for the next citations read: cite it, in part where it is, or take the
// lesson off the row); the list may only shrink. Planted: states-of-matter's row as it stood, and fair-examples back in 2-DA-09,
// each caught; the rows as they stand, passed.
{
  const lineOf = new Map(L.MODULES.map((m) => [m.id, (m.sources || []).join(' ')]));
  const NGSS_UNCITED = ['9 Science NGSS HS-LS1-3 protein-synthesis', '10 Science NGSS HS-PS3-2 reaction-types', '11 Science NGSS HS-PS3-3 work-and-power',
    '11 Science NGSS HS-PS4-5 light-and-optics', '12 Science NGSS HS-ESS1-2 scale-of-the-universe'];
  // The lessons of one row whose lines leave its code out: "NGSS 2-PS1-1" is named as 2-PS1-1, "CSTA 2-IC-21" as 2-IC-21.
  const uncited = (p, row) => (/^(NGSS|CSTA) /.test(row.code) ? row.moduleIds.filter((id) => lineOf.has(id) && !new RegExp(`(?<![\\w-])${row.code.split(' ')[1].replace(/[.]/g, '\\.')}(?![\\w-])`).test(lineOf.get(id))).map((id) => `${p.grade} ${p.subject} ${row.code} ${id}`) : []);
  const found = CURRICULUM.flatMap((p) => p.standards.flatMap((row) => uncited(p, row)));
  const off = found.filter((k) => !NGSS_UNCITED.includes(k)); const shrunk = NGSS_UNCITED.filter((k) => !found.includes(k));
  const rows = CURRICULUM.flatMap((p) => p.standards.filter((r) => /^(NGSS|CSTA) /.test(r.code)));
  ok(`every lesson in an NGSS or CSTA row names that row's code in its sources, but ${NGSS_UNCITED.length} listed rows that may only shrink (pass ON's second fix round; ${rows.length} rows)`,
    off.length === 0 && shrunk.length === 0 && rows.length >= 100, [...off, ...shrunk.map((k) => `${k} is cited now: take it off NGSS_UNCITED`)].slice(0, 6).join(' | '));
  const g3 = { grade: '3', subject: 'Science' }; const t6 = { grade: '6', subject: 'Technology' };
  const near = [uncited(g3, { code: 'NGSS 5-PS1-3', moduleIds: ['states-of-matter'] }), uncited(t6, { code: 'CSTA 2-DA-09', moduleIds: ['learning-from-examples', 'fair-examples'] })];
  const fine = [uncited(g3, { code: 'NGSS 2-PS1-1', moduleIds: ['states-of-matter'] }), uncited(t6, { code: 'CSTA 2-DA-09', moduleIds: ['learning-from-examples'] })];
  ok('the NGSS and CSTA row check catches states-of-matter\'s row as it stood (5-PS1-3) and fair-examples back in CSTA 2-DA-09, and passes the rows as they stand', near.every((d) => d.length === 1) && fine.every((d) => d.length === 0), JSON.stringify([near, fine]));
}
// The standards map's rows, keyed and named by logic's planRowName (pass MS: round three's screen read found grade 3's two Art plans,
// and grade 6's and grade 9's health beside their electives, sharing one key and one name, so a tap opened both; round four's code
// read moved the rule from the screen to logic, where this test reads it). Every framework's plan is read as one list, the most any
// view of the map draws together: each row's key is its own, its name under its grade is its own, and its words under its subject
// are its own, and the twins are named by their course. Near misses: the rule without its read of a row's twin (grade 3's Art plans
// share a key), and grade 3's two Art plans each given lessons from both Art courses, so neither has one course to be named by.
{ const rowsOf = (plan, ctx = () => plan) => plan.map((e) => ({ e, ...L.planRowName(e, ctx(e)) }));
  const clash = (rows) => { const seen = new Set(); const out = []; for (const r of rows) for (const k of [`key ${r.key}`, `grade ${r.e.grade}: ${r.named}`, `subject ${r.e.subject}: ${r.bySubject}`]) { if (seen.has(k)) out.push(k); seen.add(k); } return out; };
  const plans = Object.keys(FRAMEWORKS).map((fw) => CURRICULUM.filter((e) => e.standards.some((st) => st.framework === fw)));
  const real = plans.flatMap((plan) => clash(rowsOf(plan)));
  const twinsNamed = plans.every((plan) => rowsOf(plan).filter((r) => r.course && !r.e.courseId).length >= 4);
  const noTwin = plans.flatMap((plan) => clash(rowsOf(plan, (e) => [e])));
  const art = CURRICULUM.filter((e) => e.grade === '3' && e.subject === 'Art'); const artIds = [...new Set(art.flatMap((e) => e.standards.flatMap((st) => st.moduleIds)))];
  const mixed = plans.flatMap((plan) => clash(rowsOf(plan.map((e) => (art.includes(e) ? { ...e, standards: e.standards.map((st, i) => (i === 0 ? { ...st, moduleIds: artIds } : st)) } : e)))));
  if (real.length) console.log('  clashes:', real.slice(0, 6).join('; '));
  ok(`every row of the standards map has a key, a name under its grade and words under its subject of its own, twins named by their course (${plans.map((p) => p.length).join(' and ')} plans; two near misses caught)`, real.length === 0 && twinsNamed && noTwin.length > 0 && mixed.length > 0 && art.length === 2);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
