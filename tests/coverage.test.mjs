// The curriculum map, checked. Fails only for grades marked ready; reports gaps for the rest.
import * as L from '../src/logic.mjs';
import { readFileSync } from 'node:fs';
import { CURRICULUM, FRAMEWORKS, STATES, coverageReport, frameworkForState } from '../src/curriculum.mjs';

let pass = 0, fail = 0;
// A failing check prints what it found after its name (the third word given here, which was read by nobody until pass ON).
const ok = (name, cond, found = '') => { if (cond) { pass++; console.log('PASS -', name); } else { fail++; console.log('FAIL -', name, found ? `(${String(found).slice(0, 600)})` : ''); } };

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
// The transcript names the standards a finished course teaches; every course must map to at least one code in each framework.
for (const c of L.COURSES) for (const fw of ['TEKS', 'CCSS']) {
  const ids = c.modules.map((m) => m.id);
  const codes = CURRICULUM.flatMap((e) => e.standards.filter((st) => st.framework === fw && st.moduleIds.some((id) => ids.includes(id))).map((st) => st.code));
  ok(`${c.id} has standards to show on a transcript (${fw})`, codes.length > 0);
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
  const REVIEWED_PREK = ['very-first-steps-pk3', 'counting-pk3', 'feelings-pk3', 'science-pk3', 'my-world-pk3', 'arts-pk3', 'listen-and-point-pk3', 'sounds-pk3', 'stories-pk3',
    'first-steps-pk', 'counting-pk4', 'feelings-pk4', 'science-pk4', 'my-world-pk4', 'arts-pk4', 'first-sounds-pk', 'talking-pk4', 'letters-pk4', 'stories-pk4'];   // First Sounds and Letters since pass MM; the fifteen courses cut from the four, in pass RC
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
  const { wordsOf, savedSections, SAVED_TEKS, WORDS_FILE, selfTest } = await import('../tools/teks-pdf-check.mjs');
  const at = (f) => new URL(`../docs/standards/${f}`, import.meta.url);
  const TEA_WORDS = new Set(readFileSync(at(WORDS_FILE), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')));
  const notTea = (words) => wordsOf(words).filter((w) => !TEA_WORDS.has(w));
  const off = []; let lines = 0;
  for (const f of SAVED_TEKS()) for (const [, rows] of savedSections(readFileSync(at(f), 'utf8'))) for (const r of rows) { lines += 1; const bad = notTea(r.words); if (bad.length) off.push(`${f} ${r.code}: ${bad.join(', ')}`); }
  ok(`every word of every saved TEKS line is a word TEA's own PDFs print (pass ON; ${lines} lines in ${SAVED_TEKS().length} files, ${TEA_WORDS.size} words)`, off.length === 0 && lines >= 5672 && SAVED_TEKS().length >= 18 && TEA_WORDS.size >= 7500, off.slice(0, 6).join(' | '));
  const planted = [notTea('infer multiple themes within a text using textevidence;'), notTea('using a clear central idea andgenre characteristics and craft;'), notTea('such as pas de deux, status quo, dÃ©jÃ vu, avant-garde')];
  ok('the TEA words check catches the mirror\'s slips ("textevidence", "andgenre", "dÃ©jÃ"), planted, and passes "text evidence"', planted.every((b) => b.length === 1) && notTea('infer multiple themes within a text using text evidence;').length === 0, JSON.stringify(planted));
  // The tool that reads the PDFs, held on a made section, since the PDFs are not here: a line must stand after its own designator (B2's 9).
  const designators = selfTest();
  ok('the tool that reads TEA\'s PDFs catches two lines with their words swapped, a wrong subsection, a letter TEA does not print, a line under another statement and two numbered parts swapped', designators.ok, [...designators.passed, ...designators.clean].join('; '));
  // The digests of the files as they were last held to TEA's PDFs (pass ON, December 22, 2026). A change here goes with a new read.
  // (FP2, the same day: five files' notes corrected, note (6) and the math file's section line; no code line changed, and the
  // PDF check read all 2,477 lines again, 0 differing. Then the three social studies files joined, read against TEA's PDFs of the adopted
  // rules, and the word list was written again from all of them: 4,190 lines, 0 differing. The day after, B1's finding 5: the two 2026 files'
  // notes name three more of TEA's own slips; no code line changed, and the PDF check read all 5,672 lines again, 0 differing.)
  const HELD = {
    // Grade 2's small subjects (pass RA, engineer SV): read from TEA's own chapter PDFs, December 30, 2026.
    'tea-teks-art-music-grade-2-2013.txt': '1b973b8da898738503f0f09843b48db17ad4ded6bd0439a29634f6edd333d67c',
    'tea-teks-health-grade-2-2020.txt': '53762b89fb5d29f4fac48866ebea992b57031e9de378a72cbcb3ed7bcd84adfb',
    'tea-teks-physical-education-grade-2-2020.txt': '263421e97796c94c44ef21d8df974631bd80cfef79454df2c824264895227aab',
    'tea-teks-technology-grade-2-2022.txt': '6b4ed84a68eb5a8a805b50fb9801cb78af84fbd513037866dd941fb91b58f052',
    'tea-teks-career-courses.txt': '080a321b8b335040c189d3c62c8fa27d5b70d67672b2a84ca5d3e834e95ef576',
    'tea-teks-communication-applications.txt': '90ba42ae584e9e6b8b8000fe74ebf4214743b83fc55b6a5fddeb35dc1c95655a',
    'tea-teks-economics-2022.txt': '6d13ee8005af623db3e852515411effd61b7076570d472ac0c05086c0c773627',
    'tea-teks-elar-english-i-iv-2017.txt': '3a041694cfa5ad293d5eac82d0ab8b49df1488b595b1b2dbd29515c765f9ab9f',
    'tea-teks-elar-k-8-2017.txt': '0356404288dedc4c26d1a9f9f09b2596cbd881f138580b8434fced192cd3a259',
    'tea-teks-fine-arts-2013.txt': '659099f6058887230bb702d49331967464a1145cd65e96fc53b5eab88275cf10',
    'tea-teks-health-grade-1-2020.txt': 'ff18a147ee67f86fca3ec9240a138a5bae0574ee1034287cc1d38bbb5b60ca3a',
    'tea-teks-health-grade-4-2020.txt': '49c5675853e824afdad8a4712a1e8fe0c53d660860c52f0ccbfd230b87b1e8df',
    'tea-teks-health-k-3-6-health-i-2020.txt': '012c2489c4ba0f7881aba08a220063b36e6f8d606c767bc052fc58dd79859cdb',
    'tea-teks-math-algebra-geometry-2012.txt': 'c61f4c968c845a152310f3fad275fc4b15fdd0995c0ad990a7e5238ff5dae325',
    'tea-teks-math-grade-6-precalculus-2012.txt': 'f00d95c015ca37103b3237cf4051771e95bebc979fb369b18dceeb042400bf13',
    'tea-teks-math-k-5-7-8-2012.txt': '73edbf4eda028368cfd1b162551b2ef64d622ded872515df8dd5670b905499a5',
    'tea-teks-music-grade-4-2013.txt': '610751186682e781d3cae23676558622db3bf1ce88bd8e28d72e7f8d604ac66a',
    'tea-teks-pdf-words.txt': '1249e752a65b2b53c7ea3c524455bf0143ce32990f555159e6187b4ad6f77a63',
    'tea-teks-physical-education-grade-1-2020.txt': '05d424a03e4d3f1e0290991dc71286def3560e4b1d4ce7ea71bf68f77f0a0de0',
    'tea-teks-science-high-school.txt': 'cea0cbba0ed6900c93f8dac3d1e0a818ebcfcd8daefcae11070b6f0fdf1eb56b',
    'tea-teks-science-k-8-2021.txt': '7bf3a4898ea139a269ab014388b7984334a04459a4560dac9304f66d971e936e',
    'tea-teks-social-studies-high-school-2026.txt': '4a84dba01dafde8a66dace8cb410178f24ac4ac601fe4777105f7d882f136f27',
    'tea-teks-social-studies-k-8-2026.txt': '29917ae14195730b4675dc5582602ba926134a6da4ccdf049ef3e8b3a1e6ccad',
    'tea-teks-technology-applications-grades-3-7-2022.txt': 'e2d540d49301f453f72c868039f6e2303a96f4cb9806ef532dce158aa2d96897',
    'tea-teks-technology-grade-1-2022.txt': '71c88c52430adc3f20e767b71ada07dfff3fc66d8bbd815bfdc215e4c560d7ab',   // pass QX, engineer YN: read from TEA's ch126a.pdf, December 29, 2026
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
//   - every row is its code's saved words in the row form, its framework's label its own (forty older rows that cut their standard short
//     stood on a list here until the fix round after pass ON's reads, which read each lesson and wrote TEA's words, so none may again);
//   - a code that writes its subsection writes the one TEA prints, 126.1(c)(3)(B) and never 126.1(b)(3)(B) (B2's finding 2);
//   - a plan is planned while a Texas row in it waits, and ready when none does.
// Planted, each caught: a waiting row taken out, a numbered part taken out, a waiting row said twice, the listening row of another subject's
// plan listed again, a planned plan marked ready, a ready one marked planned, a word changed, a TEKS row filed under the Common Core, and three rows moved to another subsection.
{
  const T = await import('../tools/teks-plans.mjs'); const saved = T.savedExpectations();
  const rowForm = (w) => { let t = w.trim(); for (let m; (m = t.match(/(;\s*and|;|,|\.)$/)); ) t = t.slice(0, -m[0].length).trimEnd(); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; };
  // The kindergarten to grade 12 plans; pre-K's have their own check above, and a college plan cites no TEKS.
  const texas = (plans) => plans.filter((p) => !PREK(p) && p.grade !== 'C');
  const problems = (plans) => { const { missing, twice, rows } = T.judgePlans(plans, saved); const bad = [];
    missing.forEach((e) => bad.push(`${e.code} (§${e.sec}) is in no plan's row`)); twice.forEach((e) => bad.push(`${e.code} (§${e.sec}) waits in one row and is listed in another`));
    for (const p of plans) for (const row of p.standards) { const key = T.teksKey(p.subject, row.code); const e = key && saved.get(key); const at = `${p.grade} ${p.subject} ${row.code}`;
      if (row.framework !== 'TEKS') { if (e) bad.push(`${at} files a TEKS code under ${row.framework}`); continue; }
      if (!key || T.NOT_HERE.test(key)) continue; if (!e) { bad.push(`${at} is no code of the saved TEKS`); continue; }
      if (row.text !== rowForm(e.words)) bad.push(`${at} reads "${row.text}" where TEA prints "${e.words}"`);
      const subsection = T.wrongSubsection(row.code, e); if (subsection) bad.push(`${at} is written in ${subsection}`); }
    for (const p of plans) { const texasRows = p.standards.filter((r) => r.framework === 'TEKS'); const waits = texasRows.some((r) => !r.moduleIds.length); if (texasRows.length && p.status !== (waits ? 'planned' : 'ready')) bad.push(`${p.grade} ${p.subject} is ${p.status} with ${waits ? 'a row' : 'no row'} waiting`); }
    // The waiting rows of the sections counted here; social studies' own are counted by their check (B2's finding 17).
    return { bad, rows, unlisted: plans.flatMap((p) => p.standards.filter((r) => { const key = r.framework === 'TEKS' && !r.moduleIds.length && T.teksKey(p.subject, r.code); return key && saved.has(key); })).length }; };
  const now = problems(texas(CURRICULUM));
  const cited = [...T.judgePlans(texas(CURRICULUM), saved).cited].filter((s) => [...saved.values()].some((e) => e.sec === s));
  const inSections = [...saved.values()].filter((e) => !e.part && cited.includes(e.sec)); const leftOut = inSections.filter((e) => e.process && !now.rows.has(e.key));
  ok(`every plan from kindergarten to grade 12 lists every expectation of the Texas sections it cites, in TEA's words, and is planned while one waits (pass ON; ${cited.length} sections, ${inSections.length} expectations, ${leftOut.length} of them process or practice standards left out, ${now.unlisted} of their rows waiting for a lesson)`,
    now.bad.length === 0 && cited.length >= 60 && inSections.length >= 2900, now.bad.slice(0, 6).join(' | '));
  if (now.bad.length) console.log(now.bad.slice(0, 40).join('\n'));
  // The plants: each changes one thing of the plans as they stand and must add a problem that was not there.
  const change = (grade, subject, how) => problems(texas(CURRICULUM).map((p) => (p.grade === grade && p.subject === subject && !p.courseId ? how({ ...p, standards: p.standards.map((r) => ({ ...r })) }) : p))).bad.filter((b) => !now.bad.includes(b));
  const drop = (code) => (p) => ({ ...p, standards: p.standards.filter((r) => r.code !== code) }); const put = (row) => (p) => ({ ...p, standards: [...p.standards, row] });
  const near = [change('1', 'Reading', drop('1.2C')), change('2', 'Reading', drop('2.2B.i')), change('9', 'Science', put({ framework: 'TEKS', code: 'Bio.5B', text: rowForm(saved.get('112.42|5|B|').words), moduleIds: [] })),
    change('K', 'Reading', put({ framework: 'TEKS', code: 'K.1A', text: rowForm(saved.get('110.2|1|A|').words), moduleIds: [] })), change('7', 'Science', (p) => ({ ...p, status: 'ready' })), change('K', 'Science', (p) => ({ ...p, status: 'planned' })),
    change('5', 'Science', (p) => { p.standards.find((r) => r.framework === 'TEKS' && !r.moduleIds.length).text += ' Too.'; return p; }), change('5', 'Science', (p) => { p.standards.find((r) => r.framework === 'TEKS' && !r.moduleIds.length).framework = 'CCSS'; return p; }),
    ...[['K', 'Technology', '126.1(c)(3)(B)', '126.1(b)(3)(B)'], ['9', 'Technology', '127.672(d)(6)(A)', '127.672(c)(6)(A)'], ['4', 'Art', '117.114(b)(1)(A)', '117.114(c)(1)(A)']].map(([g, sub, code, wrong]) => change(g, sub, (p) => { const r = p.standards.find((x) => x.code === code); if (r) r.code = wrong; return p; }))];
  ok('the whole-list check catches a waiting row taken out (1.2C), a numbered part taken out (2.2B.i), a waiting row said twice (Bio.5B), a standard the Speech plan holds listed again (K.1A), a planned plan marked ready, a ready one marked planned, a word changed, a TEKS row filed under the Common Core and a code written in the wrong subsection (126.1(b), 127.672(c), 117.114(c))',
    near.every((b) => b.length >= 1), near.map((b, i) => (b.length ? '' : `plant ${i + 1} passed`)).filter(Boolean).join(', '));
}
// Every lesson's sources line against its rows, in every plan (pass ON's reads, B2's finding 4; tools/teks-plans.mjs's lineProblems says
// how). In plain terms: the two checks that follow this one read only the plans whose files were saved first, so 180 codes in the other
// plans carried words Texas does not print, and a row could name a lesson whose line never says its code. This one reads every lesson
// of every Texas plan from kindergarten to grade 12: each row's code is cited in the lesson's line, each cited code of its sections has a
// row that names the lesson, the words after a code are TEA's, one code at a time, and a code taught in part says what the lesson teaches
// and what it leaves out. All were settled in the pass that found them, so none is let through. A code named with no words after it
// reads as taught whole; 22 lessons still name some that way (23 until pass PP quoted A day on the farm's two), and that list may only shrink. (Social studies' plans have a check of their own.)
// Planted, each caught: a lesson put on a row its line does not cite, a lesson taken off a row it cites, a standard reworded, one
// description for two codes, a part that hides what it leaves out, a wrong subsection in a line, and quarter-hours' line and row as they
// stood (cited whole, on no row); and a line that names another grade's code in passing, passed.
{
  const T = await import('../tools/teks-plans.mjs'); const saved = T.savedExpectations(); const plans = CURRICULUM.filter((p) => !PREK(p) && p.grade !== 'C');
  const lines = new Map(L.MODULES.map((m) => [m.id, (m.sources || []).join(' ')])); const read = (change = {}, over = plans) => T.lineProblems(over, (id) => change[id] || lines.get(id) || '', L.COURSES, saved);
  const BARE = ['research-paper', 'personal-essay', 'letter-to-an-editor', 'informational-piece', 'opinion-essay-5', 'argument-with-evidence', 'compare-and-contrast', 'narrative-with-dialogue', 'literary-analysis',
    'sourced-argument', 'reflective-essay', 'summary-and-response', 'explanatory-essay', 'argument-with-a-counterclaim', 'analysis-paragraph', 'narrative-with-a-turn', 'synthesis-essay', 'op-ed', 'literary-argument', 'animals-on-a-farm',
    'what-agriculture-is', 'animals-and-food'];
  const now = read(); const bareNow = [...new Set(now.bare)]; const unlisted = bareNow.filter((id) => !BARE.includes(id)); const worded = BARE.filter((id) => !bareNow.includes(id));
  ok(`every lesson's sources line and its rows agree in every Texas plan, and quote TEA's words (pass ON; ${now.lessons} lessons, ${now.quotes} quotes; ${now.bare.length} codes in ${bareNow.length} lessons named with no words, a list that may only shrink)`,
    now.problems.length === 0 && now.lessons >= 440 && now.quotes >= 909 && now.bare.length <= 31 && !unlisted.length && !worded.length, [...now.problems.map((x) => `${x.id} ${x.what}`), ...unlisted.map((id) => `${id} names a code with no words after it`), ...worded.map((id) => `${id} quotes every code now: take it off BARE`)].slice(0, 6).join(' | '));
  if (now.problems.length) console.log(now.problems.map((x) => `${x.id} ${x.what}`).join('\n'));
  const moved = (code, how) => plans.map((p) => (p.standards.some((r) => r.code === code) ? { ...p, standards: p.standards.map((r) => (r.framework === 'TEKS' && r.code === code ? { ...r, moduleIds: how(r.moduleIds) } : r)) } : p));
  const line = (id, from, to) => { const t = lines.get(id); if (!t.includes(from)) return { [id]: 'the plant no longer fits its line' }; return { [id]: t.replace(from, () => to) }; };
  const plant = [read({}, moved('117.114(b)(1)(A)', () => ['balance-and-pattern'])), read({}, moved('117.114(b)(1)(B)', (ids) => ids.filter((x) => x !== 'balance-and-pattern'))), read(line('order-of-operations', 'simplify numerical expressions that', 'simplify expressions that')),
    read(line('health-literacy-9', /115\.38\(c\)\(1\)\(A\) \(.*?\), 115\.38\(c\)\(1\)\(B\)/.exec(lines.get('health-literacy-9'))[0], '115.38(c)(1)(A) and (B)')), read(line('volume-of-cylinders', ', and leaves out ', ', but not ')),
    read(line('health-literacy-9', '115.38(c)(3)', '115.38(b)(3)')), read({ 'quarter-hours': 'Aligned with TEKS 2.9G (read and write time to the nearest one-minute increment using analog and digital clocks) and CCSS 2.MD.C.7.' }, moved('2.9G', (ids) => ids.filter((x) => x !== 'quarter-hours')))].map((x) => x.problems.length);
  const passing = T.citations(lines.get('sun-moon-patterns')).some((c) => c.code === '2.9A') && !now.problems.some((x) => x.id === 'sun-moon-patterns');
  ok('that check catches a lesson on a row it does not cite, a lesson off a row it cites, a reworded standard, one description for two codes, a part that hides what it leaves out, a wrong subsection and quarter-hours as it stood, and passes another grade\'s code named in passing', plant.every((n) => n >= 1 && n <= 4) && passing, JSON.stringify(plant));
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
  const lessons = new Map();
  for (const p of CURRICULUM) { const fs = fileOf(p); if (!fs) continue; for (const r of p.standards) for (const id of r.moduleIds) { const k = `${p.grade} ${p.subject} ${id}`; if (!lessons.has(k)) lessons.set(k, { fs, id, rows: new Set() }); if (r.framework === 'TEKS') lessons.get(k).rows.add(r.code); } }
  const off = []; const misquoted = []; let quotes = 0;
  // A reading lesson's social studies codes, K.7C among them, are read against the social studies plan below, never as reading's own (pass QU).
  for (const [k, { fs, id, rows }] of lessons) { const src = (L.MODULES.find((m) => m.id === id).sources || []).join(' ').replace(/(?<=Texas TEKS English Language Arts and Reading \(Adopted 2017\) [\s\S]*)Texas TEKS Social Studies \(Adopted 2026\)[\s\S]*?(?=, and Common Core|$)/, ''); const d = judge(src, fs[0], fs[1], rows); if (d.length) off.push(`${k}: ${d.join(', ')}`);
    for (const c of rows) { if (!new RegExp(`(?<![\\w.])${esc(c)}( in part)? \\(`).test(src)) continue; quotes += 1; const q = quotesOff(src, fs[0], [c]);
      if (q.length) misquoted.push(`${k}: ${q[0]}`); } }
  ok(`every lesson in a plan whose TEKS text is saved cites exactly its TEKS rows' codes of its own grade, and no code the TEKS lack (pass ON's fix round; ${lessons.size} lessons)`, off.length === 0 && lessons.size >= 230, off.slice(0, 6).join(' | '));
  if (off.length) console.log(off.join('\n'));
  ok(`every quote after a TEKS code in those lessons' sources is the code's saved words (pass ON's fix round; ${quotes} quotes)`, misquoted.length === 0 && quotes >= 150, misquoted.slice(0, 6).join(' | '));
  if (misquoted.length) console.log(misquoted.join('\n'));
  // Near misses, three lines as they stood on A1's tree, each caught, and the line as it reads now, passed.
  const near = [judge('Aligned with TEKS 7.9D.i (analyze characteristics and structural elements of informational text, including organizational patterns) and CCSS RI.7.5.', 'ELAR', '7.', new Set()),
    judge('Aligned with Texas TEKS Phys.5F (design, construct, and calculate) and NGSS HS-PS3-5.', 'HSS', 'Phys.', new Set(['Phys.6E'])),
    judge('Aligned with Texas TEKS 1.4 (use appropriate fluency) and 1.6I (monitor comprehension), and Common Core RF.1.1.a.', 'ELAR', '1.', new Set(['1.2B.i', '1.4', '1.6I']))];
  near.push(judge('Aligned with TEKS Technology Applications 126.17(b)(9)(A) (practice safe, ethical, and positive online behaviors) and CSTA K-12 CS Standards 2-IC-21.', 'TECH', '126.17(', new Set()));
  const now = judge((L.MODULES.find((m) => m.id === 'read-the-sentence').sources || []).join(' '), 'ELAR', '1.', new Set(['1.2B.i']));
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
// fair-examples sat in the CSTA 2-DA-09 row with a line that cites only 2-IC-21. Five rows stood on a list here
// until pass ON's second round of reads settled them (one named in its line, four lessons taken off), so none may again. Planted: states-of-matter's row as it stood, and fair-examples back in 2-DA-09,
// each caught; the rows as they stand, passed.
{
  const lineOf = new Map(L.MODULES.map((m) => [m.id, (m.sources || []).join(' ')]));
  // The lessons of one row whose lines leave its code out: "NGSS 2-PS1-1" is named as 2-PS1-1, "CSTA 2-IC-21" as 2-IC-21.
  const uncited = (p, row) => (/^(NGSS|CSTA) /.test(row.code) ? row.moduleIds.filter((id) => lineOf.has(id) && !new RegExp(`(?<![\\w-])${row.code.split(' ')[1].replace(/[.]/g, '\\.')}(?![\\w-])`).test(lineOf.get(id))).map((id) => `${p.grade} ${p.subject} ${row.code} ${id}`) : []);
  const found = CURRICULUM.flatMap((p) => p.standards.flatMap((row) => uncited(p, row)));
  const rows = CURRICULUM.flatMap((p) => p.standards.filter((r) => /^(NGSS|CSTA) /.test(r.code)));
  ok(`every lesson in an NGSS or CSTA row names that row's code in its sources (pass ON's second fix round; ${rows.length} rows)`, found.length === 0 && rows.length >= 100, found.slice(0, 6).join(' | '));
  const g3 = { grade: '3', subject: 'Science' }; const t6 = { grade: '6', subject: 'Technology' };
  const near = [uncited(g3, { code: 'NGSS 5-PS1-3', moduleIds: ['states-of-matter'] }), uncited(t6, { code: 'CSTA 2-DA-09', moduleIds: ['learning-from-examples', 'fair-examples'] })];
  const fine = [uncited(g3, { code: 'NGSS 2-PS1-1', moduleIds: ['states-of-matter'] }), uncited(t6, { code: 'CSTA 2-DA-09', moduleIds: ['learning-from-examples'] })];
  ok('the NGSS and CSTA row check catches states-of-matter\'s row as it stood (5-PS1-3) and fair-examples back in CSTA 2-DA-09, and passes the rows as they stand', near.every((d) => d.length === 1) && fine.every((d) => d.length === 0), JSON.stringify([near, fine]));
  // The other way round (pass ON's final read): every NGSS or CSTA code a lesson's line names has a row that names the lesson, else the
  // map and the transcript of a state other than Texas print no standard for a lesson whose foot says it is aligned with one. Seven
  // lines failed it when it was written; four lessons went onto the rows they teach and three codes came off their lines. The one line
  // left names a code no plan lists yet (MS-PS1-5), and the list may only shrink. Planted: protein-synthesis off its row as it stood.
  const NO_ROW_YET = ['chemical-reactions MS-PS1-5'];
  const CODE = /(?<![\w-])(?:(?:K|\d|MS|HS)-(?:PS|LS|ESS|ETS)\d-\d+|(?:1A|1B|2|3A|3B)-(?:CS|NI|DA|AP|IC)-\d+)(?![\w-])/g;
  const rowless = (rs) => { const on = new Set(rs.flatMap((r) => r.moduleIds.map((id) => `${id} ${r.code.split(' ')[1]}`)));
    return [...lineOf].flatMap(([id, line]) => [...new Set(line.match(CODE) || [])].map((c) => `${id} ${c}`)).filter((x) => !on.has(x)); };
  const lost = rowless(rows); const named = [...lineOf.values()].reduce((n, line) => n + new Set(line.match(CODE) || []).size, 0);
  const plant = rowless(rows.map((r) => (r.code === 'NGSS HS-LS1-1' ? { ...r, moduleIds: r.moduleIds.filter((id) => id !== 'protein-synthesis') } : r)));
  ok(`every NGSS or CSTA code a lesson's line names has a row that names the lesson, but the one on the list (pass ON's final read; ${named} codes named; protein-synthesis off its row as it stood, planted, caught)`,
    lost.join() === NO_ROW_YET.join() && named >= 100 && plant.includes('protein-synthesis HS-LS1-1'), JSON.stringify({ lost, named }));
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
// Social studies on the newest edition, whole (pass ON; Mikey's choice "All at once, this pass": "Every subject, social studies on 2026,
// high school too."; RULES-AUDIT, a standard is labeled by its newest adopted edition). In plain terms: every expectation Texas adopted
// in 2026 for social studies, kindergarten to grade 12, and the 2022 economics course, is one row of the plan of the grade whose standard
// it is, in the agency's own words as docs/standards/ keeps them, with a lesson or with none; and a lesson's own sources line cites
// exactly the rows that name it, whole or in part, in whichever grade's plan they are. A row's words are the saved words with three
// changes and no other: the strand letters the agency prints after an expectation, "(H, G/Civ, Geo/C, S)", are left off, the first letter
// is a capital, and the ending ("; and", ";", ",", ".") is one period. A numbered part (7.3A.i) stands inside its lettered row. Each
// check returns what is wrong, so the plants below run the same code on past mistakes and near misses.
{
  const FILES = ['tea-teks-social-studies-k-8-2026.txt', 'tea-teks-social-studies-high-school-2026.txt', 'tea-teks-economics-2022.txt'];
  // The plan each section's expectations belong to.
  const PLAN_OF = { 113.1: 'K History', 113.2: '1 History', 113.3: '2 History', 113.4: '3 History', 113.5: '4 History', 113.6: '5 History', 113.21: '6 History', 113.22: '7 History', 113.23: '8 History',
    113.24: '11 History', 113.25: '12 History', 113.26: '9 Economics', 113.27: '10 History', 113.28: '9 History', 113.31: '12 History', 113.32: '9 Psychology' };
  const TAGS = / ?\((?:(?:H|G|Civ|G\/Civ|Geo|Geo\/C|GEO\/C|E|S|C)(?:, ?|(?=\))))+\)/g;
  const bare = (w) => { let t = w.replace(TAGS, '').trim(); for (let m; (m = t.match(/(;\s*and|;|,|\.)$/));) t = t.slice(0, -m[0].length).trimEnd(); return t; };
  const asRow = (w) => { const t = bare(w); return `${t.charAt(0).toUpperCase()}${t.slice(1)}.`; };
  // Every saved expectation: each line of a code, a tab and words, but a numbered part (7.3A.i). A strand with one expectation has no
  // letter (1.12), and the lines that open with "## " are the sections' and strands' headings.
  const WANT = new Map(); const unplaced = [];
  for (const f of FILES) { let sec = null; for (const line of readFileSync(new URL(`../docs/standards/${f}`, import.meta.url), 'utf8').split('\n')) { const h = line.match(/^## § (\d+\.\d+) /); if (h) { sec = h[1]; if (!PLAN_OF[sec]) unplaced.push(sec); }
    if (line.startsWith('#') || !line.includes('\t')) continue; const code = line.slice(0, line.indexOf('\t')); if (!/\.[ivx]+$/.test(code)) WANT.set(`${PLAN_OF[sec]}|${code}`, line.slice(line.indexOf('\t') + 1)); } }
  const SOCIAL = new Set(Object.values(PLAN_OF)); const nameOf = (p) => `${p.grade} ${p.subject}`; const OURS = CURRICULUM.filter((p) => SOCIAL.has(nameOf(p)));
  const codesOnly = new Map([...WANT].map(([k, w]) => [k.slice(k.indexOf('|') + 1), w]));
  // Check one: each saved expectation is in exactly one row of its plan, no other Texas row is there, and a Texas code never hides under
  // another framework's label.
  const placing = (plans) => { const seen = new Map(); const bad = [];
    for (const p of plans) for (const r of p.standards) { if (r.framework !== 'TEKS') { if (codesOnly.has(r.code)) bad.push(`${nameOf(p)} ${r.code} is labeled ${r.framework}`); continue; } const k = `${nameOf(p)}|${r.code}`; seen.set(k, (seen.get(k) || 0) + 1); }
    for (const k of WANT.keys()) if (seen.get(k) !== 1) bad.push(`${k} is in ${seen.get(k) || 0} rows`);
    for (const k of seen.keys()) if (!WANT.has(k)) bad.push(`${k} is no saved expectation of this plan`);
    return bad; };
  // Check two: each row's words are the saved words.
  const wording = (plans) => plans.flatMap((p) => p.standards.filter((r) => r.framework === 'TEKS' && WANT.has(`${nameOf(p)}|${r.code}`) && r.text !== asRow(WANT.get(`${nameOf(p)}|${r.code}`))).map((r) => `${nameOf(p)} ${r.code}`));
  // Check three: a lesson's sources line cites exactly the codes of the rows that name it, each followed by its words: whole, "K.10C (words)",
  // or in part, "K.13A in part (words; this lesson teaches ..., and leaves out ...)". Grade 1's Goods and services also cites grade 1 math,
  // whose codes have the same shape, so that clause is set aside; another subject's rows are held by the checks above. A quote that ends in
  // an abbreviation (Martin Luther King, Jr.) keeps its period.
  const CODE = /(?<![\w.(])(?:(?:K|[1-8])\.\d{1,2}[A-Z]?|(?:US|WH|WG|GOVT|ECON)\.\d{1,2}[A-Z]?|113\.\d{1,2}\([bcd]\)\(\d{1,2}\)\([A-Z]\))(?![\w(]|\.\w)/g;
  const citing = (id, line, plans) => { const bad = []; const cited = []; const text = line.replace(/, with grade \d math [\s\S]*?(?=, and NCSS)/, '').replace(/Texas TEKS English Language Arts and Reading \(Adopted 2017\)[\s\S]*?(?=Texas TEKS Social Studies \(Adopted 2026\))/, '');   // a reading lesson's own codes, K.7C among them, are read against the reading plan (pass QU)
    const quotes = (c) => { const w = bare(codesOnly.get(c)); return [w, `${w}.`]; };
    let from = 0; for (;;) { CODE.lastIndex = from; const m = CODE.exec(text); if (!m) break; const c = m[0]; const at = m.index + c.length; from = at; if (!codesOnly.has(c)) { bad.push(`${id}: ${c} is no saved code`); continue; } cited.push(c);
      const rest = text.slice(at); const whole = quotes(c).find((q) => rest.startsWith(` (${q})`)); const part = quotes(c).find((q) => rest.startsWith(` in part (${q}; this lesson teaches `));
      if (whole) from = at + whole.length + 3; else if (part) { const tail = rest.slice(part.length); const close = tail.search(/\)(?:, | and |\.|$)/); const said = tail.slice(0, close); if (!/, and leaves out \S/.test(said)) bad.push(`${id}: ${c} in part does not say what it leaves out`); from = at + part.length + close; } else bad.push(`${id}: ${c} is not followed by its words`); }
    const rows = plans.flatMap((p) => p.standards.filter((r) => r.framework === 'TEKS' && r.moduleIds.includes(id)).map((r) => r.code)); const a = [...new Set(cited)].sort().join(); const b = rows.sort().join();
    if (a !== b) bad.push(`${id}: its line cites ${a || 'none'}, its rows are ${b || 'none'}`);
    if (/Social Studies \(Adopted (?!2026\))|Economics \(Adopted (?!2022\))/.test(line)) bad.push(`${id}: its line names an older edition`);
    return bad; };
  const LESSONS = L.MODULES.filter((m) => OURS.some((p) => p.standards.some((r) => r.moduleIds.includes(m.id))) || /Social Studies \(Adopted 2026\)/.test((m.sources || []).join(' ')));
  const lineOf = (m) => m.sources.join(' ');
  const badPlace = placing(OURS); const badWords = wording(OURS); const badLines = LESSONS.flatMap((m) => citing(m.id, lineOf(m), OURS));
  for (const [n, l] of [['placed', badPlace], ['worded', badWords], ['cited', badLines]]) if (l.length) console.log(`  social studies, wrongly ${n}: ${l.length}:`, l.slice(0, 8).join(' | ').slice(0, 1800));
  const texas = OURS.flatMap((p) => p.standards.filter((r) => r.framework === 'TEKS')); const taught = texas.filter((r) => r.moduleIds.length).length;
  ok(`every social studies expectation Texas prints in its newest edition is in exactly one row of its grade's plan (pass ON; ${WANT.size} expectations in ${OURS.length} plans, ${taught} with a lesson)`, badPlace.length === 0 && unplaced.length === 0 && OURS.length === 15 && WANT.size === 1422 && texas.length === WANT.size);
  ok(`every social studies row is its code's words as Texas prints them, but for the strand letters, the capital and the period (${texas.length} rows)`, badWords.length === 0);
  ok(`every social studies lesson's sources line cites exactly the rows that name it, each with its words, whole or in part (${LESSONS.length} lessons)`, badLines.length === 0 && LESSONS.length >= 93);
  // The plants: a row taken away, a row twice, the 2022 edition's grade 4 row, a row under the other framework; one word changed, and
  // the strand letters left on; a row that stops naming its lesson, a misquote, a part with nothing left out, and the 2022 edition's name.
  const swap = (name, fn) => OURS.map((p) => (nameOf(p) === name ? { ...p, standards: fn(p.standards) } : p)); const first = OURS.find((p) => nameOf(p) === '4 History').standards[0];
  const oldRow = { framework: 'TEKS', code: '4.25Z', text: 'An older row.', moduleIds: [] };
  const plantPlace = [placing(swap('4 History', (s) => s.slice(1))), placing(swap('4 History', (s) => [first, ...s])), placing(swap('4 History', (s) => [oldRow, ...s])), placing(swap('4 History', (s) => [{ ...first, framework: 'CCSS' }, ...s]))];
  const tagged = WANT.get('4 History|4.6C'); const plantWords = [wording(swap('4 History', (s) => s.map((r) => (r === first ? { ...r, text: r.text.replace(' ', ' the ') } : r)))), wording(swap('4 History', (s) => s.map((r) => (r.code === '4.6C' ? { ...r, text: tagged.charAt(0).toUpperCase() + tagged.slice(1) } : r))))];
  const flag = LESSONS.find((m) => m.id === 'our-flag-and-holidays'); const fl = lineOf(flag); const partLesson = LESSONS.find((m) => / in part \(/.test(lineOf(m))); const pl = lineOf(partLesson);
  const without = OURS.map((p) => ({ ...p, standards: p.standards.map((r) => (r.moduleIds.includes(flag.id) ? { ...r, moduleIds: r.moduleIds.filter((x) => x !== flag.id) } : r)) }));
  const plantLines = [citing(flag.id, fl, without), citing(flag.id, fl.replace(/\((\w+) /, '($1 the '), OURS), citing(partLesson.id, pl.replace(/, and leaves out /g, ', but not '), OURS), citing(flag.id, fl.replace('Adopted 2026', 'Adopted 2022'), OURS)];
  ok('the social studies checks catch what they are for, planted: a row gone, a row twice, a row of an older edition, a Texas row under the other framework; a word changed, the strand letters left on; a lesson off its row, a misquote, a part that hides what it leaves out, and the older edition\'s name',
    [...plantPlace, ...plantWords, ...plantLines].every((b) => b.length >= 1) && plantPlace[0].length === 1 && plantWords.every((b) => b.length === 1));
}
// Every plan names the newest edition its framework has (pass ON; owed since pass OH by RULES-AUDIT's row on a standard labeled by its
// newest adopted edition: "always pick the newest standard guidelines, even if those are set to occur in the future"). In plain terms:
// one table holds each Texas section the plans may cite, with the year of its newest edition, and one line for each national framework
// that has had more than one. A plan's source line fails when it names a section that is not in the table (an old number, or a new one
// nobody has added), a year the table does not give it, a subject with the wrong year, no edition at all, or a national framework's
// older edition. What an edition "replaced", or a course was "numbered until", is history and is not read. WAITING lists the plans that
// still cite an older edition, with the reason; it may only shrink, so a listed plan that is put right fails until it is taken off.
{
  const year = (y, chapter, secs) => secs.map((s) => [`${chapter}.${s}`, y]);
  // (§110.58, Communication Applications, prints no edition in its title: 2011 is the year TEA last amended it, never an "Adopted 2011".)
  const NEWEST = new Map([...year(2017, 110, [2, 3, 4, 5, 6, 7, 22, 23, 24, 36, 37, 38, 39]), ...year(2011, 110, [58]), ...year(2012, 111, [2, 3, 4, 5, 6, 7, 26, 27, 28, 39, 40, 41, 42]),
    ...year(2021, 112, [2, 3, 4, 5, 6, 7, 26, 27, 28, 49]), ...year(2020, 112, [42, 43, 45]), ...year(2026, 113, [1, 2, 3, 4, 5, 6, 21, 22, 23, 24, 25, 26, 27, 28, 32]), ...year(2022, 113, [31]),
    ...year(2020, 115, [12, 13, 14, 15, 16, 26, 38]), ...year(2020, 116, [13, 14]), ...year(2013, 117, [102, 103, 105, 106, 108, 109, 111, 112, 114, 115, 202, 208, 302, 314]), ...year(2022, 126, [1, 2, 3, 8, 10, 17, 18]), ...year(2024, 127, [30]), ...year(2015, 127, [241]), ...year(2022, 127, [672])]);
  // The sections the plans cited before, and what stands in their place, so the failure says where to look.
  const MOVED = { 113.11: 113.1, 113.12: 113.2, 113.13: 113.3, 113.14: 113.4, 113.15: 113.5, 113.16: 113.6, 113.18: 113.21, 113.19: 113.22, '113.20': 113.23, 113.41: 113.24, 113.42: 113.27, 113.43: 113.28, 113.44: 113.25, 113.45: 113.32, 113.49: 113.26, 127.788: 127.672 };
  const SUBJECT_YEAR = { Math: '2012', Reading: '2017', Writing: '2017', Science: '2021' };
  const NATIONAL = [[/Voluntary National Content Standards in Economics|National Content Standards in K-12 Economics/, /third edition/, 'the economics standards\' third edition (2025)'],
    [/National Health Education Standards/, /third edition/, 'the health education standards\' third edition (2024)'],
    [/CSTA P?K-12 Computer Science Standards/, /\b2026\b/, 'the computer science standards of 2026'],
    [/Texas College and Career Readiness Standards, (?:Mathematics|English Language Arts)/, /\(2018\)/, 'the readiness standards for English and math as revised in 2018']];
  const editionFaults = (p) => { const src = String(p.source).replace(/,? ?which replaced [^)]*/g, '').replace(/; it replaced [^)]*/g, '').replace(/; numbered §[^,;)]*/g, ''); const bad = [];
    const secs = [...src.matchAll(/§+\s?(\d{3}\.\d+)/g)].map((m) => m[1]); const years = [...src.matchAll(/Adopted (\d{4})/g)].map((m) => m[1]);
    for (const s of secs) if (!NEWEST.has(s)) bad.push(`§${s}${MOVED[s] ? ` is now §${MOVED[s]}` : ' is in no table'}`);
    const known = secs.filter((s) => NEWEST.has(s)).map((s) => String(NEWEST.get(s))); for (const y of years) if (known.length && !known.includes(y)) bad.push(`Adopted ${y} is not its sections' year`);
    // Each year is held to the sections named just before it, so a line that cites two editions cannot give one the other's (B2's finding 20).
    let named = []; for (const m of src.matchAll(/§+\s?(\d{3}\.\d+)|Adopted (\d{4})/g)) { if (m[1]) { named.push(m[1]); continue; } for (const s of named) if (NEWEST.has(s) && String(NEWEST.get(s)) !== m[2] && known.includes(m[2])) bad.push(`§${s} is not Adopted ${m[2]}`); named = []; }
    const texas = /Texas Essential Knowledge and Skills/.test(src); if (texas && !secs.length) { const y = (src.match(/^[^;]*?\((\d{4})\)/) || [])[1]; if (!y || y !== SUBJECT_YEAR[p.subject]) bad.push(`its Texas edition reads ${y || 'nothing'}`); }
    if (/Texas Prekindergarten Guidelines/.test(src) && !/2027/.test(src)) bad.push('the pre-K guidelines are not 2027\'s');
    for (const [names, newest, say] of NATIONAL) if (names.test(src) && !newest.test(src)) bad.push(`it does not name ${say}`);
    return bad; };
  const econ = 'EARMARKS A2'; const health = 'EARMARKS A4'; const cs = 'read when the course is reviewed (the 2026 standards came out July 14, 2026)'; const ccrs = 'read when the course is reviewed (revised July 26, 2018)';
  const WAITING = { '3 Economics': econ, '6 Economics': econ, '9 Economics': econ, '12 History': econ, 'C Economics': econ, '3 Business': econ, '6 Business': econ, '9 Business': econ, 'C Business': econ,
    '4 Health': health, '6 Health': health, '9 Health': health, 'K Technology': cs, '1 Technology': cs, '3 Technology': cs, '5 Technology': cs, '6 Technology': cs, '7 Technology': cs, '9 Technology': cs, 'C Technology': cs, 'C Math': ccrs, 'C Reading': ccrs };
  const nm = (p) => `${p.grade} ${p.subject}`; const faults = CURRICULUM.map((p) => [nm(p), editionFaults(p)]).filter(([, b]) => b.length);
  // A waiting plan is let off its national framework only: a Texas edition is never behind.
  const national = (b) => /^it does not name /.test(b);
  const off = faults.filter(([n, b]) => !WAITING[n] || b.some((x) => !national(x) && x !== '§127.788 is now §127.672')).map(([n, b]) => `${n}: ${b.join(', ')}`);
  const done = Object.keys(WAITING).filter((n) => !faults.some(([k]) => k === n));
  if (off.length || done.length) console.log('  editions:', [...off, ...done.map((n) => `${n} is on its newest edition now: take it off WAITING`)].slice(0, 8).join(' | '));
  console.log(`NOTE - plans whose national column still cites an older edition: ${Object.keys(WAITING).length} (${Object.keys(WAITING).join(', ')})`);
  ok(`every plan names the newest edition its framework has, but the ${Object.keys(WAITING).length} whose national column waits for its read, a list that may only shrink (pass ON; ${CURRICULUM.length} plans, ${NEWEST.size} Texas sections)`, off.length === 0 && done.length === 0 && CURRICULUM.length > 100);
  // The plants: four source lines as they stood before pass ON, a section nobody added, and three near misses that must pass.
  const old = [['4', 'History', 'Texas Essential Knowledge and Skills, Social Studies, Grade 4 (2018)'], ['K', 'History', 'Texas Essential Knowledge and Skills, Social Studies, Kindergarten (19 TAC §113.11, Adopted 2022)'], ['9', 'Economics', 'Texas Essential Knowledge and Skills, Personal Financial Literacy (§113.49, Adopted 2016)'], ['4', 'History', 'Texas Essential Knowledge and Skills, Social Studies, Grade 4 (19 TAC §113.5, Adopted 2022)'], ['1', 'Math', 'Texas Essential Knowledge and Skills, Grade 1 Mathematics (19 TAC §111.99, Adopted 2030)'], ['2', 'Science', 'Texas Essential Knowledge and Skills, Science, Grade 2'], ['PK3', 'Science', 'Texas Prekindergarten Guidelines (2022)'], ['6', 'Health', 'National Health Education Standards, second edition'], ['12', 'History', 'Texas Essential Knowledge and Skills, Government (§113.25, Adopted 2022) and Economics (§113.31, Adopted 2026)']];
  const fine = [['9', 'Technology', 'Texas Essential Knowledge and Skills, Fundamentals of Computer Science (§127.672, Adopted 2022; numbered §127.788 until August 1, 2025)'], ['K', 'Economics', 'National Content Standards in K-12 Economics, third edition (2025, which replaced the Voluntary National Content Standards in Economics, second edition, 2010)'], ['5', 'Math', 'Texas Essential Knowledge and Skills, Mathematics, Grade 5 (2012); Common Core State Standards, Mathematics Grade 5']];
  const judge = ([grade, subject, source]) => editionFaults({ grade, subject, source });
  ok('the editions check catches source lines as they stood (2018, §113.11, §113.49), an old year on a new section, a section in no table, no edition, the 2022 pre-K guidelines, an older national edition and two sections each with the year of the other, and passes what an edition replaced or a course was numbered', old.every((x) => judge(x).length >= 1) && fine.every((x) => judge(x).length === 0));
}
// What a page says about these codes (pass ON): the standards map names the course of a lesson from another grade, the Core and Electives
// switch reads a plan by its own grade's lessons, and the transcript, the student report and the story book say once that the social
// studies codes are ahead of the classroom (logic's taughtByWords and planIsElective, curriculum's newerEditionNote). Near misses: the
// words without the course, the switch as it read every lesson (it would move grade 9's money course to Core), and a page of math codes,
// of ECON codes alone, or of the other framework's, each with no note.
{
  const { newerEditionNote } = await import('../src/curriculum.mjs'); const { readFileSync: rd } = await import('node:fs');
  const plan = (g, s) => CURRICULUM.find((p) => p.grade === g && p.subject === s); const gradeOf = (id) => L.getCourse(L.getModule(id).courseId).grade;
  const away = CURRICULUM.flatMap((p) => p.standards.flatMap((r) => r.moduleIds.filter((id) => gradeOf(id) !== p.grade).map((id) => [p, r, id])));
  // A course is said by its grade and subject, or by its own title where another course of the grade would read the same (grade 12's two).
  const saidAs = (c) => (L.COURSES.filter((x) => L.courseInSentence(x) === L.courseInSentence(c)).length > 1 ? `${L.titleCase(c.title)}, ${L.gradeInSentence(c.grade)}` : L.courseInSentence(c)).replace(/\bKindergarten\b/, 'kindergarten');   // in a small letter, as the grades beside it are (pass ON)
  const unsaid = away.filter(([p, r, id]) => !L.taughtByWords(p, r).includes(`${L.titleCase(L.getModule(id).title)} (${saidAs(L.getCourse(L.getModule(id).courseId))})`));
  const row = (id, code = 'X.1') => ({ framework: 'TEKS', code, text: 'A row.', moduleIds: [id] }); const own = L.taughtByWords(plan('4', 'History'), row('first-texans'));
  const two = L.taughtByWords(plan('11', 'History'), row('bill-of-rights'));
  ok(`the standards map says whose course a lesson from another grade is in (${away.length} places), and says nothing of the kind for a grade's own`, unsaid.length === 0 && away.length >= 150 && own === 'Taught by: The First Texans' && L.taughtByWords(plan('8', 'History'), row('first-texans')) === 'Taught by: The First Texans (fourth grade history)' && / \(United States Government, twelfth grade\)$/.test(two) && L.taughtByWords(plan('8', 'History'), { moduleIds: [] }) === 'Not yet covered', JSON.stringify([unsaid.length, away.length, own, two]));
  const everyLesson = (e) => { const ids = [...new Set(e.standards.flatMap((s) => s.moduleIds))]; return ids.length > 0 && ids.every((id) => L.getCourse(L.getModule(id).courseId).elective); };
  const moved = CURRICULUM.filter((e) => everyLesson(e) !== L.planIsElective(e)).map((e) => `${e.grade} ${e.subject}`);
  ok('the map keeps grade 9\'s money course among the electives, though a grade 12 lesson teaches some of its rows, and moves no other plan', L.planIsElective(plan('9', 'Economics')) && moved.join() === '9 Economics' && !L.planIsElective(plan('12', 'History')) && !L.planIsElective({ grade: '4', subject: 'History', standards: [{ moduleIds: [] }] }));
  // Two cases the plans do not hold today, made by hand (B2's finding 19): a plan none of whose lessons is its own is judged by every
  // lesson it names, and one elective among several courses does not make a plan elective.
  const oneOf = (elective, grade) => L.COURSES.find((c) => !!c.elective === elective && c.grade !== grade && c.modules.length).modules[0].id; const made = (ids) => ({ grade: '4', subject: 'No such subject', standards: [{ moduleIds: ids }] });
  ok('a plan with no lesson of its own is judged by every lesson it names, and one elective course among several leaves a plan core', L.planIsElective(made([oneOf(true, '4')])) === true && L.planIsElective(made([oneOf(true, '4'), oneOf(false, '4')])) === false);
  const idsOf = (c) => L.getCourse(c).modules.map((m) => m.id); const econOnly = L.MODULES.find((m) => { const cs = CURRICULUM.filter((p) => /Adopted 2026/.test(p.source)).flatMap((p) => p.standards.filter((r) => r.moduleIds.includes(m.id) && r.framework === 'TEKS').map((r) => r.code)); return cs.length && cs.every((c) => c.startsWith('ECON.')); });
  const n = newerEditionNote('TEKS', idsOf('civics-k')); const both = newerEditionNote('TEKS', idsOf('econ-9'));
  ok('the note on codes ahead of the classroom names the year adopted and when classrooms start, sets ECON codes aside, and is empty for math, for ECON alone and for the Common Core', n === 'The social studies codes here are from the standards Texas adopted in 2026. Texas classrooms start using them in the 2030-2031 school year.' && /, except those that begin with ECON, /.test(both) && /start using them grade by grade, from the 2030-2031 school year to the 2033-2034 school year\.$/.test(newerEditionNote('TEKS', idsOf('history-6')))
    && newerEditionNote('TEKS', L.COURSES.filter((c) => c.subject === 'Math').flatMap((c) => c.modules.map((m) => m.id))) === '' && !!econOnly && newerEditionNote('TEKS', [econOnly.id]) === '' && newerEditionNote('CCSS', L.MODULES.map((m) => m.id)) === '');
  // Lessons whose codes start in two school years: the first year comes before the last, whatever words stand between them (B2's 11).
  const span = [newerEditionNote('TEKS', idsOf('history-6')), newerEditionNote('TEKS', L.MODULES.map((m) => m.id))];
  ok('where the codes start in more than one school year, the note names the first and then the last', /2030-2031.*2033-2034/.test(span[0]) && /2028-2029.*2033-2034/.test(span[1]) && span.every((x) => (x.match(/\d{4}-\d{4}/g) || []).length === 2), span.join(' | '));
  const ui = rd(new URL('../src/ui.jsx', import.meta.url), 'utf8');
  ok('the map, the transcript, the report, the story book and, since pass QY, the printed guide print those words from the logic', /taughtByWords\(entry, st\)/.test(ui) && (ui.match(/data-edition-note=/g) || []).length === 4 && (ui.match(/newerEditionNote\(/g) || []).length === 4);
}
// Whole or in part, as the lesson's own sources line says it (pass ON; readers B1's MUST FIX 1 and B2's 24: the map said "Covered by" and
// the transcript "Satisfies" for a standard the line cites in part). Every plan row and lesson is read twice, by logic's citedAs and by a
// second reading written here, and the two agree; the four words the map can say are each found; and what the pages count and say is the
// logic's. Planted: a line with its "in part" taken out, "each in part" cut to "in part", a code no line names beside a part, a code of
// the same shape in another subject's words, and a mention of another lesson ("is taught in part in Two steps").
{
  const CUR = await import('../src/curriculum.mjs'); const { readFileSync: rd } = await import('node:fs'); const ui = rd(new URL('../src/ui.jsx', import.meta.url), 'utf8'); const logic = rd(new URL('../src/logic.mjs', import.meta.url), 'utf8');
  const lineOf = (id) => (L.getModule(id).sources || []).join(' ');
  // The second reading. From kindergarten up a claim in part reads "CODE in part (", or carries a note after the words that speaks of this
  // lesson. In pre-K the line is cut at its codes, its brackets taken out, and each piece says in part, each in part, or nothing.
  const bare = (t) => { let s = t; for (;;) { const u = s.replace(/\([^()]*\)/g, ''); if (u === s) return s; s = u; } };
  const prek = (line) => { const bits = bare(line).split(/([IVX]+\.[A-Z]\.\d+(?:\.[a-z])?|P-[A-Z]+ \d+)/); const said = []; for (let i = 1; i < bits.length; i += 2) said.push([bits[i], /, each in part,/.test(bits[i + 1]) ? 'each' : /, in part,/.test(bits[i + 1]) ? 'part' : /^[\s,]*(?:and)?\s*$/.test(bits[i + 1]) ? 'run' : 'whole']);
    const out = new Map(); said.forEach(([c, w], i) => { if (out.has(c)) return; let k = i; while (said[k] && said[k][1] === 'run') k += 1; const end = said[k] ? said[k][1] : 'whole'; out.set(c, w === 'each' || w === 'part' || (w === 'run' && end === 'each') ? 'part' : 'whole'); }); return out; };
  const second = (grade, row, line) => { if (/^PK/.test(grade)) return prek(line).get(row.code.replace(/^PK[34]\./, '').replace(/^ELOF\.(.+)\.(\d+)$/, '$1 $2')) || 'whole';
    const c = row.code.split(' ').pop().toLowerCase(); const l = line.toLowerCase(); if (l.includes(`${c} in part (`)) return 'part';
    const i = l.indexOf(`${c} (`); if (i < 0) return 'whole'; let d = 0; let j = i + c.length + 1; do { if (l[j] === '(') d += 1; if (l[j] === ')') d -= 1; j += 1; } while (d && j < l.length);
    return /; (?:.*\b)?(?:here|earmarked|this lesson|the lesson)\b/.test(l.slice(i, j)) ? 'part' : 'whole'; };
  const pairs = CURRICULUM.flatMap((p) => p.standards.flatMap((r) => r.moduleIds.map((id) => [p, r, id])));
  const differ = pairs.filter(([p, r, id]) => (L.citedAs(lineOf(id), r.code, r.text) === 'part' ? 'part' : 'whole') !== second(p.grade, r, lineOf(id))).map(([p, r, id]) => `${p.grade} ${r.code} ${id}`);
  const parts = pairs.filter(([, r, id]) => L.citedAs(lineOf(id), r.code, r.text) === 'part').length;
  if (differ.length) console.log('  in part, read two ways:', differ.slice(0, 12).join(' | '));
  ok(`a row's lesson teaches it whole or in part as its own sources line says, two readings agreeing (pass ON; ${pairs.length} rows and lessons, ${parts} in part)`, differ.length === 0 && pairs.length > 1900 && parts > 500);
  // The lines that speak of a part and never name the row's code, which count as whole. No Texas row may be one. A national row may, where
  // the lesson names its standard loosely or not at all, so long as every "in part" in the line stands right after another code and opens
  // that code's own words, which shows it is not this row's; a loose "in part" beside an unnamed code fails.
  const unread = pairs.filter(([, r, id]) => L.citedAs(lineOf(id), r.code, r.text) === 'unread'); const named = ([p, r, id]) => `${p.grade} ${r.code} ${id}`;
  const loose = (line) => /\bin part\b/.test(line.replace(/[\w.()-]*\d[\w.()-]* in part \(/g, ''));
  ok('no Texas row is left unread, and a national one only where every "in part" in its lesson\'s line is another code\'s', unread.every(([, r, id]) => r.framework !== 'TEKS' && !loose(lineOf(id))) && loose('Aligned with 5.9G (a) and economics, in part.') && !loose('Aligned with 115.26(b)(2)(F) in part (a) and 5.9G in part (b).'), unread.filter(([, r, id]) => r.framework === 'TEKS' || loose(lineOf(id))).map(named).slice(0, 6).join(' | '));
  // Every row's code is named in its lesson's line (c1's SHOULD 14). Some frameworks are named loosely and a person still reads them as
  // cited, so this reading knows their forms: "National Health Education Standards, Standards 1, 2 and 6" for NHES Standard 2, "CASEL
  // framework, Self-awareness", "NCSS Themes I and VII", an economics standard by its number, the APA's pillars by name. From kindergarten
  // to grade 12 every row is named; 34 were not when c1 and fixer FZ read them, and each was named in its line or taken off its row.
  // The college lines name their readiness outcomes by their document and not by code, and wait on EARMARKS L65, a count that may only shrink.
  const FAMILIES = [['NHES', /National Health Education Standards/i], ['CEE', /National Content Standards in (?:K-12 )?Economics|Council for Economic Education national standards/i], ['CASEL', /CASEL/i], ['APA NSHSPC', /APA National Standards/i], ['NCSS', /NCSS/i]];
  const literal = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const saysCode = (line, code) => { const last = code.slice(code.lastIndexOf(' ') + 1); const forms = [code.replace(/^PK[34]\./, '').replace(/^ELOF\.(.+)\.(\d+)$/, '$1 $2'), ...(last !== code && /\d/.test(last) && /[^\d]/.test(last) ? [last] : [])];
    if (forms.some((f) => new RegExp(`(?<![\\w.(-])${literal(f)}(?![\\w(]|[.-]\\w)`, 'i').test(line))) return true;
    const family = FAMILIES.find(([start]) => code.startsWith(`${start} `)); if (!family) return false; const at = line.search(family[1]); if (at < 0) return false;
    return new RegExp(`(?<![\\w.])${literal(code.slice(family[0].length + 1).replace(/^(?:Standard|Theme) /, ''))}(?!\\w|[.-]\\w)`, 'i').test(line.slice(at).replace(family[1], '')); };
  const unnamed = pairs.filter(([, r, id]) => !saysCode(lineOf(id), r.code)); const below = unnamed.filter(([p]) => p.grade !== 'C').map(named); const college = unnamed.length - below.length;
  console.log(`NOTE - college rows whose lesson's line names their outcomes by the document and not by code: ${college} (EARMARKS L65)`);
  const HEALTH = 'Aligned with TEKS 115.26(b)(18)(D) and the National Health Education Standards, Standards 1, 2 and 6.';
  ok(`from pre-K to grade 12 every row's lesson names the row's code in its sources line, and college's ${college} that do not may only shrink (pass ON, c1's SHOULD 14)`, below.length === 0 && college <= 54, below.slice(0, 6).join(' | '));
  ok('that reading catches count-to-5\'s line as it stood (K.CC.A.3), reaction-types\' (HS-PS3-2), a health standard the line leaves out and a code inside a longer one, and passes the loose forms',
    !saysCode('Aligned with Texas TEKS K.2C (count) and Common Core K.CC.B.4 and K.CC.B.5.', 'K.CC.A.3') && !saysCode('Aligned with Texas TEKS Chem.9A (interpret) and NGSS HS-PS1-2.', 'NGSS HS-PS3-2') && !saysCode(HEALTH, 'NHES Standard 8') && !saysCode('Aligned with Common Core 1.NBT.B.2.b.', '1.NBT.B.2')
    && ['NHES Standard 1', 'NHES Standard 2', 'NHES Standard 6'].every((c) => saysCode(HEALTH, c)) && saysCode('Aligned with the CASEL framework, self-awareness and self-management.', 'CASEL Self-management') && saysCode('Aligned with NCSS Themes I and VII.', 'NCSS Theme VII') && !saysCode('Aligned with NCSS Themes I and VII.', 'NCSS Theme II'));
  // The forms "in part" may take (c1's CONSIDER 21): citedAs knows three, "CODE in part (", ", in part," and ", each in part,", and reads
  // any other as whole, so a new form would be counted whole and nobody would see it. Five lines say another lesson teaches a thing in part.
  const oddParts = (line) => line.replace(/\b(?:is|are) taught in part in [A-Z]/g, '').replace(/[\w.()-]*\d[\w.()-]*(?: \([A-Z][^()]*\))? in part \(/g, '').replace(/Standard \d+ in part \(/g, '').replace(/, (?:each )?in part,/g, '').match(/\b(?:in part|partly|partially)\b.{0,20}/g) || [];
  const odd = L.MODULES.flatMap((m) => oddParts(lineOf(m.id)).map((t) => `${m.id}: ${t}`));
  ok('every "in part" in a sources line is a form the reading knows, or says another lesson teaches it; and a new form is caught (at the end of a line, "in part since", "both in part", "partly")', odd.length === 0
    && ['V.A.5 (counts), in part.', 'V.A.5 (counts), in part since the lesson stops at five.', 'V.A.5 (counts) and V.A.6 (sorts), both in part, since', 'V.A.5 (counts), partly.', 'Aligned, in part with 4.9D.iii (themes).'].every((t) => oddParts(t).length === 1)
    && ['V.A.5 (counts), in part, since', '5.9G in part (a)', 'V.A.5 and V.A.6, each in part, since', 'the rest is taught in part in Two steps.'].every((t) => oddParts(t).length === 0), odd.slice(0, 6).join(' | '));
  // "A and B, in part," speaks for B alone, so A is whole by that rule and no word of the line says so (c1's SHOULD 12; the lead fixed
  // one-more-one-fewer, whose line meant both). Each such code was read by a person and stands here by name; a new one, or one that goes,
  // stops this check until somebody reads which the line means. Planted: that lesson's "each in part" cut back to "in part".
  const B_ALONE = ['PK3.V.D.1 red-and-blue', 'PK3.V.D.1 yellow-and-green', 'PK3.IX.B.1 three-dots', 'PK3.IX.B.2 three-dots', 'PK4.IX.B.2 connect-the-dots', 'PK4.IX.B.2 first-strokes', 'PK4.IX.B.2 draw-the-shapes'];
  const bAlone = (change = {}) => [...new Set(pairs.filter(([p, r, id]) => { const l = change[id] || lineOf(id); return /^PK/.test(p.grade) && /, in part,/.test(l) && L.citedAs(l, r.code, r.text) === 'whole' && L.citedAs(l.replaceAll(', in part,', ', each in part,'), r.code, r.text) === 'part'; }).map(([, r, id]) => `${r.code} ${id}`))].sort();
  const cut = bAlone({ 'one-more-one-fewer': lineOf('one-more-one-fewer').replace('each in part', 'in part') });
  ok(`the ${B_ALONE.length} pre-K codes that are whole only because "A and B, in part" speaks for B are the ones a person has read, and one-more-one-fewer's line as it stood is caught`, bAlone().join() === [...B_ALONE].sort().join() && cut.filter((k) => !B_ALONE.includes(k)).join() === 'PK3.V.A.9 one-more-one-fewer', `${bAlone().join('; ')} | ${cut.join('; ')}`);
  const one = pairs.find(([p, r, id]) => p.grade === '5' && L.citedAs(lineOf(id), r.code, r.text) === 'part' && lineOf(id).includes(`${r.code} in part (`));
  const taken = lineOf(one[2]).replace(`${one[1].code} in part (`, `${one[1].code} (`).replace(/; this lesson[^)]*/g, ''); const count = lineOf('one-and-two');
  const math = 'Aligned with 1.9A in part (describe and measure the flag; this lesson teaches the flag, and leaves out measuring), with grade 1 math 1.9A (define money earned as income).';
  ok('the reading catches its plants: "in part" taken out of a line, "each in part" cut to "in part", a code the line never names, another subject\'s code of the same shape, and another lesson\'s part',
    L.citedAs(taken, one[1].code, one[1].text) === 'whole' && L.citedAs(count, 'PK3.V.A.3') === 'part' && L.citedAs(count.replace('each in part', 'in part'), 'PK3.V.A.3') === 'whole' && L.citedAs(count.replace('each in part', 'in part'), 'PK3.V.A.5') === 'part'
    && L.citedAs(math, '9.Z9') === 'unread' && L.citedAs(math, '1.9A', 'Describe and measure the flag.') === 'part' && L.citedAs(math, '1.9A', 'Define money earned as income.') === 'whole' && L.citedAs('Aligned with V.D.1 (sorts), and the rest is taught in part in Two steps.', 'PK3.V.D.1') === 'whole'
    && L.citedAs('Aligned with 1.2B.ii (decoding; the digraphs are taught here, and blends are earmarked).', '1.2B.ii') === 'part' && L.citedAs('Aligned with 8.10C in part (a; this lesson teaches b).', '8.10') !== 'part');
  // The words and the counts, on rows made from two lessons: one that cites 5.9G whole and one that cites its row in part.
  const p5 = CURRICULUM.find((p) => p.grade === '5' && p.subject === 'History'); const partId = one[2]; const inPart = { ...one[1], moduleIds: [partId] }; const wholeRow = { framework: 'TEKS', code: 'Q.1', text: 'Nothing.', moduleIds: [pairs.find(([, , id]) => !/in part/.test(lineOf(id)))[2]] }; const both = { ...inPart, moduleIds: [partId, wholeRow.moduleIds[0]] };
  ok('the map says Taught in part by, Taught by, both where the lessons differ, and Not yet covered, and counts a row in part only where every lesson is',
    /^Taught in part by: /.test(L.taughtByWords(p5, inPart)) && /^Taught by: [^.]*$/.test(L.taughtByWords(p5, wholeRow)) && /^Taught by: .+\. In part by: /.test(L.taughtByWords(p5, both)) && L.taughtInPart(inPart) && !L.taughtInPart(both)
    && JSON.stringify(L.taughtCount([inPart, wholeRow, both, { moduleIds: [] }])) === '{"total":4,"taught":3,"part":1}' && L.taughtCountWords({ total: 162, taught: 68, part: 30 }) === '68 of 162 standards have a lesson, 30 of them in part' && L.taughtCountWords({ total: 39, taught: 39, part: 0 }) === '39 of 39 standards have a lesson'
    && L.taughtCountWords({ total: 74, taught: 5, part: 5 }) === '5 of 74 standards have a lesson, all in part' && L.taughtCountWords({ total: 29, taught: 1, part: 1 }) === '1 of 29 standards has a lesson, in part' && L.taughtCountWords({ total: 1, taught: 1, part: 0 }) === '1 of 1 standard has a lesson');
  // A list that does not hold every standard of its grade says so and never "of" (pass ON's round two, C4's S1): for a state other than
  // Texas grade 8 Math read "7 of 7 have a lesson", as if finished, because only the standards a lesson was written for are listed there.
  // Such a list holds almost no standard without a lesson, which is how one is told from a list that is whole: read from the plans
  // themselves, so the day the Common Core side is listed whole this fails, and planIsShort is mended.
  const shortSide = (fw, young) => { const plans = CURRICULUM.filter((p) => /^PK/.test(p.grade) === young && p.standards.some((r) => r.framework === fw)); const c = L.addCounts(plans.map((p) => L.planForMap(p, fw).count)); return { n: plans.length, said: plans.filter((p) => L.planIsShort(p, fw)).length, waits: c.total - c.taught, short: c.short, words: L.taughtCountWords(c) }; };
  // A whole list is told by its not being said short and by its "of" words, never by how many of its standards still wait (pass OO, the fix
  // round: the clause asked for more than 20 waiting and then more than 10, and Head Start's pre-K list fell from 25 to 19 in one wave).
  // The few that do wait are read by name: kindergarten's three rows entered whole in pass QQ (EARMARKS E19, E25 and E26) have had lessons since pass QX (engineer YH), so none of them waits, and two older ones do; pass QV listed grade 1's two missing
  // rows and took a lesson off a third it never taught (word problems of three numbers), which Three numbers to add has taught since the same pass (engineer E7).
  // Since pass QX (joiner JQ) grade 1's Physical Education plan, planned and not built, holds SHAPE America's four standards, which only a gym can teach.
  // Grade 2's national side is listed whole before its lessons are written (pass RA, engineer SV), so its waiting rows are counted by plan and not named one by one; the counts fall as lessons come.
  const g2Waits = Object.fromEntries(CURRICULUM.filter((p) => p.grade === '2' && p.subject !== 'History').map((p) => { const rows = p.standards.filter((r) => r.framework === 'CCSS'); return [p.subject, [rows.length, rows.filter((r) => !r.moduleIds.length).length]]; }));
  ok('grade 2\'s national standards are listed whole: 26 in math, 45 in reading, 18 in writing, NGSS\'s 14 and Magnets\' one, and every one of health, movement, technology, art and music', JSON.stringify(Object.fromEntries(Object.entries(g2Waits).map(([k, [n]]) => [k, n]).sort())) === JSON.stringify({ Art: 15, Health: 33, Math: 26, Music: 20, 'Physical Education': 4, Reading: 45, Science: 15, Technology: 16, Writing: 18 }), JSON.stringify(g2Waits));
  const CCSS_WAITS = ['1 SHAPE PE 1', '1 SHAPE PE 2', '1 SHAPE PE 3', '1 SHAPE PE 4', '11 HS-PS3-3', '4 3.5.2']; const waitsOf = (test) => CURRICULUM.filter(test).flatMap((p) => p.standards.filter((r) => r.framework === 'CCSS' && !r.moduleIds.length).map((r) => `${p.grade} ${r.code.replace(/^(?:NGSS|NHES) /, '')}`)).sort(); const waiting = waitsOf((p) => !/^(?:PK|2$)/.test(p.grade));
  const ccss = shortSide('CCSS', false); const others = [shortSide('TEKS', false), shortSide('TEKS', true), shortSide('CCSS', true)];
  ok('a map that lists only the standards its lessons teach says how many have a lesson, never "of" a whole, and every list that is whole keeps its "of"', ccss.n > 20 && ccss.said === ccss.n && ccss.waits === waiting.length + waitsOf((p) => p.grade === '2').length && JSON.stringify(waiting) === JSON.stringify(CCSS_WAITS) && ccss.short && /^\d+ standards have a lesson/.test(ccss.words) && others.every((x) => x.n > 0 && x.said === 0 && !x.short && /^\d+ of \d+ standards have a lesson/.test(x.words))
    && L.taughtCountWords({ total: 7, taught: 7, part: 0, short: true }) === '7 standards have a lesson' && L.taughtCountWords({ total: 1, taught: 1, part: 0, short: true }) === '1 standard has a lesson' && (ui.match(/SHORT_LIST_WORDS/g) || []).length === 1, JSON.stringify({ ccss, others, waiting }));
  // A kindergarten lesson named under another grade's row wears a small letter, as the grades beside it do ("(fourth grade history)").
  const spoken = CURRICULUM.flatMap((p) => p.standards.map((r) => L.taughtByWords(p, r))); ok('a lesson from kindergarten is said in a small letter beside its course, as the other grades are', spoken.some((x) => /\(kindergarten [a-z]/.test(x)) && !spoken.some((x) => /\(Kindergarten\b/.test(x)), spoken.find((x) => /\(Kindergarten\b/.test(x)));
  // Code order, as a person looks a code up; every plan as the map draws it is in it, holds the same rows, and its filter shows each row once.
  const order = ['8.2A', '8.2D', '8.10C']; const roman = ['K.2A', 'K.2A.iv', 'K.2A.ix', 'K.2B.i']; const mixed = ['Art 3.1', 'K.1A', '113.1(b)(8)(A)', '113.1(b)(10)(A)']; const themes = ['NCSS Theme V', 'NCSS Theme IX', 'NCSS Theme X'];
  const sorts = [order, roman, mixed, themes].every((l) => [...l].reverse().sort(L.byCode).join() === l.join());
  const badPlans = CURRICULUM.flatMap((p) => ['TEKS', 'CCSS'].filter((fw) => { const { rows, count } = L.planForMap(p, fw); const own = p.standards.filter((r) => r.framework === fw);
    return rows.length !== own.length || own.some((r) => !rows.includes(r)) || rows.some((r, i) => i && L.byCode(rows[i - 1].code, r.code) > 0) || count.taught + rows.filter((r) => L.mapShows('waiting', r)).length !== count.total || rows.some((r) => !L.mapShows('all', r) || L.mapShows('taught', r) === L.mapShows('waiting', r)); }).map((fw) => `${p.grade} ${p.subject} ${fw}`));
  ok('every plan on the map lists its codes in order, 8.2D before 8.10C and iv before ix, and All, Taught and Not yet covered show each row where it belongs', sorts && badPlans.length === 0 && L.MAP_SHOWS.map((x) => x[1]).join() === 'All,Taught,Not yet covered', badPlans.slice(0, 5).join(' | '));
  // The codes a transcript prints: each once, in order, in part only as these lessons teach it; and no report number, recommendation or
  // mastery changes when a line says in part.
  const taughtBy = L.standardsTaught(CURRICULUM, 'TEKS', L.getCourse('history-5').modules.map((m) => m.id)); const codes = taughtBy.map((x) => x.code);
  const ev = L.getCourse('history-5').modules.flatMap((m) => ['2026-10-01', '2026-10-09', '2026-11-20'].map((d) => L.makeAttemptEvent({ moduleId: m.id, seed: 1 }, Array.from({ length: L.moduleRules(m.id).questions || 5 }, () => ({ correct: true, ms: 3000 })), null, `${d}T10:00:00.000Z`, `${d}T10:00:00.000Z`)));
  // The logic is loaded twice more, each time new, and in the second every lesson's line is changed before anything reads one: lessonsOfRow
  // keeps a row's reading the first time it is asked, so a line changed later would be read as it was (c1's SHOULD 11).
  const steady = (r) => JSON.stringify(r, (k, v) => (k === 'generatedAt' ? undefined : v)); const reads = (M) => [steady(M.buildReport('S', ev)), steady(M.buildTranscript('S', ev)), JSON.stringify(M.deriveProgress(ev))].join();
  const M1 = await import('../src/logic.mjs?lines=as-they-stand'); const M2 = await import('../src/logic.mjs?lines=none-in-part'); for (const m of M2.MODULES) m.sources = ['Aligned with nothing.'];
  const seesLines = (M) => M.taughtInPart(inPart); const changed = seesLines(M1) && !seesLines(M2);
  // And no line of the logic outside the section names one of its readers, so a new reader, however it is written, stops this check.
  const READERS = /\b(?:citedAs|taughtInPart|lessonsOfRow|standardsTaught|taughtCount|taughtByWords|planForMap|CITED_KEPT|PLAN_KEPT|LESSON_ROWS_KEPT|guideLesson|guideForStudent|guideForCourse|guideAsks|lastTurn|IN_PERSON|IN_PERSON_ENDS)\b/;
  const strayReaders = (text) => { const a = text.indexOf('// ---------- Whole or in part:'); const b = text.indexOf('export function wholeEquations'); return a < 0 || b < a ? ['no section'] : `${text.slice(0, a)}\n${text.slice(b)}`.split('\n').filter((l) => READERS.test(l.replace(/\/\/.*$/, ''))); };
  const stray = strayReaders(logic); const beside = (code) => strayReaders(logic.replace('export function buildTranscript(', () => `${code}\nexport function buildTranscript(`)).length;
  ok('a transcript lists each code once, in order, some in part and some whole; and mastery, the report and the transcript\'s own record are the same whatever a sources line says',
    codes.length > 10 && new Set(codes).size === codes.length && codes.every((c, i) => !i || L.byCode(codes[i - 1], c) < 0) && taughtBy.some((x) => x.part) && taughtBy.some((x) => !x.part) && changed && reads(M1) === reads(M2) && stray.length === 0, stray.slice(0, 4).join(' | '));
  ok('that guard catches a reader outside the section written as a function on one line, as one whose return stands on a line of its own, and as a constant, and passes a comment that names one',
    beside('export function c1Reads(row) { return taughtInPart(row) ? 0 : 1; }') === 1 && beside('export function c1Reads(row) {\n  return JSON.stringify(taughtInPart(row));\n}') === 1 && beside('const c1Reads = taughtInPart;') === 1 && beside("// A row's list is standardsTaught's.") === 0);
  // A code two of a student's lessons teach, one whole and one in part, is whole on the transcript (c1's SHOULD 10): a made plan of one
  // row and two lessons. Planted: the function with its "both in part" turned into "either in part".
  const twoOn = [{ grade: '5', subject: 'History', standards: [both] }]; const readsPart = (how, ids) => how(twoOn, both.framework, ids).map((x) => x.part).join();
  const either = new Function(...['taughtInPart', 'inCodeOrder'], `const LESSON_ROWS_KEPT = new WeakMap(); return ${L.standardsTaught.toString().replace('was.part && part', 'was.part || part')}`)(L.taughtInPart, L.inCodeOrder);
  ok('a code one lesson teaches whole and another in part is whole for a student who finished both, whichever comes first, and the rule turned round is caught', both.moduleIds.length === 2 && readsPart(L.standardsTaught, both.moduleIds) === 'false' && readsPart(L.standardsTaught, [...both.moduleIds].reverse()) === 'false'
    && readsPart(L.standardsTaught, [partId]) === 'true' && readsPart(L.standardsTaught, [both.moduleIds[1]]) === 'false' && readsPart(either, both.moduleIds) === 'true');
  // Pass QY, the guide on paper: the empty box in "3 + [ ] = 7" broke in two at a line's end. Planted: the words as the plan has them.
  { const box = 'such as 2 + 4 = [ ]; 3 + [ ] = 7; and 5 = [ ] - 3.'; const split = (t) => /\[ \]|[+=] \[| =/.test(t); ok('the empty box in a standard\'s equation stays whole, and on its equation\'s line; the same words with plain spaces are caught', !split(L.wholeEquations(box)) && split(box) && L.wholeEquations(box).replace(/\u00A0/g, ' ') === box, L.wholeEquations(box)); }
  ok('a short equation in a standard holds to one line, and one longer than a narrow phone\'s line only around its equals sign', L.wholeEquations('in the form of y = kx.') === 'in the form of y\u00A0=\u00A0kx.' && L.wholeEquations('form y = mx + b, where b') === 'form y\u00A0=\u00A0mx\u00A0+\u00A0b, where b' && L.wholeEquations('circle (x - h + 100)² + (y - k + 200)² = r².').includes(' + (y') && L.wholeEquations('no equals here') === 'no equals here');
  // The pages ask the logic and say the old words nowhere, each says what in part means once, and a code never breaks across two lines.
  ok('the map, the transcript, the report and the story book ask the logic, say what in part means once each, and no longer say covered by or satisfies',
    !/Covered by:|Satisfies |Standards satisfied|satisfied<|Print this page for a coverage record/.test(ui) && (ui.match(/IN_PART_WORDS/g) || []).length === 4 && (ui.match(/data-in-part-note=/g) || []).length === 4 && (ui.match(/standardsTaught\(CURRICULUM/g) || []).length === 3
    && /function CodeWord[^\n]*whiteSpace: 'nowrap'/.test(ui) && !CUR.newerEditionNote('TEKS', L.MODULES.map((m) => m.id)).includes('between'));
}
// The printable guide (pass QY, EARMARKS L61): what a lesson leaves for a grown-up, on paper. In plain terms, these hold that every line it
// prints is the lesson's own or a person's, that nobody who only builds the app is named on it, that a child's guide is read from the log
// after its latest reset, ten lessons at most, and that printing it changes nothing. IN_PERSON's rows are written by a person, so
// the checks of it here run on whatever stands there, and on four made-up rows.
{ await (async () => {
  const early = L.MODULES.filter((m) => L.GUIDE_GRADES.includes(L.getCourse(m.courseId).grade)); const saidIn = (m) => m.lesson.script.map((l) => l.say); const lineOf = (m) => (m.sources || []).join(' ');
  const plans = CURRICULUM; const TX = { plans, fw: 'TEKS' }; const US = { plans, fw: 'CCSS' }; const made = (...say) => ({ lesson: { script: say.map((x) => ({ say: x })) } });
  // Every turn, word for word: found again in its lesson's lines, running to the end of a line, with nothing before it but an opening on
  // this list. A cut that took a pencil, a clock or a bowl of water with it would not be on the list.
  const OPENED = /^(?:(?:[A-Z][^?]*, and that is okay\. |Every person has their own look\. |Who listened [^?]*\? Duck did! [^.]*\. )?(?:Now you try|Your turn(?: now)?)(?:,? with (?:a|your) grown-up(?: near| right beside you| right there)?)?[.!] |Now you try, and |(?:Did|Who) [^?]*\? (?:[^!]*! )?)?$/;
  const cutOf = (m, words) => { const all = saidIn(m); for (let i = all.length - 1; i >= 0; i--) for (let k = i + 1; k <= all.length; k++) { const run = all.slice(i, k).join(' '); if (!run.endsWith(words.slice(1))) continue;
    const head = run.slice(0, run.length - words.length); if (run[head.length].toUpperCase() === words[0]) return head; } return null; };
  const turned = early.map((m) => [m, L.lastTurn(m)]).filter(([, t]) => t); const wrong = (list) => list.filter(([m, t]) => { const head = cutOf(m, t.words); return head === null || !OPENED.test(head); }).map(([m]) => m.id);
  const one = turned.find(([m]) => m.id === 'care-for-a-living-thing'); const plantWords = wrong([[one[0], { words: one[1].words.replace('dry or wet', 'wet or dry') }]]); const plantCut = wrong([[one[0], { words: 'If it is dry, give it water. Then wash your hands!' }]]);
  ok(`every turn the guide prints is its lesson's own, word for word, less only its opening (${turned.length} of ${early.length} lessons, never fewer than 517), and a changed word or a sentence left out is caught`, turned.length >= 517 && wrong(turned).length === 0 && plantWords.length === 1 && plantCut.length === 1, wrong(turned).slice(0, 8).join(' | '));
  // What counts as a turn. Planted: a lesson whose ending lost its grown-up. Near misses: practice in front of the screen, and taking turns.
  const find = (...say) => (L.lastTurn(made(...say)) || {}).words || null;
  ok('a turn is a line that hands the child something to do with a grown-up: practice on the screen and a line about taking turns are not, a pencil is never cut away, how close to stay is kept, and a turn that runs on is whole',
    find('Now you try, with your grown-up. Find a plant.') === 'Find a plant.' && find('Now you try. Find a plant.') === null && find('Your friend talks, and then it is your turn.') === null && find('Your turn. Which one starts with sss?', 'The sun does.') === null
    && find('Your turn, with a grown-up and a pencil. Write hatch.') === 'Your turn, with a grown-up and a pencil. Write hatch.' && find('Now you try. Tell a grown-up about it.', 'Then you can draw it.', 'People draw to tell ideas.') === 'Tell a grown-up about it. Then you can draw it.'
    && find('Did you see a fox on a log? Now hunt for words with a grown-up.') === 'Now hunt for words with a grown-up.' && find('Now read a page to a grown-up.', 'We read the words.') === null && find('We read.', 'Now read a page to a grown-up.') === 'Now read a page to a grown-up.' && L.lastTurn({}) === null
    && /right beside your child\./.test(L.lastTurn(made('Now you try, with your grown-up right there. Will a spoon float?')).lead) && /close to your child/.test(L.lastTurn(made('Now you try, with a grown-up near. Walk.')).lead) && one[1].lead === L.GUIDE_WORDS.turn
    && turned.filter(([, t]) => /beside/.test(t.lead)).length === turned.filter(([m]) => saidIn(m).some((x) => /(?:Now you try|Your turn),? with (?:a|your) grown-up right (?:beside you|there)[.!]/.test(x))).length);
  // The table a person writes. Its rows are read for their shape and their words; and each lesson taught in part with no turn has a line or
  // names the lesson that teaches the rest. While the table is empty the check holds how many wait, so a lesson that loses its turn is seen.
  const KINDS = ['talk', 'move', 'make', 'hold', 'friend', 'care']; const NOT_PRINTED = /undefined|\bnull\b|\bNaN\b|\bEARMARK|\b(?:docs|src|tools)\/|\.(?:md|mjs|jsx)\b|\bpass [A-Z]{2}\b|\bMikey\b|\bClaude\b|\u2014|https?:|www\.|\*\*|,,| {2}|\b(?:PK[34]\.[IVX]|ELOF\.|(?:K|\d{1,2})\.\d+\(?[A-Z]\b|\d{3}\.\d+\()/;
  const faults = (table, ends) => { const out = []; const seen = new Set(); const any = Object.keys(table).length > 0;
    for (const [id, row] of Object.entries(table)) { const m = early.find((x) => x.id === id); if (!m) { out.push(`${id} is no lesson of these grades`); continue; }
      const keys = Object.keys(row).sort().join(); if (!['kind,line', 'elsewhere', 'kind'].includes(keys)) out.push(`${id} has ${keys}`);
      if (row.elsewhere && (row.elsewhere === id || !L.getModule(row.elsewhere))) out.push(`${id} names no other lesson`);
      if (row.kind && !KINDS.includes(row.kind)) out.push(`${id} has the kind ${row.kind}`); if (row.kind && !row.line && !L.lastTurn(m)) out.push(`${id} has a kind and nothing to print`);
      if (row.line && (NOT_PRINTED.test(row.line) || !/^[A-Z][^]*[.!?]$/.test(row.line) || seen.has(row.line))) out.push(`${id}'s line cannot be printed`); if (row.line) seen.add(row.line);
    }
    if (any) for (const k of KINDS) if (!ends[k] || NOT_PRINTED.test(ends[k]) || !/[.!?]$/.test(ends[k])) out.push(`${k} has no closing sentence`);
    return out; };
  const waiting = (table) => early.filter((m) => /\bin part\b/.test(lineOf(m)) && !L.lastTurn(m) && !(table[m.id] && (table[m.id].line || table[m.id].elsewhere))).map((m) => m.id);
  const ends = { talk: "The app can't hear your child, so you are the one who listens.", move: 'Moving is yours to do together.', make: 'Making it is yours.', hold: 'Holding it is yours.', friend: 'This one needs a friend.', care: 'The caring itself is yours to do together.' };
  const table = { 'red-and-blue': { kind: 'talk', line: 'Walk around one room, and let your child name every red thing.' }, 'three-dots': { elsewhere: 'count-to-ten' }, 'push-and-pull': { elsewhere: 'start-stop-turn' }, 'count-to-ten': { kind: 'talk' } };
  const planted = [{ 'no-such-lesson': { kind: 'talk' } }, { 'three-dots': { elsewhere: 'three-dots' } }, { 'count-to-ten': { kind: 'sing' } }, { 'three-dots': { kind: 'make' } }, { 'red-and-blue': { kind: 'talk', line: 'See EARMARKS E12.' } }, { 'red-and-blue': { line: 'Look around.' } }].map((t) => faults(t, ends).length);
  ok('every row a person wrote for the guide has one of its three shapes, names a real lesson, and can be printed; four made-up rows pass, and six wrong ones are each caught', faults(L.IN_PERSON, L.IN_PERSON_ENDS).length === 0 && faults(table, ends).length === 0 && planted.every((n) => n === 1) && faults(table, { ...ends, care: '' }).length === 1, `${faults(L.IN_PERSON, L.IN_PERSON_ENDS).slice(0, 6).join(' | ')} ${planted.join()}`);
  const wait = waiting(L.IN_PERSON); const every = waiting({}); const rest = Object.fromEntries(every.map((id) => [id, { kind: 'talk', line: `Talk about ${id}.` }])); const lessOne = { ...rest }; delete lessOne[every[0]];
  ok(`every lesson taught in part with no turn of its own has a person's line or names the lesson that teaches the rest (${wait.length} wait${Object.keys(L.IN_PERSON).length ? '' : ', the table being empty'})`, every.length === 101 && wait.length === (Object.keys(L.IN_PERSON).length ? 0 : 101) && waiting(rest).length === 0 && waiting(lessOne).length === 1 && waiting({ 'three-dots': { kind: 'make' } }).includes('three-dots'), wait.slice(0, 6).join(' | '));
  const g = (id, how = TX) => L.guideLesson(id, { ...how, table, ends }); const bare = (id) => L.guideLesson(id, { ...TX, table: {}, ends: {} });
  ok("a person's line is printed before a lesson's own ending, a lesson taught elsewhere stays out, a kind alone adds its closing sentence, and with both lists empty the guide still stands",
    g('red-and-blue').words === table['red-and-blue'].line && g('red-and-blue').close === ends.talk && g('red-and-blue').lead === L.GUIDE_WORDS.line && g('three-dots') === null && g('push-and-pull') === null && bare('push-and-pull') !== null && g('count-to-ten').words === bare('count-to-ten').words && g('count-to-ten').close === ends.talk && bare('count-to-ten').close === '' && bare('red-and-blue') === null && g('care-for-a-living-thing').close === '' && g('no-such-lesson') === null);
  // On paper a turn stands alone. A "they" with nobody named before it keeps its opening, which names the grown-up, or is on this list, read
  // by a person, where the word means the toys, the pilgrims or the somebody just named. And a turn that points at the lesson's screen ("Read
  // this line to a grown-up"), or at its chart, its story or its list ("Check all four things"), needs a person's line in its place, for the
  // twenty-four there are, as soon as the table holds any row.
  const THEY = /\b(?:they|their|theirs|them(?= guess)|he|she|him|his|her)\b/i; const CLEARED = ['trace-small-letters-3', 'why-they-did-it', 'clean-up-time', 'balls-blocks-cans-cones', 'lets-pretend', 'a-closer-look-at-soil', 'a-shipwreck-in-texas', 'the-pilgrims-sail', 'george-washington', 'betsy-ross-and-the-flag', 'when-we-disagree', 'onates-thanksgiving', 'pilgrims-cross-the-ocean', 'my-art-show', 'earning-money-k', 'holds-more', 'write-by-sounds', 'meet-and-tell', 'words-for-names'];
  const nobody = (words) => { const at = words.search(THEY); const who = words.search(/grown-up/i); return at >= 0 && (who < 0 || who > at); }; const loose = turned.filter(([m, t]) => nobody(t.words) && !CLEARED.includes(m.id)).map(([m]) => m.id);
  const ON_SCREEN = /\bRead this\b|\bthis (?:line|verse|day)\b|^These\b|\bof these\b|\bon the star\b|\b(?:like|than) (?:this|these) [a-z]+\b|\bon the chart\b|\bas we did\b|\bwords, the dog\b|\bwhich row their\b|\bour helper jobs\b|\b(?:all|your) (?:three|four|five) (?:things|questions|parts)\b|\bthe (?:two questions|three signs)\b|\bback to the first page\b|\bthe (?:fox|lost)\b/;
  const POINTS = ['a-shipwreck-in-texas', 'america-the-beautiful', 'classroom-helpers', 'count-to-100', 'find-the-plant-parts', 'fix-the-sentence', 'is-it-an-ad', 'lincolns-life', 'listen-to-the-story', 'little-words-big-jobs', 'measuring-length', 'my-first-book', 'my-second-book', 'our-class-graph', 'pictures-and-words', 'quick-words-1', 'read-a-rhythm', 'sorting', 'story-questions', 'tell-it-again', 'thank-you-letter', 'tracing-letters', 'weather-and-my-day', 'what-a-picture-says'];
  const points = turned.filter(([, t]) => ON_SCREEN.test(t.words)).map(([m]) => m.id).sort(); const unwritten = Object.keys(L.IN_PERSON).length ? points.filter((id) => !(L.IN_PERSON[id] && (L.IN_PERSON[id].line || L.IN_PERSON[id].elsewhere))) : [];
  ok('a turn read alone on paper still says who "they" are, and the twenty-four that point at the screen have a person\'s line once the table is written; a cut opening and a new pointing word are caught', loose.length === 0 && nobody('You break a cracker in two, and they pick first.') && !nobody(L.lastTurn(L.getModule('fair-shares')).words) && !nobody('Your grown-up asks, and they wait.')
    && points.join() === POINTS.join() && unwritten.length === 0 && ON_SCREEN.test('Read this to a grown-up.') && ON_SCREEN.test('Get a toy, like this duck.') && ON_SCREEN.test('Write all five parts.') && !ON_SCREEN.test('Make up a line, like, This is my house.') && !ON_SCREEN.test('What are the four parts called?') && !ON_SCREEN.test('Look out of a window each day this week.'), `${loose.slice(0, 5).join(' | ')} ${points.filter((id) => !POINTS.includes(id)).join()} ${unwritten.join()}`);
  // What a grown-up holds in their hands at home needs its warning on the same page, since the lesson's own warning may stand many lines
  // before its ending: a flashlight and eyes, a coin or a magnet and a mouth, the sky and the sun, and a candle that is only pretend.
  const RISKS = [[/\bflashlight\b/i, /\beyes\b/], [/\b(?:coins?|dimes?|nickels?|quarters?(?! note)|penn(?:y|ies))\b/i, /\bmouth\b/], [/\bmagnets?\b/i, /\bmouth\b/], [/\bsky\b|\bthe moon\b/i, /\bright at the sun\b/], [/\bcandle\b/i, /\bpretend\b/]];
  const unsafe = (words) => RISKS.some(([thing, warning]) => thing.test(words) && !warning.test(words)); const handed = early.map((m) => L.guideLesson(m.id, TX)).filter(Boolean); const bare2 = handed.filter((x) => unsafe(x.words)).map((x) => x.id);
  ok(`every line the guide prints that hands over a flashlight, a coin, a magnet, a candle or a look at the sky carries its warning (${handed.filter((x) => RISKS.some(([thing]) => thing.test(x.words))).length} do), and one without it is caught`, handed.length >= 620 && bare2.length === 0 && unsafe('Shine a flashlight at a wall.') && unsafe('Look at the sky today.') && unsafe('Blow out the candle.') && unsafe('Find a nickel and a dime.') && !unsafe("Shine a flashlight at a wall, never in anyone's eyes.") && !unsafe('Fold the paper into fourths.'), bare2.join(' | '));
  // The standard under each lesson: the one a person picked (GUIDE_ASKS), none for a lesson on the second list (GUIDE_ASKS_NONE), and else its
  // framework's first in part, read here a second time from the plans.
  const second = (m, fw) => { if (L.GUIDE_ASKS_NONE[fw].has(m.id)) return undefined; const rows = CURRICULUM.flatMap((p) => p.standards.filter((r) => r.framework === fw && r.moduleIds.includes(m.id)).map((r) => ({ own: p.grade === L.getCourse(m.courseId).grade, r, part: L.citedAs(lineOf(m), r.code, r.text) === 'part' })));
    const named = rows.filter((x) => x.r.code === L.GUIDE_ASKS[fw][m.id]); return (named.length ? named : rows).sort((a, b) => Number(b.part) - Number(a.part) || Number(b.own) - Number(a.own))[0]; };
  const asked = ['TEKS', 'CCSS'].flatMap((fw) => turned.map(([m]) => { const mine = L.guideLesson(m.id, { plans, fw, table: {}, ends: {} }).asks; const two = second(m, fw); return { id: `${fw} ${m.id}`, mine, same: two ? !!mine && mine.code === two.r.code && mine.text === two.r.text && mine.part === two.part && mine.note === L.GUIDE_WORDS[two.part ? 'part' : 'whole'] : mine === null }; }));
  const care = [g('care-for-a-living-thing').asks, g('care-for-a-living-thing', US).asks];
  ok(`the standard under a lesson is the one picked for it, or the first it teaches in part, by the school's framework, in its published words (${asked.filter((x) => x.mine).length} read twice), and Texas's never stands under another state's name`, asked.every((x) => x.same) && care[0].who === 'Texas asks:' && care[0].quoted === '"Child explores caring for plants or animals with adult support."' && care[0].part
    && (!care[1] || (care[1].who === 'Head Start asks:' && /^ELOF/.test(care[1].code))) && asked.every((x) => !x.mine || /^TEKS/.test(x.id) === (x.mine.who === 'Texas asks:')), asked.filter((x) => !x.same).slice(0, 5).map((x) => x.id).join(' | '));
  // Every activity was read beside every standard of its lesson (pass QY's second reader: 68 of the 605 Texas pairs and 68 of the 519 others did
  // not match, a meal's food groups over a standard on water among them). tests/fixtures/guide-pairs.json holds each pair as it was read, a
  // short digest of the words to do and the standard printed under them, Texas's and then the other. A changed ending, a new lesson or a new
  // edition of a standard gives another digest, and the check names the lesson: read its activity beside its standards, pick the one it does
  // in GUIDE_ASKS or none in GUIDE_ASKS_NONE, and write the digest the check prints. Never write one for a pair nobody read.
  const { createHash } = await import('node:crypto'); const READ = JSON.parse(readFileSync(new URL('./fixtures/guide-pairs.json', import.meta.url), 'utf8'));
  const pairOf = (x) => (x ? createHash('sha256').update(`${x.words}|${x.asks ? `${x.asks.code} ${x.asks.text}` : 'none'}`).digest('hex').slice(0, 8) : ''); const digestOf = (m, tweak = (x) => x) => [TX, US].map((how) => pairOf(tweak(L.guideLesson(m.id, how)))).join(' ');
  const listed = early.filter((m) => L.guideLesson(m.id, TX)); const unread = (list, tweak) => list.filter((m) => READ[m.id] !== digestOf(m, tweak)).map((m) => `"${m.id}": "${digestOf(m, tweak)}"`); const gone = Object.keys(READ).filter((id) => !listed.some((m) => m.id === id));
  const plate = listed.filter((m) => m.id === 'my-plate'); const water = CURRICULUM.flatMap((p) => p.standards).find((r) => r.framework === 'TEKS' && r.moduleIds.includes('my-plate') && /composed mostly of water/.test(r.text)); const other = (x) => ({ ...x, asks: { ...x.asks, code: water.code, text: water.text } });
  const strays = (asks, none) => ['TEKS', 'CCSS'].flatMap((fw) => [...Object.entries(asks[fw]).filter(([id, code]) => none[fw].has(id) || !CURRICULUM.some((p) => p.standards.some((r) => r.framework === fw && r.code === code && r.moduleIds.includes(id)))).map(([id]) => `${fw} ${id}`), ...[...none[fw]].filter((id) => !listed.some((m) => m.id === id)).map((id) => `${fw} ${id}`)]);
  ok(`every activity was read beside the standard printed under it (${listed.length} lessons, two frameworks), every picked standard is one its lesson teaches, and My Plate prints the one on foods; the water standard put back, a changed word and a code its lesson lacks are caught`, listed.length >= 620 && unread(listed).length === 0 && gone.length === 0
    && /types of foods that help the body grow/.test(L.guideLesson('my-plate', TX).asks.text) && unread(plate, other).length === 1 && unread(plate, (x) => ({ ...x, words: `${x.words} Smile.` })).length === 1 && strays(L.GUIDE_ASKS, L.GUIDE_ASKS_NONE).length === 0
    && strays({ ...L.GUIDE_ASKS, TEKS: { 'my-plate': 'K.1A.x' } }, L.GUIDE_ASKS_NONE).length === 1 && L.guideLesson('she-flew', TX).asks === null, `read again: ${unread(listed).slice(0, 6).join(', ')} ${gone.slice(0, 4).join()} ${strays(L.GUIDE_ASKS, L.GUIDE_ASKS_NONE).slice(0, 4).join()}`);
  // Every line either guide can print, read for what must never be on it. Planted: each kind of slip. Near misses: words that look like one.
  const course = (id, how = TX) => L.guideForCourse(id, how); const courses = ['TEKS', 'CCSS'].flatMap((fw) => L.COURSES.map((c) => L.guideForCourse(c.id, { plans, fw })).filter(Boolean));
  const printed = [...courses.flatMap((c) => [c.title, c.course, c.label, ...c.lessons.flatMap((x) => [x.title, x.lead, x.words, x.close, ...(x.asks ? [x.asks.who, x.asks.quoted, x.asks.note] : [])]), ...c.classRows.flatMap((x) => [x.subject, ...x.rows.flatMap((r) => [r.who, r.quoted])]), ...c.cards.map((x) => x.title)]), ...Object.values(L.GUIDE_WORDS)];
  const badLines = printed.filter((x) => typeof x !== 'string' || NOT_PRINTED.test(x)); const slips = ['See EARMARKS E12.', 'Read docs/DESIGN.md.', 'Texas asks: PK3.VI.C.3', 'Find undefined.', 'Built in pass QY.', 'Texas asks for K.9(A).', 'Look \u2014 a bird.']; const fine = ['Pass the ball to a friend.', 'Start at 95, and count to 120.', 'Tell a docent what you see.', 'Say A, B, C!'];
  ok(`no line either guide can print names an earmark, a file, a pass, a person who builds the app or a code (${printed.length} read), seven slips are caught and four near misses pass`, printed.length > 4000 && badLines.length === 0 && slips.every((x) => NOT_PRINTED.test(x)) && fine.every((x) => !NOT_PRINTED.test(x)) && courses.every((c) => c.lessons.every((x) => !x.asks || /^"[^]+[.!?]\)?"$/.test(x.asks.quoted))), badLines.slice(0, 5).join(' | '));
  // A published line that ends inside a bracket, "(Commutative property of addition.)", gets no second period (the final read, which found
  // five). Planted: the five with that period put back. Near miss: a line published with no period at the end of its bracket gets its one,
  // and "My favorite book is...)." is the published line's own.
  { const goals = courses.flatMap((c) => [...c.lessons.map((x) => x.asks).filter(Boolean), ...c.classRows.flatMap((x) => x.rows)]); const doubled = (q) => /[^.][.!?]\)?\."$/.test(q); const shut = goals.filter((x) => /[.!?]\)$/.test(x.text)); const bare = goals.filter((x) => !/[.!?]\)?$/.test(x.text));
    ok(`no goal on a guide ends with two periods (${goals.length} read, ${shut.length} of them ending inside a bracket), a second one put back is caught, and a line published without one gets one`, goals.every((x) => !doubled(x.quoted)) && shut.length >= 1 && shut.every((x) => x.quoted === `"${x.text}"` && doubled(`"${x.text}."`)) && bare.some((x) => /\)$/.test(x.text)) && bare.every((x) => x.quoted === `"${x.text}."`), goals.filter((x) => doubled(x.quoted)).slice(0, 3).map((x) => x.quoted).join(' | ')); }
  // A course's guide: its lessons in order, the rows no lesson teaches on one guide of their grade and no other, and its grown-up's cards.
  const none = (fw) => CURRICULUM.filter((p) => L.GUIDE_GRADES.includes(p.grade)).flatMap((p) => p.standards.filter((r) => r.framework === fw && !r.moduleIds.length).map((r) => `${p.grade} ${r.code}`)).sort().join();
  const onGuides = (fw) => L.COURSES.flatMap((c) => { const x = L.guideForCourse(c.id, { plans, fw }); return x ? x.classRows.flatMap((k) => k.rows.map((r) => `${c.grade} ${r.code}`)) : []; }).sort().join();
  const cards = early.filter((m) => m.generators.some((b) => L.GROWN_UP_CARD_BANKS.has(b))).map((m) => m.id).sort().join(); const seenCards = L.COURSES.flatMap((c) => (course(c.id) ? course(c.id).cards.map((x) => x.id) : [])).sort().join();
  const orderOf = (c) => c.lessons.map((x) => L.getModule(x.id).order);
  ok('a course guide lists its lessons in their order, every standard of its grades that no lesson teaches stands on exactly one guide, grade 1\'s moving on Health\'s, every lesson with a grown-up\'s card is named, and a later grade has no guide', none('TEKS') === onGuides('TEKS') && none('CCSS') === onGuides('CCSS') && none('TEKS').length > 0 && cards === seenCards && cards.length > 0
    && courses.every((c) => orderOf(c).every((n, i, all) => !i || all[i - 1] <= n)) && course('health-1').classRows.some((k) => k.subject === 'Physical Education' && k.rows.length > 20) && course('health-k').classRows.length === 0 && course('history-5') === null && course('no-such-course') === null && L.guideForCourse('very-first-steps-pk3', { ...TX, table, ends }).lessons.some((x) => x.id === 'red-and-blue') && !course('very-first-steps-pk3', { ...TX, table: {}, ends: {} }).lessons.some((x) => x.id === 'red-and-blue'));
  // A child's guide, for a made-up record. day(n) is noon, n days before the day the guide is asked for.
  const now = new Date(2026, 11, 30, 18, 0).toISOString(); const day = (n, hour = 12) => new Date(2026, 11, 30 - n, hour).toISOString(); const round = (id, at, right = true) => L.makeAttemptEvent({ moduleId: id, seed: 1 }, Array.from({ length: L.moduleRules(id).questions || 5 }, () => ({ correct: right, ms: 3000 })), null, at, at);
  const guide = (events, how = {}) => L.guideForStudent(events, { ...TX, now, table: {}, ends: {}, ...how }); const ids = (events, how) => guide(events, how).lessons.map((x) => x.id).join();
  const thirty = turned.slice(0, 30).map(([m], i) => round(m.id, day(13 - Math.floor(i / 3), 8 + (i % 3)))); const full = guide(thirty); const eleven = guide(thirty.slice(0, 11)); const ten = guide(thirty.slice(0, 10));
  ok("a child who passed thirty lessons gets the ten newest, newest first, and a line that says twenty more have a part; eleven says one more, and ten says nothing", full.lessons.length === 10 && full.lessons.map((x) => x.id).join() === turned.slice(20, 30).map(([m]) => m.id).reverse().join() && full.more === 20 && /^20 more new lessons passed .* have a part/.test(full.moreWords) && /^1 more new lesson passed .* has a part/.test(eleven.moreWords) && /Each course has a guide/.test(full.moreWords) && ten.lessons.length === 10 && ten.more === 0 && ten.moreWords === '' && full.emptyWords === '' && full.span === 'New lessons passed December 16 to December 30, 2026.' && full.lessons[0].passedWords === 'passed December 26', JSON.stringify([full.more, full.moreWords, full.span, full.lessons[0]]).slice(0, 400));
  const blank = [guide([]), guide(undefined), guide([round('count-to-ten', day(2), false)])]; const noPart = guide([round('three-dots', day(2))]);
  ok('a child with nothing passed gets a kind line and no empty page, and so does one whose lessons have no part to do together', blank.every((x) => x.lessons.length === 0 && x.emptyWords === L.GUIDE_WORDS.nothingPassed && x.moreWords === '') && noPart.lessons.length === 0 && noPart.emptyWords === L.GUIDE_WORDS.nothingToDo);
  const a = 'count-to-ten'; const b = 'push-and-pull'; const c = 'care-for-a-living-thing';
  // The guide never says more than it knows (the code read). A star earned in these two weeks is a pass, though not a new one; a lesson of
  // grade 2 or later may need a person too, and the guide does not cover it. Planted: the words as they stood before that read.
  const later = L.MODULES.find((m) => L.getCourse(m.courseId).grade === '2'); const star = guide([round(a, day(20)), round(a, day(3))]); const older = guide([round(later.id, day(2))]); const mixed = guide([round(later.id, day(2)), round(a, day(3))]);
  const tooMuch = (w) => /^No lesson was passed|have no part that needs you|Print the guide for the course/.test(w);
  ok('a child whose only passes in two weeks were second ones reads that no new lesson was passed, never that none was; a child who passed only a grade 2 lesson reads which grades the guide holds; and one who passed both gets the early one', star.lessons.length === 0 && /^No new lesson was passed/.test(star.emptyWords) && older.lessons.length === 0 && older.emptyWords === L.GUIDE_WORDS.nothingToDo && /from pre-K to grade 1/.test(older.emptyWords) && mixed.lessons.map((x) => x.id).join() === a && mixed.more === 0
    && ![star.emptyWords, older.emptyWords, full.moreWords, ...Object.values(L.GUIDE_WORDS)].some(tooMuch) && tooMuch('No lesson was passed in these two weeks.') && tooMuch('The lessons passed in these two weeks have no part that needs you.'), [star.emptyWords, older.emptyWords]);
  // A lesson moved past is no pass; a clear Quick Review of it weeks later is (it earns the star), and the guide lists it by that day. Failed
  // rounds and a loop back list nothing, and a lesson skipped by a quick check and then passed in a round is listed from that round.
  const past = [round(a, day(9), false), { type: 'moved_forward', at: day(8), moduleId: a }]; const fresh = { type: 'light_review_completed', at: day(2), moduleId: a, stage: 'fresh', outcome: 'clear' }; const skip = { type: 'placed', at: day(6), moduleIds: [a], quickCheck: true };
  ok('a lesson moved past is not listed until a clear review of it earns its star; a loop back lists nothing; a quick check lists nothing, even with a clear review after it, until a round is passed', ids(past) === '' && ids([...past, fresh]) === a && guide([...past, fresh]).lessons[0].passedWords === 'passed December 28' && ids([round(b, day(5), false), round(b, day(4), false), { type: 'loop_back', at: day(4), moduleId: b, toModuleId: a }]) === '' && ids([skip, fresh]) === '' && ids([skip, round(a, day(4))]) === a);
  ok('nothing from before a reset is printed, whether of the whole record or of one lesson, and a pass after it is', ids([round(a, day(5)), L.makeResetEvent(day(4))]) === '' && ids([round(a, day(5)), L.makeResetEvent(day(4)), round(b, day(3))]) === b && ids([round(a, day(5)), round(b, day(5, 13)), L.makeModuleResetEvent(a, day(4))]) === b && ids([round(a, day(5)), L.makeModuleResetEvent(a, day(4)), round(a, day(2))]) === a && guide([round(a, day(5)), L.makeModuleResetEvent(a, day(4)), round(a, day(2))]).lessons[0].passedWords === 'passed December 28');
  ok('two weeks is fourteen days back and today: the fifteenth day is out, tomorrow is out, a second pass for the star lists nothing twice, a lesson skipped by a quick check is not listed, and a retired lesson stands as the one that took its place',
    ids([round(a, day(14, 1)), round(b, day(15, 23)), round(c, day(-1))]) === a && ids([round(a, day(20)), round(a, day(3))]) === '' && ids([round(a, day(5)), round(a, day(3))]) === a && ids([{ type: 'placed', at: day(3), moduleIds: [a], quickCheck: true }]) === '' && ids([{ ...round('eleven-to-twenty', day(3)), moduleId: 'teen-numbers' }]) === 'eleven-to-twenty');
  // Whose words these are, at the guide's foot (the code read). Outside Texas ten published sets share the plans' one column, and the guide
  // prints no code, so each set is named: a science guide once said its words were the Common Core's. Every standard of these grades is read
  // against a second list, by its code's first word. Planted: the framework's one name given to every row.
  const { publishedSet, frameworkName, newerEditionNote } = await import('../src/curriculum.mjs'); const OWN = { CCRS: /College and Career Readiness/, NGSS: /Next Generation Science/, NCAS: /Core Arts/, NHES: /Health Education/, NCSS: /Social Studies/, CSTA: /Computer Science/, CASEL: /CASEL/, CEE: /Economics/, NALO: /Agricultural/, SHAPE: /Physical Education/ };
  const setWrong = (name) => courses.flatMap((c, i) => L.guideStandards(c).filter((s) => { const fw = i < courses.length / 2 ? 'TEKS' : 'CCSS'; const first = s.code.split(' ')[0]; const said = name(fw, s.grade, s.code);
    return OWN[first] ? !OWN[first].test(said) : /^PK/.test(s.grade) ? said !== frameworkName(fw, s.grade) : fw === 'TEKS' ? said !== 'Texas Essential Knowledge and Skills' : said !== 'Common Core State Standards' || !/^(?:RF|RL|RI|SL|W|L)\.|^(?:K|\d)\.(?:CC|OA|NBT|NF|MD|G)\./.test(s.code); }).map((s) => s.code));
  const foot = (id, fw) => [...new Set(L.guideStandards(L.guideForCourse(id, { plans, fw })).map((s) => publishedSet(fw, s.grade, s.code)))].join('; ');
  ok(`the foot of a guide names the published set each of its standards comes from, in Texas and outside it (${foot('science-1', 'CCSS')}); one name for a whole column is caught`, setWrong(publishedSet).length === 0 && setWrong(frameworkName).length > 100 && foot('science-1', 'CCSS') === 'Next Generation Science Standards' && foot('numbers-1', 'CCSS') === 'Common Core State Standards' && foot('health-1', 'CCSS') === 'National Health Education Standards; National Physical Education Standards' && /College and Career/.test(foot('philosophy-k', 'TEKS')) && /Head Start/.test(foot('first-steps-pk', 'CCSS')), [...new Set(setWrong(publishedSet))].slice(0, 8));
  // The note on social studies standards ahead of the classroom, read from the standards on the page: said for a history guide, and not for
  // three lessons whose own printed standard is another subject's, where the note by lesson says it.
  const noted = (list) => newerEditionNote('TEKS', [], L.guideStandards(list)); const oneOf = (id) => ({ lessons: [L.guideLesson(id, TX)] }); const quietOnes = early.filter((m) => { const x = L.guideLesson(m.id, TX); return x && x.asks && newerEditionNote('TEKS', [m.id]) && !noted({ lessons: [x] }); }).length;
  const wordy = readFileSync(new URL('../src/ui.jsx', import.meta.url), 'utf8'); const sheet = wordy.slice(wordy.indexOf('function GuideSheet('), wordy.indexOf('function narrowCourseRows'));
  ok('a printed guide says when classrooms start using the social studies standards on it, says standards where no code is printed, and says it only when one is there', noted(L.guideForCourse('history-k', TX)).startsWith('The social studies standards here are from the standards Texas adopted in 2026.') && noted(oneOf('maps-and-globes')) !== '' && noted(L.guideForCourse('numbers-1', TX)) === '' && newerEditionNote('CCSS', [], L.guideStandards(L.guideForCourse('history-k', US))) === '' && newerEditionNote('TEKS', ['maps-and-globes']).startsWith('The social studies codes here') && quietOnes <= 6
    && /publishedSet\(fw, x\.grade, x\.code\)/.test(sheet) && /newerEditionNote\(fw, \[\], shown\)/.test(sheet) && !/frameworkName/.test(sheet), [noted(L.guideForCourse('history-k', TX)), quietOnes]);
  // A phone that never says its print has closed: the tap or the screen that takes the guide away also closes the folds the print opened.
  const closes = (t) => /const over = \(\) => \{ setGuideAsk\(null\); setPrinting\(false\); \}/.test(t) && /setGuideAsk\(null\); setPrinting\(false\); \}, \[screen\]\)/.test(t);
  ok('the tap that takes a printed guide off the page also closes the folds its print opened, and so does leaving the report', closes(wordy) && !closes(wordy.replace('setGuideAsk(null); setPrinting(false); }; window', 'setGuideAsk(null); }; window')));
  // Nothing is written: the record handed in is frozen and reads the same after, two guides of one moment are alike, and the section of the
  // logic they stand in makes no event, asks for no storage and draws no link. Planted in that text: an event made, and a save.
  const freeze = (o) => { if (o && typeof o === 'object') { Object.values(o).forEach(freeze); Object.freeze(o); } return o; }; const record = freeze([round(a, day(5)), round(b, day(3))]); const before = JSON.stringify(record); const twice = [guide(record), guide(record)].map((x) => JSON.stringify(x));
  const text = readFileSync(new URL('../src/logic.mjs', import.meta.url), 'utf8'); const mine = text.slice(text.indexOf('// ---- The printable guide'), text.indexOf('export function wholeEquations')).replace(/\/\/.*$/gm, ''); const writes = (t) => /\bmake\w*Event\b|[sS]torage|saveRecord|\.push\(\{ type|\bfetch\(|https?:/.test(t);
  ok('printing a guide makes no event, saves nothing and leaves the record as it was, and holds no name of a student', twice[0] === twice[1] && JSON.stringify(record) === before && mine.length > 4000 && !writes(mine) && writes(`${mine} makeGuideEvent(id);`) && writes(`${mine} saveRecord(x);`) && !/learnerName|label:/.test(mine.slice(mine.indexOf('export function guideForStudent'), mine.indexOf('function guideCourseOf'))));
  // What the page says before a course's guide prints, and which courses offer one (engineer QYC). The count of pages is held to real sheets in
  // tests/e2e/guide-print.mjs; here, that it grows with the guide, never falls under a page, and is said in good grammar.
  const giving = L.COURSES.filter((x) => L.courseHasGuide(x.id)); const offered = (has) => L.COURSES.filter((x) => has(x.id) !== (L.guideForCourse(x.id, TX) !== null)).map((x) => x.id);
  ok(`a course offers its Guide just when it has one to print, ${giving.length} courses, each with a lesson in it; a rule that offers one to every course is caught`, giving.length >= 34 && offered(L.courseHasGuide).length === 0 && giving.every((x) => L.guideForCourse(x.id, TX).lessons.length > 0) && offered(() => true).length > 0 && !L.courseHasGuide('no-such-course'), offered(L.courseHasGuide));
  const longGuide = { ...L.guideForCourse('first-steps-pk', TX), lessons: ['first-steps-pk', 'counting-pk4', 'feelings-pk4', 'science-pk4', 'my-world-pk4', 'arts-pk4'].flatMap((id) => L.guideForCourse(id, TX).lessons) }; /* First Steps as it stood until pass RC, the longest guide there was */ const cut = (n) => L.guidePages({ ...longGuide, lessons: longGuide.lessons.slice(0, n) }); const says = (n) => L.courseGuideWords({ ...longGuide, lessons: longGuide.lessons.slice(0, n) }).join(' ');
  ok('the pages said grow with the guide, four lessons on one page, ten on two and eighty-three on thirteen to fifteen, and one lesson and one page are said as one', cut(1) === 1 && cut(4) === 1 && cut(10) === 2 && [20, 40, 60, 83].every((n, k, a) => !k || cut(n) > cut(a[k - 1])) && cut(83) >= 13 && cut(83) <= 15
    && says(1).startsWith('1 lesson in this course has a part') && says(1).endsWith('on about one page.') && says(83).startsWith('83 lessons in this course have a part') && /on about 1[345] pages\.$/.test(says(83)), [cut(1), cut(4), cut(10), cut(83), says(1)]);
})(); }
// One threshold for whole and in part (pass ON's second round of reads, c1's SHOULD 7; the lead's rule, RULES-AUDIT's row on whole and in
// part). In plain terms: a standard that asks the learner to do a thing (recite it, perform it, make it, listen to a sound) is in part
// where the app never has the learner do it, and the line names the doing as what is left out; a standard that asks the learner to
// identify, describe, explain or compare is whole where the lesson teaches it and its questions ask it. Until this round the same kind of
// standard was whole on one line and in part three lines away. tools/teks-plans.mjs's asksDoing reads a standard's words for a doing
// verb, and every Texas claim from kindergarten to grade 12 that says such a standard whole stands on one of the lists here, read by a
// person: the things the app does have a learner do. A claim in part names the doing it leaves out, or stands on the second list, where
// the doing is taught and something else is left out. Both lists may only shrink, but for a new lesson read by a person: Eleven to twenty
// (pass QQ) has the child count the set and answer with the last number, as Zero to five and Six to ten do, and leaves out the smaller sets; and Do it again (pass QS)
// has the child choose and order two loops that walk a robot through a maze, the standard's own example of a sequence of code. Planted: first-aid's rescue steps said whole again, a
// clause that hides the doing, and near misses that ask for no doing ("demonstrate an understanding", "draw conclusions").
{
  const T = await import('../tools/teks-plans.mjs');
  const DONE_HERE = {
    'writes the piece, in the app or on paper': ['4.12C opinion-paragraph', '4.12A narrative-paragraph', '8.11C evidence-paragraph', '8.11C full-essay', '5.12B informational-piece', '5.12C opinion-essay-5', '6.11C argument-with-evidence', '6.11B compare-and-contrast', '6.11A narrative-with-dialogue', 'E2.10C sourced-argument', 'E2.10B reflective-essay', 'E4.10B personal-essay', 'E4.10C letter-to-an-editor', '7.11B summary-and-response', '7.11B explanatory-essay', '7.11C argument-with-a-counterclaim', 'E1.10A narrative-with-a-turn', 'E3.10C synthesis-essay', 'E3.10C op-ed', 'E3.10E literary-argument'],
    'works it out and answers': ['3.3D building-fractions', '7.11A two-step-equations', '8.6B volume-of-cylinders', 'G.3A transformations', 'A.12D sequences', 'P.2B composite-functions', '127.672(d)(4)(B) counting-in-binary', '126.18(c)(5)(A) binary'],
    'makes it on the screen, loop by loop': ['126.1(c)(2) do-it-again', '126.2(c)(1)(C) steps-that-come-back', '126.2(c)(2) steps-that-come-back'],
    'is asked to identify or describe, and the verb found is not the learner\'s': ['117.208(c)(5)(B) judging-a-performance'],
    'is asked to explain or describe, and practicing, sharing or following is what the Pilgrims and Massasoit did': ['K.4B the-pilgrims-sail', 'K.5B help-in-a-new-place'],
  };
  const TAUGHT_DOING = ['K.2C count-to-5', 'K.2C count-to-10', 'K.2C eleven-to-twenty', '2.9G telling-time', '2.9G quarter-hours', '6.10A one-step-equations', '6.8B area-of-triangles', 'Chem.9A balancing-equations', '4.11B topic-sentences', '2.12A tell-a-story-2', '3.11B paragraph-shape', '3.12B explain-how', '3.12C give-a-reason', '5.12A personal-narrative-5', '113.3(b)(6)(C) then-and-now', '3.4F times-tables', '3.4K sharing-equally', '3.4K equal-groups'];
  const lineOf = (id) => (L.getModule(id).sources || []).join(' '); const kept = Object.values(DONE_HERE).flat();
  // One code's own words in the line, from its "in part (" to the bracket that closes it.
  const clauseOf = (line, code) => { const spots = []; const mark = `${code.split(' ').pop()} in part (`; for (let i = line.indexOf(mark); i >= 0; i = line.indexOf(mark, i + 1)) { let deep = 1; let j = i + mark.length; for (; deep && j < line.length; j += 1) { if (line[j] === '(') deep += 1; else if (line[j] === ')') deep -= 1; } spots.push(line.slice(i + mark.length, j - 1)); } return spots; };
  const read = (change = {}) => { const whole = new Set(); const hides = new Set(); let claims = 0;
    for (const p of CURRICULUM) { if (PREK(p) || p.grade === 'C') continue; for (const r of p.standards) { if (r.framework !== 'TEKS' || !T.asksDoing(r.text)) continue;
      for (const id of r.moduleIds) { claims += 1; const line = change[id] || lineOf(id); const name = `${r.code} ${id}`; if (L.citedAs(line, r.code, r.text) !== 'part') whole.add(name); else if (!clauseOf(line, r.code).some((c) => T.namesDoing(c))) hides.add(name); } } }
    return { claims, whole: [...whole], hides: [...hides] }; };
  const now = read(); const off = [...now.whole.filter((k) => !kept.includes(k)).map((k) => `${k} is said whole, and its standard asks for doing`), ...now.hides.filter((k) => !TAUGHT_DOING.includes(k)).map((k) => `${k} leaves out no doing`), ...kept.filter((k) => !now.whole.includes(k)).map((k) => `${k} is no longer whole: take it off DONE_HERE`), ...TAUGHT_DOING.filter((k) => !now.hides.includes(k)).map((k) => `${k} names the doing now: take it off TAUGHT_DOING`)];
  if (off.length) console.log(off.join('\n'));
  ok(`a Texas standard that asks the learner to do a thing is whole only where the app has the learner do it, and in part names the doing it leaves out (pass ON's second round; ${now.claims} claims on such standards, ${now.whole.length} whole by name and ${now.hides.length} in part for something else)`, off.length === 0 && now.claims >= 240, off.slice(0, 6).join(' | '));
  const first = lineOf('first-aid-and-safety-9'); const aid = CURRICULUM.flatMap((p) => p.standards).find((r) => r.framework === 'TEKS' && r.moduleIds.includes('first-aid-and-safety-9') && T.asksDoing(r.text) && clauseOf(first, r.code).length); const clause = aid ? clauseOf(first, aid.code)[0] : ''; const words = clause.split('; this lesson ')[0]; const code = aid ? aid.code : '';
  const plantWhole = read({ 'first-aid-and-safety-9': first.replace(`${code} in part (${clause})`, () => `${code} (${words})`) }); const plantHides = read({ 'first-aid-and-safety-9': first.replace(clause, () => clause.replace(/, and leaves out .*$/, ', and leaves out the rest')) });
  ok('that check catches the first aid standard said whole again and a clause that hides the doing, and passes standards that ask for none', !!aid && plantWhole.whole.includes(`${code} first-aid-and-safety-9`) && plantHides.hides.includes(`${code} first-aid-and-safety-9`)
    && ['Recite the Texas Pledge.', 'Identify and demonstrate basic first aid.', 'With adult assistance, share a thing.', 'Compare sounds in musical performances.'].every(T.asksDoing) && !['Demonstrate an understanding of trade.', 'Draw conclusions from a graph.', 'Explain how people perform a rite.', 'Describe the design of a play.', 'Communicate an understanding of data.'].some(T.asksDoing)
    && T.namesDoing('w; this lesson teaches the words, and leaves out reciting them') && !T.namesDoing('w; this lesson teaches reciting, and leaves out the rest'), JSON.stringify([code, plantWhole.whole.length, plantHides.hides.length]));
}
// Grade 1's Common Core lines, held to the plan (pass QV, the source read: five lessons' lines had changed the standard's words, four quoted none, and
// the plan's row of one code did not name a lesson that cites it). In each lesson of the seven courses pass QV built, every Common Core code opens a
// bracket, its words before "; this lesson" are the plan row's own words (an opening of them where the line says in part), and that row names the
// lesson; and a row that names one of these lessons is cited by it. Plants: the read's own three finds, put back.
{
  const G1 = ['numbers-1', 'adding-1', 'shapes-1', 'reading-1', 'stories-1', 'writing-1', 'speech-1']; const mods = G1.flatMap((c) => L.getCourse(c).modules);
  const flat = (t) => t.toLowerCase().replace(/\s+/g, ' ').replace(/[ .;]+$/, ''); const CODE = /(?<![\w.])((?:RF|RL|RI|L|W|SL)\.1\.\d+(?:\.[A-Z])?|1\.(?:NBT|OA|G|MD)\.[A-D]\.\d+(?:\.[A-Z])?)(?![\w])( in part)?( \()?/gi;
  const rowsOf = CURRICULUM.flatMap((p) => p.standards.filter((r) => r.framework === 'CCSS').map((r) => [r.code.toUpperCase(), r]));
  const inside = (s, i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '(') d += 1; if (s[j] === ')' && --d === 0) return s.slice(i + 1, j); } return s.slice(i + 1); };
  // A line in part may leave words out, and one quoted whole only its examples and later sentences (For example, and the cases told one by one); neither may bring in a word or turn two around.
  const words = (x) => x.toLowerCase().match(/[a-z0-9]+/g) || []; const inOrder = (said, row, whole) => { const a = words(said); const b = words(row); if (whole) return row.replace(/, e\.g\., .*/, '').split(/\.(?= [A-Z])/).some((x, k, all) => words(all.slice(0, k + 1).join('. ')).join(' ') === a.join(' ')); let i = 0; for (const w of b) if (w === a[i]) i += 1; return a.length > 3 && i === a.length; };
  let read = 0; const faults = (id, line, rows = rowsOf) => { const out = []; const cited = []; for (const m of line.matchAll(CODE)) { const code = m[1].toUpperCase(); cited.push(code); read += 1; const mine = rows.filter(([c]) => c === code).map(([, r]) => r);
    const parent = !mine.length && rows.some(([c]) => c === code.replace(/\.[A-Z]$/, '')); if (!mine.length && !parent) { out.push(`${id} cites ${code}, which has no row`); continue; }
    if (!m[3]) { out.push(`${id} quotes no words of ${code}`); continue; } if (parent) continue;
    const said = flat(inside(line, m.index + m[0].length - 1).split(/; (?=this lesson)/)[0]); if (!mine.some((r) => inOrder(said, r.text, !m[2]))) out.push(`${id} changes the words of ${code}: ${said.slice(0, 80)}`);
    if (!mine.some((r) => r.moduleIds.includes(id))) out.push(`the plan's row ${code} does not name ${id}`); }
    for (const [c, r] of rows) if (r.moduleIds.includes(id) && /^(?:1\.|[A-Z]+\.1\.)/.test(c) && !cited.includes(c)) out.push(`the plan's row ${c} names ${id}, whose line does not cite it`); return out; };
  const lineOf = (id) => (L.getModule(id).sources || []).join(' '); const found = mods.flatMap((m) => faults(m.id, lineOf(m.id)));
  const talk = lineOf('add-to-the-talk').replace('(e.g., listening to others with care, speaking one', 'such as listening to others with care and speaking one'); const story = lineOf('my-true-story').replace(/W\.1\.3 in part \(.*?; this lesson/, 'W.1.3 in part (this lesson');
  const short = rowsOf.map(([c, r]) => [c, c === 'L.1.2.D' ? { ...r, moduleIds: ['fix-the-sentence'] } : r]);
  const plants = [faults('add-to-the-talk', talk), faults('my-true-story', story), faults('which-spelling', lineOf('which-spelling'), short)];
  ok(`every Common Core code a grade 1 lesson cites is quoted in the standard's own words and stands on a plan row that names the lesson (${read} citations of ${mods.length} lessons)`, found.length === 0 && read >= 120 && plants.every((p) => p.length === 1), found.slice(0, 12).join(' | ') || JSON.stringify(plants));
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
