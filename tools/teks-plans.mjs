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
//
// How a code is read. One standard is written several ways in the plans (K.2A in kindergarten's Reading plan, 110.2(b)(1)(A) in its
// Speech plan, Math K.9(D) in its Economics plan), so every code is first turned into one key: the section, the statement's number, the
// expectation's letter and its numbered part ("110.2|2|A|i"). An expectation counts as listed when some row has its key, whatever
// plan the row sits in, so a standard that a course of another subject or grade already teaches is not called missing.
import { readFileSync } from 'node:fs';
import { SAVED_TEKS, savedSections } from './teks-pdf-check.mjs';
import { CURRICULUM } from '../src/curriculum.mjs';

const STANDARDS = new URL('../docs/standards/', import.meta.url);

// The section each short code belongs to, by the plan's subject and the start of the code ("K." in a Reading plan is §110.2).
const byGrade = (list) => Object.fromEntries(['K', '1', '2', '3', '4', '5', '6', '7', '8'].map((g, i) => [g, list[i]]));
const ELAR = { ...byGrade(['110.2', '110.3', '110.4', '110.5', '110.6', '110.7', '110.22', '110.23', '110.24']), E1: '110.36', E2: '110.37', E3: '110.38', E4: '110.39' };
const SCIENCE = { ...byGrade(['112.2', '112.3', '112.4', '112.5', '112.6', '112.7', '112.26', '112.27', '112.28']), Bio: '112.42', Chem: '112.43', Phys: '112.45', ESS: '112.49' };
const MATH = { ...byGrade(['111.2', '111.3', '111.4', '111.5', '111.6', '111.7', '111.26', '111.27', '111.28']), A: '111.39', '2A': '111.40', G: '111.41', P: '111.42' };
const SHORT = { Reading: ELAR, Writing: ELAR, Science: SCIENCE, Math: MATH, Health: { K: '115.12', 4: '115.16' } };
// Three subjects cite Texas standards that are not here: social studies' own sections, saved and listed by their own check.
export const NOT_HERE = /^113\./;

// One code's key, or null when it is no code of a Texas section (a college readiness standard, a statement-level row such as "Art 3.1").
export function teksKey(subject, code) {
  let m = /^(\d{3}\.\d+)\([b-d]\)\((\d+)\)(?:\(([A-Z]{1,2})\))?(?:\(([ivx]+)\))?$/.exec(code);
  if (m) return [m[1], m[2], m[3] || '', m[4] || ''].join('|');
  m = /^Math (\w+)\.(\d+)\(([A-Z])\)$/.exec(code);
  if (m) return MATH[m[1]] ? [MATH[m[1]], m[2], m[3], ''].join('|') : null;
  m = /^(\w+)\.(\d+)([A-Z]{0,2})(?:\.([ivx]+))?$/.exec(code);
  if (!m || !SHORT[subject] || !SHORT[subject][m[1]]) return null;
  return [SHORT[subject][m[1]], m[2], m[3], m[4] || ''].join('|');
}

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

if (process.argv[1] && process.argv[1].endsWith('teks-plans.mjs')) {
  const saved = savedExpectations(); const { missing, twice, cited, rows } = judgePlans(CURRICULUM, saved);
  if (process.argv.includes('--missing')) for (const e of missing) console.log(`${e.sec}\t${e.code}\t${e.words}`);
  else if (process.argv.includes('--waiting')) for (const p of CURRICULUM) for (const r of p.standards) { if (r.framework === 'TEKS' && !r.moduleIds.length && teksKey(p.subject, r.code)) console.log(`${p.grade} ${p.subject}\t${r.code}\t${r.text}`); }
  else for (const sec of cited) { const all = [...saved.values()].filter((e) => e.sec === sec && !e.part); if (!all.length) { console.log(`§${sec}: cited, not saved in docs/standards`); continue; }
    const has = (e, test) => [e.key, ...e.parts].some((k) => (rows.get(k) || []).some(test)); const left = all.filter((e) => e.process && !has(e, () => true));
    console.log(`§${sec}: ${all.length} expectations; ${all.filter((e) => has(e, (r) => r.row.moduleIds.length)).length} with a lesson, ${all.filter((e) => has(e, () => true) && !has(e, (r) => r.row.moduleIds.length)).length} waiting, ${left.length} process or practice standards left out`); }
  console.log(`${missing.length} expectations in no row, ${twice.length} waiting rows listed twice.`);
  process.exitCode = missing.length || twice.length ? 1 : 0; }
