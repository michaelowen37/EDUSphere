// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// Hold the saved TEKS files to the Texas Education Agency's own text (pass ON, the accuracy read A1's first finding).
//
// In plain terms: docs/standards/tea-teks-*.txt were read in pass ON from Cornell's mirror of the Texas Administrative Code, and the
// mirror had joined words the agency prints apart ("textevidence" for "text evidence"), broken accented letters and turned two
// symbols into words. Three plan rows quoted those slips. TEA posts each chapter of the rules as a PDF
// (https://tea.texas.gov/laws-and-rules/sboe-rules-tac/sboe-tac-currently-effect/ch110a.pdf and so on), and this tool reads those
// PDFs' text and checks the saved files against it three ways:
//   1. every saved line (a code's words, and each strand's heading words) is found, word for word and spaced as printed, in its
//      section's text in the PDF;
//   2. every stretch of a section's knowledge and skills in the PDF is inside some saved line (only for the sections a file says it
//      holds whole, and a designator like "(A)" alone does not count), so nothing was left out.
//   3. every saved line stands at its own code in the PDF (pass ON's reads, B2's finding 9): the printed words follow the line's own
//      designator, "(B)" for 5.8B, inside its own statement and its own subsection. Checks 1 and 2 pass two lines whose words were
//      swapped, and a code written (b) where TEA prints (c), since every word is still in the section.
// node tools/teks-pdf-check.mjs --selftest runs the third check, with no PDF, on a small made section and on five wrong copies of it.
// With --write it also writes docs/standards/tea-teks-pdf-words.txt: every distinct word of the knowledge and skills of the saved
// sections as the PDFs print them. tests/coverage.test.mjs reads that list offline and fails on any word of a saved line that TEA
// does not print, which is how a joined word such as "textevidence" is kept out without the network.
//
// How a PDF's text is read: pdftotext -layout (poppler) turns each PDF into text; the running header and footer lines ("August 2019
// Update ... Page 3", "§110.A. Elementary") are dropped; a line ending in a single hyphen joins the next with no space (the PDFs wrap a
// hyphenated word at its hyphen, as in "multi-" and "paragraph"); and each section runs from its heading, "§110.2.", to the next.
// Curly quotes are read as straight ones on both sides.
// Social studies (pass ON, engineer L2) is the TEKS Adopted 2026, which TEA posts as PDFs of the adopted rules (26-10-113.pdf, 26-11-113-26.pdf
// and 26-11-113-27-28.pdf at https://tea.texas.gov/laws-and-rules/sboe-rules-tac/sboe-adopted/) until each takes effect, and in ch113c.pdf
// once it has. Those PDFs print each rule after a long preamble, so a section ends at the next heading or at the line that opens the
// preamble's legal notes. The edition's social studies skills stand in each section's introduction, so the saved lines that cite the
// introduction, 113.1(b)(8)(A), are looked for in the whole section, and the rest in its knowledge and skills as before.
// Run (with the PDFs downloaded into one folder, through the proxy):
//   node tools/teks-pdf-check.mjs <folder of chNNNx.pdf>           all three checks; exits 1 if a line differs, a stretch is missing or a line stands under another code
//   node tools/teks-pdf-check.mjs <folder of chNNNx.pdf> --write   the same, then writes the word list
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const STANDARDS = new URL('../docs/standards/', import.meta.url);
export const WORDS_FILE = 'tea-teks-pdf-words.txt';

// The same reading of a text on both sides: curly quotes straight, dashes as the PDFs mean them, one space between words.
export const plainText = (t) => String(t).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\u00a0/g, ' ')
  .replace(/\u2013/g, '-').replace(/\u2011/g, '-').replace(/\ua78c/g, "'").replace(/\u2014/g, '--').replace(/\s+/g, ' ').trim();

// A formula's raised and lowered characters. TEA prints ax² and ab^x with the 2 and the x raised, and a PDF's text layer flattens them
// to "ax2" and "abx", which a reader of the map would misread; so a saved line writes a raised or lowered digit as itself (², ₁), a
// raised letter after a caret (ab^x) and a lowered one after an underline (log_b). Before a line is looked for in the PDF its marks
// are flattened the same way, and the spaces round = and +, which the PDF drops beside a raised digit, are left out on both sides.
const FLAT = { '²': '2', '³': '3', '⁻': '-', '¹': '1', '₁': '1', '₂': '2' };
export const flatFormula = (t) => plainText(t).replace(/[²³⁻¹₁₂]/g, (c) => FLAT[c]).replace(/\^(?=\w)|(?<=log)_(?=\w)/g, '');
const pressed = (t) => flatFormula(t).replace(/\s*([=+])\s*/g, '$1');

// The words of a text, as the word list holds them: split at spaces and at a double hyphen, each word's leading and trailing marks
// taken off (letters, digits and the marks inside a word such as "a/b" and "multi-paragraph" stay), lower case.
export const wordsOf = (t) => flatFormula(t).split(/\s+|--/).map((w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').toLowerCase()).filter(Boolean);

// A saved file read into its sections: each "## § 110.2 - ..." heading starts a section; every other "## code words" heading and
// every "code<TAB>words" line is one of its lines.
export const savedSections = (text) => { const out = new Map(); let cur = null;
  for (const line of text.split('\n')) { const m = line.match(/^## § (\d+\.\d+) /); if (m) { cur = m[1]; out.set(cur, []); continue; }
    if (!line.trim() || line.startsWith('# ')) continue;
    if (line.startsWith('## ')) { const rest = line.slice(3); const sp = rest.indexOf(' '); out.get(cur).push({ code: rest.slice(0, sp), words: rest.slice(sp + 1) }); }
    else if (line.includes('\t')) out.get(cur).push({ code: line.slice(0, line.indexOf('\t')), words: line.slice(line.indexOf('\t') + 1) }); }
  return out; };

// The saved files this tool holds, and whether each holds its sections whole (so the second check reads them).
export const SAVED_TEKS = () => readdirSync(STANDARDS).filter((f) => /^tea-teks-.*\.txt$/.test(f) && f !== WORDS_FILE);
const WHOLE = new Set(['tea-teks-elar-k-8-2017.txt', 'tea-teks-science-k-8-2021.txt', 'tea-teks-elar-english-i-iv-2017.txt', 'tea-teks-science-high-school.txt',
  'tea-teks-math-grade-6-precalculus-2012.txt', 'tea-teks-health-grade-4-2020.txt', 'tea-teks-music-grade-4-2013.txt', 'tea-teks-technology-applications-grades-3-7-2022.txt',
  // Read in pass ON's second half, when every kindergarten to grade 12 plan but social studies was listed whole.
  'tea-teks-math-k-5-7-8-2012.txt', 'tea-teks-math-algebra-geometry-2012.txt', 'tea-teks-health-k-3-6-health-i-2020.txt', 'tea-teks-fine-arts-2013.txt',
  'tea-teks-technology-kindergarten-2022.txt', 'tea-teks-technology-grade-1-2022.txt', 'tea-teks-career-courses.txt', 'tea-teks-communication-applications.txt',
  'tea-teks-social-studies-k-8-2026.txt', 'tea-teks-social-studies-high-school-2026.txt', 'tea-teks-economics-2022.txt',
  'tea-teks-health-grade-1-2020.txt', 'tea-teks-physical-education-grade-1-2020.txt',
  // Grade 2's small subjects (pass RA).
  'tea-teks-health-grade-2-2020.txt', 'tea-teks-physical-education-grade-2-2020.txt', 'tea-teks-technology-grade-2-2022.txt', 'tea-teks-art-music-grade-2-2013.txt']);
// A saved line of the 2026 social studies introductions' skills, 113.1(b)(8)(A) or a paragraph heading 113.24(c)(5): its section's
// introduction is subsection (b) for kindergarten to grade 8 and (c) for high school, where the knowledge and skills are (d).
export const introSkill = (code) => /^113\.(?:[1-6]|2[1-3])\(b\)|^113\.(?:2[4-8]|32)\(c\)/.test(code);

// Where a saved line should stand in its section. Every code is read into its parts, "111.2(b)(2)(A)" and "K.2A.i" alike: the
// subsection when it is written, the statement's number, the letter and the numbered part. Then the section's printed text is searched
// for each line, and the words must follow the line's own designator and lie after its own statement's heading and before the next
// one's. The answer is one sentence for each line that does not. A line the first check could not find at all is left to that check.
export const codeParts = (code) => { let m = /^\d{3}\.\d+\(([a-e])\)\((\d+)\)(?:\(([A-Z]{1,2})\))?(?:\(([ivx]+)\))?$/.exec(code); if (m) return { sub: m[1], para: m[2], letter: m[3] || '', part: m[4] || '' };
  m = /^\w+\.(\d+)([A-Z]{0,2})(?:\.([ivx]+))?$/.exec(code); return m ? { sub: '', para: m[1], letter: m[2], part: m[3] || '' } : null; };
export const misplaced = (printed, rows) => { const t = pressed(printed); const out = [];
  // Every place `words` are printed right after the designator `mark`, from one point to another.
  const places = (words, mark, from, to) => { const w = pressed(words); const hits = []; for (let i = t.indexOf(w, from); i >= 0 && i < to; i = t.indexOf(w, i + 1)) if (!mark || t.slice(0, i).endsWith(`(${mark}) `)) hits.push(i); return hits; };
  const ksAt = t.indexOf('Knowledge and skills.'); const sub = (/\(([a-e])\) $/.exec(t.slice(0, ksAt)) || [])[1] || ''; const end = t.indexOf('Source:', ksAt) < 0 ? t.length : t.indexOf('Source:', ksAt);
  // The statements' headings first, each at its own number and in order, so each statement's stretch of the section is known.
  const lines = rows.map((r) => ({ ...r, ...(codeParts(r.code) || { odd: true }), intro: introSkill(r.code) })); const seen = new Set(); const heads = []; let from = ksAt;
  for (const l of lines) { if (l.odd) { out.push(`${l.code} is no code this tool can read`); continue; } if (l.intro) continue; if (l.sub && l.sub !== sub) { out.push(`${l.code} is written in subsection (${l.sub}), and TEA prints it in (${sub})`); continue; }
    if (!l.letter && !seen.has(l.para)) { seen.add(l.para); l.head = true; const at = places(l.words, l.para, from, end)[0]; if (at === undefined) { if (t.includes(pressed(l.words))) out.push(`${l.code}'s words are not printed after (${l.para})`); continue; } heads.push({ para: l.para, at }); from = at; } }
  let letterAt = null;
  for (const l of lines) { if (l.odd || l.head || (l.sub && !l.intro && l.sub !== sub) || !t.includes(pressed(l.words))) continue;
    if (l.intro) { if (l.letter && !places(l.words, l.part || l.letter, 0, t.length).length) out.push(`${l.code}'s words are not printed after (${l.part || l.letter})`); continue; }
    const h = heads.findIndex((x) => x.para === l.para); if (h < 0) { out.push(`${l.code} has no statement heading (${l.para}) before it`); continue; }
    const to = heads[h + 1] ? heads[h + 1].at : end; const at = places(l.words, l.part || l.letter, l.part && letterAt !== null ? letterAt : heads[h].at, to)[0];
    if (at === undefined) out.push(`${l.code}'s words are not printed after ${l.letter ? `(${l.part || l.letter})` : 'its heading'} in statement (${l.para})`); else if (l.letter && !l.part) letterAt = at; }
  return out; };

// One PDF's sections: the layout text cut at each section heading, page headers and footers dropped, wrapped lines joined.
const pdfSections = (pdf) => { const lay = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8', maxBuffer: 1 << 28 });
  const kept = lay.replace(/\f/g, '\n').split('\n').map((l) => l.trim()).filter((s) => !/^(\w+ \d{4} Update|Page \d+( of \d+)?)(\s+(Page \d+( of \d+)?|\w+ \d{4} Update))?$/.test(s)
    && !/\S\s{8,}§\d+\.[A-Z]\.$/.test(s) && !(/^§\d+\.[A-Z]\.\s+\S/.test(s) && s.split(/\s+/).length <= 4) && !/^(Elementary|Middle School|High School)\s+§\d+\.[A-Z]\.$/.test(s));
  const secs = new Map(); let cur = null; let buf = [];
  const close = () => { if (cur && buf.length > (secs.get(cur) || []).length) secs.set(cur, buf); };
  for (const s of kept) { if (/^(STATUTORY AUTHORITY\.|<\/?rule>|\*n$)/.test(s)) { close(); cur = null; buf = []; continue; } const m = s.match(/^§(\d+\.\d+)\.\s/); if (m) { close(); cur = m[1]; buf = []; } if (cur) buf.push(s); }
  close();
  return new Map([...secs].map(([k, lines]) => { let t = ''; for (const s of lines) { if (!s) continue; t += t.endsWith('-') && !t.endsWith('--') ? s : (t ? ' ' : '') + s; } return [k, plainText(t)]; })); };

// The third check on a small made section: right as it stands, and wrong five ways that the first two checks let through.
export const selfTest = () => {
  const printed = '§999.1. Made. (a) Introduction. (1) Words. (b) Knowledge and skills. (1) Counting. The student is expected to: (A) count to ten; (B) name a coin; and (C) show: (i) a line; and (ii) a curve. (2) Coins. The student is expected to: (A) sort coins by size; and (B) weigh a coin. Source: The provisions.';
  const right = [['999.1(b)(1)', 'Counting. The student is expected to:'], ['999.1(b)(1)(A)', 'count to ten;'], ['999.1(b)(1)(B)', 'name a coin; and'], ['999.1(b)(1)(C)', 'show: (i) a line; and (ii) a curve.'], ['999.1(b)(1)(C)(i)', 'a line; and'], ['999.1(b)(1)(C)(ii)', 'a curve.'],
    ['999.1(b)(2)', 'Coins. The student is expected to:'], ['999.1(b)(2)(A)', 'sort coins by size; and'], ['999.1(b)(2)(B)', 'weigh a coin.']].map(([code, words]) => ({ code, words }));
  const change = (how) => { const rows = right.map((r) => ({ ...r })); how(rows); return misplaced(printed, rows).length; };
  const planted = { 'two lines with their words swapped': change((r) => { [r[1].words, r[2].words] = [r[2].words, r[1].words]; }), 'a line written in subsection (c)': change((r) => { r[1].code = '999.1(c)(1)(A)'; }),
    'a letter TEA does not print': change((r) => { r[8].code = '999.1(b)(2)(E)'; }), 'a line under another statement': change((r) => { r[7].code = '999.1(b)(1)(A)'; }), 'two numbered parts swapped': change((r) => { [r[4].words, r[5].words] = [r[5].words, r[4].words]; }) };
  const passed = Object.keys(planted).filter((k) => !planted[k]); const clean = misplaced(printed, right); return { ok: !passed.length && !clean.length, passed, clean }; };

if (process.argv[1] && process.argv[1].endsWith('teks-pdf-check.mjs') && process.argv.includes('--selftest')) {
  const r = selfTest(); console.log(r.ok ? 'PASS - the designator check passes a made section as it stands and catches five wrong copies of it.' : `FAIL - ${[...r.passed.map((k) => `missed: ${k}`), ...r.clean].join('; ')}`); process.exitCode = r.ok ? 0 : 1;
} else if (process.argv[1] && process.argv[1].endsWith('teks-pdf-check.mjs')) {
  const folder = process.argv[2]; if (!folder || folder.startsWith('--')) { console.log('Give the folder of TEA chapter PDFs (ch110a.pdf ..., and 26-10-113.pdf ... for a rule not yet in its chapter).'); process.exit(2); }
  const pdfText = new Map(); for (const f of readdirSync(folder).filter((f) => /^(ch\d+[a-z]|\d\d-\d\d-\d{3}[\d-]*)\.pdf$/.test(f))) for (const [k, v] of pdfSections(`${folder}/${f}`)) if (!pdfText.has(k) || v.length > pdfText.get(k).length) pdfText.set(k, v);
  let lines = 0; const differ = []; const missing = []; const moved = []; const words = new Set();
  for (const f of SAVED_TEKS()) { const secs = savedSections(readFileSync(new URL(f, STANDARDS), 'utf8'));
    for (const [sec, rows] of secs) { const printed = pdfText.get(sec); if (!printed) { differ.push(`${f}: §${sec} is in no PDF given`); continue; }
      const t = pressed(printed); const from = printed.indexOf('Knowledge and skills.'); const to = printed.indexOf('Source:', from);
      wordsOf(printed.slice(from, to < 0 ? printed.length : to)).forEach((w) => words.add(w));
      const ks = t.indexOf('Knowledge and skills.'); const end = t.indexOf('Source:', ks) < 0 ? t.length : t.indexOf('Source:', ks);
      // The skills a 2026 introduction lists are saved lines too, so the words TEA prints there join the list, read from the PDF.
      for (const r of rows) if (introSkill(r.code)) { const w = plainText(r.words); if (plainText(printed).includes(w)) wordsOf(w).forEach((x) => words.add(x)); }
      misplaced(printed, rows).forEach((x) => moved.push(`${f} ${x}`));
      const covered = new Uint8Array(t.length);
      for (const r of rows) { lines += 1; const w = pressed(r.words); const at = t.indexOf(w, introSkill(r.code) ? 0 : ks); if (at < 0) differ.push(`${f} ${r.code}: "${w.slice(0, 160)}" is not TEA's text`); else covered.fill(1, at, at + w.length); }
      if (WHOLE.has(f)) { let run = ''; const gaps = []; for (let i = ks + 'Knowledge and skills.'.length; i <= end; i++) { if (i < end && !covered[i]) run += t[i]; else { if (run.trim() && !/^(\([0-9a-zA-Z]+\)\s*)+$/.test(run.trim())) gaps.push(run.trim()); run = ''; } }
        gaps.forEach((g) => missing.push(`${f} §${sec}: "${g.slice(0, 160)}" is in no saved line`)); } } }
  console.log(`${lines} saved lines read against ${pdfText.size} sections of TEA's PDFs: ${differ.length} differ, ${missing.length} stretches of TEA's text in no saved line, ${moved.length} lines away from their own code.`);
  [...differ, ...missing, ...moved].forEach((x) => console.log('  ' + x));
  if (process.argv.includes('--write')) {
    const list = [...words].sort();
    writeFileSync(new URL(WORDS_FILE, STANDARDS), `# Every distinct word of the knowledge and skills of the TEKS sections saved in docs/standards/tea-teks-*.txt, as the Texas Education Agency's chapter PDFs print them (tools/teks-pdf-check.mjs --write; read ${new Date().toISOString().slice(0, 10)}). One word a line, lower case, its leading and trailing marks taken off. tests/coverage.test.mjs fails on any word of a saved line that is not here.\n${list.join('\n')}\n`);
    console.log(`wrote docs/standards/${WORDS_FILE} (${list.length} words)`); }
  process.exitCode = differ.length || missing.length || moved.length ? 1 : 0; }
