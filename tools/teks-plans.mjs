// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// The plans held to the whole of the Texas standards they cite (pass ON, Mikey's answer of December 22, 2026: "All at once, this pass").
//
// In plain terms: a Texas standard is a section of the state's rules, and a section is a list of student expectations, each with a code.
// Until pass ON most plans in src/curriculum.mjs listed only the expectations their lessons teach, so the standards map could read as
// complete when it was not. Now every plan that cites a section saved in docs/standards lists every expectation of it, the untaught
// ones with no lesson. This tool reads both sides and says what is missing, listed twice, or left out on purpose. The coverage test
// uses it, and a pass that adds a section or a plan runs it by hand:
//   node tools/teks-plans.mjs            each section's count: expectations, with a lesson, waiting, left out; then every problem
//   node tools/teks-plans.mjs --missing  each expectation that no plan lists, with its words, ready to become a row
//   node tools/teks-plans.mjs --waiting  each row that waits for a lesson, plan by plan
//   node tools/teks-plans.mjs --quotes   each place a lesson's sources line and its rows disagree, with TEA's words
//
// How a code is read. One standard is written several ways in the plans (K.2A in kindergarten's Reading plan, 110.2(b)(1)(A) in its
// Speech plan, Math K.9(D) in its Economics plan), so every code is first turned into one key: the section, the statement's number, the
// expectation's letter and its numbered part ("110.2|2|A|i"). An expectation counts as listed when some row has its key, whatever
// plan the row sits in, so a standard that a course of another subject or grade already teaches is not called missing. The key leaves
// out the subsection, (b) or (c), because one plan writes K.2A where another writes 110.2(b)(1)(A); a code that does write its
// subsection is held to the one TEA prints by wrongSubsection below (pass ON's reads, B2's finding 2: 126.1(b)(3)(B), whose knowledge
// and skills are subsection (c), passed as if it were right).
import { readFileSync } from 'node:fs';
import { SAVED_TEKS, savedSections } from './teks-pdf-check.mjs';
import { CURRICULUM } from '../src/curriculum.mjs';

const STANDARDS = new URL('../docs/standards/', import.meta.url);

// The section each short code belongs to, by the plan's subject and the start of the code ("K." in a Reading plan is §110.2).
const byGrade = (list) => Object.fromEntries(['K', '1', '2', '3', '4', '5', '6', '7', '8'].map((g, i) => [g, list[i]]));
const ELAR = { ...byGrade(['110.2', '110.3', '110.4', '110.5', '110.6', '110.7', '110.22', '110.23', '110.24']), E1: '110.36', E2: '110.37', E3: '110.38', E4: '110.39' };
const SCIENCE = { ...byGrade(['112.2', '112.3', '112.4', '112.5', '112.6', '112.7', '112.26', '112.27', '112.28']), Bio: '112.42', Chem: '112.43', Phys: '112.45', ESS: '112.49' };
const MATH = { ...byGrade(['111.2', '111.3', '111.4', '111.5', '111.6', '111.7', '111.26', '111.27', '111.28']), A: '111.39', '2A': '111.40', G: '111.41', P: '111.42' };
const SHORT = { Reading: ELAR, Writing: ELAR, Science: SCIENCE, Math: MATH, Health: { K: '115.12', 1: '115.13', 2: '115.14', 4: '115.16' } };
// Social studies' own sections are saved too, but the coverage test's social studies check holds them, so this tool leaves them out.
export const NOT_HERE = /^113\./;

// One code's key, or null when it is no code of a Texas section (a college readiness standard, a row of another framework).
export function teksKey(subject, code) {
  let m = /^(\d{3}\.\d+)\([b-d]\)\((\d+)\)(?:\(([A-Z]{1,2})\))?(?:\(([ivx]+)\))?$/.exec(code);
  if (m) return [m[1], m[2], m[3] || '', m[4] || ''].join('|');
  m = /^Math (\w+)\.(\d+)\(([A-Z])\)$/.exec(code);
  if (m) return MATH[m[1]] ? [MATH[m[1]], m[2], m[3], ''].join('|') : null;
  m = /^(\w+)\.(\d+)([A-Z]{0,2})(?:\.([ivx]+))?$/.exec(code);
  if (!m || !SHORT[subject] || !SHORT[subject][m[1]]) return null;
  return [SHORT[subject][m[1]], m[2], m[3], m[4] || ''].join('|');
}

// The subsection a section's knowledge and skills stand in: (c) for the high school courses whose files write short codes (E1.2A, A.5A,
// Bio.5B), and (b) for every short code of kindergarten to grade 8, as docs/standards/README.md says for each file. A file that
// writes whole codes, 126.1(c)(3)(B), says its own.
const HIGH_SCHOOL_SHORT = /^(?:110\.3[6-9]|111\.(?:39|4[0-2])|112\.4[2-9])$/;
export const subsectionOf = (e) => (/^\d{3}\.\d+\(([a-e])\)/.exec(e.code) || [])[1] || (HIGH_SCHOOL_SHORT.test(e.sec) ? 'c' : 'b');
// The subsection a row or a citation writes, when it is not the one TEA prints; null when it is right or not written.
export const wrongSubsection = (code, e) => { const m = /^\d{3}\.\d+\(([a-e])\)/.exec(code); return m && e && m[1] !== subsectionOf(e) ? `(${m[1]}) where TEA prints (${subsectionOf(e)})` : null; };

// A section's process and practice standards, which its own headings name: they are practiced through every lesson and are not listed
// as rows of their own, as the math plans have done since December 9, 2026 (a practice row a plan already has stays).
export const isProcess = (heading) => /^(Mathematical process standards|Scientific and engineering practices|Recurring themes and concepts)\b/.test(heading);

// Every saved expectation: its key, its code as the file writes it, its words, its statement's heading and, for one with numbered
// parts, the keys of those parts.
export function savedExpectations() {
  const out = new Map();
  for (const f of SAVED_TEKS()) for (const [sec, rows] of savedSections(readFileSync(new URL(f, STANDARDS), 'utf8'))) {
    if (NOT_HERE.test(sec)) continue; let heading = null;
    for (const r of rows) { const short = /^(\w+)\.(\d+)([A-Z]{0,2})(?:\.([ivx]+))?$/.exec(r.code); const key = r.code.includes('(') ? teksKey('', r.code) : [sec, short[2], short[3], short[4] || ''].join('|');
      const [, strand, letter, part] = key.split('|');
      // A heading line carries its statement's number alone, and so does a statement that is one expectation: the heading comes first.
      if (!letter && (!heading || heading.strand !== strand)) { heading = { strand, words: r.words }; continue; }
      out.set(key, { key, sec, code: r.code, words: r.words, strand: Number(strand), letter, part, heading: heading.words, process: isProcess(heading.words), parts: [], file: f });
      if (part) out.get([sec, strand, letter, ''].join('|')).parts.push(key); } }
  return out;
}

// Every TEKS row of the plans by its key, with the plan it sits in.
export function rowsByKey(plans) {
  const out = new Map();
  for (const p of plans) for (const row of p.standards) { if (row.framework !== 'TEKS') continue; const key = teksKey(p.subject, row.code); if (!key) continue; if (!out.has(key)) out.set(key, []); out.get(key).push({ plan: p, row }); }
  return out;
}

// What the plans of one framework leave out or say twice. An expectation is listed when it has a row, or when every one of its numbered
// parts has one; its parts are listed when it has a row or they do. A row that waits (no lesson) must be the only row of its words.
export function judgePlans(plans, saved = savedExpectations()) {
  // A plan cites a section when a row carries its code or its source line names it, "(§117.114, ...)".
  const rows = rowsByKey(plans); const cited = new Set([...[...rows.keys()].map((k) => k.split('|')[0]), ...plans.flatMap((p) => [...String(p.source).matchAll(/§(\d{3}\.\d+)/g)].map((m) => m[1]))]); const missing = []; const twice = [];
  for (const e of saved.values()) { if (!cited.has(e.sec)) continue; const whole = rows.get(e.key) || [];
    if (e.part) { const parent = rows.get([e.sec, e.strand, e.letter, ''].join('|')) || []; if (!whole.length && !parent.length && !e.process && saved.get([e.sec, e.strand, e.letter, ''].join('|')).parts.some((k) => rows.has(k))) missing.push(e);
      if (whole.some((r) => !r.row.moduleIds.length) && parent.length) twice.push(e); }
    else if (!whole.length && !e.process && !e.parts.some((k) => rows.has(k))) missing.push(e);
    if (whole.length > 1 && whole.some((r) => !r.row.moduleIds.length)) twice.push(e); }
  return { missing, twice, cited, rows };
}

// ---------- A lesson's sources line against its rows (pass ON's reads, B2's finding 4) ----------
// In plain terms: a lesson's sources line names the standards the lesson teaches, each code followed by the standard's words in
// parentheses, and "in part" with what the lesson leaves out when it teaches some of it. The plans name the same lessons row by row.
// Until this check only some plans' lines were read against their rows, so a line could give a standard words Texas does not print, or
// a row could name a lesson whose line never says the code. The courses, where given, bring in the lessons that stand on no Texas row.
//
// Every code one line cites, in order: its code, the words in the parentheses after it (null when it is named bare), whether it says
// "in part", how many codes share those words ("(A) to (D) (marketing, ...)" is one description for four codes), and the subject the line
// last named before it ("TEKS Social Studies (Adopted 2026) K.7B", or "with grade 1 math 1.4A", since pass QT).
const CITED = /(?<![\w.(])(?:\d{3}\.\d+(?:\([a-e]\)(?:\(\w+\))*)|(?:K|[1-8]|A|2A|G|P|E[1-4]|Bio|Chem|Phys|ESS)\.\d{1,2}(?:[A-Z](?:\.[ivx]+)?)?(?:\([A-Z]\))?)(?![\w(]|\.\w)/g;
export function citations(line) {
  const t = String(line); const out = []; let from = 0;
  const closing = (i) => { let d = 0; for (let k = i; k < t.length; k += 1) { if (t[k] === '(') d += 1; else if (t[k] === ')') { d -= 1; if (!d) return k; } } return t.length; };
  for (;;) { CITED.lastIndex = from; const m = CITED.exec(t); if (!m) return out; const group = [m[0]]; let at = m.index + m[0].length;
    // The letters that lean on the code before them: "(b)(10)(A) to (D)" and "(b)(4)(A), (B) and (C)".
    if (/\([A-Z]\)$/.test(m[0])) { const stem = m[0].slice(0, -3); let last = m[0].slice(-2, -1);
      for (let s; (s = /^(,? to |,? and |, )\(([A-Z])\)/.exec(t.slice(at)));) { if (s[1].endsWith('to ')) for (let c = last.charCodeAt(0) + 1; c <= s[2].charCodeAt(0); c += 1) group.push(`${stem}(${String.fromCharCode(c)})`); else group.push(`${stem}(${s[2]})`); last = s[2]; at += s[0].length; } }
    const q = /^( in part)? \(/.exec(t.slice(at)); let quote = null; if (q) { const i = at + q[0].length - 1; const e = closing(i); quote = t.slice(i + 1, e); at = e + 1; }
    group.forEach((code) => out.push({ code, quote, part: !!(q && q[1]), group: group.length, subject: (t.slice(0, m.index).match(/TEKS [A-Z]\w+(?: Studies)?|grade \d+ [a-z]+/g) || ['']).pop() })); from = at; } }

// A standard's words with their first letter and their ending set aside, the two things a quote may change.
export const bareWords = (w) => { let t = String(w).replace(/\s+/g, ' ').trim(); for (let m; (m = t.match(/(;\s*and|;|,|\.)$/)); ) t = t.slice(0, -m[0].length).trimEnd(); return t.charAt(0).toLowerCase() + t.slice(1); };

// Every place a lesson's line and its rows disagree. lineOf gives a lesson's sources line. Each problem names the lesson, the code as
// the row writes it and what is wrong. Pass ON settled every one it found, so the coverage test allows none. Social studies' rows (§113)
// have their own check there, and a code named with no words after it is counted, not failed.
export function lineProblems(plans, lineOf, courses = [], saved = savedExpectations()) {
  const lessons = new Map(); let quotes = 0; const bare = []; const problems = [];
  for (const p of plans) for (const row of p.standards) { if (row.framework !== 'TEKS') continue; const key = teksKey(p.subject, row.code); if (!key || !saved.has(key)) continue;
    for (const id of row.moduleIds) { if (!lessons.has(id)) lessons.set(id, { rows: new Map(), subjects: new Set(['Math', 'Health']) }); lessons.get(id).rows.set(key, row.code); lessons.get(id).subjects.add(p.subject); } }
  // A lesson on no Texas row is read too, against its own grade and subject's plan: quarter-hours cited 2.9G whole while on no row of it.
  for (const c of courses) { const own = plans.filter((p) => p.grade === c.grade && p.subject === c.subject).flatMap((p) => p.standards.filter((r) => r.framework === 'TEKS').map((r) => (teksKey(p.subject, r.code) || '').split('|')[0])).filter(Boolean);
    for (const m of c.modules) if (own.length && !lessons.has(m.id)) lessons.set(m.id, { rows: new Map(), subjects: new Set([c.subject]), own: new Set(own) }); }
  for (const [id, { rows, subjects, own }] of lessons) { const said = new Map(); const sections = own || new Set([...rows.keys()].map((k) => k.split('|')[0]));
    // Social studies' K.7B, wants and needs, is not math's K.7B, comparing two objects: a code the line puts under Social Studies is
    // left to that subject's own check (pass QT; Needs, wants and choices cites both subjects).
    for (const c of citations(lineOf(id))) { if (c.subject === 'TEKS Social Studies') continue; const short = c.code.replace(/^(\w+\.\d+)\(([A-Z])\)$/, '$1$2'); const keys = [...subjects].map((s) => teksKey(s, short)).filter((k) => k && saved.has(k)); const key = keys.find((k) => rows.has(k)) || keys[0]; if (!key) continue;
      if (!rows.has(key)) { if (keys.some((k) => sections.has(k.split('|')[0]))) problems.push({ id, code: c.code, what: `cites ${c.code}, and no row of it names this lesson` }); continue; }
      const off = wrongSubsection(c.code, saved.get(key)); if (off) problems.push({ id, code: c.code, what: `cites ${c.code} in ${off}` }); if (!said.has(key)) said.set(key, c); }
    for (const [key, code] of rows) { const c = said.get(key); const tea = saved.get(key).words; if (!c) { problems.push({ id, code, what: `is on the row of ${code}, and its line does not cite it` }); continue; }
      if (c.quote === null) { bare.push(id); continue; } quotes += 1; const [words, ...rest] = c.quote.split('; this lesson ');
      if (c.group > 1 || bareWords(words) !== bareWords(tea)) problems.push({ id, code, what: `gives ${code} the words "${words.slice(0, 110)}" where TEA prints "${tea.slice(0, 110)}"` });
      else if (c.part !== (rest.length > 0) || (c.part && !/, and leaves out \S/.test(rest.join(' ')))) problems.push({ id, code, what: `cites ${code} in part and does not say what it teaches and what it leaves out` }); } }
  return { problems, lessons: lessons.size, quotes, bare };
}

// ---------- Doing it, or knowing it (pass ON's second round of reads, c1's SHOULD 7) ----------
// In plain terms: some standards ask a learner to know a thing (identify, describe, explain, compare) and some ask the learner to do it
// (recite the pledge, perform a dance, make a print, listen to a piece of music). A lesson and its questions can teach the first kind
// whole. The second kind is taught in part wherever the app never has the learner do the thing, and the line says that the doing is
// what is left out. asksDoing says whether a standard's words ask for doing: one of these verbs opens the standard, or opens a clause
// of it ("identify and demonstrate"). "Demonstrate an understanding" is met by answering, and "draw conclusions" draws nothing.
const DOING = 'demonstrate(?! (?:an )?understanding)|perform|create|role[- ]play|practice|sing|play|develop|recite|retell|restate|exhibit|participate|listen|speak|share|record|illustrate|model|construct|design|conduct|plan|collect|compose|prepare|organize|ask|respond|send|communicate(?! (?:an understanding|(?:with adult assistance )?the idea))|express|gather|debug|test|write|draw(?! conclusions)|reproduce|adhere|accept|engage|seek|recall|build|make (?:group|individual)|work collaboratively|self-monitor|publish|deliver';
const ASKS_DOING = new RegExp(`(?:^|[,;:] (?:and |or )?|\\b(?:and|or) |^with adult assistance, )(?:${DOING})\\b|\\b(?:producing|holding a book|segmenting|aural\\w*|listening to|musical performances|by speaking|using the senses|outside of the classroom)\\b`, 'i');
export const asksDoing = (words) => ASKS_DOING.test(words);
// Whether the words after "and leaves out" name something a learner would do, "reciting the pledge" or "taking part in a discussion".
const DOES = /\bheard\b|\b(?:demonstrat|perform|mak|practic|role-play|sing|play|say|speak|shar|listen|hear|writ|draw|record|plan|design|conduct|collect|creat|model|build|measur|organiz|ask|respond|answer|express|gather|research|test|us|read|giv|work|prepar|do|develop|tell|retell|restat|present|show|act|talk|join|tak|debug|construct|com|hold|send|communicat|engag|follow|explor|keep|find|carry|compos|print|recit|paraphras|adher|debugg|maintain)ing\b/i;
export const namesDoing = (clause) => DOES.test(clause.split(', and leaves out ').slice(1).join(' '));

if (process.argv[1] && process.argv[1].endsWith('teks-plans.mjs')) {
  const saved = savedExpectations(); const { missing, twice, cited, rows } = judgePlans(CURRICULUM, saved); const wrong = [...rows].flatMap(([k, l]) => l.map((r) => [r.row.code, wrongSubsection(r.row.code, saved.get(k))])).filter(([, w]) => w);
  if (process.argv.includes('--quotes')) { const { MODULES, COURSES } = await import('../src/logic.mjs'); const line = new Map(MODULES.map((m) => [m.id, (m.sources || []).join(' ')])); const r = lineProblems(CURRICULUM, (id) => line.get(id) || '', COURSES, saved);
    r.problems.forEach((x) => console.log(`${x.id} ${x.what}`)); console.log(`${r.lessons} lessons, ${r.quotes} quotes read, ${r.bare.length} codes named bare, ${r.problems.length} problems.`); }
  else if (process.argv.includes('--missing')) for (const e of missing) console.log(`${e.sec}\t${e.code}\t${e.words}`);
  else if (process.argv.includes('--waiting')) for (const p of CURRICULUM) for (const r of p.standards) { if (r.framework === 'TEKS' && !r.moduleIds.length && teksKey(p.subject, r.code)) console.log(`${p.grade} ${p.subject}\t${r.code}\t${r.text}`); }
  else for (const sec of cited) { const all = [...saved.values()].filter((e) => e.sec === sec && !e.part); if (!all.length) { console.log(`§${sec}: ${NOT_HERE.test(sec) ? 'saved in docs/standards, and held by the social studies check in tests/coverage.test.mjs' : 'cited, not saved in docs/standards'}`); continue; }
    const has = (e, test) => [e.key, ...e.parts].some((k) => (rows.get(k) || []).some(test)); const left = all.filter((e) => e.process && !has(e, () => true));
    console.log(`§${sec}: ${all.length} expectations; ${all.filter((e) => has(e, (r) => r.row.moduleIds.length)).length} with a lesson, ${all.filter((e) => has(e, () => true) && !has(e, (r) => r.row.moduleIds.length)).length} waiting, ${left.length} process or practice standards left out`); }
  if (wrong.length) console.log(wrong.map(([c, w]) => `${c} is written in ${w}`).join('\n'));
  console.log(`${missing.length} expectations in no row, ${twice.length} waiting rows listed twice, ${wrong.length} codes in the wrong subsection.`);
  process.exitCode = missing.length || twice.length || wrong.length ? 1 : 0; }
