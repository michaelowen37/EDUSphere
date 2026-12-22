// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// Hold the saved TEKS files to the Texas Education Agency's own text (pass ON, the accuracy read A1's first finding).
//
// In plain terms: docs/standards/tea-teks-*.txt were read in pass ON from Cornell's mirror of the Texas Administrative Code, and the
// mirror had joined words the agency prints apart ("textevidence" for "text evidence"), broken accented letters and turned two
// symbols into words. Three plan rows quoted those slips. TEA posts each chapter of the rules as a PDF
// (https://tea.texas.gov/laws-and-rules/sboe-rules-tac/sboe-tac-currently-effect/ch110a.pdf and so on), and this tool reads those
// PDFs' text and checks the saved files against it both ways:
//   1. every saved line (a code's words, and each strand's heading words) is found, word for word and spaced as printed, in its
//      section's text in the PDF;
//   2. every stretch of a section's knowledge and skills in the PDF is inside some saved line (only for the sections a file says it
//      holds whole, and a designator like "(A)" alone does not count), so nothing was left out.
// With --write it also writes docs/standards/tea-teks-pdf-words.txt: every distinct word of the knowledge and skills of the saved
// sections as the PDFs print them. tests/coverage.test.mjs reads that list offline and fails on any word of a saved line that TEA
// does not print, which is how a joined word such as "textevidence" is kept out without the network.
//
// How a PDF's text is read: pdftotext -layout (poppler) turns each PDF into text; the running header and footer lines ("August 2019
// Update ... Page 3", "§110.A. Elementary") are dropped; a line ending in a single hyphen joins the next with no space (the PDFs wrap a
// hyphenated word at its hyphen, as in "multi-" and "paragraph"); and each section runs from its heading, "§110.2.", to the next.
// Curly quotes are read as straight ones on both sides.
// Run (with the PDFs downloaded into one folder, through the proxy):
//   node tools/teks-pdf-check.mjs <folder of chNNNx.pdf>           both checks; exits 1 if a line differs or a stretch is missing
//   node tools/teks-pdf-check.mjs <folder of chNNNx.pdf> --write   the same, then writes the word list
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const STANDARDS = new URL('../docs/standards/', import.meta.url);
export const WORDS_FILE = 'tea-teks-pdf-words.txt';

// The same reading of a text on both sides: curly quotes straight, dashes as the PDFs mean them, one space between words.
export const plainText = (t) => String(t).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\u00a0/g, ' ')
  .replace(/\u2013/g, '-').replace(/\u2014/g, '--').replace(/\s+/g, ' ').trim();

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
  'tea-teks-technology-kindergarten-2022.txt', 'tea-teks-career-courses.txt', 'tea-teks-communication-applications.txt']);

// One PDF's sections: the layout text cut at each section heading, page headers and footers dropped, wrapped lines joined.
const pdfSections = (pdf) => { const lay = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8', maxBuffer: 1 << 28 });
  const kept = lay.replace(/\f/g, '\n').split('\n').map((l) => l.trim()).filter((s) => !/^(\w+ \d{4} Update|Page \d+( of \d+)?)(\s+(Page \d+( of \d+)?|\w+ \d{4} Update))?$/.test(s)
    && !/\S\s{8,}§\d+\.[A-Z]\.$/.test(s) && !(/^§\d+\.[A-Z]\.\s+\S/.test(s) && s.split(/\s+/).length <= 4) && !/^(Elementary|Middle School|High School)\s+§\d+\.[A-Z]\.$/.test(s));
  const secs = new Map(); let cur = null; let buf = [];
  const close = () => { if (cur && buf.length > (secs.get(cur) || []).length) secs.set(cur, buf); };
  for (const s of kept) { const m = s.match(/^§(\d+\.\d+)\.\s/); if (m) { close(); cur = m[1]; buf = []; } if (cur) buf.push(s); }
  close();
  return new Map([...secs].map(([k, lines]) => { let t = ''; for (const s of lines) { if (!s) continue; t += t.endsWith('-') && !t.endsWith('--') ? s : (t ? ' ' : '') + s; } return [k, plainText(t)]; })); };

if (process.argv[1] && process.argv[1].endsWith('teks-pdf-check.mjs')) {
  const folder = process.argv[2]; if (!folder || folder.startsWith('--')) { console.log('Give the folder of TEA chapter PDFs (ch110a.pdf ...).'); process.exit(2); }
  const pdfText = new Map(); for (const f of readdirSync(folder).filter((f) => /^ch\d+[a-z]\.pdf$/.test(f))) for (const [k, v] of pdfSections(`${folder}/${f}`)) if (!pdfText.has(k) || v.length > pdfText.get(k).length) pdfText.set(k, v);
  let lines = 0; const differ = []; const missing = []; const words = new Set();
  for (const f of SAVED_TEKS()) { const secs = savedSections(readFileSync(new URL(f, STANDARDS), 'utf8'));
    for (const [sec, rows] of secs) { const printed = pdfText.get(sec); if (!printed) { differ.push(`${f}: §${sec} is in no PDF given`); continue; }
      const t = pressed(printed); const from = printed.indexOf('Knowledge and skills.'); const to = printed.indexOf('Source:', from);
      wordsOf(printed.slice(from, to < 0 ? printed.length : to)).forEach((w) => words.add(w));
      const ks = t.indexOf('Knowledge and skills.'); const end = t.indexOf('Source:', ks) < 0 ? t.length : t.indexOf('Source:', ks);
      const covered = new Uint8Array(t.length);
      for (const r of rows) { lines += 1; const w = pressed(r.words); const at = t.indexOf(w, ks); if (at < 0) differ.push(`${f} ${r.code}: "${w.slice(0, 160)}" is not TEA's text`); else covered.fill(1, at, at + w.length); }
      if (WHOLE.has(f)) { let run = ''; const gaps = []; for (let i = ks + 'Knowledge and skills.'.length; i <= end; i++) { if (i < end && !covered[i]) run += t[i]; else { if (run.trim() && !/^(\([0-9a-zA-Z]+\)\s*)+$/.test(run.trim())) gaps.push(run.trim()); run = ''; } }
        gaps.forEach((g) => missing.push(`${f} §${sec}: "${g.slice(0, 160)}" is in no saved line`)); } } }
  console.log(`${lines} saved lines read against ${pdfText.size} sections of TEA's PDFs: ${differ.length} differ, ${missing.length} stretches of TEA's text in no saved line.`);
  [...differ, ...missing].forEach((x) => console.log('  ' + x));
  if (process.argv.includes('--write')) {
    const list = [...words].sort();
    writeFileSync(new URL(WORDS_FILE, STANDARDS), `# Every distinct word of the knowledge and skills of the TEKS sections saved in docs/standards/tea-teks-*.txt, as the Texas Education Agency's chapter PDFs print them (tools/teks-pdf-check.mjs --write; read ${new Date().toISOString().slice(0, 10)}). One word a line, lower case, its leading and trailing marks taken off. tests/coverage.test.mjs fails on any word of a saved line that is not here.\n${list.join('\n')}\n`);
    console.log(`wrote docs/standards/${WORDS_FILE} (${list.length} words)`); }
  process.exitCode = differ.length || missing.length ? 1 : 0; }
