// The rules audit and the algorithms note never drift from the code (pass LR, Mikey: "never forget"). In plain terms: it
// checks that the educator sentences listed in docs/RULES-AUDIT.md are exactly what the code writes today, that both docs
// state the review timings the code uses, and that every student-facing phrase the audit quotes is still on screen.
import { readFileSync } from 'node:fs';
import * as L from '../src/logic.mjs';
import { sentencesBlock } from '../tools/audit-sentences.mjs';
let passed = 0; let failed = 0;
const ok = (name, cond, info) => { if (cond) { passed++; console.log('PASS - ' + name); } else { failed++; console.log('FAIL - ' + name + (info ? '  ' + info : '')); } };
const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
const algo = readFileSync(new URL('../docs/ALGORITHMS.md', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../src/ui.jsx', import.meta.url), 'utf8');
const a = audit.indexOf('<!-- sentences:start'); const b = audit.indexOf('<!-- sentences:end -->');
// Since pass NQ (Mikey's answer to Q116, "Q116 - A") section 2 is the app as it stands, rewritten once, and its old heading and lines, as
// pass NP left them, are kept word for word in docs/RULES-AUDIT-HISTORY.md (held by the pass NQ block at the end of this test). The checks
// that read a corrected line of the old section 2 read it there: withOldSection2 gives the rules audit with the old section 2 in place of
// the new, or the audit as it is if either is missing (and then those checks fail, as they should).
const OLD_SECTION_2 = "RULES-AUDIT section 2 as pass NP left it, before pass NQ rewrote it at Mikey's word, word for word";
const withOldSection2 = (auditText, histText) => { const o = `<!-- ${OLD_SECTION_2}: begin -->\n`; const ia = histText.indexOf(o); const ib = histText.indexOf(`<!-- ${OLD_SECTION_2}: end -->`);
  const i2 = auditText.indexOf('\n## 2. The product'); const i3 = auditText.indexOf('\n## 3. Writing: stories');
  return ia >= 0 && ib > ia && i2 >= 0 && i3 > i2 ? auditText.slice(0, i2 + 1) + histText.slice(ia + o.length, ib) + auditText.slice(i3) : auditText; };
// Since pass NX (Mikey's answer to Q117, "Q117 - A") a long row's lists by pass are moved word for word to
// docs/RULES-AUDIT-HISTORY.md's pass NX block for Q117: the row keeps its rule and its cells, one line stands where its lists
// stood saying where they went, and the changes of later passes are named after that line. The checks that read a moved list
// read it where it stood: withMovedRows gives the text with that one line of each moved row put back as the lists it stands
// for, from the block, or the text as it is where the block is missing or a row's kept words no longer open its old row there
// (and then those checks fail, as they should). auditMoved is the rules audit read that way; everything else in it is today's.
const MOVED_Q117 = "RULES-AUDIT rows as pass NW left them, before pass NX moved their lists by pass at Mikey's answer to Q117, word for word";
const MOVED_LINE = / From pass [A-Z]{2} to pass [A-Z]{2} this row named each [^|]*? in lists, pass by pass, which moved word for word in pass NX to docs\/RULES-AUDIT-HISTORY\.md's pass NX block for Q117 \(Mikey's answer to Q117, "Q117 - A"\); it names each from pass NX on here\./;
const movedOld = (histText) => { const o = `<!-- ${MOVED_Q117}: begin -->\n`; const ia = histText.indexOf(o); const ib = histText.indexOf(`<!-- ${MOVED_Q117}: end -->`);
  return ia >= 0 && ib > ia ? histText.slice(ia + o.length, ib).split('\n').filter((l) => l.startsWith('| **')) : []; };
const withMovedRows = (text, histText) => { const lines = text.split('\n');
  for (const old of movedOld(histText)) { const title = old.slice(0, old.indexOf(':**') + 3); const k = lines.findIndex((l) => l.startsWith(title));
    const m = k < 0 ? null : lines[k].match(MOVED_LINE); if (!m) continue;
    const keep = lines[k].slice(0, m.index); const oldRule = old.slice(0, old.indexOf(' | ', 3));   // its rule cell: kept words, then its lists
    if (oldRule.startsWith(keep + ' ')) lines[k] = oldRule + lines[k].slice(m.index + m[0].length); }
  return lines.join('\n'); };
const auditMoved = withMovedRows(audit, readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'));
// Since pass OH (the stale CLAUDE lines docs/NEW-CHAT.md listed on December 10, 2026, corrected under Mikey's standing word of pass NG
// on CLAUDE.md) ten lines of CLAUDE.md and its part two say a pull request, app.js and dist/index.html, about four hours and the 2026
// TEKS, and their words as pass OG left them are kept word for word in docs/CLAUDE-HISTORY.md's two pass OH blocks (ohBlock). The older
// checks that pin check.sh's time as pass NQ wrote it read it through asOGTimes, which puts pass OG's words on the time back in place of
// pass OH's, phrase by phrase (OH_TIMES), and nothing else, so their plants still read the rest of each line as it stands; pass OH's own
// check, at the end of this test, holds each block by its digest and each of its time lines to today's line with these phrases put back.
const OH_CLAUDE = { manual: "CLAUDE.md lines as pass OG left them, before pass OH changed them, word for word", part2: "CLAUDE-PART-2.md lines as pass OG left them, before pass OH changed them, word for word" };
const ohBlock = (histText, which) => { const o = `<!-- ${OH_CLAUDE[which]}: begin -->\n`; const ia = histText.indexOf(o); const ib = histText.indexOf(`\n<!-- ${OH_CLAUDE[which]}: end -->`); return ia >= 0 && ib > ia ? histText.slice(ia + o.length, ib) : ''; };
const OH_TIMES = [["`./check.sh`, which takes about four hours,", "`./check.sh`, which takes about three hours,"],
  ["about four hours (245 minutes in pass OF's run)", "about three hours (187 minutes in pass NP's final run and 191 in pass NQ's mid-pass run)"],
  ["it takes about four hours (245 minutes in pass OF's run and 254 in pass OG's;", "it takes about three hours (187 minutes in pass NP's final run and 191 in pass NQ's mid-pass run;"],
  // Since pass QR a pass's run is started in lanes (tools/check-lanes.mjs); the older checks read part two's start command without them.
  ["./check.sh --lanes 3 > /tmp/check.log", "./check.sh > /tmp/check.log"]];
const asOGTimes = (text) => OH_TIMES.reduce((s, [now, was]) => s.split(now).join(was), text);
// Since pass OL (Mikey's answer to Q158, "Q158 - A": in build mode check.sh runs once, whole, at a pass's end, with the ten-minute
// pre-check after the first build) two of those time lines, CLAUDE.md's reading order and Commands lines, say when check.sh runs in
// new words; pass OH's check reads them through asOKRuns first, which puts pass OK's words on when it runs back, phrase by phrase
// (OL_RUNS), and nothing else; pass OL's own check, at the end of this test, holds their pass OK words by a digest.
const OL_RUNS = [["once, whole, at a pass's end (in build mode, Mikey's answer to Q158, pass OL), with its ten-minute pre-check (check.sh's steps 2 to 9 and the standalone page) after the first build.", "once a pass's first build is in and again at its end."],
  ["once, whole, at a pass's end (in build mode, Mikey's answer to Q158, pass OL), after the ten-minute pre-check (its steps 2 to 9 and the standalone page) has run on the first build,", "once a pass's first build is in and again at its end,"]];
const asOKRuns = (text) => OL_RUNS.reduce((s, [now, was]) => s.split(now).join(was), text);
ok('the rules audit lists the Quick Review sentences exactly as the code writes them (fix: node tools/audit-sentences.mjs --write)', a >= 0 && b > a && audit.slice(a, b + '<!-- sentences:end -->'.length) === sentencesBlock());
for (const [doc, name] of [[audit, 'rules audit'], [algo, 'algorithms note']]) {
  ok(`the ${name} states the first review at ${L.LIGHT_REVIEW_FIRST_DAYS} calendar days`, doc.includes(`${L.LIGHT_REVIEW_FIRST_DAYS} calendar days`));
  ok(`the ${name} states the near-pass retry at ${L.LIGHT_REVIEW_RETRY_DAYS} days`, doc.includes(`${L.LIGHT_REVIEW_RETRY_DAYS} days later`));
  ok(`the ${name} states ${L.LIGHT_REVIEWS_PER_DAY} reviews a day`, doc.includes(`LIGHT_REVIEWS_PER_DAY = ${L.LIGHT_REVIEWS_PER_DAY}`));
}
// Words a student or educator reads, quoted in the audit; each must still be in the code and in the audit.
const WORDS = [
  'First, A Quick Review', 'One More Quick Review', "Five quick review questions from a module you've mastered long ago.", 'Your lessons come right after!',
  'That one is yours to keep!', 'We will look back at it once more soon.', "It's open again on your list so you can go back through it any time.",
  "You've mastered this once before but one of your reviews prompted a refresher.", 'You moved on from this one for now. It will come back later for a fresh try.',
  'A question from an earlier module', 'Practice Reviews are impromptu quizzes that appear weeks after a student masters a concept.',
  'Review quizzes are capped at two per day and students will never see a PASS or FAIL.', 'Move Forward',
];
// The four Wonder voices (pass LY, Mikey's words): each name and label is in the code and in the rules audit.
{
  const logic = readFileSync(new URL('../src/logic.mjs', import.meta.url), 'utf8');
  for (const w of ["name: 'Frederick', role: 'The Scientist'", "name: 'Chloe', role: 'The Artist'", "name: 'Georgette', role: 'The Grandparent of Faith'", "name: 'Mike', role: 'The Skeptic'"]) {
    const [, n, r] = w.match(/name: '(.*)', role: '(.*)'/);
    ok(`the Wonder voice ${n}, ${r}, is in the code and in the rules audit`, logic.includes(w) && audit.includes(`${n} (${r})`));
  }
}
// Every part of the start-chat doc has a check (pass LZ, Mikey: can every main item on it be delegated to a separate agent?):
// each section of docs/NEW-CHAT.md has a row in the map in docs/INDEPENDENT-CHECKS.md, every row names a check, and every
// check named has its brief there, so a section added to NEW-CHAT without a check, or a check without a brief, fails here.
{
  const newChat = readFileSync(new URL('../docs/NEW-CHAT.md', import.meta.url), 'utf8');
  const checks = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8');
  const sections = [...newChat.matchAll(/^## (.+)$/gm)].map((m) => m[1].replace(/\s*\([^)]*\)$/, '').trim());
  const at = checks.indexOf('## Who checks each part of NEW-CHAT');
  const map = at < 0 ? '' : checks.slice(at, checks.indexOf('\n## ', at + 5));
  const rows = [...map.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|$/gm)].map((m) => [m[1].trim(), m[2]]).filter(([name]) => name !== 'NEW-CHAT section');
  const unmapped = sections.filter((s) => !rows.some(([name]) => name === s));
  ok('every section of NEW-CHAT has a row in the checks map (docs/INDEPENDENT-CHECKS.md)', sections.length >= 10 && unmapped.length === 0, unmapped.join('; '));
  const NAMES = /[Tt]he (story flow brief|story brief|picture brief|screen brief|lesson brief|Wonder brief|game brief|code brief|accuracy check|alignment read|final read)/g;
  const bare = rows.filter(([, who]) => [...who.matchAll(NAMES)].length === 0).map(([name]) => name);
  const named = new Set(rows.flatMap(([, who]) => [...who.matchAll(NAMES)].map((m) => m[1])));
  const missing = [...named].filter((n) => !new RegExp(`^## The ${n}$`, 'm').test(checks));
  ok('every row of the checks map names a check, and every check it names has its brief', named.size >= 8 && bare.length === 0 && missing.length === 0, [...bare, ...missing].join('; '));
}
for (const w of WORDS) ok(`on screen and in the rules audit: "${w}"`, ui.includes(w) && audit.includes(w), (ui.includes(w) ? '' : 'missing from src/ui.jsx; ') + (audit.includes(w) ? '' : 'missing from the rules audit'));
// Mikey's words that logic writes for the educator (pass MB): each is in src/logic.mjs and quoted in the rules audit.
{
  const logic = readFileSync(new URL('../src/logic.mjs', import.meta.url), 'utf8');
  for (const w of ['Guessing, low confidence, multiple failed attempts and unusually slow progression pushes a student higher up the list.',
    'Game breaks taken: ', "Playing is still learning as concepts are woven into objectives but these are never marked on a student's transcript.",
    'Elective stories: ', 'Every module pairs with a short story and every course with a long.', "After these stories unlock, they're available to re-read.",
    'has read through a story more times than required.']) ok(`in the code and in the rules audit: "${w.trim()}"`, logic.includes(w) && audit.includes(w.trim()), (logic.includes(w) ? '' : 'missing from src/logic.mjs; ') + (audit.includes(w.trim()) ? '' : 'missing from the rules audit'));
}
// What each pass learned (Mikey, pass MB: "For each pass we do, if you learn anything new that should be remembered forever,
// please update the documentation, agent tasks, tests etc for future passes and let me know what changed."): the newest entry
// in docs/DECISIONS.md, from pass MB on, carries a bullet starting "For future passes" that names what changed.
{
  const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8');
  const heads = [...dec.matchAll(/^## (\d{4}-\d{2}-\d{2})[^\n]*$/gm)];
  const last = heads[heads.length - 1];
  const code = last ? ((last[0].match(/\(pass ([A-Z]{2})\)/) || [])[1] || '') : '';
  const end = last ? dec.indexOf('\n## ', last.index + 5) : -1;
  const body = last ? dec.slice(last.index, end < 0 ? dec.length : end) : '';
  ok(`the newest dated DECISIONS entry names its pass (pass ${code || '?'})`, !!code, last ? last[0].slice(0, 80) : 'no dated entry');
  ok(`the newest DECISIONS entry (pass ${code || '?'}) says what changed for future passes`, !!code && (code < 'MB' || /^- For future passes\b/m.test(body)), 'add a bullet "- For future passes: ..." naming the docs, briefs, tests and tools this pass changed, or saying nothing new');
}
// Numbered questions for Mikey (pass MD, his words: "Maybe just give them a number so I can say 1. Answer.  2. Answer"): every
// open question in docs/RULES-AUDIT.md section 11 carries Q<n> once, the numbers run from Q1 with none missing (a number is
// never reused or renumbered, and an answered one keeps its number), and docs/NEW-CHAT.md's short list names only numbers
// section 11 has, each once, with every open one of section 11 either listed or named as answered.
{
  const newChat = readFileSync(new URL('../docs/NEW-CHAT.md', import.meta.url), 'utf8');
  const s = audit.indexOf('## 11. Open items that need Mikey'); const e = audit.indexOf('\n## ', s + 5);
  const sec = audit.slice(s, e < 0 ? audit.length : e);
  const nums = [...sec.matchAll(/^- Q(\d+)\. /gm)].map((m) => Number(m[1]));
  const dup = nums.filter((n, i) => nums.indexOf(n) !== i);
  const gaps = nums.length ? Array.from({ length: Math.max(...nums) }, (_, i) => i + 1).filter((n) => !nums.includes(n)) : [1];
  ok('every open question in the rules audit carries one number, from Q1 up with none missing or repeated', nums.length >= 16 && dup.length === 0 && gaps.length === 0, `repeated ${dup.join(',')} missing ${gaps.join(',')}`);
  const q = newChat.indexOf('## Questions for Mikey'); const qe = newChat.indexOf('\n## ', q + 5);
  const list = newChat.slice(q, qe < 0 ? newChat.length : qe);
  const listed = [...list.matchAll(/^- Q(\d+)\. /gm)].map((m) => Number(m[1]));
  const answeredLine = (list.match(/^Answered: (.*)$/m) || [])[1] || '';
  const answered = [...answeredLine.matchAll(/Q(\d+)/g)].map((m) => Number(m[1]));
  const unknown = [...listed, ...answered].filter((n) => !nums.includes(n));
  const twice = listed.filter((n, i) => listed.indexOf(n) !== i || answered.includes(n));
  const dropped = nums.filter((n) => !listed.includes(n) && !answered.includes(n));
  ok("NEW-CHAT's short list names each of the rules audit's questions once, as open or as answered", unknown.length === 0 && twice.length === 0 && dropped.length === 0, `unknown ${unknown.join(',')} twice ${twice.join(',')} dropped ${dropped.join(',')}`);
  const answeredOpen = answered.filter((n) => !new RegExp(`^- Q${n}\\. Answered in pass`, 'm').test(sec));
  ok('a question NEW-CHAT calls answered carries its answer in the rules audit', answeredOpen.length === 0, answeredOpen.join(','));
  // And the other way (pass MS: Q73 to Q76 were answered in the rules audit while NEW-CHAT's short list still listed them as open, and
  // every check passed): a question NEW-CHAT lists as open is open in the rules audit, not answered there.
  const answeredIn = (s, ls = listed) => ls.filter((n) => new RegExp(`^- Q${n}\\. Answered in pass`, 'm').test(s));
  const listedAnswered = answeredIn(sec);
  // Near miss (round three's code read: the check ran none): the rules audit with the first open question answered there, as Q73 to
  // Q76 were while NEW-CHAT still listed them. With no question open, the near miss plants one of its own, so a pass that leaves none
  // open still proves the check (pass MU: these two near misses needed an open question, so a pass with none would have failed).
  const firstOpen = listed.length ? listed[0] : Math.max(0, ...nums) + 1; const base = listed.length ? sec : `${sec}\n- Q${firstOpen}. A question planted for the near miss.`;
  const planted = base.replace(new RegExp(`^- Q${firstOpen}\\. `, 'm'), `- Q${firstOpen}. Answered in pass ZZ. `);
  const plantCaught = answeredIn(planted, listed.length ? listed : [firstOpen]).includes(firstOpen);
  ok('a question NEW-CHAT lists as open is still open in the rules audit (pass MS; the near miss caught)', listedAnswered.length === 0 && plantCaught, listedAnswered.join(','));
  // Every open question is named in When to start the next new chat too, where Mikey reads which answers to send (pass MS, round
  // four's docs read: Q79 was left out there and in the commit message, the second time after pass MO's round five left out Q58). A
  // range ("Q77 to Q79") names every number in it. Near miss: the section with Q79 dropped.
  const covered = (s) => { const out = new Set(); for (const m of s.matchAll(/Q(\d+) to Q(\d+)/g)) for (let n = Number(m[1]); n <= Number(m[2]); n++) out.add(n); for (const m of s.matchAll(/Q(\d+)/g)) out.add(Number(m[1])); return out; };
  const w = newChat.indexOf('## When to start the next new chat'); const when = w < 0 ? '' : newChat.slice(w, (newChat.indexOf('\n## ', w + 5) + 1 || newChat.length + 1) - 1);
  const unnamed = (s, ls = listed) => ls.filter((n) => !covered(s).has(n));
  // With no question open, the near miss plants one named in the section and then drops it (pass MU, as above).
  const last = listed.length ? Math.max(...listed) : Math.max(0, ...nums) + 1; const whenOpen = listed.length ? when : `${when} (Q${last})`; const openNow = listed.length ? listed : [last];
  const withoutLast = whenOpen.split(`Q${last}`).join('Q0').replace(new RegExp(`Q(\\d+) to Q0`, 'g'), 'Q$1');
  ok('every open question is named in When to start the next new chat, ranges counted (pass MS; the near miss caught)', when.length > 100 && unnamed(when).length === 0 && unnamed(whenOpen, openNow).length === 0 && unnamed(withoutLast, openNow).includes(last), unnamed(when).join(','));
}
// An answered question is never called open again (pass MI, the alignment read: Q27, Q30, Q31 and Q32 were answered while
// docs, comments and tests still said Q30 was waiting on Mikey or the light theme kept its gold until Q32 was settled, which a
// new chat would believe). Every doc but
// DECISIONS (history) and RULES-AUDIT section 11 (the questions themselves), the README, the skills and agents, and src, tests and tools are read. Until pass MM
// CLAUDE.md was left out, since its old lines stood beside the later lines that settled them; since pass MM it is the short manual
// and is read, and its old lines live in docs/CLAUDE-HISTORY.md, which is left out like DECISIONS (and docs/NEW-CHAT-HISTORY.md).
{ const { readdirSync } = await import('node:fs');
  const s11 = audit.indexOf('## 11. Open items that need Mikey'); const e11 = audit.indexOf('\n## ', s11 + 5);
  const answeredNums = new Set([...audit.slice(s11, e11 < 0 ? audit.length : e11).matchAll(/^- Q(\d+)\. Answered in pass/gm)].map((m) => Number(m[1])));
  const files = [];
  // Since the second read of the late fixes: every doc but DECISIONS, the README, and the skills' and agents' briefs too.
  for (const [dir, ext] of [['../docs/', '.md'], ['../src/', ''], ['../tools/', '.mjs'], ['./', '.mjs'], ['./e2e/', '.mjs'], ['../.claude/agents/', '.md']]) {
    for (const f of readdirSync(new URL(dir, import.meta.url))) if (f.endsWith(ext) && !['DECISIONS.md', 'CLAUDE-HISTORY.md', 'NEW-CHAT-HISTORY.md', 'RULES-AUDIT-HISTORY.md'].includes(f) && !/\.(csv|json|png|svg)$/.test(f) && (ext || /\.(mjs|jsx)$/.test(f))) files.push(new URL(dir + f, import.meta.url));
  }
  files.push(new URL('../README.md', import.meta.url));
  // Since pass MM CLAUDE.md is the short manual with no replaced lines, so it is read too; its old lines live in the history. Since
  // pass MS its second part too.
  files.push(new URL('../CLAUDE.md', import.meta.url)); files.push(new URL('../CLAUDE-PART-2.md', import.meta.url)); files.push(new URL('../CLAUDE-PART-3.md', import.meta.url));   // part three since pass NG
  for (const d of readdirSync(new URL('../.claude/skills/', import.meta.url))) { try { files.push(...readdirSync(new URL(`../.claude/skills/${d}/`, import.meta.url)).filter((f) => f.endsWith('.md')).map((f) => new URL(`../.claude/skills/${d}/${f}`, import.meta.url))); } catch (e) { /* a file, not a folder */ } }
  const stale = [];
  for (const u of files) {
    let t = readFileSync(u, 'utf8'); if (u.pathname.endsWith('RULES-AUDIT.md')) t = t.slice(0, s11) + t.slice(e11 < 0 ? t.length : e11);
    // The phrasings a stale line has taken so far; when another turns up, it joins this list (the second read found the last two).
    for (const m of t.matchAll(/\(?Q(\d+) asks\b|until (?:Mikey )?answers Q(\d+)|until Q(\d+) is answered|waiting (?:on|for) Q(\d+)|(?:keeps its look|is frozen|still does[^.;,]{0,30}),? \(?Q(\d+)\b/g)) { const n = Number(m[1] || m[2] || m[3] || m[4] || m[5]); if (answeredNums.has(n)) stale.push(`${u.pathname.split('/').slice(-2).join('/')}: ${m[0]}`); }
  }
  ok('no doc, source, test or tool still calls an answered question open', answeredNums.size >= 30 && stale.length === 0, stale.slice(0, 8).join('; '));
}
// The answered questions' history (pass MN, Mikey's answer to Q52, "Q52 - B"): every answered question of section 11 moved word
// for word to docs/RULES-AUDIT-HISTORY.md, whose text between its markers must hash to the digest below, so nothing moved can be
// lost or edited; section 11 keeps one line for each answered question (its number, Mikey's answer word for word and where its
// rule now lives, never the question as it stood), and every answered number there has its full text in the history.
{
  const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8');
  const auditThen = withMovedRows(withOldSection2(audit, hist), hist);   // since pass NQ, for the checks below that read a line of the old section 2; since pass NX the moved lists too (withMovedRows)
  const open = "<!-- RULES-AUDIT section 11's answered questions through pass MN, word for word: begin -->\n"; const a = hist.indexOf(open); const b = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions through pass MN, word for word: end -->");
  const block = a >= 0 && b > a ? hist.slice(a + open.length, b) : '';
  ok('docs/RULES-AUDIT-HISTORY.md keeps the answered questions section 11 held through pass MN, every line unchanged (pass MN)', createHash('sha256').update(block, 'utf8').digest('hex') === '686371a5c62de1a76bbb7a0350d2a465d657f4c27f38d3582fc159064f09c781');
  // A question answered in a later pass moves in a block of its own, held by a digest of its own (pass MO: Q54), so no earlier
  // block's digest ever changes; a question answered later in the same pass joins that pass's block (pass MO: Q59), whose digest
  // changes with it before the pass is delivered.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MO, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MO, word for word: end -->");
    const mo = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MO, every line unchanged (pass MO)', createHash('sha256').update(mo, 'utf8').digest('hex') === '02d8bf566576d5c8f52c6785ccc6b4d0902e5d94b4e3b18a7fd9409ee8e625e8'); }
  // An open question whose text a pass brought up to date keeps its old text word for word in a block of its own (pass MO, round
  // five's record read: Q51 as pass MN left it).
  { const o = "<!-- RULES-AUDIT section 11's open questions as pass MN left them, before pass MO brought them up to date, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's open questions as pass MN left them, before pass MO brought them up to date, word for word: end -->");
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps Q51's text as pass MN left it, every word unchanged (pass MO)", /^- Q51\. /.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'b79d27373188850e802c1ea71ae68d36df437d42f5834a6e9185c305fb1d7531'); }
  // Pass MP's two blocks, each held the same way: the four questions Mikey answered in this pass (Q55 to Q58, "Q55 - A" and the
  // rest), and Q51 as pass MO left it, before this pass brought it up to date from his notes on the voice check page's rows.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MP, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MP, word for word: end -->");
    const mp = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MP, every line unchanged (pass MP)', createHash('sha256').update(mp, 'utf8').digest('hex') === '923f9d82ee03ea7eed025a9cdd665a2bfd06650cf21698745edfbff80275dc02'); }
  { const o = "<!-- RULES-AUDIT section 11's open questions as pass MO left them, before pass MP brought them up to date, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's open questions as pass MO left them, before pass MP brought them up to date, word for word: end -->");
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps Q51's text as pass MO left it, every word unchanged (pass MP)", /^- Q51\. /.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'b14f547e0a7f097fec22f1b966fc0da91e26026394059283152cc9b217de3e81'); }
  // Pass MQ's block, held the same way: Q51, which Mikey closed for now ("We can close question 51 for now since it won't be
  // relevant in our refinements until later."), and Q60 to Q66, which he answered ("Q60 - B" and the rest).
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MQ, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MQ, word for word: end -->");
    const mq = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MQ, every line unchanged (pass MQ)', createHash('sha256').update(mq, 'utf8').digest('hex') === '95c8f25f2c29d249d0c0c1efc3e2d27188b91498ccfed1e67af945a3751e1607'); }
  // Pass MR's block, held the same way: Q67 to Q72, which Mikey answered when he opened the pass ("Q67 - B but let's make it fun."
  // and the rest).
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MR, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MR, word for word: end -->");
    const mr = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MR, every line unchanged (pass MR)', createHash('sha256').update(mr, 'utf8').digest('hex') === '66ffc4e597d5ca471591175bf1e4d37d2452c636ee55e4ca86f17245637808e5'); }
  // Pass MS's two blocks, held the same way: Q73 to Q76, which Mikey answered when he opened the pass ("Q73 - A" and the rest), and
  // the say-along row as pass MR left it, which his note on Q67 rewrote (one word in many silly voices), since a row a pass replaces
  // at his word keeps its old text word for word, as an answered question does.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MS, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MS, word for word: end -->");
    const ms = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MS, every line unchanged (pass MS)', createHash('sha256').update(ms, 'utf8').digest('hex') === '33431e02df2fb328b1c94aa9fec2d5b74ba46a4f065537a0ccd334e7b77dbcdd'); }
  { const o = '<!-- RULES-AUDIT rows as pass MR left them, before pass MS replaced them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass MR left them, before pass MS replaced them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the say-along row as pass MR left it, every word unchanged, and the audit points to it (pass MS)", /^\| \*\*Say it with me \(Mikey, pass MR, Q67:/.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'cfc2a55a4ecbbbc7d3d275e2f6815f2cd12bd01463cef7386d47c94c0e381528' && audit.includes('The row as pass MR left it is kept word for word in docs/RULES-AUDIT-HISTORY.md')); }
  // Pass MT's two blocks, held the same way: Q77 to Q79, which Mikey answered when he opened the pass, and the say-along and plans
  // rows as pass MS left them, which his answers to Q77 and Q78 rewrote.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MT, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MT, word for word: end -->");
    const mt = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MT, every line unchanged (pass MT)', createHash('sha256').update(mt, 'utf8').digest('hex') === '2c359185feb8004eaa8483a833158eca51497c1e621f4c5e99beb576c1a5f3d5'); }
  { const o = '<!-- RULES-AUDIT rows as pass MS left them, before pass MT replaced them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass MS left them, before pass MT replaced them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the say-along and plans rows as pass MS left them, every word unchanged, and the audit points to them (pass MT)", /^\| \*\*Say it with me, one word in many silly voices \(Mikey, pass MR, Q67:/.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'bad8804a3672a9aa8c7565a17fdbcfac9b63b541dd8d8fb0c6242afb503301e5' && audit.includes('The row as pass MR left it is kept word for word in docs/RULES-AUDIT-HISTORY.md, and the row as pass MS left it beside it') && audit.includes('The row as pass MS left it is kept word for word in docs/RULES-AUDIT-HISTORY.md')); }
  // Pass MU's two blocks, held the same way: Q80 and Q81, which Mikey answered when he opened the pass, and the say-along row as pass
  // MT left it, which his answer to Q81 and his notes on the cheer's sounds rewrote.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MU, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MU, word for word: end -->");
    const mu = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MU, every line unchanged (pass MU)', createHash('sha256').update(mu, 'utf8').digest('hex') === '15e00d579bab05282a62156c80997194fd4d20dbcdafcb64bc57311e232f33fe'); }
  { const o = '<!-- RULES-AUDIT rows as pass MT left them, before pass MU replaced them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass MT left them, before pass MU replaced them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the say-along row as pass MT left it, every word unchanged, and the audit points to it (pass MU)", /^\| \*\*Say it together, one word in five silly ways \(Mikey, pass MR, Q67:/.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'dcb4cd30b352f8e23036a5166dba9d2284f24f4dd5432b67a6a72ae036256850' && audit.includes('and the row as pass MS left it beside it, and the row as pass MT left it after them')); }
  // Pass MV's block, held the same way: Q82, which Mikey answered when he opened the pass ("Q82: A").
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MV, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MV, word for word: end -->");
    const mv = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MV, every line unchanged (pass MV)', createHash('sha256').update(mv, 'utf8').digest('hex') === 'a9b3dfb1a73744b37213df50f5be34ab668687140b9627e17c621ca682b01a8c'); }
  // Pass MX's block, held the same way: Q83, which Mikey answered when he opened the pass ("Q83 - A (I want the correct form and don't
  // want to make it confusing)").
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MX, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MX, word for word: end -->");
    const mx = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MX, every line unchanged (pass MX)', /^- Q83\. Answered in pass MX/.test(mx) && createHash('sha256').update(mx, 'utf8').digest('hex') === 'b16346ddea22771bc5be40c81560590243c504ea7636bca653b82c6de9473e0b'); }
  // Pass MZ's block, held the same way: Q84 and Q85, which Mikey answered when he opened the pass ("Q84 - B", "Q85 - B"); its digest
  // taken again once round two's final read corrected the answers' counts before delivery.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass MZ, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass MZ, word for word: end -->");
    const mz = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass MZ, every line unchanged (pass MZ)', /^- Q84\. Answered in pass MZ/.test(mz) && /\n- Q85\. Answered in pass MZ/.test(mz) && createHash('sha256').update(mz, 'utf8').digest('hex') === '6530d2b2677542d6c1e485bb0030fc8123f4654942062cb3a223d6fa74d33555'); }
  // The rows Q85 lets a pass correct in place (pass MZ, Mikey's answer: "Q85 - B"): their words as pass MY left them, held by their digest,
  // and each corrected row says where those words are, so a correction never loses a word and never passes as the old rule.
  { const o = '<!-- RULES-AUDIT rows as pass MY left them, before pass MZ corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass MY left them, before pass MZ corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const said = (audit.match(/Corrected in place in pass MZ \(Mikey's answer to Q85\)/g) || []).length;
    ok("docs/RULES-AUDIT-HISTORY.md keeps the rows pass MZ corrected in place as pass MY left them, each corrected row says so, and section 9's row for Q85 names them (pass MZ, Q85 (b))", /^\| A round is five core questions \(settable\)/.test(kept) && kept.includes('the extra question') && said >= 4 && audit.includes('| **A row of this file that no longer says what the code does is corrected in place (Mikey, pass MZ') && createHash('sha256').update(kept, 'utf8').digest('hex') === '020513500236768c9ca304832d145ce75ecddf983328e9fed1c5da1a14362dab', `${said} rows say so`); }
  // Pass NA's two blocks, held the same way: Q86 and Q87, which Mikey answered when he opened the pass ("Q86 - yes, B", "Q87 - A"), and
  // the vision's sentences and the rows its answers corrected in place, as pass MZ left them.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NA, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NA, word for word: end -->");
    const na = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass NA, every line unchanged (pass NA)', /^- Q86\. Answered in pass NA/.test(na) && /\n- Q87\. Answered in pass NA/.test(na) && createHash('sha256').update(na, 'utf8').digest('hex') === '46be2b4ef230bbcf873b4f7fd6981994d5b5ff4ee776cfab081f027bf67efe92'); }
  { const o = '<!-- docs/VISION.md and RULES-AUDIT rows as pass MZ left them, before pass NA corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- docs/VISION.md and RULES-AUDIT rows as pass MZ left them, before pass NA corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the vision's sentences and the rows pass NA corrected in place as pass MZ left them, and section 9's row for Q86 names them (pass NA, Q86 (b))", /^- \*\*Master, then move\.\*\* A module opens only when everything it needs is mastered\./.test(kept) && kept.includes('asks whether to add a second way in') && audit.includes('| **The vision says what the app does (Mikey, pass NA, his answer to Q86') && createHash('sha256').update(kept, 'utf8').digest('hex') === 'db7f31d62e1ac33032c6df9bd2c07240f63b6d26bb4258fdc4beb2f1dbd7f532'); }
  // Pass NC's block, held the same way: section 8's two rows it corrected in place under Q85 (b), as pass NB left them, and each
  // corrected row saying so.
  { const o = '<!-- RULES-AUDIT rows as pass NB left them, before pass NC corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass NB left them, before pass NC corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const said = (audit.match(/Corrected in place in pass NC \(Mikey's answer to Q85\)/g) || []).length;
    ok("docs/RULES-AUDIT-HISTORY.md keeps the four rows pass NC corrected in place as pass NB left them (section 8's two, section 6's short breaths and section 7's twins), each corrected row says so, and section 9's row for Q85 names them (pass NC, Q85 (b))", /^\| \*\*Lines wrap balanced, and the Wonder answers stack on a narrow phone/.test(kept) && kept.includes('a browser check waits (EARMARKS A76 and A82)') && kept.includes('The app\'s sounds in short breaths') && kept.includes('A twin still open is named (pass MK') && said >= 4 && auditMoved.includes('Corrected in pass NC, each read against the code: section 8') && auditMoved.includes("and section 7's row on a twin still open") && createHash('sha256').update(kept, 'utf8').digest('hex') === '25c405a9d383bddebe52a5199031ef1fa7e7a090e77f0c0f5ecb0bdd54d256af', `${said} rows say so`); }
  // Pass ND's two blocks, held the same way: Q88, which Mikey answered when he opened the pass ("Q88 - A"), and the three rows his answer
  // let pass ND correct in place under Q85 (b), as pass NC left them, each corrected row saying so and section 9's row for Q85 naming them.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass ND, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass ND, word for word: end -->");
    const nd = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the question answered in pass ND, every line unchanged (pass ND)', /^- Q88\. Answered in pass ND/.test(nd) && nd.includes('The question as it stood: A hiss said as one breath') && createHash('sha256').update(nd, 'utf8').digest('hex') === '949292b0607f6cf926d8ccb083e369ea29855b4e842239cec1432c3607e829ee'); }
  { const o = '<!-- RULES-AUDIT rows as pass NC left them, before pass ND corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass NC left them, before pass ND corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const said = (auditThen.match(/Corrected in place in pass ND \(Mikey's answer to Q85\)/g) || []).length;
    ok("docs/RULES-AUDIT-HISTORY.md keeps the three rows pass ND corrected in place as pass NC left them (section 2's line, section 4's row and section 6's short breaths), each corrected row says so, and section 9's row for Q85 names them (pass ND, Q85 (b))", /^- \*\*Since pass NC \(Domain III's phonemes/.test(kept) && (kept.match(/Q88 as[k]s Mikey/g) || []).length === 3 && said >= 3 && auditThen.includes('Corrected in pass ND, each read against the code: section 2') && !/Q88 as[k]s Mikey/.test(auditThen) && createHash('sha256').update(kept, 'utf8').digest('hex') === '82144b19b20626b09308aaeafde4cffb105b71b507588e9769a570e11076308c', `${said} rows say so`); }
  // Pass NE's two blocks, held the same way: Q89, which Mikey answered when he opened the pass ("Q89 - A"), and the two rows his answer
  // let pass NE correct in place under Q85 (b), as pass ND left them, each corrected row saying so and section 9's row for Q85 naming them.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NE, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NE, word for word: end -->");
    const ne = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the question answered in pass NE, every line unchanged (pass NE)', /^- Q89\. Answered in pass NE/.test(ne) && ne.includes('The question as it stood: One breath for a hiss in the three letters lessons') && createHash('sha256').update(ne, 'utf8').digest('hex') === '8e583c0def68e2d1fa00a58d6631bc73b509f679216143c6eb39e7d841977634'); }
  { const o = '<!-- RULES-AUDIT rows as pass ND left them, before pass NE corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass ND left them, before pass NE corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const said = (auditThen.match(/Corrected in place in pass NE \(Mikey's answer to Q85\)/g) || []).length;
    ok("docs/RULES-AUDIT-HISTORY.md keeps the six rows pass NE corrected in place as pass ND left them (section 2's line, section 4's row on one breath in the letters lessons, and since the pass's own work section 5's row on III.C.2 and III.C.3, section 6's row on a spacing or dots question, section 8's row on writing shown as print and its row on every drawing on an answer tile), each corrected row says so, and section 9's row for Q85 names them (pass NE, Q85 (b))", /^- \*\*Since pass ND \(Domain III's letters and their sounds/.test(kept) && (kept.match(/Q89 as[k]s Mikey/g) || []).length === 2 && ['| **Domain III\'s III.C.2 and III.C.3, read (pass ND', '| **A spacing or dots question is never answered by its look (pass ND', '| **Writing shown as print (pass ND', '| **Every drawing on an answer tile reads at its edge (pass ND'].every((s) => kept.includes('\n' + s)) && said >= 6 && auditThen.includes('Corrected in pass NE, each read against the code: section 2') && auditThen.includes('Corrected in pass NE too, each where the pass\'s own work outgrew it') && !/Q89 as[k]s Mikey/.test(auditThen) && createHash('sha256').update(kept, 'utf8').digest('hex') === '287fe18195c984df8431d824837eb6a4d76d5ea001391467002849251c640b96', `${said} rows say so`); }
  // The question answered when pass NF opened (Q90: every one of the four colors edged), in a block of its own, and the rows its answer
  // let pass NF correct in place under Q85 (b), as pass NE left them, each corrected row saying so and section 9's row for Q85 naming them.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NF, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NF, word for word: end -->");
    const nf = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the question answered in pass NF, every line unchanged (pass NF)', /^- Q90\. Answered in pass NF/.test(nf) && nf.includes('The question as it stood: A thin edge on all four colors of the colored shapes and squares') && createHash('sha256').update(nf, 'utf8').digest('hex') === 'e01975bec789642bf008959d4217864d31d683dc94a29522b8b56da355448c51'); }
  // The questions answered when pass NG opened (Q91: the grown-up's card; Q92: a note for a browser too old for the app), in a block of
  // their own, and the two rows of section 9 Mikey's word let pass NG correct in place (which model a task runs on, and the weekly
  // sweep), as pass NF left them, each corrected row saying so.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NG, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NG, word for word: end -->");
    const ng = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass NG, Q91 and Q92 as it opened and Q93 and Q94 mid-pass, every line unchanged (pass NG)', /^- Q91\. Answered in pass NG/.test(ng) && ng.includes('\n- Q92. Answered in pass NG') && ng.includes('The question as it stood: Letters questions on a device with no voice') && ng.includes('The question as it stood: The oldest iPads and iPhones') && ng.includes('\n- Q93. Answered in pass NG') && ng.includes('\n- Q94. Answered in pass NG') && createHash('sha256').update(ng, 'utf8').digest('hex') === 'ee9de3aef0cfcc4ee6ff9819edb435d389548a640fe66cf9a8607a878bafeb74'); }
  { const o = '<!-- RULES-AUDIT rows as pass NF left them, before pass NG corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass NF left them, before pass NG corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the two rows pass NG corrected in place at Mikey's word as pass NF left them (which model a task runs on, and the weekly sweep), and each corrected row says so (pass NG)", /^\| \*\*Which model a task runs on/.test(kept) && kept.includes('\n| **A research sweep once a week') && createHash('sha256').update(kept, 'utf8').digest('hex') === 'd8b2f02574a631eb3e8e27b1a738209fbbe52b7453265851aa8d1aac61e2a375'
      && audit.includes('and in pass NG, at his word again, its pass NF words in docs/RULES-AUDIT-HISTORY.md') && audit.includes('Corrected in place in pass NG, at his word, its pass NF words in docs/RULES-AUDIT-HISTORY.md')); }
  { const o = '<!-- RULES-AUDIT rows as pass NE left them, before pass NF corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass NE left them, before pass NF corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const said = (auditThen.match(/Corrected in place in pass NF \(Mikey's answer to Q85\)/g) || []).length + (auditThen.match(/and again in pass NF, its pass NE words there too/g) || []).length;
    // Since p29 four rows more, which the pass's own work outgrew (section 4's one breath, section 5's III.C.2 and III.C.3, and section 8's
    // rows on a lesson's own letters and print and on a drawing beside its dots, EARMARKS A101 and A102), and since p38 section 8's row on
    // no word under the scroll cue on a short phone (EARMARKS A99 and A103, the scroll-cue engineer's work).
    ok("docs/RULES-AUDIT-HISTORY.md keeps the rows pass NF corrected in place as pass NE left them (section 2's pass MP line, section 8's pass MP light-theme row and its row on every drawing on an answer tile, and where the pass's own work outgrew them section 4's row on one breath in the letters lessons, section 5's row on III.C.2 and III.C.3 and section 8's rows on a lesson's own letters and print, on a drawing beside its dots, on every drawing on the dark theme's lesson paper and on no word under the scroll cue on a short phone, and at Mikey's word mid-pass section 9's row on which model a task runs on), each corrected row says so, and section 9's row for Q85 names them (pass NF, Q85 (b))", /^- \*\*Since pass MP \(Mikey's game, sound and story notes/.test(kept) && ['| **Light-theme changes in pass MP, at Mikey\'s word (Q56', '| **Every drawing on an answer tile reads at its edge (pass ND', '**One breath for a hiss in the three letters lessons (pass ND', '| **Domain III\'s III.C.2 and III.C.3, read (pass ND', '| **A lesson\'s own letters and print grow on a wide screen (pass NE', '| **A drawing beside its dots grows on a wide screen (pass ND', '| **Every drawing on the dark theme\'s lesson paper reads at its edge (pass NE', '| **No word under the scroll cue on a short phone (pass NE', '| **Which model a task runs on (Mikey, pass NC:'].every((s) => kept.includes('\n' + s)) && said >= 10 && auditThen.includes('Corrected in pass NF too, at Mikey\'s word ("You may know this already') && auditThen.includes('Corrected in pass NF, each read against the code, since Mikey\'s answer to Q90') && auditThen.includes('Corrected in pass NF too, each where the pass\'s own work outgrew it, read against the code') && !/^- Q90\. A thin edge/m.test(auditThen) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'b5a7e4f709ea8ef6e22c3e72f6b70a3fcaade0966a749fcc656f029b1aff1a48', `${said} rows say so`); }
  // The questions answered when pass NH opened (Q95: the pass packet; Q96: the eight letter-name kinds on the card; Q97: the letter hidden
  // beside the card), in a block of their own, and the two rows Mikey's answers let pass NH correct in place (section 8's row on the card
  // and section 9's row on what every pass reads), as pass NG left them, each corrected row saying so.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NH, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NH, word for word: end -->");
    const nh = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered when pass NH opened, Q95, Q96 and Q97, every line unchanged (pass NH)', /^- Q95\. Answered in pass NH/.test(nh) && nh.includes('\n- Q96. Answered in pass NH') && nh.includes('\n- Q97. Answered in pass NH') && nh.includes('The question as it stood: What the lead reads at the start of a pass') && nh.includes('The question as it stood: Eight more letters questions on a device with no voice') && nh.includes("The question as it stood: The letter beside the grown-up's card") && createHash('sha256').update(nh, 'utf8').digest('hex') === '0e93461124e30a08df693665b0a07fc16cb1d2c9d901ab401505b66650d3bbeb'); }
  { const o = '<!-- RULES-AUDIT rows as pass NG left them, before pass NH corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass NG left them, before pass NH corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    // Since round two's final read and its whole reads (pass NH): the file's own opening line and section 10's first step, which still said
    // every chat reads the whole file, and section 6's row on a letter question's print, which Q96 (a) outgrew, corrected in place too, their
    // pass NG words kept after the first two in the block, and section 9's row for Q85 naming the pass's corrections.
    ok("docs/RULES-AUDIT-HISTORY.md keeps the three rows and two lines pass NH corrected in place at Mikey's word as pass NG left them (the grown-up's card, what every pass reads, the opening line, a read-aloud question never printing its letter, and section 10's first step), each corrected line says so, and section 9's row for Q85 names them (pass NH)", /^\| \*\*The grown-up's card on a device with no voice/.test(kept) && kept.includes('\n| Every pass: read NEW-CHAT, this file, EARMARKS and the latest DECISIONS entry;') && kept.includes('\nWritten 2026-10-06 (pass LD, rewritten in pass LE after Mikey\'s review). Read it at the start of every chat, right after NEW-CHAT.md, before any work. It holds') && createHash('sha256').update(kept, 'utf8').digest('hex') === '092527a8c2796cba491a2cdc73c0b5d3773f351d5d28d12e12d1fb9cfc35bcc3' && kept.includes('\n| **A read-aloud question never prints the letter it asks for while the voice can say it') && kept.includes('\n1. This file complete and read by every chat.\n') && audit.includes('1. This file complete and read by every chat (since pass NH, at Mikey') && auditMoved.includes('Corrected in pass NH, at Mikey\'s word (his answers to Q95, Q96 and Q97), each saying so')
      && audit.includes('Corrected in place in pass NH, at his word (Q96 (a) and Q97 (a)), its pass NG words in docs/RULES-AUDIT-HISTORY.md.') && audit.includes('Corrected in place in pass NH, at his word (Q95 (a)), its pass NG words in docs/RULES-AUDIT-HISTORY.md.')
      && /^Written 2026-10-06 .* a new chat's lead reads it through the pass packet .* Corrected in place in pass NH, at his word \(Q95 \(a\)\), its pass NG words in docs\/RULES-AUDIT-HISTORY\.md\.$/m.test(audit.split('\n')[2])); }
  // The question answered when pass NI opened (Q98: the seven picture questions beside a letter on the grown-up's card), in a block of its
  // own, and the row and the line Mikey's answer let pass NI correct in place (section 8's row on the card and section 2's pass NH line),
  // as pass NH left them, each corrected one saying so, and section 9's row for Q85 naming them. Since round two's whole read of the file:
  // the two rows the pass's own work outgrew, section 4's row on one breath (nine lessons, where Q, V and Y made ten) and section 5's row
  // on III.C.2 and III.C.3 (eighteen letters), corrected in place under Mikey's answer to Q85, their words kept after the first two.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NI, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NI, word for word: end -->");
    const ni = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the question answered when pass NI opened, Q98, every line unchanged (pass NI)', /^- Q98\. Answered in pass NI/.test(ni) && ni.includes('The question as it stood: Seven picture questions beside a letter') && createHash('sha256').update(ni, 'utf8').digest('hex') === '634ac4db2967e0cdbe16413c2a3dc514bc3a4e6f140cdbd50bec4bcd6258a132'); }
  { const o = '<!-- RULES-AUDIT rows as pass NH left them, before pass NI corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- RULES-AUDIT rows as pass NH left them, before pass NI corrected them in place, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the row and the line pass NI corrected in place at Mikey's word as pass NH left them (the grown-up's card and section 2's pass NH line), and since round two the two rows its own work outgrew (one breath, and III.C.2 and III.C.3), each corrected one says so, and section 9's row for Q85 names them (pass NI)", /^\| \*\*The grown-up's card on a device with no voice/.test(kept) && kept.includes('\n- **Since pass NH (Mikey') && kept.includes('\n**One breath for a hiss in the three letters lessons') && kept.includes("\n| **Domain III's III.C.2 and III.C.3, read (pass ND") && createHash('sha256').update(kept, 'utf8').digest('hex') === '6d0dffa9ce17537f6852d5c5d5097645e496a394a0f67e008fd6011fb37783b6'
      && auditThen.includes('Corrected in place again in pass NI, at his word (Q98 (a)), its pass NH words there too.') && auditThen.includes('Corrected in place in pass NI (Mikey\'s answer to Q98), its pass NH words in docs/RULES-AUDIT-HISTORY.md.') && auditThen.includes('Corrected in pass NI, at Mikey\'s word (his answer to Q98), each saying so')
      && auditThen.split('and again in pass NI, its pass NF words there too').length === 3 /* since pass NK one of the two goes on, ", and again in pass NK" */ && auditThen.includes('section 4\'s row on one breath for a hiss (ten lessons since Q, V and Y')); }
  // The question answered when pass NJ opened (Q99: skin in the painted looks), in a block of its own with what was built, and the four rows
  // and one line his words of pass NJ changed (section 1's Stay neutral and section 7's reflections row, his Wonder default; section 5's one
  // look per person, Q99; section 5's picture-like drawings, his new order), as pass NI left them, each changed row saying so.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NJ, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NJ, word for word: end -->");
    const nj = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the question answered when pass NJ opened, Q99, every line unchanged, and section 11 answers it in one line and asked Q100 in full until pass NK answered it (pass NJ)', /^- Q99\. Answered in pass NJ/.test(nj) && nj.includes("The question as it stood: Skin in the painted people's looks") && createHash('sha256').update(nj, 'utf8').digest('hex') === '60db346b92aa7288be60a0f89fa0a5ac2df9afe1e5d890551a54563f2900f094'
      && audit.includes('- Q99. Answered in pass NJ (Mikey: "Q99 - A"). Its rule lives in section 5') && (/\n- Q100\. The Wonder Questions tour card's last line/.test(audit) || (/\n- Q100\. Answered in pass NK /.test(audit) && hist.includes("The question as it stood: The Wonder Questions tour card's last line")))); }
  // The questions answered when pass NK opened (Q100 to Q104), in a block of their own with what was built, each answered in one line in
  // section 11, Q105 and Q106 asked there in full until pass NL answered them (each then in pass NL's block, as it stood); and the row
  // his words of pass NK changed (section 8's Wonder Questions on by default), as pass NJ left it.
  { const o = "<!-- RULES-AUDIT section 11's answered questions in pass NK, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT section 11's answered questions in pass NK, word for word: end -->");
    const nk = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const r0 = "<!-- RULES-AUDIT rows as pass NJ left them, before pass NK changed them at Mikey's word, word for word: begin -->\n"; const ra = hist.indexOf(r0); const rb = hist.indexOf("<!-- RULES-AUDIT rows as pass NJ left them, before pass NK changed them at Mikey's word, word for word: end -->");
    const kept = ra >= 0 && rb > ra ? hist.slice(ra + r0.length, rb) : '';
    ok('docs/RULES-AUDIT-HISTORY.md keeps the questions answered when pass NK opened, Q100 to Q104, every line unchanged, and the Wonder row as pass NJ left it; section 11 answers each in one line and asks Q105 and Q106 in full, or since pass NL answers them with their words in its block (pass NK)', [100, 101, 102, 103, 104].every((n) => new RegExp('^- Q' + n + '\\. Answered in pass NK', 'm').test(nk) && new RegExp('\\n- Q' + n + '\\. Answered in pass NK \\(Mikey: ').test(audit))
      && createHash('sha256').update(nk, 'utf8').digest('hex') === '8fc7d7a48696e173fee47c2e507edca4655fef56fa8dd97f5994600bfef94c31' && /^\| \*\*Wonder Questions on by default/.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'c1070cec7bc94dbac54ecca86bfc6f3e642c8b341d82e127026724ea01c1e1c9'
      && (/\n- Q105\. The Wonder Questions page's card line/.test(audit) || (/\n- Q105\. Answered in pass NL /.test(audit) && hist.includes("The question as it stood: The Wonder Questions page's card line beside the words on its buttons")))
      && (/\n- Q106\. The add-a-student tip's pointer/.test(audit) || (/\n- Q106\. Answered in pass NL /.test(audit) && hist.includes("The question as it stood: The add-a-student tip's pointer to the Wonder card")))); }
  // The rows pass NK corrected in place under Mikey's answer to Q85, as pass NJ left them, in a block of their own held by a digest (round three's
  // whole read of RULES-AUDIT found the block held by none): the two the pass corrected as it wrote its records and the nine round three's
  // whole read found the code had outgrown, each corrected row saying so and section 9's row for Q85 naming them.
  { const o = "<!-- RULES-AUDIT rows as pass NJ left them, before pass NK corrected them under Mikey's answer to Q85, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT rows as pass NJ left them, before pass NK corrected them under Mikey's answer to Q85, word for word: end -->");
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const OPENINGS = ["| **Domain III's III.C.2 and III.C.3, read (pass ND", '| **What pass NJ learned', 'What is written and checked today: the audio ledger', '**The voices a lesson shows (pass MV', '| **Q, V and Y, and a name\'s letters in order, read', '| **A tapped choice that would hand over the answer stays quiet', '| **A picture answer tells a screen reader its name', '| **A question about what a child heard asks only what every device voice can show', '| **A pre-reader hears all four Wonder voices', '| **A lone letter keeps the word before it on a lesson line', "| **The grown-up's card on a device with no voice", '| **No word under the scroll cue on a short phone', '| **Every drawing on an answer tile reads at its edge', "| **Every drawing on the dark theme's lesson paper reads at its edge"];
    const rows = kept.split('\n').filter(Boolean);
    const said = audit.split('Corrected in place in pass NK (Mikey\'s answer to Q85; round three\'s whole read of this file), its old words in docs/RULES-AUDIT-HISTORY.md.').length - 1;
    const saidAgain = audit.split('Corrected in place again in pass NK (Mikey\'s answer to Q85; check.sh\'s second run of the pass), its pass NJ words there too.').length - 1;
    ok("docs/RULES-AUDIT-HISTORY.md keeps the rows pass NK corrected under Q85 as pass NJ left them, eleven since round three's whole read of RULES-AUDIT and fourteen since check.sh's second run, in RULES-AUDIT's order after the first two, each held by its digest; each corrected row says so and section 9's row for Q85 names them (pass NK)",
      rows.length === 14 && OPENINGS.every((w, k) => rows[k] && rows[k].startsWith(w)) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'db4b09132a7b68d343e465c9b4faf0bd5f3aabd39f5bb5af35c890b613ab0812'
      && said === 8 && saidAgain === 3 && audit.includes('Corrected in place again in pass NK (Mikey\'s answer to Q85; round three\'s whole read of this file, which found it and the card\'s browser test at pass NI\'s counts), its pass NJ words there too.')
      && auditMoved.includes("and, since round three's whole read of this file, read against the code: section 4's paragraph on the audio ledger"), JSON.stringify({ rows: rows.length, said, saidAgain })); }
  // The questions answered in pass NL (Q105 and Q106 at its opening, Q107 raised and answered in the pass), in a block of their own with
  // what was built, each answered in one line in section 11; the rows his words of pass NL changed (section 2's My Classroom line and
  // section 8's rows on the tour cards and on Wonder Questions on by default), as pass NK left them; and the nine rows pass NL corrected
  // under Q85, as pass NK left them, in RULES-AUDIT's order. Each block is held by its digest, each changed or corrected row says so, and
  // section 9's row for Q85 names them.
  { const block = (name) => { const o = `<!-- ${name}: begin -->\n`; const ia = hist.indexOf(o); const ib = hist.indexOf(`<!-- ${name}: end -->`); return ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : ''; };
    const digest = (t) => createHash('sha256').update(t, 'utf8').digest('hex');
    const nl = block("RULES-AUDIT section 11's answered questions in pass NL, word for word");
    const word = block("RULES-AUDIT rows as pass NK left them, before pass NL changed them at Mikey's word, word for word");
    const q85 = block("RULES-AUDIT rows as pass NK left them, before pass NL corrected them under Mikey's answer to Q85, word for word");
    const OPEN85 = ["- **Since pass NK (Mikey's answers to Q100 to Q104", '| **The vowels, small letters, end marks and shapes of any size and any turn, read (pass NK', "| **Pass NK's banks are worked out from what they say and show", '| **A pre-reader hears all four Wonder voices', '| **A demonstration does what its words say', '| **No word under the scroll cue on a short phone', '| **A lone letter keeps the word before it on a lesson line', "| **The grown-up's card on a device with no voice", '| **A student signed out after fifteen quiet minutes', '| **CLAUDE.md in two parts, never summarized', "| **The owner's listening waits for the recordings", '| **An id is defined once', "| **A picture of a screen read by eye is the screen's own size", '| **The records written once, each count filled in from the code'];
    const rows85 = q85.split('\n').filter(Boolean); const rowsWord = word.split('\n').filter(Boolean);
    const said = auditThen.split("Corrected in place in pass NL (Mikey's answer to Q85), its pass NK words in docs/RULES-AUDIT-HISTORY.md.").length - 1;
    const saidAgain = auditThen.split("Corrected in place again in pass NL (Mikey's answer to Q85), its pass NK words there too.").length - 1;
    ok("docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass NL, Q105 to Q107, every line unchanged, each answered in one line in section 11 and none open after it; the four rows his words of pass NL changed and the fourteen it corrected under Q85 (nine before round three's whole read of RULES-AUDIT), as pass NK left them, each block held by its digest, each row saying so and section 9's row for Q85 naming them (pass NL)",
      [105, 106, 107].every((n) => new RegExp('^- Q' + n + '\\. Answered in pass NL \\(Mikey: ', 'm').test(nl) && new RegExp('\\n- Q' + n + '\\. Answered in pass NL \\(Mikey: ').test(auditThen) && new RegExp('^- Q' + n + '\\. .*The question as it stood: ', 'm').test(nl))
      && digest(nl) === '96fa0f36f50ab936515a57c5265c470289a437572718bf64827e5193b9d3635b' && rowsWord.length === 4 && rowsWord[0].startsWith('- **My Classroom:**') && rowsWord[1].startsWith('| Tour cards look like the page they explain') && rowsWord[2].startsWith('| **Wonder Questions on by default') && rowsWord[3].startsWith('- Q100. Answered in pass NK') && digest(word) === '515b85c71f4ab2236779593faacb427ad492a50a6a665c985fcec1dbfda8e0d0'
      && rows85.length === 14 && OPEN85.every((w, k) => rows85[k] && rows85[k].startsWith(w)) && digest(q85) === 'a363aa63845fc88247e804c21e078acda4fe7faa9415636b0815ddb95ce137af' && said === 10 && saidAgain === 4
      && auditThen.includes("Changed in place again in pass NL, at Mikey's word (his answer to Q106), its pass NK words in docs/RULES-AUDIT-HISTORY.md.") && auditThen.includes('(changed at his word in pass NL, its pass NK words there too)') && auditThen.includes('and again in pass NL, at his word (his answers to Q105, Q106 and Q107 and his words for the two cards), its pass NK words there too.')
      && auditThen.includes("Corrected in pass NL, under Mikey's answer to Q85, each saying so,") && auditThen.includes("Changed in pass NL, at Mikey's word (his answers to Q105, Q106 and Q107 and his words for the two Wonder cards), each saying so,")
      && !/\n- Q10[5-7]\. (?!Answered)/.test(auditThen), JSON.stringify({ nl: digest(nl).slice(0, 12), word: digest(word).slice(0, 12), q85: digest(q85).slice(0, 12), rowsWord: rowsWord.length, rows85: rows85.length, said, saidAgain })); }
  // The question answered in pass NM (Q108, asked by the dialog at its start and answered at once, "Three lessons, about 15"), in a block
  // of its own with what was built and the question in gist, its words not kept past the chat's summary; answered in one line in section
  // 11; the row his answer changed (section 9's row on a pass of six lessons in two waves), as pass NL left it; and, since round three's
  // whole read of RULES-AUDIT's second half (the block had been held by nothing), the nine rows pass NM corrected under Q85 as pass NL left
  // them: section 8's rows on no word under the scroll cue and on the reading light, section 5's on a painting and its line, section 6's on
  // a picture answer's name, section 7's on the four Wonder voices, section 9's on an id defined once and on which model a task runs on,
  // and, from the lead's runs after round three, section 8's on the tile and paper edges, their floors at the pass's counts. Each block is held by its digest,
  // each changed or corrected row says so, and section 9's row for Q85 names them.
  { const block = (name) => { const o = `<!-- ${name}: begin -->\n`; const ia = hist.indexOf(o); const ib = hist.indexOf(`<!-- ${name}: end -->`); return ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : ''; };
    const digest = (t) => createHash('sha256').update(t, 'utf8').digest('hex');
    const nm = block("RULES-AUDIT section 11's answered questions in pass NM, word for word");
    const word = block("RULES-AUDIT rows as pass NL left them, before pass NM changed them at Mikey's word, word for word"); const rowsWord = word.split('\n').filter(Boolean);
    const q85 = block("RULES-AUDIT rows as pass NL left them, before pass NM corrected them under Mikey's answer to Q85, word for word"); const rows85 = q85.split('\n').filter(Boolean);
    const OPEN85 = ['| **No word under the scroll cue on a short phone', '| **A painting and its line (pass ML', '| **A picture answer tells a screen reader its name (pass MO', '| **A pre-reader hears all four Wonder voices', '| **The reading light never moves the words', '| **An id is defined once (pass MX)', '| **Which model a task runs on (Mikey, pass NC', '| **Every drawing on an answer tile reads at its edge (pass ND', "| **Every drawing on the dark theme's lesson paper reads at its edge (pass NE"];
    const said = audit.split("Corrected in place in pass NM (Mikey's answer to Q85), its pass NL words in docs/RULES-AUDIT-HISTORY.md.").length - 1;
    const saidAgain = audit.split("Corrected in place again in pass NM (Mikey's answer to Q85), its pass NL words there too.").length - 1;
    ok("docs/RULES-AUDIT-HISTORY.md keeps the question answered in pass NM, Q108, unchanged, answered in one line in section 11 and none open after it, the row his answer changed and the nine rows pass NM corrected under Q85 as pass NL left them, each block held by its digest, each row saying so and section 9's row for Q85 naming them (pass NM)",
      /^- Q108\. Answered in pass NM \(Mikey: "Three lessons, about 15"\)/m.test(nm) && /^- Q108\. .*The question as it stood: /m.test(nm) && /\n- Q108\. Answered in pass NM \(Mikey: "Three lessons, about 15", picked in the dialog at the pass's start\)\. Its rule lives in section 9 /.test(audit)
      && digest(nm) === 'b611a2c7616ed4c7872a7b48cb157afbea9694337d46a2f71c0747edafc004d9' && rowsWord.length === 1 && rowsWord[0].startsWith('| **A pass of six lessons in two waves, tried (Mikey\'s answer to Q101') && digest(word) === '1424bb1ac9a72bc856c09fa9f1ac366a5da2943f87a4f7455a141c6fed861a2b'
      && audit.includes("Changed in place in pass NM, at Mikey's word (his answer to Q108), its pass NL words in docs/RULES-AUDIT-HISTORY.md.") && auditMoved.includes("Changed in pass NM, at Mikey's word (his answer to Q108), saying so,")
      && rows85.length === 9 && OPEN85.every((w, k) => rows85[k] && rows85[k].startsWith(w)) && digest(q85) === '2c46b86e87ab46ff8b13fb739aa383f8b93965d5c3dfd21875cf2a1a79258c2c' && said === 3 && saidAgain === 6
      && auditMoved.includes("Corrected in pass NM, under Mikey's answer to Q85, saying so,") && auditMoved.includes("And since round three's whole reads of this file: section 5's row on a painting and its line")
      && !/\n- Q108\. (?!Answered)/.test(audit), JSON.stringify({ nm: digest(nm).slice(0, 12), word: digest(word).slice(0, 12), q85: digest(q85).slice(0, 12), rowsWord: rowsWord.length, rows85: rows85.length, said, saidAgain })); }
  { const o = "<!-- RULES-AUDIT rows as pass NI left them, before pass NJ changed them at Mikey's word, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT rows as pass NI left them, before pass NJ changed them at Mikey's word, word for word: end -->");
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the rows and lines pass NJ changed at Mikey's word as pass NI left them (Stay neutral, one look per person, the picture-like drawings and the reflections row; and since round two's whole read My Classroom's line, the two sound paragraphs, Wonder text, the plan's audio paragraph and Q5's line), each changed one says so, and none of the old approval sentences stands (pass NJ)", /^- \*\*Stay neutral\.\*\* Four voices and none is right\. Nothing argues for or against religion\. Nothing reaches a child until the school approves it\./.test(kept) && kept.includes('\n| **One look per person, and what a picture tells apart') && kept.includes("\n| **The app's picture-like drawings, painted as their own set after the review") && kept.includes('every course has at least one; nothing offered until approved;') && createHash('sha256').update(kept, 'utf8').digest('hex') === '0f17b3c3973d6553f6d5b64047ea1e48eb2ddc2f19bf840e66f0e355579bbf63'
      && kept.includes('Wonder questions to review (nothing reaches a child until approved).') && kept.includes('Separately, and unchanged, a question reaches a student only after an educator approves it in the app') && kept.includes('- Q5. Answered in pass MF') && !audit.includes('Wonder questions to review (nothing reaches a child until approved).') && !audit.includes('Separately, and unchanged, a question reaches a student only after an educator approves it in the app') && !audit.includes("Its rule lives in src/logic.mjs (an educator's approval kept by the Wonder question's id) and section 9.")
      && audit.includes('Changed in pass NJ at Mikey\'s word ("I think I want the wonder questions pre-approved by default too"), its old words in docs/RULES-AUDIT-HISTORY.md.') && audit.includes('Changed in pass NJ at his word (Q99 (a)), its pass NI words in docs/RULES-AUDIT-HISTORY.md.') && audit.includes('since pass NJ at Mikey\'s word, "I think I want the wonder questions pre-approved by default too"; nothing was offered until approved before it') && !/every course has at least one; nothing offered until approved;/.test(audit)); }
  // The row pass NJ corrected in place under Mikey's answer to Q85 (section 9's row on what every pass reads and does, which said check.sh
  // is started and polled, where since pass NJ CLAUDE.md says it is waited for by a background job; the weekly flow review found it), as
  // pass NI left it, the corrected row saying so and section 9's row for Q85 naming it.
  { const o = "<!-- RULES-AUDIT rows as pass NI left them, before pass NJ corrected them under Mikey's answer to Q85, word for word: begin -->\n"; const ia = hist.indexOf(o); const ib = hist.indexOf("<!-- RULES-AUDIT rows as pass NI left them, before pass NJ corrected them under Mikey's answer to Q85, word for word: end -->");
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok("docs/RULES-AUDIT-HISTORY.md keeps the rows pass NJ corrected under Q85 as pass NI left them (what every pass reads and does: check.sh started and polled; and since round two's whole read the coloring trial's row), each says so and section 9's row for Q85 names them (pass NJ)", /^\| Every pass: read NEW-CHAT, the pass packet/.test(kept) && kept.includes('started and polled to the end inside one turn;') && createHash('sha256').update(kept, 'utf8').digest('hex') === 'b88de01077bd1c5d1abacd913633b4eb9b51c6727fa423cdf47ddc37b0bbb570'
      && kept.includes('\n| **The coloring trial, then Lucid Origin') && audit.includes('(since pass NJ last within each build, the art ledger\'s row below:') && kept.includes('\n| Tour cards look like the page they explain (Mikey, pass LI):') && audit.includes("In pass NJ the Wonder card's last line, made untrue by his new default, was replaced with Claude's words and asked as Q100")
      && audit.includes('started detached and waited for to the end by a background job inside one turn;') && !audit.includes('started and polled to the end inside one turn;') && audit.includes("Corrected in place again in pass NJ (Mikey's answer to Q85), where it said check.sh is started and polled, its pass NI words there too.") && auditMoved.includes("Corrected in pass NJ, read against what a pass does: section 9's row on what every pass reads and does")); }
  // HANDOFF's numbers name the pass that counted them (pass NC, round two's final read: its heading still named pass NB over pass NC's
  // numbers): the heading's pass is the newest DECISIONS entry's. An older pass's name, planted, is caught.
  { const handoff = readFileSync(new URL('../docs/HANDOFF.md', import.meta.url), 'utf8'); const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8');
    const passes = [...dec.matchAll(/^## (\d{4}-\d{2}-\d{2}) \(pass ([A-Z]{2})\)/gm)]; const last = passes.length ? passes[passes.length - 1][2] : '';
    const named = (text) => (/^## Numbers at handoff \(\d{4}-\d{2}-\d{2}, pass ([A-Z]{2})\)/m.exec(text) || [])[1];
    ok('HANDOFF\'s numbers heading names the newest DECISIONS entry\'s pass (pass NC; an older pass named, planted, caught)', !!last && named(handoff) === last && named(handoff.replace('pass ' + last + ')', 'pass AA)')) !== last, `heading names pass ${named(handoff)}, newest entry pass ${last}`); }
  // A research sweep once a week (Mikey, pass NC; RULES-AUDIT section 9): docs/AI-RESEARCH.md's newest entry is dated no more than
  // seven days before the newest DECISIONS entry, so a week of passes never goes by without one. A sweep eight days old, planted, is caught.
  { const research = readFileSync(new URL('../docs/AI-RESEARCH.md', import.meta.url), 'utf8');
    const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8');
    const newest = (text, re) => [...text.matchAll(re)].map((m) => Date.parse(m[1] + 'T00:00:00Z')).filter(Number.isFinite).sort((a, b) => b - a)[0];
    const lastPass = newest(dec, /^## (\d{4}-\d{2}-\d{2}) \(pass /gm); const sweep = (text) => newest(text, /^## (\d{4}-\d{2}-\d{2}) \(pass /gm);
    const within = (s) => Number.isFinite(lastPass) && Number.isFinite(s) && (lastPass - s) / 86400000 <= 7;
    const stale = new Date(lastPass - 8 * 86400000).toISOString().slice(0, 10);
    ok('docs/AI-RESEARCH.md has a sweep dated no more than seven days before the newest DECISIONS entry (pass NC, Mikey\'s weekly research; a sweep eight days old planted, caught)', within(sweep(research)) && !within(sweep('## ' + stale + ' (pass XX)\n')), `newest sweep ${new Date(sweep(research) || 0).toISOString().slice(0, 10)}, newest pass ${new Date(lastPass || 0).toISOString().slice(0, 10)}`); }
  // The vision says what the app does (pass NA, Mikey's answer to Q86, "Q86 - yes, B"): docs/VISION.md and section 1 of the rules audit
  // each say the gate is a pass and the star a second pass on another day, and the reflection rule with the code's own numbers
  // (WONDER_EVERY different lessons, MISS_STREAK misses in a row), and neither keeps a rule the app outgrew (the gate as mastered, a
  // reflection after every second finished round, a change wrong for moving past what is unmastered). Pass MZ's own texts are the near
  // misses: each must fail the check, and so must each text with one of the old test's two sentences planted in it (round two's final
  // read: the old texts failed on their other rules, so neither sentence had been read).
  { const vision = readFileSync(new URL('../docs/VISION.md', import.meta.url), 'utf8');
    const one = audit.slice(audit.indexOf('## 1. The vision'), audit.indexOf('## 2. The product'));
    const words = ['zero', 'one', 'two', 'three', 'four', 'five'];
    const flat = (t) => t.replace(/\s+/g, ' ');
    const faults = (t) => { const f = flat(t); const out = [];
      if (!/A module opens only when everything it needs is passed/.test(f)) out.push('the gate');
      if (!/Mastery, the star, is a second pass on another day/.test(f)) out.push('the star');
      if (!new RegExp('after every ' + words[L.WONDER_EVERY] + ' different lessons').test(f)) out.push('the reflection rule');
      if (!new RegExp(words[L.MISS_STREAK] + ' misses in a row').test(f)) out.push('the rough patch');
      if (/needs is mastered|second finished round|have not mastered, it is wrong|something unmastered/.test(f)) out.push('an old rule');
      return out; };
    const kept = (() => { const o = '<!-- docs/VISION.md and RULES-AUDIT rows as pass MZ left them, before pass NA corrected them in place, word for word: begin -->\n'; const ia = hist.indexOf(o); return ia >= 0 ? hist.slice(ia + o.length, hist.indexOf('<!-- docs/VISION.md and RULES-AUDIT rows as pass MZ left them, before pass NA corrected them in place, word for word: end -->')) : ''; })();
    const oldVision = vision.replace(/- \*\*Master, then move\.\*\*[^]*?(?=\n- \*\*Go back)/, kept.slice(0, kept.indexOf('\n- **Reflect')));
    const oldOne = one.replace(/- \*\*Reflect often, and for a reason\.\*\*[^\n]*/, (kept.split('\n').find((l) => l.startsWith('- **Reflect often, and for a reason.** Reflection questions come after every second')) || ''));
    const near = faults(oldVision).length > 0 && faults(oldOne).length > 0 && faults(vision.replace('two different lessons', 'two finished rounds')).length > 0
      && faults(vision.replace('have not passed, it is wrong', 'have not mastered, it is wrong')).length > 0 && faults(one.replace('something not passed, it is wrong', 'something unmastered, it is wrong')).length > 0;
    ok("docs/VISION.md and the rules audit's section 1 say the gate is a pass, the star a second pass on another day, and a reflection comes after every " + words[L.WONDER_EVERY] + ' different lessons worked, a hard round being ' + words[L.MISS_STREAK] + " misses in a row, as the code has them, and neither keeps a rule the app outgrew (pass NA, Q86 (b); pass MZ's own texts, the old test's two sentences planted in each and a changed number caught; the plants since round two's final read)", faults(vision).length === 0 && faults(one).length === 0 && near, `vision: ${faults(vision)}; section 1: ${faults(one)}; near misses ${near}`); }
  const s = audit.indexOf('## 11. Open items that need Mikey'); const e = audit.indexOf('\n## ', s + 5); const sec = audit.slice(s, e < 0 ? audit.length : e);
  const answeredLines = sec.split('\n').filter((l) => /^- Q\d+\. Answered in pass /.test(l));
  const long = answeredLines.filter((l) => !/^- Q\d+\. Answered in pass \w+ \(Mikey: .+\)\. Its rule lives in [^\n]+\.$/.test(l) || /The question as it stood/.test(l));
  const missing = answeredLines.map((l) => Number(l.match(/^- Q(\d+)\./)[1])).filter((n) => !new RegExp(`^- Q${n}\\. Answered in pass `, 'm').test(hist));
  ok('section 11 keeps one line for each answered question, and each has its full text in docs/RULES-AUDIT-HISTORY.md (pass MN, Q52)', answeredLines.length >= 52 && long.length === 0 && missing.length === 0, `long: ${long.map((l) => l.slice(0, 12)).join(',')}; missing: ${missing.join(',')}`);
}
// CLAUDE.md is the short manual every session loads (pass MM, Mikey: "If you can run the entire vision, rules, decisions,
// claude.md etc through these ideas to improve our workflow, please do."). The whole file as it stood through pass ML is kept
// word for word in docs/CLAUDE-HISTORY.md, between two markers whose text must hash to the digest below, so nothing moved can be
// lost or edited; every dated line CLAUDE.md still carries is word for word one of the history's; and CLAUDE.md stays under
// 40,000 bytes, so it never again grows into a history (186 KB and 383 dated lines by pass ML).
{
  const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8');
  const a = hist.indexOf('<!-- CLAUDE.md through pass ML, word for word: begin -->\n'); const b = hist.indexOf('<!-- CLAUDE.md through pass ML, word for word: end -->');
  const block = a >= 0 && b > a ? hist.slice(a + '<!-- CLAUDE.md through pass ML, word for word: begin -->\n'.length, b) : '';
  ok('docs/CLAUDE-HISTORY.md keeps CLAUDE.md as it stood through pass ML, every line unchanged (pass MM)', createHash('sha256').update(block, 'utf8').digest('hex') === 'd1358c8433a304e75b0cd2861e26df5d53f3c11785ad9638bebfa8ad7c2f798b');
  const manual = readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8');
  // Since pass MS (Mikey: "If you need to break it into two documents feel free.  I would rather that than you having to summarize to
  // save space.") the dated lines a coder needs most stand in CLAUDE-PART-2.md, which CLAUDE.md imports, and are read there.
  const part2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8');
  // Since pass NG a third part (CLAUDE.md's Lines added since pass MS, moved there word for word, and the lines added since pass NG),
  // imported the same way and read with the other two.
  const part3 = readFileSync(new URL('../CLAUDE-PART-3.md', import.meta.url), 'utf8');
  // Since pass NB, CLAUDE.md being full (a new line would take it past 40,000 bytes), new lines go in part two's last section, Lines added
  // since pass NB, which is no copy of the history and is read here no more than CLAUDE.md's own Lines added since pass MS. Since pass NL
  // that section is in docs/CLAUDE-HISTORY.md (the pass NL block below), and the slice runs to part two's end.
  const at = part2.indexOf('## Lines a coder needs most'); const newAt = part2.indexOf('\n## Lines added since pass NB'); const keptLines = at < 0 ? [] : part2.slice(at, newAt > at ? newAt : undefined).split('\n').filter((l) => l.startsWith('- '));
  const blockLines = new Set(block.split('\n'));
  // Since pass MN (Mikey's answer to Q53, "Q53 - B") a kept line gone stale is corrected in place once RULES-AUDIT section 9's
  // row names it: a dated line that is not word for word a line of the history must be named in that row (its label, the words
  // before its first colon, followed there by a comma, a semicolon or " and"), and the history must keep a line with that label.
  const s9 = auditMoved.slice(auditMoved.indexOf('## 9. Process'), auditMoved.indexOf('\n## 10.'));   // since pass NX its moved lists read where they stood
  const row = (s9.split('\n').find((l) => l.startsWith('| **Section 11 keeps one line for each answered question')) || '');
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const notCopied = keptLines.filter((l) => !blockLines.has(l)).filter((l) => { const m = /^- ([^:]+):/.exec(l); const label = m ? m[1] : null;
    return !label || !new RegExp(`${esc(label)}(?=,|;| and )`).test(row) || ![...blockLines].some((h) => h.startsWith(`- ${label}:`)); });
  ok('every dated line CLAUDE.md keeps is word for word a line of the history or corrected in place as RULES-AUDIT section 9 names it, and the manual stays under 40,000 bytes (passes MM and MN; since pass MS each of its two parts)', keptLines.length >= 40 && notCopied.length === 0 && Buffer.byteLength(manual, 'utf8') < 40000 && Buffer.byteLength(part2, 'utf8') < 40000 && Buffer.byteLength(part3, 'utf8') < 40000, `${keptLines.length} kept; ${Buffer.byteLength(manual, 'utf8')}, ${Buffer.byteLength(part2, 'utf8')} and ${Buffer.byteLength(part3, 'utf8')} bytes; neither copied nor named: ${notCopied.map((l) => l.slice(0, 50)).join(' | ')}`);
  // The split (pass MS): CLAUDE.md imports its second part on a line of its own, outside any code, as Claude Code reads an import
  // (code.claude.com/docs/en/memory: "CLAUDE.md files can import additional files using @path/to/import syntax"); docs/CLAUDE-HISTORY.md
  // keeps CLAUDE.md as it stood through pass MR between two markers, held by its digest; and every line of it that is not blank, the
  // numbered rules, the headings and the compliance paragraph as well as the "- " lines, is in one of the two parts, word for word, or
  // (a "- " line only) corrected in place as RULES-AUDIT section 9 names it, so nothing slips through the cracks (round one's code
  // check: the check read only the "- " lines, and a CLAUDE.md with its rule 5 deleted passed). Near misses: a CLAUDE.md with no
  // import, a part two with a line left out, and a CLAUDE.md with rule 5's line removed.
  { const o = '<!-- CLAUDE.md through pass MR, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md through pass MR, word for word: end -->');
    const mr = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const imports = (text) => text.split('\n').some((l) => l.trim() === '@CLAUDE-PART-2.md') && text.split('\n').some((l) => l.trim() === '@CLAUDE-PART-3.md');
    // Since pass NG (Mikey: "You can change this file without my approval when you need to but just have the advisor double check the change
    // to ensure accuracy and no unintended accidental changes.") a line corrected in place may have no label to name (the tracing line has no
    // colon), so a line kept word for word in docs/CLAUDE-HISTORY.md's pass NG block, held by its digest below, counts as kept too.
    const ngOpen = '<!-- CLAUDE.md lines as pass NF left them, before pass NG corrected them, word for word: begin -->\n'; const ngA = hist.indexOf(ngOpen); const ngB = hist.indexOf('<!-- CLAUDE.md lines as pass NF left them, before pass NG corrected them, word for word: end -->');
    const ngKept = new Set(ngA >= 0 && ngB > ngA ? hist.slice(ngA + ngOpen.length, ngB).split('\n') : []);
    // Since pass NH (Mikey's answer to Q95, "Q95 - A") CLAUDE.md's first line names the pass packet, its old words kept in the history's
    // pass NH block, held by its digest below, which counts as kept too.
    const nhOpen = '<!-- CLAUDE.md lines as pass NG left them, before pass NH corrected them, word for word: begin -->\n'; const nhA = hist.indexOf(nhOpen); const nhB = hist.indexOf('<!-- CLAUDE.md lines as pass NG left them, before pass NH corrected them, word for word: end -->');
    for (const l of (nhA >= 0 && nhB > nhA ? hist.slice(nhA + nhOpen.length, nhB).split('\n') : [])) ngKept.add(l);
    // Since pass NJ the lines it corrected (Reflection questions, at Mikey's word; check.sh's time and how to wait for it) count as kept too.
    const njOpen = '<!-- CLAUDE.md lines as pass NI left them, before pass NJ corrected them, word for word: begin -->\n'; const njA = hist.indexOf(njOpen); const njB = hist.indexOf('<!-- CLAUDE.md lines as pass NI left them, before pass NJ corrected them, word for word: end -->');
    for (const l of (njA >= 0 && njB > njA ? hist.slice(njA + njOpen.length, njB).split('\n') : [])) ngKept.add(l);
    // Since pass NL the four lines it corrected (three on check.sh's time and when to run it, and the line on CLAUDE.md's parts) count as kept too.
    const nlOpen = '<!-- CLAUDE.md lines as pass NK left them, before pass NL corrected them, word for word: begin -->\n'; const nlA = hist.indexOf(nlOpen); const nlB = hist.indexOf('<!-- CLAUDE.md lines as pass NK left them, before pass NL corrected them, word for word: end -->');
    for (const l of (nlA >= 0 && nlB > nlA ? hist.slice(nlA + nlOpen.length, nlB).split('\n') : [])) ngKept.add(l);
    // Since pass NQ the four lines it corrected after round three's records read (the Backups line, and three on check.sh's time) count as kept too.
    const nqOpen = '<!-- CLAUDE.md lines as pass NP left them, before pass NQ corrected them, word for word: begin -->\n'; const nqA = hist.indexOf(nqOpen); const nqB = hist.indexOf('<!-- CLAUDE.md lines as pass NP left them, before pass NQ corrected them, word for word: end -->');
    for (const l of (nqA >= 0 && nqB > nqA ? hist.slice(nqA + nqOpen.length, nqB).split('\n') : [])) ngKept.add(l);
    // Since pass NR its line on running the rules test alone (a heap of 4 GB, after the final run of 1:48 PM stopped out of memory) counts as kept too.
    const nrOpen = "<!-- CLAUDE.md's line on the rules test as pass NQ left it, before pass NR changed it, word for word: begin -->\n"; const nrA = hist.indexOf(nrOpen); const nrB = hist.indexOf("<!-- CLAUDE.md's line on the rules test as pass NQ left it, before pass NR changed it, word for word: end -->");
    for (const l of (nrA >= 0 && nrB > nrA ? hist.slice(nrA + nrOpen.length, nrB).split('\n') : [])) ngKept.add(l);
    // Since pass OA its line on index.html (records in IndexedDB since pass OA, at Mikey's answer to Q135 (a)) and its gotcha on the artifact host's
    // storage (storageGet's missing key, the same answer), each changed at his word and read by Fable before it stood, count as kept too.
    const oaOpen = "<!-- CLAUDE.md lines as pass NZ left them, before pass OA changed them, word for word: begin -->\n"; const oaA = hist.indexOf(oaOpen); const oaB = hist.indexOf("<!-- CLAUDE.md lines as pass NZ left them, before pass OA changed them, word for word: end -->");
    for (const l of (oaA >= 0 && oaB > oaA ? hist.slice(oaA + oaOpen.length, oaB).split('\n') : [])) ngKept.add(l);
    // Since pass OH the lines it corrected from docs/NEW-CHAT.md's list of December 10, 2026 (a pull request, app.js, about four hours, the
    // 2026 TEKS), each read by Fable before it stood, count as kept too, their pass OG words in the two pass OH blocks.
    for (const which of ['manual', 'part2']) for (const l of ohBlock(hist, which).split('\n')) ngKept.add(l);
    const lost = (a, b) => { const have = new Set([...a.split('\n'), ...b.split('\n')]); return mr.split('\n').filter((l) => l.trim() && !have.has(l) && !ngKept.has(l)).filter((l) => { if (!l.startsWith('- ')) return true; const m = /^- ([^:]+):/.exec(l); const label = m ? m[1] : null; return !label || !new RegExp(`${esc(label)}(?=,|;| and )`).test(row); }); };
    const real = lost(manual, part2 + '\n' + part3); const someLine = keptLines[3] || ''; const rule5 = manual.split('\n').find((l) => l.startsWith('5. Every answer and explanation is computed by arithmetic')) || '';
    const plants = [!imports(manual.replace('@CLAUDE-PART-2.md', '`@CLAUDE-PART-2.md`')), lost(manual, part2.replace(`${someLine}\n`, '') + '\n' + part3).length > 0, rule5 !== '' && lost(manual.replace(`${rule5}\n`, ''), part2 + '\n' + part3).length > 0, !imports(manual.replace('@CLAUDE-PART-3.md', ''))];
    ok('CLAUDE.md imports its second part, docs/CLAUDE-HISTORY.md keeps it as it stood through pass MR, and no line of it is in neither part (pass MS; near misses caught)', createHash('sha256').update(mr, 'utf8').digest('hex') === 'bec294ed050e5b86bbcfc2adda02961a649b98c35840f635ccb0adb1910ad54b' && imports(manual) && real.length === 0 && plants.every(Boolean), `lost: ${real.map((l) => l.slice(0, 60)).join(' | ')}; plants ${plants}`); }
  // Near misses: a corrected line the row does not name, and a label the row names only as the start of a longer one.
  { const nearRow = 'and the dated lines Themes (2026-09-24, Mikey), and more;'; const named = (label) => new RegExp(`${esc(label)}(?=,|;| and )`).test(nearRow);
    ok('a corrected line counts only when the row names its whole label (Themes (2026-09-24) is not Themes (2026-09-24, Mikey))', !named('Themes (2026-09-24)') && named('Themes (2026-09-24, Mikey)') && !named('Running check.sh (2026-09-28)')); }
  // Two lines pass MS added, corrected in place in pass MT at Mikey's word (Q77 and Q78): their old words kept in docs/CLAUDE-HISTORY.md,
  // held by their digest, and RULES-AUDIT section 9 names them.
  { const o = '<!-- CLAUDE.md lines as pass MS wrote them, before pass MT corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass MS wrote them, before pass MT corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/CLAUDE-HISTORY.md keeps the two CLAUDE.md lines pass MT corrected as pass MS wrote them, and RULES-AUDIT section 9 names them (pass MT)', createHash('sha256').update(kept, 'utf8').digest('hex') === '9ef1f5e89f6f37c6f2b6a4d5862d79a9cb119ad989e14d4de858ea43326145ae' && row.includes('Corrected in pass MT, at Mikey\'s word')); }
  // The say-along line, corrected in place in pass MU at Mikey's word (Q81): its words as pass MT wrote them kept the same way.
  { const o = '<!-- CLAUDE.md lines as pass MT wrote them, before pass MU corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass MT wrote them, before pass MU corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/CLAUDE-HISTORY.md keeps the CLAUDE.md line pass MU corrected as pass MT wrote it, and RULES-AUDIT section 9 names it (pass MU)', /^- Say-along \(pass MS, /.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === '8807fc601f55d60281930354b66cd30cfcdca692264e0edbe8b58462b511eacd' && row.includes('Corrected in pass MU, at Mikey\'s word')); }
  // The line pass MY added, corrected in place in pass MZ at Mikey's word (Q84): its words as pass MY wrote them kept the same way.
  { const o = '<!-- CLAUDE.md lines as pass MY wrote them, before pass MZ corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass MY wrote them, before pass MZ corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/CLAUDE-HISTORY.md keeps the CLAUDE.md line pass MZ corrected as pass MY wrote it, and RULES-AUDIT section 9 names it (pass MZ)', /^- Parts of words, and a split lesson \(pass MY, /.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === 'f3e8fa11b4fad85c639cd69f89f3c2e204bbe49e6ee5941043c8be20e20dfcc2' && row.includes('Corrected in pass MZ, at Mikey\'s word')); }
  // The line pass NC added to CLAUDE-PART-2.md, corrected in place in pass ND at Mikey's word (Q88): its words as pass NC wrote them kept the same way.
  { const o = '<!-- CLAUDE.md lines as pass NC wrote them, before pass ND corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass NC wrote them, before pass ND corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/CLAUDE-HISTORY.md keeps the CLAUDE-PART-2 line pass ND corrected as pass NC wrote it, and RULES-AUDIT section 9 names it (pass ND)', /^- Phonemes, the one-breath hiss, writing to tell, and the screen read \(pass NC, /.test(kept) && /Q88 as[k]s Mikey/.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === '6d48bb3dc86291b4aaf4ad9f072ea7fbe8a60ae01592f012acc5357716f66035' && row.includes('Corrected in pass ND, at Mikey\'s word')); }
  // The same line, corrected in place again in pass NF at Mikey's word (Q90): its words as pass NE left them kept the same way.
  { const o = '<!-- CLAUDE.md lines as pass NE left them, before pass NF corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass NE left them, before pass NF corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/CLAUDE-HISTORY.md keeps the CLAUDE-PART-2 lines pass NF corrected as pass NE left them (pass ND\'s line at Q90, and pass NC\'s on which model at Mikey\'s word mid-pass), and RULES-AUDIT section 9 names them (pass NF)', /^- Letters and their sounds, spaces between words, and every drawing's edge \(pass ND, /.test(kept) && kept.includes('taking an edge of its own where it fell short (swatchEdge, SWATCH_TILE_EDGE)') && kept.includes('\n- Which model, and a weekly sweep (Mikey, pass NC, after usage ran out mid-pass;') && kept.includes('creative writing on Fable 5.1,') && createHash('sha256').update(kept, 'utf8').digest('hex') === '2f2a4e74c4cd92833f1d7233d31fb2ca48b9c6512902bee0c47a5bb1d695b3c7' && row.includes('Corrected in pass NF, at Mikey\'s word') && row.includes('Corrected in pass NF too, at Mikey\'s word')); }
  // Pass NG, at Mikey's word ("You can fix the CLAUDE.md tracing line text about where the line starts to make it accurate.  You can change
  // this file without my approval when you need to but just have the advisor double check the change to ensure accuracy and no unintended
  // accidental changes."): five CLAUDE.md lines corrected in place, their words as pass NF left them kept in docs/CLAUDE-HISTORY.md's pass NG
  // block under its digest, and RULES-AUDIT section 9's row names them; and CLAUDE.md's section Lines added since pass MS moved to
  // CLAUDE-PART-3.md word for word, held there by the digest of its text as CLAUDE.md had it, so nothing in the move was changed or lost.
  // Near misses: the block with a word changed, and the moved section with one line left out.
  { const o = '<!-- CLAUDE.md lines as pass NF left them, before pass NG corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass NF left them, before pass NG corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    const digest = (t) => createHash('sha256').update(t, 'utf8').digest('hex');
    // Since pass NL the section is read where it moved word for word, the history's pass NL block, as part three's index says.
    const movedOpen = "<!-- CLAUDE-PART-2.md's and CLAUDE-PART-3.md's lines moved in pass NL, word for word: begin -->\n"; const mvA = hist.indexOf(movedOpen); const mvB = hist.indexOf("<!-- CLAUDE-PART-2.md's and CLAUDE-PART-3.md's lines moved in pass NL, word for word: end -->");
    const part3 = mvA >= 0 && mvB > mvA ? hist.slice(mvA + movedOpen.length, mvB) : '';
    const ms = (t) => { const a = t.indexOf('## Lines added since pass MS\n'); const b = t.indexOf('\n## Lines added since pass NG\n'); return a >= 0 && b > a ? t.slice(a, b) : ''; };   // the section's own last newline, not the blank line after it
    const MS_DIGEST = '71e79518df7893a6126b1ebc1ccf93088b49a0585c20840452c6fe9975c41d56'; const NG_DIGEST = 'ceee5127665b864b2508a9cd4f72746529de0d4a393f57cae364d7169357d4f1';
    const msOut = ms(part3).split('\n'); const plants = [digest(kept.replace('every letter starts at the top', 'every letter starts at its top')) !== NG_DIGEST, digest([...msOut.slice(0, 3), ...msOut.slice(4)].join('\n')) !== MS_DIGEST];
    ok('docs/CLAUDE-HISTORY.md keeps the five CLAUDE.md lines pass NG corrected, its heading over the parts and four lines of part two, as pass NF left them, RULES-AUDIT section 9 names them, and CLAUDE.md\'s Lines added since pass MS are kept word for word, in CLAUDE-PART-3.md from pass NG and in docs/CLAUDE-HISTORY.md\'s pass NL block since pass NL (pass NG; two near misses caught)',
      /^- Tracing words follow TRACE_LETTERS stroke by stroke, and every letter starts at the top/.test(kept) && kept.includes("\n- IMPORTANT: existing lines in this file are not changed without Mikey's approval.") && kept.includes('\n- Strong model: ') && kept.includes('\n- Cheaper model: ') && kept.includes('\n- CLAUDE.md is two files since pass MS') && kept.includes('\n## CLAUDE.md, part two (pass MS)\n') && kept.includes('\nCLAUDE.md is full since pass NB') && kept.includes('so CLAUDE.md\'s tracing line holds for the capitals)')
      && digest(kept) === NG_DIGEST && digest(ms(part3)) === MS_DIGEST && !manual.includes('\n## Lines added since pass MS\n') && row.includes('Corrected in pass NG, at Mikey\'s word') && plants.every(Boolean), JSON.stringify({ kept: digest(kept).slice(0, 12), ms: digest(ms(part3)).slice(0, 12), plants })); }
  // Pass NH, at Mikey's word (his answer to Q95, "Q95 - A"): CLAUDE.md's first line names the pass packet, its words as pass NG left them
  // kept in docs/CLAUDE-HISTORY.md's pass NH block under its digest, and RULES-AUDIT section 9's row names the change. Near miss: the block
  // with a word changed.
  { const o = '<!-- CLAUDE.md lines as pass NG left them, before pass NH corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass NG left them, before pass NH corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : ''; const digest = (t) => createHash('sha256').update(t, 'utf8').digest('hex'); const NH_DIGEST = '51c6be306ad264b83d5f0cb026c76572af9df46ecd194fc4fb69acdc29d8fc41';
    // Since the Fable agent's read of the change: part two's line Rules audit (2026-10-06, pass LD, Mikey), which said the rules audit is read
    // with NEW-CHAT.md at the start of every chat, says it is read through the pass packet, its old words kept in the same block.
    ok("docs/CLAUDE-HISTORY.md keeps CLAUDE.md's first line and part two's Rules audit line as pass NG left them, CLAUDE.md's first line names the pass packet, and RULES-AUDIT section 9 names both changes (pass NH; a word changed in the block, planted, caught)",
      /^New chats: read docs\/NEW-CHAT\.md first, then docs\/RULES-AUDIT\.md/.test(kept) && kept.includes('\n- Rules audit (2026-10-06, pass LD, Mikey): docs/RULES-AUDIT.md maps every standing rule to what enforces it; read it with NEW-CHAT.md at the start of every chat, and when') && row.includes('the line Rules audit (2026-10-06, pass LD, Mikey), in CLAUDE-PART-2.md') && digest(kept) === NH_DIGEST && digest(kept.replace('says.', 'said.')) !== NH_DIGEST && kept.includes('says.')
      // Since pass NS (Mikey's answer to Q120, "Q120 - A") the first line names RULES-AUDIT's sections 9 to 11 and each agent's own rows in
      // the pass packet's place, a change pass NS's own block holds whole.
      && (/^New chats: read docs\/NEW-CHAT\.md first, then the pass packet it asks for \(node tools\/pass-packet\.mjs/.test(manual) || /^New chats: read docs\/NEW-CHAT\.md first, then docs\/RULES-AUDIT\.md's sections 9 to 11 whole and the latest docs\/DECISIONS\.md entry, [^\n]*\(Mikey's answer to Q120, pass NS; from pass NH a pass packet stood in their place\)/.test(manual)) && row.includes("Corrected in pass NH, at Mikey's word (his answer to Q95, \"Q95 - A\")")); }
  // The four lines pass NJ corrected (CLAUDE.md's Reflection questions, at Mikey's word of pass NJ; CLAUDE.md's line on check.sh's time
  // and part two's Running check.sh, which said about ten minutes and to poll; and since round one's code read part two's Wonder text
  // line, which said an educator's approval in the app is unchanged), kept word for word under a digest, the new lines in place. Since pass
  // NQ (round three's records read) the two time lines say about three hours, so their words as pass NP left them, the new lines of pass
  // NJ, are read in the history's pass NQ blocks in their place.
  { const o = '<!-- CLAUDE.md lines as pass NI left them, before pass NJ corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass NI left them, before pass NJ corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : ''; const digest = (t) => createHash('sha256').update(t, 'utf8').digest('hex'); const NJ_DIGEST = '7fdb977f0f53a9b034f2700563c03b107588cb280530e72e21dab7b0ef162f3b';
    const part2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8');
    const slice = (name) => { const o2 = `<!-- ${name}: begin -->\n`; const a2 = hist.indexOf(o2); const b2 = hist.indexOf(`<!-- ${name}: end -->`); return a2 >= 0 && b2 > a2 ? hist.slice(a2 + o2.length, b2) : ''; };
    const nqKept = slice('CLAUDE.md lines as pass NP left them, before pass NQ corrected them, word for word'); const nqRun = slice("CLAUDE-PART-2.md's line on running check.sh as pass NP left it, before pass NQ changed it, word for word");
    ok("docs/CLAUDE-HISTORY.md keeps the four lines pass NJ corrected as pass NI left them (Reflection questions, opt in until Mikey's word; check.sh's time and how to wait for it, here and in part two; part two's Wonder text line), and the new lines stand (pass NJ; a word changed in the block, planted, caught)",
      /^- Reflection questions are opt in: nothing reaches a student until somebody at the school approves it\./.test(kept) && kept.includes('\n- check.sh takes about ten minutes, so start it detached and poll it') && kept.includes('\n- Running check.sh (2026-09-28): it takes about ten minutes') && digest(kept) === NJ_DIGEST && digest(kept.replace('deliberate', 'deliberated')) !== NJ_DIGEST && kept.includes('deliberate')
      && manual.includes('- Reflection questions are on by default since pass NJ (Mikey:') && (manual.includes('- check.sh takes about two and a half hours (149 minutes in pass NI)') || (asOGTimes(manual).includes('- check.sh takes about three hours (') && nqKept.includes('\n- check.sh takes about two and a half hours (149 minutes in pass NI)')))
      && (part2.includes('- Running check.sh (2026-09-28): it takes about two and a half hours') || (asOGTimes(part2).includes('- Running check.sh (2026-09-28): it takes about three hours (') && nqRun.startsWith('- Running check.sh (2026-09-28): it takes about two and a half hours'))) && !/check\.sh takes about ten minutes/.test(manual)
      && kept.includes("\n- Wonder text (Mikey, pass MB): ") && kept.includes("An educator's approval in the app is unchanged.") && part2.includes("In the app, an educator's approval gave way in pass NJ, at Mikey's word, to every question starting on") && !part2.includes("An educator's approval in the app is unchanged.")); }
  // Pass NL, at Mikey's word ("Feel free to edit all Claude files at your discretion only when you think it's feasible to do so and that it
  // won't impact our product as a whole.  These edits would probably be good to double check with the advisor (if any are made)"): the 23
  // lines added from pass MS to NK, each one pass's design record (part two's Lines added since pass NB and part three's two sections),
  // moved word for word to docs/CLAUDE-HISTORY.md between two markers held by their digest; part three's index names each by its heading
  // (its words before its first colon outside parentheses) and the code names and files it mentions, both ways, so a line moved without an
  // entry, or an entry with no line, fails; and four CLAUDE.md lines corrected in place (three on check.sh's time and when to run it, one on
  // CLAUDE.md's parts), their words as pass NK left them in a block of their own, RULES-AUDIT section 9's row naming the change. The three
  // files together stay under 66,000 bytes (64,000 until pass OA, raised for build mode's two lines and the storage move's two, and 65,000
  // until pass OJ, raised for Mikey's answer to Q156 and his choice of December 14 in two lines, each reason in RULES-AUDIT section 9's row on
  // CLAUDE.md lines), so the manual every session loads does not grow back into a history unnoticed: when a new line
  // would pass it, move a feature's design record word for word to the history, as pass NL did, or raise the bound with its reason in
  // RULES-AUDIT section 9. Near misses: a word changed in the moved block, an entry left out of the index, a line put back in part three,
  // and a word changed in the corrections block. Since pass NX part three's line of pass NM, moved word for word to a block of its own
  // (pass NX's block at this file's end holds its digest), is read with them: the index names it last and no part holds it, its entry
  // left out and the line put back in part three caught as near misses too.
  { const digest = (t) => createHash('sha256').update(t, 'utf8').digest('hex');
    const between = (o, c) => { const a = hist.indexOf(o); const b = hist.indexOf(c); return a >= 0 && b > a ? hist.slice(a + o.length, b) : ''; };
    const moved = between("<!-- CLAUDE-PART-2.md's and CLAUDE-PART-3.md's lines moved in pass NL, word for word: begin -->\n", "<!-- CLAUDE-PART-2.md's and CLAUDE-PART-3.md's lines moved in pass NL, word for word: end -->");
    // Since pass NX the line of pass NM, kept the same way in a block of its own: the index and the parts are read against both blocks, in order.
    const movedNX = between("<!-- CLAUDE-PART-3.md's line moved in pass NX, word for word: begin -->\n", "<!-- CLAUDE-PART-3.md's line moved in pass NX, word for word: end -->"); const everyMoved = moved + movedNX;
    const fixed = between('<!-- CLAUDE.md lines as pass NK left them, before pass NL corrected them, word for word: begin -->\n', '<!-- CLAUDE.md lines as pass NK left them, before pass NL corrected them, word for word: end -->');
    const MOVED_DIGEST = 'c95b522cd9a332e02083f5abe3ce9a125c70d9bd40333781f61ec32e85f55e34'; const FIXED_DIGEST = 'dd63fb2424a1803b202bd8334b98668f8deff495348b720cd88be9e12d374433';
    const p2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8'); const p3 = readFileSync(new URL('../CLAUDE-PART-3.md', import.meta.url), 'utf8');
    const headingOf = (line) => { const t = line.slice(2); let depth = 0;
      for (let i = 0; i < t.length; i++) { const ch = t[i]; if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1); else if (ch === ':' && depth === 0) return t.slice(0, i); }
      depth = 0; let words = 0;   // no colon outside parentheses: the words before the first parenthesis, outside any, after the tenth word
      for (let i = 0; i < t.length; i++) { const ch = t[i]; if (ch === ' ' && depth === 0) words++; if (ch === '(') { if (depth === 0 && words >= 10) return t.slice(0, i).trimEnd(); depth++; } else if (ch === ')') depth = Math.max(0, depth - 1); }
      return null; };
    // The names an entry lists (widened by the Fable check, pass NL, which found FitText, SCENES, data-cue-room and check.sh in moved lines and
    // in no entry): file paths, .claude files, check.sh and build.sh, window.__ names, data- attributes, CONSTANT_CASE, single words in
    // capitals of five letters or more, PascalCase and camelCase.
    const NAME = /(?:tests\/e2e\/|tests\/|tools\/|src\/|docs\/)[\w.\/-]+\.(?:mjs|md|csv|jsx)|\.claude\/[\w.\/-]+\.(?:json|md)|\b(?:check|build)\.sh\b|window\.__\w+|\bdata-[a-z]+(?:-[a-z]+)*|\b[A-Z][A-Z0-9]*_[A-Z0-9_]+\b|(?<![\w-])[A-Z]{5,}(?![\w-])|\b[A-Z][a-z0-9]+(?:[A-Z][a-z0-9]+)+\b|\b[a-z]+[A-Z][A-Za-z0-9]+\b/g;
    const entryOf = (l) => { const names = [...new Set(l.match(NAME) || [])]; return `- ${headingOf(l)}.` + (names.length ? ` Names: ${names.join(', ')}.` : ''); };
    const indexOf = (t) => { const a = t.indexOf('## Lines moved in pass NL'); const b = t.indexOf('\n## Lines added since pass NL'); return a < 0 || b < a ? [] : t.slice(a, b).split('\n').filter((l) => l.startsWith('- ')); };
    const movedLines = moved.split('\n').filter((l) => l.startsWith('- ')); const allMovedLines = everyMoved.split('\n').filter((l) => l.startsWith('- '));
    const indexed = (t, m) => JSON.stringify(indexOf(t)) === JSON.stringify(m.split('\n').filter((l) => l.startsWith('- ')).map(entryOf));
    // A moved line back in a part, whole or edited (the Fable check put one back with a word changed, and it passed): no line of part two, or
    // of part three outside its index, opens with a moved line's heading.
    const outsideIndex = (t) => { const a = t.indexOf('## Lines moved in pass NL'); const b = t.indexOf('\n## Lines added since pass NL'); return a < 0 || b < a ? t : t.slice(0, a) + t.slice(b); };
    const opens = allMovedLines.map((l) => '- ' + headingOf(l));
    const parts = (a, b) => !a.includes('## Lines added since pass NB') && !b.includes('## Lines added since pass MS') && !b.includes('## Lines added since pass NG') && !movedLines.some((l) => a.includes(l) || b.includes(l))
      && ![...a.split('\n'), ...outsideIndex(b).split('\n')].some((l) => opens.some((o) => l.startsWith(o)));
    const size = Buffer.byteLength(manual, 'utf8') + Buffer.byteLength(p2, 'utf8') + Buffer.byteLength(p3, 'utf8');
    const plants = [digest(moved.replace('one breath', 'one-breath')) !== MOVED_DIGEST && moved.includes('one breath'), !indexed(p3.replace(indexOf(p3)[4] + '\n', ''), everyMoved) && indexed(p3, everyMoved), !parts(p2, p3 + '\n' + movedLines[7] + '\n'), digest(fixed.replace('about ten', 'about twelve')) !== FIXED_DIGEST && fixed.includes('about ten'),
      (() => { const l = movedLines[2]; const h = ('- ' + headingOf(l)).length; const edited = l.slice(0, h) + l.slice(h).replace(' the ', ' a '); return edited !== l && !parts(p2 + '\n' + edited + '\n', p3); })(),   // a word changed after its heading
      !indexed(p3.replace((indexOf(p3)[23] || 'no pass NX entry') + '\n', ''), everyMoved) && indexed(p3, everyMoved), !parts(p2, p3 + '\n' + (allMovedLines[23] || 'no pass NX line') + '\n') && parts(p2, p3)];   // since pass NX: its entry left out, its line put back, each read unplanted too
    ok(`CLAUDE-PART-2.md's and CLAUDE-PART-3.md's 23 lines added from pass MS to NK are kept word for word in docs/CLAUDE-HISTORY.md, part three's index names each both ways, and since pass NX the line of pass NM, kept in a block of its own, last, four CLAUDE.md lines corrected keep their old words, RULES-AUDIT section 9 names the change, and the three files stay under 66,000 bytes (pass NL; 64,000 until pass OA and 65,000 until pass OJ; ${size} bytes; seven near misses caught)`,
      digest(moved) === MOVED_DIGEST && movedLines.length === 23 && moved.includes('## Lines added since pass NB\n') && moved.includes('## Lines added since pass MS\n') && moved.includes('## Lines added since pass NG\n')
      && indexed(p3, everyMoved) && parts(p2, p3) && digest(fixed) === FIXED_DIGEST && fixed.split('\n').filter((l) => l.trim()).length === 4
      && !/check\.sh takes about ten/.test(manual) && !/the whole of check\.sh takes about ten/.test(manual) && manual.includes('which holds an index of the lines added from pass MS to NK and the lines added since pass NL')
      && row.includes("Corrected in pass NL, at Mikey's word") && size < 66000 && plants.every(Boolean), JSON.stringify({ moved: digest(moved).slice(0, 12), nx: digest(movedNX).slice(0, 12), fixed: digest(fixed).slice(0, 12), index: indexOf(p3).length, size, plants })); }
  // The line pass ND added to CLAUDE-PART-2.md, corrected in place in pass NE at Mikey's word (Q89): its words as pass ND wrote them kept the same way.
  { const o = '<!-- CLAUDE.md lines as pass ND wrote them, before pass NE corrected them, word for word: begin -->\n'; const ia = hist.indexOf(o); const ib = hist.indexOf('<!-- CLAUDE.md lines as pass ND wrote them, before pass NE corrected them, word for word: end -->');
    const kept = ia >= 0 && ib > ia ? hist.slice(ia + o.length, ib) : '';
    ok('docs/CLAUDE-HISTORY.md keeps the CLAUDE-PART-2 line pass NE corrected as pass ND wrote it, and RULES-AUDIT section 9 names it (pass NE)', /^- Letters and their sounds, spaces between words, and every drawing's edge \(pass ND, /.test(kept) && /Q89 as[k]s Mikey/.test(kept) && createHash('sha256').update(kept, 'utf8').digest('hex') === '380d6c54d17d1e373c8148af6c1778b7bf3da059bbe99c30cf685816dc459967' && row.includes('Corrected in pass NE, at Mikey\'s word')); }
}
// NEW-CHAT.md's history (pass MM): the state bullets of passes JE to MJ, the earlier chats' "When to start" paragraphs and the
// chain of earlier preview links moved, word for word, to docs/NEW-CHAT-HISTORY.md, whose text between its markers must hash to
// the digest below, so nothing moved can be lost or edited.
{
  const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/NEW-CHAT-HISTORY.md', import.meta.url), 'utf8');
  const open = '<!-- NEW-CHAT history through pass ML, word for word: begin -->\n'; const a = hist.indexOf(open); const b = hist.indexOf('<!-- NEW-CHAT history through pass ML, word for word: end -->');
  const block = a >= 0 && b > a ? hist.slice(hist.indexOf('\n\n', a + open.length) + 2, b) : '';
  ok('docs/NEW-CHAT-HISTORY.md keeps the history NEW-CHAT.md held through pass ML, every line unchanged (pass MM)', createHash('sha256').update(block, 'utf8').digest('hex') === '09944cffc5de080b09d0ca0f9f4c599b9e415859fc7cb36f039e75efab0e3576');
}
// A long browser test cut in parts reads all of itself (pass QW, the flow review of December 29, 2026; Claude's design). In plain terms: a test whose
// parts are steps of their own (tests/e2e/steady.mjs, partsOf) would quietly read less if check.sh left a part out, or if a section of the test named no
// part. So every part a test knows is named by exactly one of check.sh's steps, no step runs such a test whole beside its parts, and every section of
// the question screens names one of its parts. Its helpers are proven on made cases: a mistyped part is refused, a wait that ran out is tried once more
// and said, a second failure and any other error are failures, and nothing but a wait is tried again.
{
  const e2e = (f) => readFileSync(new URL(`./e2e/${f}`, import.meta.url), 'utf8'); const { readdirSync } = await import('node:fs'); const S = await import('./e2e/steady.mjs');
  const check = readFileSync(new URL('../check.sh', import.meta.url), 'utf8');
  const tests = readdirSync(new URL('./e2e/', import.meta.url)).filter((f) => f.endsWith('.mjs') && f !== 'steady.mjs').map((f) => ({ f, m: /partsOf\('(--[a-z]+)', \[([^\]]+)\]\)/.exec(e2e(f)) })).filter((x) => x.m).map(({ f, m }) => ({ f, flag: m[1], parts: [...m[2].matchAll(/'([^']+)'/g)].map((x) => x[1]) }));
  const partFaults = (text) => { const runs = text.split('\n').filter((l) => /^step "/.test(l)); return tests.flatMap(({ f, flag, parts }) => { const mine = runs.filter((l) => l.includes(`tests/e2e/${f}`)); const of = (p) => mine.filter((l) => l.includes(`${f} ${flag} ${p} `)).length;
    return [...parts.filter((p) => of(p) !== 1).map((p) => `${f} ${p}: ${of(p)} steps`), ...(mine.length === parts.length ? [] : [`${f}: ${mine.length} steps for ${parts.length} parts`])]; }); };
  const loose = (text) => { const parts = (tests.find((x) => x.f === 'question-screens.mjs') || { parts: [] }).parts; const at = text.indexOf("// 1. The question's own picture"); return text.slice(at).split('\n').filter((l) => /^(?:if \([^\n]*?\) )?\{/.test(l) && !parts.some((p) => l.startsWith(`if (inPart('${p}'))`)) && !/^if \(inPart\('clock'\) && !inPart\('page'\)\)/.test(l)).length; };
  const qs = e2e('question-screens.mjs'); const sections = (qs.match(/^if \(inPart\('/gm) || []).length;
  const dropped = check.split('\n').filter((l) => !/^step "13y\//.test(l)).join('\n'); const twice = check.replace('--part own ', '--part page '); const whole = check.replace('diagram-words.mjs --theme dark ', 'diagram-words.mjs ');
  const refused = (argv) => { try { S.partsOf('--theme', ['light', 'dark'], argv); return false; } catch (e) { return true; } };
  const partsOk = S.partsOf('--theme', ['light', 'dark'], []).join() === 'light,dark' && S.partsOf('--theme', ['light', 'dark'], ['--theme', 'dark']).join() === 'dark' && [['--theme', 'drak'], ['--theme'], ['dark'], ['--theme', 'dark', 'light']].every(refused);
  const late = () => Object.assign(new Error('page.waitForFunction: Timeout 15000ms exceeded.'), { name: 'TimeoutError' });
  const tryOut = async (errors) => { const said = []; let n = 0; try { const got = await S.onceMore('a made wait', async () => { n += 1; if (errors[n - 1]) throw errors[n - 1]; return 'came'; }, (l) => said.push(l)); return { got, n, said: said.length }; } catch (e) { return { got: 'failed', n, said: said.length }; } };
  const tries = [await tryOut([]), await tryOut([late()]), await tryOut([late(), late()]), await tryOut([new Error('no such name')])].map((x) => `${x.got} ${x.n} ${x.said}`).join('; ');
  ok(`every part of a long browser test cut in parts is one step of check.sh, and every section of the question screens names its part (pass QW: ${tests.map((x) => `${x.f} ${x.parts.join(', ')}`).join('; ')}; ${sections} sections; a part's step taken out, a part run twice, a test run whole beside its part and a section with no part, planted, each caught; a mistyped part refused, and a wait that ran out tried once more and said, a second one and any other error failing)`,
    tests.length >= 3 && partFaults(check).length === 0 && partFaults(dropped).length === 2 && partFaults(twice).length === 2 && partFaults(whole).length === 1 && sections >= 39 && loose(qs) === 0 && loose(qs.replace("if (inPart('own')) {", '{')) === 1 && partsOk && tries === 'came 1 0; came 2 1; failed 2 1; failed 1 0',
    JSON.stringify({ faults: partFaults(check), dropped: partFaults(dropped), twice: partFaults(twice), whole: partFaults(whole), sections, loose: loose(qs), partsOk, tries }));
}
// The question screens test's walk waits out the page's settle window before it taps a walk-through button (pass NG). Pass JM's rule,
// which the click-through and the drag test keep for every tap (settleTaps): a new screen asks for its top again at 80 and 320
// milliseconds unless the person moves, so a tap whose own scroll lands inside that window is undone and misses. The walk tapped 300
// milliseconds after sending the app to the classroom page, and on November 11 the Veterans Day note pushed the walk-through buttons
// below its 900-pixel window: check.sh's first run in pass NG stopped there, and pass NF's page did the same that day. Pass NF's walk,
// planted, is caught.
{ const qs = readFileSync(new URL('./e2e/question-screens.mjs', import.meta.url), 'utf8');
  const walkOf = (t) => { const a = t.indexOf('const walk = async (label) => {'); return a < 0 ? '' : t.slice(a, t.indexOf('};', a) + 2); };
  const settles = (w) => /await settle\(\);[^\n]*getByLabel\(label\)[^\n]*\.click\(/.test(w);
  const nf = "const walk = async (label) => {\n  await page.evaluate(() => window.__eduTest.goTo('educator-pick')); await page.waitForTimeout(300); for (const n of ['Skip tour', 'Later', 'Got it']) await tapIf(n);\n  await page.getByLabel(label).first().click({ force: true }); await screenIs('overview'); await page.waitForTimeout(300); };";
  ok("the question screens test's walk waits out the page's settle window before it taps a walk-through button (pass NG; pass NF's walk, planted, caught)", settles(walkOf(qs)) && !settles(walkOf(nf)) && walkOf(nf).length > 0, walkOf(qs).slice(0, 300)); }
// The pictures the browser tests write beside the page (tests/e2e/art; pass MF, the code check and the alignment read) never
// ship: .gitignore, both zip tools and the delivery command in NEW-CHAT leave the folder out, and the command leaves a checkpoint
// folder out too, since a killed walk can leave the folder behind and the updater stops on a file it does not expect.
{
  const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
  const gi = read('.gitignore'); const cz = read('tools/changes-zip.sh'); const cp = read('tools/checkpoint.sh'); const nc = read('docs/NEW-CHAT.md');
  const d = nc.indexOf('## How a pass is delivered'); const del = d < 0 ? '' : nc.slice(d, nc.indexOf('\n## ', d + 5) < 0 ? nc.length : nc.indexOf('\n## ', d + 5));
  const xs = (t, q) => ((t.match(new RegExp(`zip -qr .+? \\. -x((?: ${q}[^${q}\\n]+${q})+)`)) || [])[1] || '');   // the -x list alone, never a comment or prose
  ok("the browser tests' picture folder is left out of git and of every zip, and the delivery command leaves the checkpoint folder out (pass MF)", /^tests\/e2e\/art\/$/m.test(gi) && xs(cz, '"').includes('"tests/e2e/art/*"') && xs(cz, '"').includes('"CHECKPOINT/*"') && xs(cp, '"').includes('"tests/e2e/art/*"') && xs(del, "'").includes("'tests/e2e/art/*'") && xs(del, "'").includes("'CHECKPOINT/*'"));
}
// The audio ledger is current (pass MN, round three's lesson and story checks): tools/audio-generate.mjs records each clip from
// docs/AUDIO-LEDGER.csv, and clips are found by line number, so round one's words left in it after round two's lessons changed
// would have put "get a grown-up" over the line "you do not need to get a grown-up". The file must be what the tool makes from the
// code today (run node tools/audio-ledger.mjs > docs/AUDIO-LEDGER.md after a change to a story or a read-aloud line).
{ const { LEDGER_CSV } = await import('../tools/audio-ledger.mjs'); const file = readFileSync(new URL('../docs/AUDIO-LEDGER.csv', import.meta.url), 'utf8');
  const have = file.split('\n'); const want = LEDGER_CSV.split('\n'); const first = want.findIndex((l, i) => l !== have[i]);
  ok(`docs/AUDIO-LEDGER.csv is what tools/audio-ledger.mjs makes from the code today (${want.length - 2} clips)`, want.length > 9000 && file === LEDGER_CSV, first < 0 ? `lengths ${have.length} and ${want.length}` : `first difference at line ${first + 1}: ${String(have[first]).slice(0, 120)}`); }
// Every generated doc is what its tool prints today (pass MX): round one's code check found docs/QUESTION-POOLS.md and
// docs/UNTAUGHT.md still saying 694 modules and docs/STORY-FLOW.md's pre-K rows 41 and 46 stories after the pass had added modules
// and stories, and round two's alignment read found docs/AUDIO-LEDGER.md's bullet giving a goal the code had since changed, with no
// test holding any of them. Each tool runs as the docs say (node tools/<tool>.mjs > docs/<DOC>.md), the audio ledger's markdown read
// from its export since running that tool writes the CSV, and the date a doc was made is set aside, so a doc made on another day
// passes. The near misses, through the same comparison: QUESTION-POOLS with three modules fewer, as round one found it, and the
// ledger's bullet with its old example.
{ const { execFileSync } = await import('node:child_process'); const { fileURLToPath } = await import('node:url'); const { LEDGER_MD } = await import('../tools/audio-ledger.mjs');
  const root = fileURLToPath(new URL('..', import.meta.url));
  // Since the third read THIN-STORIES (tools/story-arc.mjs) and GAMES-PLAN (tools/games-plan.mjs writes it, so its export is read) too.
  const TOOLS = [['question-pools', 'QUESTION-POOLS'], ['untaught', 'UNTAUGHT'], ['story-flow-audit', 'STORY-FLOW'], ['review-ledger', 'REVIEW-LEDGER'], ['story-art-audit', 'STORY-ART-AUDIT'], ['story-length', 'STORY-LENGTH'], ['picture-candidates', 'PICTURE-CANDIDATES'], ['cast-ages', 'CAST-AGES'], ['story-arc', 'THIN-STORIES']];
  const made = new Map(TOOLS.map(([tool, doc]) => [doc, execFileSync('node', ['tools/' + tool + '.mjs'], { cwd: root, encoding: 'utf8', maxBuffer: 256 << 20, timeout: 180000 })]));
  made.set('AUDIO-LEDGER', LEDGER_MD + '\n'); const { GAMES_PLAN_MD } = await import('../tools/games-plan.mjs'); made.set('GAMES-PLAN', GAMES_PLAN_MD);
  const undated = (t) => String(t).replace(/^Generated \d{4}-\d\d-\d\d\b/m, 'Generated (date)');
  const stale = (doc, text) => undated(text) !== undated(made.get(doc));
  const docText = (doc) => readFileSync(new URL('../docs/' + doc + '.md', import.meta.url), 'utf8');
  const off = [...made.keys()].filter((doc) => stale(doc, docText(doc)));
  const pools = docText('QUESTION-POOLS'); const count = / of (\d+) modules/.exec(pools);
  const goal = L.goalTag(L.SOUND_RECORDINGS.m.goal); const ledger = docText('AUDIO-LEDGER');
  const plants = [!!count && stale('QUESTION-POOLS', pools.replace(count[0], ' of ' + (+count[1] - 3) + ' modules')), ledger.includes(goal) && stale('AUDIO-LEDGER', ledger.replace(goal, '[saying just the m sound of moon, a steady hum with the lips closed]'))];
  ok(`every generated doc is what its tool prints today, the date it was made aside (${made.size} docs; two near misses caught)`, off.length === 0 && plants.every(Boolean),
    `stale ${off.map((d) => 'docs/' + d + '.md').join(', ')} (run each doc's tool with > into it); near misses ${plants}`); }
// TEA's guidelines page looked at in each pass that cites pre-K (EARMARKS L17; pass NM, round three's whole reads of EARMARKS and of
// INDEPENDENT-CHECKS: passes NJ, NL and NM each cited pre-K codes and recorded no look until a later read found it missing): when the
// newest DECISIONS entry cites a 2027 pre-K code, L17 says "Checked in pass" and that entry's pass. The row with that pass's clause
// renamed, planted, is caught. A citation is a code written as PK3 or PK4 and the code, or, since pass OH (whose whole read found pass OF's
// "2027 V.B.3" at both ages read as no citation, so no look was owed or made), as 2027 and the code, or a code beside pre-K 3, pre-K 4 or
// both ages: pass OF's entry, planted, is caught, and pass OG's, which names V.B.4 only as the next pass's plan, is the near miss.
{ const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8'); const ear = readFileSync(new URL('../docs/EARMARKS.md', import.meta.url), 'utf8');
  const heads = [...dec.matchAll(/^## (\d{4}-\d{2}-\d{2})[^\n]*$/gm)]; const last = heads[heads.length - 1];
  const code = last ? ((last[0].match(/\(pass ([A-Z]{2})\)/) || [])[1] || '') : ''; const end = last ? dec.indexOf('\n## ', last.index + 5) : -1;
  const body = last ? dec.slice(last.index, end < 0 ? dec.length : end) : '';
  const citesPreK = (text) => /\bPK[34] [IVX]+\.[A-Z]\.\d/.test(text) || /\b2027(?: recommendations'?)? [IVX]+\.[A-Z]\.\d/.test(text)
    || /\bpre-K [34](?:'s)? [IVX]+\.[A-Z]\.\d/.test(text) || /\b[IVX]+\.[A-Z]\.\d[^.;]{0,60}?\bat (?:pre-K [34]|both ages)\b/.test(text);
  const entryOf = (pass) => { const h = heads.find((m) => m[0].includes(`(pass ${pass})`)); if (!h) return ''; const e = dec.indexOf('\n## ', h.index + 5); return dec.slice(h.index, e < 0 ? dec.length : e); };
  const cites = citesPreK(body); const ofEntry = entryOf('OF'), ogEntry = entryOf('OG');
  const l17 = ear.split('\n').find((l) => l.startsWith('| L17 |')) || ''; const names = (row) => !!code && row.includes(`Checked in pass ${code} (`);
  ok(`EARMARKS L17 records a look at TEA's guidelines page in the newest pass when it cites pre-K (pass ${code || '?'}${cites ? ', which cites pre-K' : ', which cites no pre-K code'}; the look renamed to another pass, planted, caught; pass OF's "2027 V.B.3" entry read as a citation, and pass OG's plan-only V.B.4 not)`,
    !!l17 && (!cites || (names(l17) && !names(l17.split(`Checked in pass ${code} (`).join('Checked in pass XX (')))) && !!ofEntry && citesPreK(ofEntry) && !!ogEntry && !citesPreK(ogEntry),
    (cites ? 'add "Checked in pass ' + code + ' (...)" to L17 once the page is read; ' : '') + `pass OF's entry read as a citation: ${citesPreK(ofEntry)}; pass OG's: ${citesPreK(ogEntry)}`); }
// NEW-CHAT names the newest preview (pass NB, the lead's read of How a pass is delivered: pass NA published a new preview, recorded in
// its DECISIONS entry, and NEW-CHAT's chain still began with pass MZ's link, so a new chat would have been told to update a page two
// passes old). The first link of the chain, after "since pass", is the newest DECISIONS entry's preview; a chain one pass behind is
// planted and caught.
{
  const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8'); const nc = readFileSync(new URL('../docs/NEW-CHAT.md', import.meta.url), 'utf8');
  const previews = [...dec.matchAll(/^- \*\*The preview\.\*\* (https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+)/gm)].map((m) => m[1]);
  const newest = previews.at(-1);
  const chainOf = (text) => { const m = /since pass [A-Z]{2}, (https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+), which replaced pass [A-Z]{2}'s at (https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+)/.exec(text); return m ? [m[1], m[2]] : null; };
  const chain = chainOf(nc);
  const stale = nc.replace(/since pass [A-Z]{2}, https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+, which replaced /, 'since pass ZZ, ' + previews.at(-2) + ', which replaced ');
  const staleChain = chainOf(stale);
  ok(`NEW-CHAT's chain of preview links starts with the newest DECISIONS entry's preview, and the one it replaced comes next (pass NB; ${previews.length} previews in DECISIONS; a chain one pass behind caught)`,
    !!newest && !!chain && chain[0] === newest && chain[1] === previews.at(-2) && !!staleChain && staleChain[0] !== newest, chain ? 'chain starts ' + chain[0] + ', then ' + chain[1] + '; newest ' + newest : 'no chain found in NEW-CHAT');
}
// The records' counts come from the code, and a pointer names words that are there (pass NK, Mikey's answer to Q102: "B is okay, only if
// you think this doesn't introduce risk that would lead to reduced accuracy or quality."). Every count marker (<!-- n:modules -->729<!-- /n -->)
// in the records that describe the app as it stands holds the number tools/record-counts.mjs works out from the code today and names a count
// the tool knows, and every pointer (<!-- points-to: docs/FILE.md | words -->) in any doc names a file that holds those words. Near misses: a
// marker one behind, a marker naming a count the tool does not know, and a pointer to words that are not there, each caught.
{ const RC = await import('../tools/record-counts.mjs'); const counts = await RC.recordCounts(); const { readdirSync } = await import('node:fs');
  const texts = RC.RECORD_DOCS.map((f) => [f, readFileSync(new URL('../' + f, import.meta.url), 'utf8')]);
  const marks = texts.flatMap(([f, x]) => [...x.matchAll(RC.COUNT_MARK)].map((m) => f + ' ' + m[1]));
  const stale = texts.flatMap(([f, x]) => RC.staleMarks(x, counts).map((s) => `${f}: ${s.key} written ${s.was}, the code gives ${s.want}`));
  const behind = RC.staleMarks('<!-- n:modules -->' + (counts.modules - 1) + '<!-- /n -->', counts).length === 1 && RC.staleMarks('<!-- n:lessons -->5<!-- /n -->', counts).some((s) => s.want === undefined);
  const docs = ['docs', '.'].flatMap((d) => readdirSync(new URL('../' + d + '/', import.meta.url)).filter((n) => /\.md$/.test(n)).map((n) => (d === '.' ? n : d + '/' + n)));
  const pointerOff = (x) => [...x.matchAll(RC.POINTER)].filter((m) => { let target = ''; try { target = readFileSync(new URL('../' + m[1].trim(), import.meta.url), 'utf8'); } catch (e) { return true; } return !target.includes(m[2].trim()); }).map((m) => m[1] + ' | ' + m[2]);
  // Since pass NL the history's block of moved CLAUDE lines is read as a record: its two pointers (pass NK's line) are kept word for word
  // under the block's digest, which a pointer corrected in place would break, so the check reads the history without that block (the Fable
  // check of the move).
  const asRead = (d) => { const t = readFileSync(new URL('../' + d, import.meta.url), 'utf8'); if (d !== 'docs/CLAUDE-HISTORY.md') return t;
    const a = t.indexOf("<!-- CLAUDE-PART-2.md's and CLAUDE-PART-3.md's lines moved in pass NL, word for word: begin -->"); const b = t.indexOf("<!-- CLAUDE-PART-2.md's and CLAUDE-PART-3.md's lines moved in pass NL, word for word: end -->");
    return a >= 0 && b > a ? t.slice(0, a) + t.slice(b) : t; };
  const pointers = docs.flatMap((d) => [...asRead(d).matchAll(RC.POINTER)]).length;
  const badPointers = docs.flatMap((d) => pointerOff(asRead(d)).map((p) => d + ': ' + p));
  const pointerPlant = pointerOff('<!-- points-to: docs/RULES-AUDIT.md | words no row has ever said -->').length === 1;
  ok(`every count the records state is the code's, as tools/record-counts.mjs works it out, and every pointer names words that are there (pass NK, Q102 (b); ${marks.length} count markers, ${pointers} pointers; a marker one behind, a count the tool does not know and a pointer to missing words, planted, caught; fix: node tools/record-counts.mjs --write)`,
    marks.length >= 10 && stale.length === 0 && behind && badPointers.length === 0 && pointerPlant, [...stale, ...badPointers].slice(0, 6).join(' | ')); }
// HANDOFF's numbers name the ledger's last serials (round three's final read, pass MO: they were a pass behind, S3914, D245 and
// P154, as pass LX found them once).
{ const h = readFileSync(new URL('../docs/HANDOFF.md', import.meta.url), 'utf8'); const art = readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8');
  const top = (p) => Math.max(...[...art.matchAll(new RegExp('^\\| ' + p + '(\\d+) \\|', 'gm'))].map((m) => +m[1]));
  const want = ['S1 to S' + top('S'), 'CS1 to CS' + top('CS'), 'D28 to D' + top('D'), 'P1 to P' + top('P'), 'C1 to C' + top('C')];
  ok("HANDOFF's numbers name the ledger's last serials", want.every((w) => h.includes(w)), want.filter((w) => !h.includes(w)).join(', ')); }
// Mikey's standing preferences are his own words (pass MS, round three's final read): docs/PROJECT-CONTEXT.md section 7 had filed
// "A printed record never reads as complete when it is not" as his, Claude's reason for the (c) he chose in Q76, which reached past
// his choice to other grades and settled Q78 for him, the second time a rule was written wider than his choice (MISTAKE-CLASSES (b),
// the first in pass MR). Every bullet there quotes him: an answer ("Q76 - C") or words of his, five at least, found word for word in
// docs/DECISIONS.md in one of his messages kept there word for word (its lines start "> ", and every such line in DECISIONS is a line
// of his). The bullets written before pass MR, which carry his rules without his words, wait by their first words, and the list only
// falls. Near misses: the filed reason, and his Q76 bullet with Claude's reason put in quotation marks as his. Until round four's docs
// read a quote within 300 characters after his name counted as his too, so the filed reason would have passed once any line beside
// his name held it: a DECISIONS with such a line is a near miss now, which that rule passed.
{ const pc = readFileSync(new URL('../docs/PROJECT-CONTEXT.md', import.meta.url), 'utf8'); const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8');
  const s7 = (pc.split(/^## 7\. /m)[1] || '').split(/^## /m)[0]; const bullets = s7.split('\n').filter((l) => l.startsWith('- '));
  // Pass MZ: the rules audit bullet quotes Mikey's answer to Q85 now, so it no longer waits; pass NK: the tour cards' bullet quotes his
  // answer to Q100, so it no longer waits either.
  const WAITING = ['Questions for him carry numbers', 'Wonder questions and edits ship', 'Writing: varied sentence lengths', 'Never take a shortcut', 'No Spanish course'];
  const hisIn = (text, near = false) => (q) => { if (!/^Q\d+ - /.test(q) && q.trim().split(/\s+/).length < 5) return false; let at = text.indexOf(q);
    while (at >= 0) { const line = text.lastIndexOf('\n', at) + 1; if (text.startsWith('> ', line) || (near && text.slice(Math.max(0, at - 300), at).includes('Mikey'))) return true; at = text.indexOf(q, at + 1); } return false; };
  const his = hisIn(dec);
  // Every run of "> " lines in DECISIONS follows a line that says it is Mikey's message, word for word, so a quote kept there is his.
  const dl = dec.split('\n'); const quoted = (l) => l === '>' || l.startsWith('> ');
  const runs = dl.map((l, i) => (quoted(l) && !(i > 0 && quoted(dl[i - 1])) ? i : -1)).filter((i) => i >= 0);
  const unnamed = runs.filter((i) => { let j = i - 1; while (j >= 0 && dl[j].trim() === '') j -= 1; return j < 0 || (!quoted(dl[j]) && !/Mikey's message, word for word/.test(dl[j])); });
  const reason = 'A printed record never reads as complete when it is not';
  const beside = `${dec}\n- Mikey chose (c) in Q76, for the reason Claude gave: "${reason}".\n`;
  const besideCaught = !hisIn(beside)(reason) && hisIn(beside, true)(reason);
  const quotesHim = (b) => [...b.matchAll(/"([^"]+)"/g)].some((m) => his(m[1]));
  const unquoted = bullets.filter((b) => !quotesHim(b) && !WAITING.some((w) => b.startsWith(`- ${w}`)));
  const stale = WAITING.filter((w) => !bullets.some((b) => b.startsWith(`- ${w}`)) || bullets.some((b) => b.startsWith(`- ${w}`) && quotesHim(b)));
  const misses = ['- A printed record never reads as complete when it is not (Q76 (c), pass MS).', '- Pre-K is counted against every 2027 outcome ("a printed record should never read as complete when it is not", pass MS).'].map((b) => !quotesHim(b));
  ok(`every standing preference in PROJECT-CONTEXT quotes Mikey, an answer or his own words found in one of his messages in DECISIONS (${bullets.length} bullets, ${WAITING.length} older ones waiting; three near misses caught, the third one the old 300-character rule passed)`, bullets.length >= 10 && unquoted.length === 0 && stale.length === 0 && misses.every(Boolean) && besideCaught && runs.length >= 4 && unnamed.length === 0, JSON.stringify({ unquoted: unquoted.map((b) => b.slice(0, 80)), stale, misses, besideCaught, runs: runs.length, unnamed: unnamed.map((i) => i + 1) })); }
// No placeholder left in a doc (pass MT, round one's final read: a pass leaves a name in capitals where a fact comes only at the end,
// and a hurried delivery could ship one). tools/placeholders.mjs lists every name in capitals in the docs that no code has and that
// its KEPT list does not keep on purpose, and the clean step before the delivery zip runs it and refuses while it lists any; the
// docs may hold placeholders mid-pass, so this reads the tool on the real docs and on planted ones: a placeholder written into
// DECISIONS is caught, a name the code has is not, and every kept name is still in a doc and in no code.
{
  const P = await import('../tools/placeholders.mjs');
  const docs = P.docTexts(); const names = P.codeNames(); const live = P.placeholdersIn(docs, names);
  const dec = docs.find((d) => d.file === 'docs/DECISIONS.md');
  const planted = (line) => P.placeholdersIn([{ file: dec.file, text: `${dec.text}\n${line}\n` }], names).filter((x) => x.line > dec.text.split('\n').length);
  const caught = planted('- For future passes: FUTURE_MT').map((x) => x.name).join() === 'FUTURE_MT' && planted('- check.sh passed in MINUTES_TO_FILL minutes.').length === 1;
  const real = planted('- SAY_ALONG_WAITS names the eight older lessons.').length === 0;
  // Since pass NX a name this test declares is a code name (CLAUDE_NAMES_FLOOR, which a Loosened bullet names), while a name it
  // writes only in a string, as its planted placeholders are, is not.
  const declared = planted("- the docs sync test's CLAUDE_NAMES_FLOOR 296.").length === 0 && !names.has('FUTURE_MT') && !names.has('MINUTES_TO_FILL');
  const keptStale = P.KEPT.filter((k) => names.has(k) || !docs.some((d) => d.text.includes(k)));
  const clean = readFileSync(new URL('../tools/checkpoint.sh', import.meta.url), 'utf8'); const cleanRuns = /--clean" \]; then\n\s*node tools\/placeholders\.mjs \|\|/.test(clean);
  ok(`a placeholder left in a doc is found by tools/placeholders.mjs, which the clean step before the delivery zip runs (pass MT; ${live.length} in the docs now, ${names.size} names in the code, ${P.KEPT.length} kept; a planted placeholder caught, a real name passed, and since pass NX a name this test declares passed and one it writes only in a string still caught)`, caught && real && declared && keptStale.length === 0 && cleanRuns && names.has('SAY_ALONG_WAITS'), `caught ${caught}, real ${real}, stale kept ${keptStale.join(',')}, clean runs it ${cleanRuns}`);
}
// check.sh's time limits (pass MT). A limit is there to catch a hang, not a slow machine (pass KU's rule), yet twice a limit set from
// an older, shorter run stopped a passing one: the click-through at 480 seconds in pass KU, and at 720 in pass MT, after 348 of its
// 354 checks (it takes about 695 seconds run alone), where its log read like a crash. Every browser step now runs through check.sh's
// run, which names a step stopped at its limit, while slow notes a step past two thirds of its limit. This runs both helpers as
// check.sh writes them, in a shell of their own with their own file: a hung step is named on its last line and in the file, with its
// code (124) kept, so check.sh still fails it; pass MT's click-through, 695 seconds of 720, is noted, as is a step a second past two
// thirds; and a step at exactly two thirds, a quick step and a failing step's code (1) pass untouched (the near misses). And no step
// calls timeout with a limit of its own outside run (a copy of check.sh with one step put back to a bare timeout is caught). There are
// 17 browser steps since pass MY's fold check (13j).
{
  const { execFileSync } = await import('node:child_process'); const { mkdtempSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
  const check = readFileSync(new URL('../check.sh', import.meta.url), 'utf8');
  const slowFn = (check.match(/^slow\(\) \{.*\}$/m) || [''])[0]; const runFn = (check.match(/^run\(\) \{[\s\S]*?return "\$code"; \}$/m) || [''])[0];
  const dir = mkdtempSync(join(tmpdir(), 'edu-limits-')); const file = join(dir, 'slow.txt');
  const script = [`slow_file='${file}'; : > "$slow_file"`, slowFn, runFn,
    `run "a hung step" 1 sleep 5 > '${file}.out' 2>&1; echo "code $?" >> '${file}.codes'`,
    `run "a quick step" 30 true; echo "code $?" >> '${file}.codes'`, `run "a failing step" 30 false; echo "code $?" >> '${file}.codes'`,
    'slow "the click-through" 695 720; slow "a step at two thirds" 800 1200; slow "a step a second past two thirds" 801 1200'].join('\n');
  let notes = []; let codes = ''; let last = '';
  try { execFileSync('bash', ['-c', script], { stdio: 'ignore', timeout: 30000 }); notes = readFileSync(file, 'utf8').trim().split('\n');
    codes = readFileSync(`${file}.codes`, 'utf8').trim(); last = readFileSync(`${file}.out`, 'utf8').trim().split('\n').pop(); } catch (e) { notes = [String(e).slice(0, 120)]; }
  rmSync(dir, { recursive: true, force: true });
  const hung = 'TIMEOUT: a hung step was stopped at its 1-second limit';
  const want = [hung, 'NOTE: the click-through took 695 of its 720 seconds', 'NOTE: a step a second past two thirds took 801 of its 1200 seconds'];
  const bare = (text) => text.split('\n').filter((l) => !l.trim().startsWith('#') && /\btimeout \d/.test(l));
  // Since pass NQ each step opens with check.sh's step helper, which echoes its name and times it (the next block), where it opened with echo.
  const steps = check.split('\n').filter((l) => /^step "1[0-3][a-z]?\/13 /.test(l));
  const first = steps.find((l) => / run "[^"]+" \d+ /.test(l)) || ''; const planted = check.replace(first, first.replace(/ run "[^"]+" (\d+) /, ' timeout $1 '));
  // Eighteen browser steps since pass ND's tile edges step (13k, EARMARKS A89), and nineteen since pass NE's paper edges step (13l, EARMARKS A92).
  // Twenty since pass NE's step for the words under the scroll cue (13m, EARMARKS A63).
  // Twenty-two since pass NG's steps for the grown-up's card (13n, Q91) and the note for a browser too old for the app (13o, Q92).
  // Twenty-three since pass NJ's step for the student signed out after fifteen quiet minutes (13p).
  // Twenty-four since pass NQ's lesson look (13q), and twenty-five since pass NV's step for a question's hyphenated words (13r).
  // Twenty-six since pass NX's step for a print question's drawings read in the page (13s, EARMARKS L35).
  // Twenty-seven since pass OA's step for each record kept in IndexedDB, moved once from localStorage, and the Home Screen note (13t, Q135 (a)).
  // Twenty-eight since pass OE's step for a quick look's cover, as a child meets it (13u, engineer E2).
  // Thirty-two since pass QW, which cut three long steps in parts: the question screens in three (13e, 13v, 13w), the drawn pictures' words (13h, 13x)
  // and the tile edges (13k, 13y) in one for each theme.
  // Thirty-three since pass QY's step for the printed guide of things to do together (13z, EARMARKS L61).
  // And each step's test file has something in it (pass OE's fix round, fix engineer FA, R1-C 1): a merge emptied tests/e2e/quick-look.mjs,
  // and node runs an empty file, prints nothing and exits 0, so only the step's own " 0 failed" grep would have told, at check.sh's end.
  // Every test or tool file a step's run line names is read; a step that names an empty file, planted in a folder of its own, is caught.
  const { mkdirSync, writeFileSync } = await import('node:fs'); const { fileURLToPath } = await import('node:url');
  const stepFiles = (lines, root) => lines.flatMap((l) => [...l.matchAll(/\b(?:node|tsx) ((?:tests|tools)\/[\w\/.-]+\.mjs)\b/g)].map((m) => join(root, m[1])));
  const emptyOf = (files) => files.filter((f) => { try { return readFileSync(f, 'utf8').trim().length === 0; } catch (e) { return true; } });
  const stepFilesNow = stepFiles(steps, fileURLToPath(new URL('..', import.meta.url))); const emptyNow = emptyOf(stepFilesNow);
  const emptyDir = mkdtempSync(join(tmpdir(), 'edu-empty-')); mkdirSync(join(emptyDir, 'tests', 'e2e'), { recursive: true }); writeFileSync(join(emptyDir, 'tests', 'e2e', 'quick-look.mjs'), '');
  const emptyPlant = emptyOf(stepFiles(steps.filter((l) => /quick-look\.mjs/.test(l)), emptyDir)).length === 1; rmSync(emptyDir, { recursive: true, force: true });
  ok(`every browser step's test file has something in it (pass OE's fix round, R1-C 1: ${stepFilesNow.length} files named, ${emptyNow.length} empty or missing${emptyNow.length ? ': ' + emptyNow.join(', ') : ''}); the quick look's test emptied, planted, caught`,
    stepFilesNow.length >= steps.length && emptyNow.length === 0 && emptyPlant, JSON.stringify({ emptyNow, emptyPlant }));
  ok(`check.sh names a browser step stopped at its time limit and notes one past two thirds of it, so a limit is raised before it stops a passing run (pass MT; ${steps.length} browser steps, each through run; the click-through's 695 seconds of 720 noted, a hung step named with its code kept, three near misses passed, a bare timeout caught)`,
    slowFn !== '' && runFn !== '' && notes.length === want.length && want.every((w, i) => notes[i].startsWith(w)) && last.startsWith(hung) && codes === 'code 124\ncode 0\ncode 1'
    && steps.length === 33 && steps.every((l) => / run "[^"]+" \d+ /.test(l)) && bare(check).length === 0 && bare(planted).length === 1,
    JSON.stringify({ notes, codes, last: last.slice(0, 60), steps: steps.length, bare: bare(check).length, planted: bare(planted).length }));
}
// Every step that runs a tool's self-test runs under a limit through run, and every step run under a limit has a comment naming the pass
// and the time its limit was set from (round one's code read of pass NQ: steps 3e, 3f and 3g ran with no limit, so a hang there had no
// TIMEOUT line and no limit was recorded; EARMARKS L20: a raised limit carries its cause). A step's comment is the comment block just above
// it, or above the run steps right before it that it follows in a group (3f follows 3e). Near misses, each caught: step 3e put back as it
// was written, with no run, and the click-through's comment taken away.
{ const check = readFileSync(new URL('../check.sh', import.meta.url), 'utf8');
  const runStep = (l) => /^step "/.test(l) && / run "[^"]+" \d+ /.test(l); const labelOf = (l) => /^step "([^"]+)"/.exec(l)[1];
  const unlimited = (text) => text.split('\n').filter((l) => /^step "/.test(l) && /--selftest/.test(l) && !runStep(l)).map(labelOf);
  const uncaused = (text) => { const lines = text.split('\n'); const out = [];
    lines.forEach((l, i) => { if (!runStep(l)) return; let k = i - 1; while (k >= 0 && runStep(lines[k])) k--; const block = []; while (k >= 0 && /^#/.test(lines[k])) { block.unshift(lines[k]); k--; }
      const words = block.join(' '); if (!/\bpass [A-Z]{2}\b/.test(words) || !/\b(?:seconds?|minutes?)\b/.test(words)) out.push(labelOf(l)); });
    return out; };
  const selftests = check.split('\n').filter((l) => /^step "/.test(l) && /--selftest/.test(l)).length; const runs = check.split('\n').filter(runStep).length;
  const oldE = check.replace(/^step "3e\/13 [^\n]*$/m, 'step "3e/13 the rules test\'s block runner proves itself" /tmp/edu_rb.txt; node tools/rules-block.mjs --selftest | tail -1 | tee /tmp/edu_rb.txt; grep -q " 0 failed" /tmp/edu_rb.txt || failed');
  const noComment = (() => { const lines = check.split('\n'); const i = lines.findIndex((l) => l.startsWith('step "10/13 browser click-through')); let k = i - 1; while (k >= 0 && /^#/.test(lines[k])) k--; return [...lines.slice(0, k + 1), ...lines.slice(i)].join('\n'); })();
  ok(`every step that runs a tool's self-test runs under a limit through run, and every one of check.sh's ${runs} limits has a comment naming the pass and the time it was set from (round one's code read of pass NQ, EARMARKS L20; ${selftests} self-test steps; step 3e put back with no run and the click-through's comment taken away, planted, caught)`,
    selftests >= 4 && unlimited(check).length === 0 && uncaused(check).length === 0 && oldE !== check && unlimited(oldE).includes("3e/13 the rules test's block runner proves itself") && noComment !== check && uncaused(noComment).includes('10/13 browser click-through (about twelve minutes)'),
    JSON.stringify({ unlimited: unlimited(check), uncaused: uncaused(check), planted: [unlimited(oldE), uncaused(noComment)] })); }
// check.sh's step times (pass NQ, EARMARKS L20, Mikey's answer to Q113): every step is timed and, once the verdict line is printed, the
// run's record goes to the file CHECK_TIMES_FILE names, and only when it is set (since round one's code read of pass NQ, the lead's
// decision: a pass's own runs set it to the tree's docs/CHECK-TIMES.md, and a run in Mikey's folder leaves his folder as it was). This runs
// check.sh's own helpers (step, step_end, failed, run, slow, times_write and finish, the run's end), taken from the file as the block above
// takes slow and run, on a fake run of three tiny steps: one passing, one failing and one stopped at its one-second limit. It runs in a
// temporary folder holding a copy of tools/check-times.mjs and an empty docs folder, so a writer that falls back to docs/CHECK-TIMES.md
// writes there and is seen, never into the tree. With CHECK_TIMES_FILE naming a temporary file, the record must hold each step's name,
// seconds, limit, status and summary line, the run's verdict and its minutes; nothing may reach the file before the verdict (a step reads
// the tree; pass MT's third run failed when a doc changed mid-run); and the writer prints nothing, so the verdict stays the log's last line.
// With it unset, nothing is written anywhere, the line before the verdict says the times were not recorded and why, the verdict is still
// the last line, and the run's record is whole in /tmp's place. Near misses, each caught: a times_write whose writer prints, a step_end
// that writes into the file mid-run, a file whose run line the tool cannot read (the writer refuses it rather than write the runs it could
// read), and, unset, the writer as it stood before round one's code read (it wrote to docs/CHECK-TIMES.md) and an end with no line saying
// so. And the tool's own rules on made runs: twelve whole and the thirteenth folded into its median; a step more than a quarter over the
// median before it flagged and one exactly a quarter over not; check.sh's slow rule at 201 of 300 seconds flagged and at exactly two thirds
// not.
{
  const { execFileSync } = await import('node:child_process'); const { mkdtempSync, mkdirSync, copyFileSync, rmSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os'); const { join } = await import('node:path');
  const T = await import('../tools/check-times.mjs');
  const check = readFileSync(new URL('../check.sh', import.meta.url), 'utf8');
  const fn = (name) => (check.match(new RegExp(`^${name}\\(\\) \\{[\\s\\S]*?\\}$`, 'm')) || [''])[0];
  const helpers = { slow: fn('slow'), run: fn('run'), step_end: fn('step_end'), step: fn('step'), failed: fn('failed'), times_write: fn('times_write'), finish: fn('finish') };
  const VERDICT = 'CHECKS FAILED - read the lines above'; const UNSET = "NOTE: this run's step times were not recorded: CHECK_TIMES_FILE is not set";
  const fake = (h, set = true) => { const dir = mkdtempSync(join(tmpdir(), 'edu-times-')); const at = (f) => join(dir, f); const target = at('CHECK-TIMES.md');
    mkdirSync(at('tools')); mkdirSync(at('docs')); copyFileSync(new URL('../tools/check-times.mjs', import.meta.url), at('tools/check-times.mjs'));
    const script = [`slow_file='${at('slow.txt')}'; : > "$slow_file"; times_file='${at('times.txt')}'; step_run_file='${at('step-run.txt')}'; times_log='${at('write.log')}'; step_name=''; fail=0`,
      `printf 'began\\t%s\\t%s\\n' "$(date +%s)" "$(date '+%Y-%m-%d %H:%M %Z')" > "$times_file"; ${set ? `export CHECK_TIMES_FILE='${target}'` : 'unset CHECK_TIMES_FILE'}`,
      h.slow, h.run, h.step_end, h.step, h.failed, h.times_write, h.finish,
      `step "1/3 a passing step" '${at('pass.txt')}'; echo "3 passed, 0 failed" | tee '${at('pass.txt')}'; grep -q " 0 failed" '${at('pass.txt')}' || failed`,
      `step "2/3 a failing step" '${at('fail.txt')}'; echo "1 passed, 1 failed" | tee '${at('fail.txt')}'; grep -q " 0 failed" '${at('fail.txt')}' || failed`,
      `step "3/3 a step stopped at its limit" '${at('hung.txt')}'; run "a hung step" 1 sleep 5 2>&1 | tail -1 | tee '${at('hung.txt')}'; grep -q " 0 failed" '${at('hung.txt')}' || failed`,
      `if [ -e '${target}' ] || [ -e '${at('docs/CHECK-TIMES.md')}' ]; then echo early > '${at('early.txt')}'; fi`, 'finish; echo "status $?" > ' + `'${at('status.txt')}'`].join('\n');
    let out = ''; let doc = null; let error = '';
    try { out = execFileSync('bash', ['-c', script], { cwd: dir, encoding: 'utf8', timeout: 60000 }); if (set) doc = T.parseTimes(readFileSync(target, 'utf8')); } catch (e) { error = String(e.message || e).slice(0, 160); }
    const lines = out.trim().split('\n'); const written = existsSync(target) || existsSync(at('docs/CHECK-TIMES.md'));
    const record = existsSync(at('times.txt')) ? readFileSync(at('times.txt'), 'utf8') : ''; const status = existsSync(at('status.txt')) ? readFileSync(at('status.txt'), 'utf8').trim() : '';
    const early = existsSync(at('early.txt')); rmSync(dir, { recursive: true, force: true });
    return { lastLine: lines[lines.length - 1], before: lines[lines.length - 2] || '', doc, early, error, written, record, status }; };
  const real = fake(helpers); const run = real.doc && real.doc.runs[0]; const s = run ? run.steps : [];
  const recordOk = !!run && real.doc.runs.length === 1 && run.verdict === VERDICT && Number.isFinite(run.minutes) && /^\d{4}-\d\d-\d\d \d\d:\d\d /.test(run.began) && /^\d{4}-\d\d-\d\d \d\d:\d\d /.test(run.ended)
    && s.length === 3 && s.map((x) => x.name).join('|') === '1/3 a passing step|2/3 a failing step|3/3 a step stopped at its limit'
    && s.map((x) => x.status).join('|') === 'passed|failed|stopped at its limit' && s[0].limit === null && s[1].limit === null && s[2].limit === 1
    && s.every((x) => Number.isFinite(x.seconds)) && s[2].seconds >= 1 && s[0].summary === '3 passed, 0 failed' && s[1].summary === '1 passed, 1 failed'
    && s[2].summary.startsWith('TIMEOUT: a hung step was stopped at its 1-second limit') && T.countOf(s[0].summary) === 3 && !real.before.startsWith(UNSET) && real.status === 'status 1';
  // With CHECK_TIMES_FILE unset: nothing written, the line saying so just before the verdict, the verdict last, the record whole in /tmp's place.
  const unset = fake(helpers, false);
  const unsetOk = unset.error === '' && !unset.written && !unset.early && unset.lastLine === VERDICT && unset.before.startsWith(UNSET) && /^ended\t/m.test(unset.record) && unset.record.split('\n').filter((l) => l.startsWith('step\t')).length === 3 && unset.status === 'status 1';
  // The near misses: the writer's output left on the log, step_end writing each step into the file itself as it closes, and, unset, the
  // writer as it stood before round one's code read (no guard, and docs/CHECK-TIMES.md when the variable was empty) and an end that never says so.
  const printing = fake({ ...helpers, times_write: helpers.times_write.replace(' > "$times_log" 2>&1', '') });
  const midRun = fake({ ...helpers, step_end: helpers.step_end.replace('>> "$times_file"', '>> "$times_file"; echo x >> "$CHECK_TIMES_FILE"') });
  const OLD_WRITE = 'times_write() { step_end; printf \'ended\\t%s\\t%s\\t%s\\t%s\\n\' "$(date +%s)" "$(date \'+%Y-%m-%d %H:%M %Z\')" "$SECONDS" "$1" >> "$times_file"\n  node tools/check-times.mjs --write "$times_file" --into "${CHECK_TIMES_FILE:-docs/CHECK-TIMES.md}" > "$times_log" 2>&1 || { echo "NOTE: this run\'s step times were not written to ${CHECK_TIMES_FILE:-docs/CHECK-TIMES.md}; read $times_log"; echo "$1"; }; }';
  const oldWriter = fake({ ...helpers, times_write: OLD_WRITE }, false);
  const silentEnd = fake({ ...helpers, finish: helpers.finish.split('\n').filter((l) => !l.includes('CHECK_TIMES_FILE is not set')).join('\n') }, false);
  const unsetCaught = oldWriter.written && !silentEnd.before.startsWith(UNSET) && silentEnd.lastLine === VERDICT;
  const mangled = (() => { try { T.parseTimes(T.renderTimes(real.doc || { runs: [], folded: { runs: 0, steps: [] } }).replace(/^Began /m, 'Begun ')); return false; } catch (e) { return true; } })();
  // The fold and the flags, on made runs.
  const made = (k, secs) => ({ began: `2026-01-${String(k).padStart(2, '0')} 01:00 CST`, ended: `2026-01-${String(k).padStart(2, '0')} 02:00 CST`, minutes: 60, about: false, verdict: 'ALL CHECKS PASSED', note: '',
    steps: [{ name: 'a step', seconds: secs, limit: 300, status: 'passed', summary: '5 passed, 0 failed' }] });
  let doc = { runs: [], folded: { runs: 0, from: '', to: '', steps: [] } }; for (let k = 1; k <= 13; k++) doc = T.addRun(doc, made(k, 100 + k));
  const again = T.parseTimes(T.renderTimes(doc));
  const foldOk = doc.runs.length === T.KEEP_WHOLE && doc.folded.runs === 1 && doc.folded.steps[0].seconds.join() === '101' && doc.runs[0].began.startsWith('2026-01-13') && again.folded.runs === 1 && again.folded.steps[0].seconds.join() === '101' && T.renderTimes(again) === T.renderTimes(doc);
  const flags = (newest) => T.analyze(T.addRun({ runs: [made(1, 100), made(2, 100)], folded: { runs: 0, from: '', to: '', steps: [] } }, made(3, newest)))[0].flags.join('; ');
  const flagOk = /growing/.test(flags(126)) && !/growing/.test(flags(125)) && /near its limit/.test(flags(201)) && !/near its limit/.test(flags(200));
  ok(`check.sh times every step and, when CHECK_TIMES_FILE is set, writes the run there only after its verdict line, which stays the log's last line, and with it unset writes nothing and says so on the line before the verdict (pass NQ, EARMARKS L20, and round one's code read; a fake run of a passing, a failing and a hung step through check.sh's own helpers and its finish, set and unset; ${Object.values(helpers).filter(Boolean).length} of 7 helpers found; a printing writer, a file written mid-run, a run line the tool cannot read, and unset the old writer and a silent end, planted, caught; the fold at ${T.KEEP_WHOLE} runs and the flags at a quarter and at two thirds)`,
    Object.values(helpers).every(Boolean) && recordOk && real.lastLine === VERDICT && !real.early && real.error === '' && unsetOk && unsetCaught
    && printing.lastLine !== VERDICT && midRun.early && mangled && foldOk && flagOk,
    JSON.stringify({ recordOk, last: real.lastLine, early: real.early, error: real.error, steps: s.map((x) => [x.name, x.seconds, x.limit, x.status, String(x.summary).slice(0, 40)]), unsetOk, unset: { last: unset.lastLine, before: unset.before.slice(0, 60), written: unset.written, error: unset.error, status: unset.status }, oldWriter: oldWriter.written, silentEnd: silentEnd.before.slice(0, 40), printing: printing.lastLine, midRun: midRun.early, mangled, foldOk, flagOk }));
  // A run a restart of the machine kills, resumed by --from (pass NX, the week's flow review's sixth recommendation: restarts killed
  // check.sh in passes NQ, NS and NW, and each time the lead ran the steps it had not finished alone, by hand, so the run wrote no step
  // times and the floor guard's baseline stayed a run behind). check.sh's own preamble, every line above its first step (its argument
  // check, its record, its helpers and resume_from), its /tmp files moved into a temporary folder, runs a made run of four steps there:
  // a passing step with a note for the end, the build and the test page (a made build.sh and make-page.mjs that each write a line to
  // made.txt), a step a "restart" kills (kill -9 of the shell, once) and a step after it. The killed run leaves its record, its copy's
  // folder and its two finished steps in it, and nothing in the step-times file; ./check.sh --from 3/4 keeps those two steps from the
  // record without running them again, makes the build and the page again first, runs the last two, prints the kept note before the
  // verdict, which is still the log's last line, and writes one run of four steps, the first two the killed run's own lines, its note
  // naming where it was resumed, the rebuild's seconds measured. Resumed from its first step instead, every step runs again, a step's
  // old note dropped for its new one and a note of no step kept; killed again in its fourth step and resumed from that, the note names
  // both resumes; killed again in the step it was resumed from, the first resume's line goes, since its steps run again. A killed run's
  // failed step fails the resumed run, and so does a rebuild or a page maker that fails, the note saying so; with CHECK_TIMES_FILE unset a resumed run
  // writes nothing and says so, its record whole; a step whose own echo cannot be written still runs its commands; and --from is
  // refused by its own words, exit 2 with the record as it was and no step run, for a step after the one the run was killed in, an unknown step, another
  // copy's record, a record that names no copy, a record with no run, a run that ended and a record whose steps are not check.sh's in
  // their order, as a mistyped flag is and as the tool refuses what it cannot read. A resumed record's minutes are the seconds each part
  // measured, on made records. The near misses, each planted in the preamble and caught: a step that does not skip, a record begun
  // again, the notes emptied, no rebuild, no page made again, and a kept failure dropped. And check.sh's own steps: every step line joins
  // its commands to step by && in a group, so a skipped step runs none of them (one put back with ;, planted, caught), a step's number
  // names it alone or is refused (10 names five), and one step makes the build and one the test page.
  {
    const { spawnSync } = await import('node:child_process'); const { mkdtempSync, mkdirSync, copyFileSync, rmSync, existsSync, writeFileSync, readFileSync: readText } = await import('node:fs');
    const { tmpdir: tmp } = await import('node:os'); const { join: joinPath } = await import('node:path');
    const PRE = check.slice(0, check.search(/^step "/m)); const dir = mkdtempSync(joinPath(tmp(), 'edu-resume-')); const at = (f) => joinPath(dir, f); const target = at('CHECK-TIMES.md');
    mkdirSync(at('tools')); mkdirSync(at('docs')); mkdirSync(at('tests/e2e'), { recursive: true }); copyFileSync(new URL('../tools/check-times.mjs', import.meta.url), at('tools/check-times.mjs'));
    writeFileSync(at('build.sh'), '#!/usr/bin/env bash\nif [ -e slow-build ]; then sleep 1; fi\necho built >> made.txt\nif [ -e fail-build ]; then exit 1; fi\n', { mode: 0o755 }); writeFileSync(at('tests/e2e/make-page.mjs'), "import { appendFileSync, existsSync } from 'node:fs'; appendFileSync('made.txt', 'page\\n'); if (existsSync('fail-page')) process.exitCode = 1;\n");
    const STEPS = [
      `step "1/4 a passing step with a note" '${at('one.txt')}' && { run "the first step" 30 true; slow "the first step" 29 30; if [ -e '${at('fail-once')}' ]; then echo "2 passed, 1 failed"; else echo "3 passed, 0 failed"; fi | tee '${at('one.txt')}'; echo ran >> '${at('ran.txt')}'; grep -q " 0 failed" '${at('one.txt')}' || failed; }`,
      'step "2/4 the build and the test page" && { ./build.sh || failed; node tests/e2e/make-page.mjs > /dev/null || failed; }',
      `step "3/4 a step a restart kills" '${at('three.txt')}' && { if [ -e '${at('kill-once')}' ]; then rm '${at('kill-once')}'; kill -9 $$; fi; echo "4 passed, 0 failed" | tee '${at('three.txt')}'; grep -q " 0 failed" '${at('three.txt')}' || failed; }`,
      `step "4/4 a step after it" '${at('four.txt')}' && { if [ -e '${at('kill-four')}' ]; then rm '${at('kill-four')}'; kill -9 $$; fi; echo "5 passed, 0 failed" | tee '${at('four.txt')}'; grep -q " 0 failed" '${at('four.txt')}' || failed; }`,
      `if [ -e '${target}' ]; then echo early > '${at('early.txt')}'; fi`, `finish; echo "status $?" > '${at('status.txt')}'`];
    const read = (f) => (existsSync(at(f)) ? readText(at(f), 'utf8') : '');
    // One run of the made check.sh, its preamble the one given (check.sh's, or a planted copy), with the arguments given.
    const go = (pre, args, set = true, deaf = false) => { writeFileSync(at('check.sh'), pre.split('/tmp/edu_').join(at('edu_')) + STEPS.join('\n') + '\n');
      for (const f of ['early.txt', 'status.txt', 'made.txt', 'CHECK-TIMES.md', 'docs/CHECK-TIMES.md']) rmSync(at(f), { force: true });
      const env = { ...process.env }; delete env.CHECK_TIMES_FILE; if (set) env.CHECK_TIMES_FILE = target;
      const r = spawnSync('bash', deaf ? ['-c', 'exec 1>&- 2>/dev/null; exec bash "$0" "$@"', at('check.sh'), ...args] : [at('check.sh'), ...args], { cwd: dir, env, encoding: 'utf8', timeout: 60000 }); let doc = null;
      try { if (existsSync(target)) doc = T.parseTimes(readText(target, 'utf8')); } catch (e) { doc = { runs: [], error: e.message }; }
      const out = String(r.stdout || ''); const lines = out.trim().split('\n');
      return { status: r.status, signal: r.signal, out, lines, last: lines[lines.length - 1], before: lines[lines.length - 2] || '', record: read('edu_times.txt'), made: read('made.txt'), ran: read('ran.txt'), early: existsSync(at('early.txt')), written: existsSync(target) || existsSync(at('docs/CHECK-TIMES.md')), doc, end: read('status.txt').trim() }; };
    const save = () => ({ record: read('edu_times.txt'), slow: read('edu_slow.txt'), ran: read('ran.txt') });
    const restore = (s) => { writeFileSync(at('edu_times.txt'), s.record); writeFileSync(at('edu_slow.txt'), s.slow); writeFileSync(at('ran.txt'), s.ran); };
    const recSteps = (rec) => rec.split('\n').filter((l) => l.startsWith('step\t'));
    const NAMES = '1/4 a passing step with a note|2/4 the build and the test page|3/4 a step a restart kills|4/4 a step after it'; const NOTE = 'NOTE: the first step took 29 of its 30 seconds';
    // The killed run: killed in its third step, its record holding its copy and its first two steps, nothing written, no end.
    writeFileSync(at('kill-once'), ''); const killed = go(PRE, []); const K = save(); const began = (K.record.split('\n')[0] || '').split('\t');
    const killedOk = killed.signal === 'SIGKILL' && !killed.written && killed.end === '' && began[0] === 'began' && began[3] === dir && recSteps(K.record).length === 2 && !/^ended\t/m.test(K.record) && killed.made === 'built\npage\n' && K.ran === 'ran\n';
    // What a resumed run must do, read the same way for the real preamble and every plant.
    // A kept step's seconds are read by pattern, not as 0: check.sh times a step in whole wall-clock seconds, so a step of a fraction
    // of a second that crosses a second's edge reads 1 (pass NX, the CLAUDE engineer's finding: the check failed in about one run in six).
    const resumedRight = (r, k) => { const run = r.doc && r.doc.runs && r.doc.runs.length === 1 ? r.doc.runs[0] : null; const kept = recSteps(k.record).map((l) => l.split('\t'));
      return r.status === 0 && r.end === 'status 0' && r.last === 'ALL CHECKS PASSED' && !r.early && !!run && run.steps.map((x) => x.name).join('|') === NAMES && run.verdict === 'ALL CHECKS PASSED'
        && run.steps.slice(0, 2).every((x, i) => x.seconds === Number(kept[i][2]) && String(x.limit === null ? '' : x.limit) === kept[i][3] && x.summary === (kept[i].slice(6).join(' ') || 'no summary line') && x.status === 'passed')
        && run.steps[2].summary === '4 passed, 0 failed' && run.steps[3].summary === '5 passed, 0 failed' && run.began === (k.record.split('\n')[0] || '').split('\t')[2]
        && /^Resumed by check\.sh --from after the run was killed, at .+ from 3\/4 a step a restart kills \(2 steps kept from before it, the build and the test page made again first in \d+ seconds?\)/.test(run.note)
        && r.ran === 'ran\n' && r.made === 'built\npage\n' && r.out.split('\n').filter((l) => l.startsWith(NOTE)).length === 1 && recSteps(r.record).slice(0, 2).join('\n') === recSteps(k.record).join('\n')
        && r.out.includes('from 3/4 a step a restart kills, the step it was killed in;') && /\n  kept: 1\/4 a passing step with a note, passed in \d+ seconds? of its 30: 3 passed, 0 failed\n/.test(r.out) && /\n  kept: 2\/4 the build and the test page, passed in \d+ seconds?: no summary line\n/.test(r.out); };
    restore(K); writeFileSync(at('slow-build'), ''); const resumed = go(PRE, ['--from', '3/4']); rmSync(at('slow-build'), { force: true });
    const resumedOk = resumedRight(resumed, K) && /made again first in [1-9]\d* seconds?\)/.test(resumed.doc.runs[0].note);
    // Resumed from the first step: every step runs again, its old note dropped for the new one, a note of no step kept, nothing made first.
    restore(K); writeFileSync(at('edu_slow.txt'), `${K.slow}NOTE: a step of no name took 9 of its 10 seconds\n`); const fromOne = go(PRE, ['--from', '1/4']); const one = fromOne.doc && fromOne.doc.runs && fromOne.doc.runs[0];
    const fromOneOk = fromOne.end === 'status 0' && fromOne.last === 'ALL CHECKS PASSED' && !!one && one.steps.map((x) => x.name).join('|') === NAMES && fromOne.ran === 'ran\nran\n' && fromOne.made === 'built\npage\n'
      && fromOne.out.split('\n').filter((l) => l.startsWith(NOTE)).length === 1 && fromOne.out.split('\n').filter((l) => l.startsWith('NOTE: a step of no name took')).length === 1
      && fromOne.out.includes('from 1/4 a passing step with a note, before 3/4 a step a restart kills, where it was killed;') && /\(0 steps kept from before it\)/.test(one.note) && !/made again/.test(one.note);
    // Killed twice: in its third step, then, resumed from it, in its fourth; resumed again from the fourth, the first resume's line is
    // kept (it began before the second) and the note names both. Killed again in the step it was resumed from, the first resume's line
    // goes, since its steps are run again.
    restore(K); writeFileSync(at('kill-four'), ''); const twiceKilled = go(PRE, ['--from', '3/4']); const twiceDone = go(PRE, ['--from', '4/4']); const td = twiceDone.doc && twiceDone.doc.runs && twiceDone.doc.runs[0];
    const twiceOk = twiceKilled.signal === 'SIGKILL' && twiceDone.end === 'status 0' && !!td && td.steps.map((x) => x.name).join('|') === NAMES && (twiceDone.record.match(/^resumed\t/gm) || []).length === 2 && twiceDone.ran === 'ran\n'
      && /from 3\/4 a step a restart kills \(2 steps kept from before it, the build and the test page made again first in \d+ seconds?\), and again at .+ from 4\/4 a step after it \(3 steps kept from before it, the build and the test page made again first in \d+ seconds?\)/.test(td.note);
    restore(K); writeFileSync(at('kill-once'), ''); const againKilled = go(PRE, ['--from', '3/4']); const againDone = go(PRE, ['--from', '3/4']); const ad = againDone.doc && againDone.doc.runs && againDone.doc.runs[0];
    const againOk = againKilled.signal === 'SIGKILL' && againDone.end === 'status 0' && !!ad && ad.steps.map((x) => x.name).join('|') === NAMES && (againDone.record.match(/^resumed\t/gm) || []).length === 1 && !/and again/.test(ad.note);
    // A rebuild that fails fails the run, and the note says so, as a page maker that fails does.
    const badMade = (flag) => { restore(K); writeFileSync(at(flag), ''); const r = go(PRE, ['--from', '3/4']); rmSync(at(flag), { force: true }); const run = r.doc && r.doc.runs && r.doc.runs[0];
      return r.end === 'status 1' && r.last === VERDICT && !!run && /the build and the test page made again first in \d+ seconds?, and that failed\)/.test(run.note) && /^resumed\t[^\n]*\tfailed\tthe build and the test page$/m.test(r.record); };
    const badBuildOk = badMade('fail-build') && badMade('fail-page');
    // A step whose own echo cannot be written still runs its commands (step returns 0 after its echo): the log closed, every step ran.
    restore(K); rmSync(at('ran.txt'), { force: true }); rmSync(at('edu_times.txt'), { force: true }); go(PRE, [], false, true);
    const deafOk = read('ran.txt') === 'ran\n' && read('made.txt') === 'built\npage\n' && recSteps(read('edu_times.txt')).length === 4 && /^ended\t/m.test(read('edu_times.txt'));
    // The tool refuses what it cannot read with its own words and exit 2, as check.sh then exits 2.
    restore(K); const lost = spawnSync(process.execPath, [at('tools/check-times.mjs'), '--resume', at('edu_times.txt'), '--from', '3/4', '--script', at('no-such-check.sh'), '--copy', dir, '--plan', at('plan.txt')], { cwd: dir, encoding: 'utf8' });
    const lostOk = lost.status === 2 && /^check\.sh --from: not resumed, and no step run: /.test(lost.stdout) && read('edu_times.txt') === K.record;
    // Refused: exit 2, the record as it was, no step run, nothing made or written.
    const refused = (args, says, edit) => { restore(K); if (edit) writeFileSync(at('edu_times.txt'), edit(K.record)); const was = read('edu_times.txt'); const r = go(PRE, args);
      return r.status === 2 && r.out.includes(says) && read('edu_times.txt') === was && r.made === '' && !r.written && r.ran === K.ran && !r.lines.some((l) => /^[1-4]\/4 /.test(l)) ? '' : `${args.join(' ')}: status ${r.status}, ${r.last}`; };
    const NOT = 'check.sh --from: not resumed, and no step run: ';
    const refusals = [refused(['--from', '4/4'], `${NOT}the run was killed in 3/4 a step a restart kills, the first step with no line in its record, so it is resumed from that step or one before it`),
      refused(['--from', 'nope'], `${NOT}no step of check.sh is named "nope"`), refused(['--form', '3/4'], 'check.sh takes no argument but --from <step>'),
      // --from with no step, an empty one, and a word after its step are refused as any other argument is (round one's code read of
      // pass NX): the word after its step holds [ $# = 2 ], the empty step [ -n "${2:-}" ], and --from alone is refused by either.
      refused(['--from'], 'check.sh takes no argument but --from <step>'), refused(['--from', ''], 'check.sh takes no argument but --from <step>'),
      refused(['--from', '3/4', 'extra'], 'check.sh takes no argument but --from <step>'),
      refused(['--from', '3/4'], `${NOT}the record is the run on /another/copy, not this copy`, (t) => t.replace(/^(began\t[^\t\n]*\t[^\t\n]*\t)[^\n]*/, '$1/another/copy')),
      refused(['--from', '3/4'], 'ended, its verdict ALL CHECKS PASSED: --from resumes only a run killed before its end', (t) => `${t}ended\t1\t2026-01-01 00:00 CST\t60\tALL CHECKS PASSED\n`),
      refused(['--from', '3/4'], `${NOT}the record holds no run`, () => ''), refused(['--from', '3/4'], `${NOT}the record names no copy`, (t) => t.replace(/^(began\t[^\t\n]*\t[^\t\n]*)\t[^\n]*/, '$1')),
      refused(['--from', '3/4'], `${NOT}the record's step 1 is "1/4 another step"`, (t) => t.replace('step\t1/4 a passing step with a note\t', 'step\t1/4 another step\t'))];
    const REFUSALS = refusals.length; refusals.splice(0, refusals.length, ...refusals.filter(Boolean));
    // A killed run whose first step failed: the resumed run fails, that step failed in its record.
    rmSync(at('ran.txt'), { force: true }); writeFileSync(at('kill-once'), ''); writeFileSync(at('fail-once'), ''); const killedB = go(PRE, []); rmSync(at('fail-once'), { force: true }); const KB = save();
    const failedRight = (r) => { const run = r.doc && r.doc.runs && r.doc.runs[0]; return r.end === 'status 1' && r.last === VERDICT && !!run && run.verdict === VERDICT && run.steps.length === 4 && run.steps[0].status === 'failed' && run.steps.slice(1).every((x) => x.status === 'passed'); };
    const resumedB = go(PRE, ['--from', '3/4']); const failOk = killedB.signal === 'SIGKILL' && failedRight(resumedB);
    // CHECK_TIMES_FILE unset, the step named by its number alone: nothing written, the line before the verdict says so, the record whole.
    restore(K); const unsetR = go(PRE, ['--from', '3'], false);
    const unsetResumeOk = unsetR.status === 0 && !unsetR.written && unsetR.last === 'ALL CHECKS PASSED' && unsetR.before.startsWith(UNSET) && /^began\t/.test(unsetR.record) && recSteps(unsetR.record).length === 4 && /^resumed\t[^\n]*\t3\/4 a step a restart kills\t/m.test(unsetR.record) && /^ended\t/m.test(unsetR.record);
    // The plants, each one change to check.sh's preamble, each caught by the same reading of the resumed run.
    const plant = (from, to) => { const p = PRE.split(from); return p.length === 2 ? p.join(to) : null; };
    const plants = { 'a step that does not skip': [plant('if [ -n "${skip_to:-}" ]; then [ "$1" = "$skip_to" ] || return 1; skip_to=\'\'; fi; ', ''), K],
      'a record begun again': [plant('[ -n "$from" ] || printf \'began', "printf 'began"), K], 'the notes emptied': [plant('[ -n "$from" ] || : > "$slow_file"', ': > "$slow_file"'), K],
      'no rebuild': [plant('if [ "$rebuild" = 1 ]; then', 'if false; then'), K], 'no page made again': [plant('if [ "$remake" = 1 ]; then', 'if false; then'), K],
      'a kept failure dropped': [plant('[ "$kept_failed" = 1 ] && failed', ':'), KB] };
    const uncaught = Object.entries(plants).filter(([name, [pre, k]]) => { if (!pre) return true; restore(k); const r = go(pre, ['--from', '3/4']); return name === 'a kept failure dropped' ? failedRight(r) : resumedRight(r, k); }).map(([name]) => name);
    rmSync(dir, { recursive: true, force: true });
    // A resumed record's minutes and note, on made records: once resumed (600 and 300 seconds kept, 200 in the last part: 18 minutes,
    // where the last part alone is 3) and twice (600 kept, a 60-second rebuild, 300, then 150: 19 minutes), each resume named.
    const rec = (rows) => rows.map((r) => r.join('\t')).join('\n') + '\n'; const B = ['began', '1', '2026-01-01 01:00 CST', '/a/copy']; const S = (n, secs) => ['step', n, String(secs), '', '', '0', '1 passed, 0 failed'];
    const once = T.readRecord(rec([B, S('1/3 a', 600), S('2/3 b', 300), ['resumed', '2', '2026-01-01 03:00 CST', '3/3 c', '60', 'passed', 'the build'], S('3/3 c', 120), ['ended', '3', '2026-01-01 03:05 CST', '200', 'ALL CHECKS PASSED']]));
    const twice = T.readRecord(rec([B, S('1/3 a', 600), ['resumed', '2', '2026-01-01 02:00 CST', '2/3 b', '60', 'passed', 'the build'], S('2/3 b', 300), ['resumed', '3', '2026-01-01 03:00 CST', '3/3 c', '30', 'passed', 'the build'], S('3/3 c', 120), ['ended', '4', '2026-01-01 03:05 CST', '150', 'ALL CHECKS PASSED']]));
    const plain = T.readRecord(rec([B, S('1/3 a', 600), ['ended', '3', '2026-01-01 03:05 CST', '200', 'ALL CHECKS PASSED']]));
    const minutesOk = once.minutes === 18 && twice.minutes === 19 && plain.minutes === 3 && plain.note === '' && /at 2026-01-01 03:00 CST from 3\/3 c \(2 steps kept from before it, the build made again first in 60 seconds\)/.test(once.note)
      && /at 2026-01-01 02:00 CST from 2\/3 b \(1 step kept from before it, the build made again first in 60 seconds\), and again at 2026-01-01 03:00 CST from 3\/3 c \(2 steps kept/.test(twice.note)
      && T.parseTimes(T.renderTimes({ runs: [twice], folded: { runs: 0, from: '', to: '', steps: [] } })).runs[0].note === twice.note;
    // check.sh's own steps, read as --from reads them.
    const steps = T.stepsOfScript(check); const lines = check.split('\n').filter((l) => /^step "/.test(l)); const loose = (ls) => ls.filter((l) => !/^step "[^"]+"(?: \S+)? && \{ .+; \}$/.test(l));
    const oldForm = lines.map((l, i) => (i === 3 ? l.replace(/^(step "[^"]+"(?: \S+)?) && \{ (.+); \}$/, '$1; $2') : l));
    const named = (f) => { const r = T.stepNamed(steps, f); return r.error ? `refused: ${r.error}` : r.step.name; };
    const realOk = steps.length === lines.length && steps.length >= 43 && loose(lines).length === 0 && loose(oldForm).length === 1
      && steps.filter((x) => x.build).map((x) => x.name).join() === '7/13 build' && steps.filter((x) => x.page).map((x) => x.name).join() === '10/13 browser click-through (about twelve minutes)'
      && named('13e').startsWith('13e/13 ') && named('13e/13') === named('13e') && named('1') === '1/13 rules tests' && /^refused: "10" names 5 steps/.test(named('10')) && named('10/13 license') === '10/13 license codes in the browser' && /^refused: no step/.test(named('nope'));
    ok(`a check.sh run a restart kills is resumed by --from on the same copy, its finished steps kept from its record as each ended and never run again, the build and the test page made again first, and its end writes one run whose note names where it was resumed (pass NX, the week's flow review's sixth recommendation; a made run killed in its third step and resumed from it through check.sh's own preamble; a kept failure, a failing rebuild and a failing page maker failing it, a resume from the first step, one resumed twice and one killed again in the step it was resumed from, unset writing nothing, a step whose echo cannot be written still run, the minutes of a resumed record, ${REFUSALS - refusals.length} of ${REFUSALS} refusals and ${Object.keys(plants).length - uncaught.length} of ${Object.keys(plants).length} plants caught; check.sh's ${steps.length} step lines each joined by && in a group, one put back with ;, planted, caught)`,
      killedOk && resumedOk && fromOneOk && twiceOk && againOk && badBuildOk && deafOk && lostOk && refusals.length === 0 && failOk && unsetResumeOk && minutesOk && uncaught.length === 0 && realOk,
      JSON.stringify({ killedOk, killed: [killed.signal, recSteps(K.record).length, began[3] === dir, killed.made], resumedOk, resumed: { status: resumed.status, last: resumed.last, note: resumed.doc && resumed.doc.runs && resumed.doc.runs[0] ? resumed.doc.runs[0].note : null, made: resumed.made, ran: resumed.ran, out: resumed.out.slice(0, 300) }, fromOneOk, fromOne: fromOne.out.slice(0, 200), twiceOk, againOk, twice: td ? td.note : null, badBuildOk, deafOk, lostOk, minutesOk, minutes: [once.minutes, twice.minutes, plain.minutes], refusals, failOk, unsetResumeOk, unset: [unsetR.status, unsetR.last, unsetR.before.slice(0, 50)], uncaught, realOk }));
  }
}
// Since pass NG's third read: the next chat's paragraph gives an open question as it now stands, not as first sent (Q97 was corrected
// mid-pass to the eleven kinds that keep their letter beside the card, and the paragraph still gave the yes or no kinds alone). Read here
// for Q97 while it is open: the paragraph's words for it name the eleven kinds; the first text, planted, caught.
{ const nc = readFileSync(new URL('../docs/NEW-CHAT.md', import.meta.url), 'utf8'); const para = (nc.match(/\nAfter pass NG \(2026-11-11\)[^\n]*/) || [''])[0];
  const q97 = (t) => { const m = /Q97: ([^)]*\))/.exec(t); return m ? m[1] : ''; };
  const open97 = /\n- Q97\. /.test(nc);
  const planted = para.replace(q97(para), 'in the yes or no kinds the card shows only what the voice says before the question, the letter and the question after Ready, or it stays as built)');
  ok("the next chat's paragraph gives Q97 as it now stands, the eleven kinds that keep their letter beside the card (pass NG's third read; the first text, planted, caught)", !open97 || (/eleven kinds/.test(q97(para)) && !/eleven kinds/.test(q97(planted))), q97(para).slice(0, 120)); }
// The pass packet (Q95, Mikey's answer in pass NH: "Q95 - A"). The opening message NEW-CHAT asks Mikey to send names the pass packet, and
// HANDOFF's prompt is that message word for word (pass NG's message, planted, caught); and every DECISIONS entry from pass NH on has a
// bullet starting "**The pass packet.**" that names the areas the pass chose and counts the findings traced to a line the packet left out,
// so the areas can be widened where they missed (an entry without the bullet, planted, caught).
{ const nc = readFileSync(new URL('../docs/NEW-CHAT.md', import.meta.url), 'utf8'); const hand = readFileSync(new URL('../docs/HANDOFF.md', import.meta.url), 'utf8');
  const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8');
  const msg = (nc.match(/\n5\. Send: "([^"]+)"/) || [])[1] || ''; const prompt = (hand.match(/## The prompt\n\n([^\n]+)/) || [])[1] || '';
  // Since pass NS (Mikey's answer to Q120, "Q120 - A") the message names RULES-AUDIT's sections 9 to 11, which the lead reads whole, where
  // from pass NH it named the pass packet; pass NR's message and pass NG's, planted, are each caught.
  const okMsg = (m, p) => /read docs\/NEW-CHAT\.md, then RULES-AUDIT sections 9 to 11 and the latest DECISIONS entry/.test(m) && !/the pass packet/.test(m) && !/docs\/RULES-AUDIT\.md/.test(m) && p === m;
  const old = 'New chat for The Wise Human. Unzip the project, read docs/NEW-CHAT.md, docs/RULES-AUDIT.md, docs/EARMARKS.md, docs/INDEPENDENT-CHECKS.md and the latest DECISIONS entry, then continue. Committed through <pass>.';
  const oldNR = 'New chat for The Wise Human. Unzip the project, read docs/NEW-CHAT.md, then the pass packet it asks for and the latest DECISIONS entry, then continue. Committed through <pass>.';
  ok("the opening message names RULES-AUDIT sections 9 to 11, and HANDOFF's prompt is that message word for word (pass NS, Q120 (a); since pass NH, Q95 (a), it named the pass packet; pass NR's message and pass NG's, planted, caught)", okMsg(msg, prompt) && !okMsg(old, old) && !okMsg(msg, old) && !okMsg(oldNR, oldNR), { msg: msg.slice(0, 120), same: prompt === msg });
  const entries = dec.split(/\n(?=## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\))/).filter((e) => /^## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\)/.test(e));
  const from = (e) => { const p = (e.match(/^## \d{4}-\d{2}-\d{2} \(pass ([A-Z]{2})\)/) || [])[1] || ''; return p.length === 2 && p >= 'NH'; };
  // Since pass NS (Mikey's answer to Q120, "Q120 - A") a bullet may name the task packets (--task) in place of one packet's areas.
  const bullet = /^- \*\*The pass packet\.\*\* .*node tools\/pass-packet\.mjs (--areas [a-z0-9,]+|--task).*Findings traced to a line the packet left out: (\d+|none)/m;
  const fromNS = (e) => { const p = (e.match(/^## \d{4}-\d{2}-\d{2} \(pass ([A-Z]{2})\)/) || [])[1] || ''; return p.length === 2 && p >= 'NS'; };
  // Each area a bullet names is one the tool has (since pass NH's round one code read: any word passed).
  const { AREAS } = await import('../tools/pass-packet.mjs');
  const areasOf = (e) => ((e.match(/^- \*\*The pass packet\.\*\* .*?--areas ([a-z0-9,]+)/m) || [])[1] || '').split(',').filter(Boolean);
  const missing = entries.filter(from).filter((e) => !bullet.test(e) || (!areasOf(e).length && !fromNS(e)) || areasOf(e).some((a) => !AREAS[a])).map((e) => e.slice(0, 30));
  const nh = entries.find((e) => /^## \d{4}-\d{2}-\d{2} \(pass NH\)/.test(e)) || '';
  ok('every DECISIONS entry from pass NH on has the pass packet\'s bullet, naming its areas and counting the findings traced to a line the packet left out (pass NH, Q95 (a); the bullet taken out, planted, caught)', nh !== '' && missing.length === 0 && !bullet.test(nh.replace(/^- \*\*The pass packet\.\*\*.*$/m, '')) && areasOf(nh.replace('--areas screens', '--areas screenz')).some((a) => !AREAS[a]), missing);
  // The packet's honest count (EARMARKS L27, pass NP's weekly flow review, its item 9; built in pass NQ): from pass NQ's entry on, the same
  // bullet gives the packet's size in bytes, what the lead read of it ("read whole" or "searched"), and, beside its count of findings traced
  // to a line the packet left out, its count of findings whose rule was in the packet and was missed, as "Findings whose rule was in the
  // packet and was missed: <n or none>". Older entries are not held to it. A made pass NQ entry with the whole bullet passes, and the same
  // bullet with the second count taken out, planted, is caught.
  const fromNQ = (e) => { const p = (e.match(/^## \d{4}-\d{2}-\d{2} \(pass ([A-Z]{2})\)/) || [])[1] || ''; return p.length === 2 && p >= 'NQ'; };
  const honest = (e) => { const b = (e.match(/^- \*\*The pass packet\.\*\* .*$/m) || [''])[0];
    return bullet.test(b) && /\b\d{1,3}(?:,\d{3})+ bytes\b|\b\d+ bytes\b/.test(b) && /\b(read whole|searched)\b/.test(b) && /Findings whose rule was in the packet and was missed: (\d+|none)\b/.test(b); };
  const made = '## 2026-11-16 (pass NQ): a made entry\n\n- **The pass packet.** Made at the start (node tools/pass-packet.mjs --areas prek,screens; 966,707 bytes), searched for each rule the pass touched, not read whole. Findings traced to a line the packet left out: none. Findings whose rule was in the packet and was missed: 2.\n';
  // Since round one's code read of pass NQ the check cannot pass by holding no entry: the newest dated entry (as the check near this file's
  // top finds it) is held once it is pass NQ's or later, or names no pass the heading form "(pass XX)" gives, so an entry whose heading
  // the split above misses, or whose packet bullet is missing, fails; until pass NQ's entry is written the newest is pass NP's, which is
  // not held. Planted, each in a copy of DECISIONS's text with a pass NQ entry put before "## Open items": the entry with no packet
  // bullet, caught; the same entry headed "(pass NQ, a made heading)", caught; and the entry in the form, passed.
  const entriesOf = (text) => text.split(/\n(?=## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\))/).filter((e) => /^## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\)/.test(e));
  const newestHeld = (text) => { const heads = [...text.matchAll(/^## (\d{4}-\d{2}-\d{2})[^\n]*$/gm)]; const last = heads[heads.length - 1]; if (!last) return { owed: true, held: false, code: '' };
    const code = (last[0].match(/\(pass ([A-Z]{2})\)/) || [])[1] || ''; if (code && code < 'NQ') return { owed: false, held: true, code };
    const e = entriesOf(text).find((x) => x.startsWith(last[0] + '\n') || x === last[0]); return { owed: true, held: !!e && fromNQ(e) && honest(e), code }; };
  const withEntry = (entry) => { const at = dec.lastIndexOf('\n## Open items'); return `${dec.slice(0, at)}\n${entry}${dec.slice(at)}`; };
  const now = newestHeld(dec); const bare = made.replace(/^- \*\*The pass packet\.\*\*.*\n/m, '- **For future passes:** nothing new (made).\n');
  const plants = [!newestHeld(withEntry(bare)).held, !newestHeld(withEntry(made.replace('(pass NQ)', '(pass NQ, a made heading)'))).held, newestHeld(withEntry(made)).held && newestHeld(withEntry(made)).owed];
  const unkept = entries.filter(fromNQ).filter((e) => !honest(e)).map((e) => e.slice(0, 30));
  ok(`every DECISIONS entry from pass NQ on gives in its pass packet's bullet the packet's size in bytes, what the lead read of it, and beside the findings traced to a line the packet left out the findings whose rule was in the packet and was missed, and the newest entry is held once it is pass NQ's or later (EARMARKS L27, pass NQ, and round one's code read; ${entries.filter(fromNQ).length} entries held; the newest is pass ${now.code || '?'}'s, ${now.owed ? 'held' : 'not yet held'}; a made entry passed, and its bullet with the second count taken out, planted, caught; and, as the newest entry, a pass NQ entry with no packet bullet and one with a made heading, planted, caught, and one in the form passed)`,
    unkept.length === 0 && now.held && honest(made) && !honest(made.replace(' Findings whose rule was in the packet and was missed: 2.', '')) && !fromNQ(nh) && plants.every(Boolean), { unkept, now, plants }); }
// The coverage receipt (pass NQ, EARMARKS L20; INDEPENDENT-CHECKS, How, item 9): tools/coverage-receipt.mjs's self-test, made reports on
// this tree's own ids held against made changes and a made list: one that opened everything misses nothing, one that skipped a Wonder
// question and part of a file names both, one with a misspelled module names it, and in --list a bank opened at half its seeds, a screen
// in one theme of two and a misspelled test are each named.
{ const { selfTest } = await import('../tools/coverage-receipt.mjs'); const cases = await selfTest(); const bad = cases.filter((c) => !c.ok);
  ok(`the coverage receipt's self-test passes its ${cases.length} cases, so a read that missed an item, or named one that does not exist, says so (pass NQ, EARMARKS L20)`, cases.length >= 6 && bad.length === 0, bad.map((c) => `${c.name}: ${c.detail.slice(0, 200)}`).join(' | ')); }
// docs/MISTAKE-CLASSES.md counts a pass once in a class's heading (pass NA, the third read: round two's evidence was counted as one
// more pass, so eight headings read "NA and NA since the review"). A heading's list of passes since the review names each pass once;
// the doubled heading is planted.
{ const mc = readFileSync(new URL('../docs/MISTAKE-CLASSES.md', import.meta.url), 'utf8').split('\n').filter((l) => /^### C\d+ /.test(l));
  const twice = (l) => { const m = /\((\d+) passes; (.*) since the review\)$/.exec(l); if (!m) return false; const list = m[2].replace(/ and /, ', ').split(', '); return new Set(list).size !== list.length; };
  ok('no heading of docs/MISTAKE-CLASSES.md names a pass twice in its list since the review (pass NA, the third read; a doubled heading caught)', mc.length >= 35 && !mc.some(twice) && twice('### C10 a wrong choice a child could fairly call right (12 passes; MV, MW, MX, MY, NA and NA since the review)'), mc.filter(twice).join(' | ')); }
// Since pass NE's third read: a round's record says which of its fixes are read by eye. Round two's bullet said every fix had a check
// that fails without it, and three had none, the second pass this came back after pass ND learned it ("A record says what a check holds
// and what is read by eye"), so a check: every line of the newest DECISIONS entry's The checks that claims "a check that fails without
// it" also names what is read by eye. Plant: such a line with no by eye, caught.
{ const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8'); const entry = dec.slice(dec.lastIndexOf('\n## 20'));
  const from = entry.indexOf('\n### The checks'); const to = entry.indexOf('\n### Tests and tools'); const checks = from >= 0 && to > from ? entry.slice(from, to) : '';
  const claims = (txt) => txt.split('\n').filter((l) => l.includes('a check that fails without it'));
  const unnamed = (txt) => claims(txt).filter((l) => !/\bby eye\b/.test(l)).map((l) => l.slice(0, 90));
  const now = unnamed(checks); const plant = unnamed(checks + '\n- **A planted round.** Every fix was applied, each with a check that fails without it.');
  ok(`every round of the newest DECISIONS entry that claims a check that fails without it names what is read by eye (pass NE's third read; ${claims(checks).length} lines read; a round that names none, planted, caught)`, checks.length > 1000 && claims(checks).length >= 3 && now.length === 0 && plant.length === 1, JSON.stringify(now));
}
// No hidden scratch file in the project's folders (pass NI, round two's whole read and code read: two slices of the rules test a scratch tool
// wrote, tests/.blocks-run.mjs and tests/.lines-run.mjs, sat in the tree, and a zip made from inside the folder would carry them into
// Mikey's folder). Every file under src, tools, tests (the browser test's output folders aside) and docs is read for a name that starts with a
// dot, but a Mac's .DS_Store, which Finder makes in Mikey's folder (since the third read's code read); a list with tests/.lines-run.mjs in
// it, planted, is caught, and one with docs/.DS_Store passes.
{ const { readdirSync, statSync } = await import('node:fs');
  const walk = (dir, out = []) => { for (const f of readdirSync(new URL('../' + dir, import.meta.url))) { const rel = `${dir}/${f}`;
    if (/^tests\/e2e\/(out|art)$|node_modules/.test(rel)) continue; if (statSync(new URL('../' + rel, import.meta.url)).isDirectory()) walk(rel, out); else out.push(rel); } return out; };
  const files = ['src', 'tools', 'tests', 'docs'].flatMap((d) => walk(d)); const hidden = (list) => list.filter((f) => { const n = f.split('/').pop(); return n.startsWith('.') && n !== '.DS_Store'; });   // a Mac's Finder makes .DS_Store in Mikey's folder (.gitignore's first line), never a scratch file (the third read's code read)
  ok(`no hidden scratch file sits in src, tools, tests or docs (pass NI, round two; ${files.length} files read; tests/.lines-run.mjs, planted, caught; a Mac's .DS_Store passed, since pass NI's third read)`, files.length >= 150 && hidden(files).length === 0 && hidden([...files, 'tests/.lines-run.mjs']).length === 1 && hidden([...files, 'docs/.DS_Store']).length === 0, hidden(files).join(', ')); }
// Pass NN (Mikey, opening pass NN: "You don't really need to keep Fable under 90, just under 100%."): section 9's row on which
// model a task runs on changed at his word, its pass NM words kept word for word in docs/RULES-AUDIT-HISTORY.md under a digest,
// and the row says so; a block edited by one letter, planted, is caught.
{ const { createHash } = await import('node:crypto');   // imported here, as the blocks above import it inside their own
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const mark = "RULES-AUDIT rows as pass NM left them, before pass NN changed them at Mikey's word, word for word";
  const inside = (t) => { const a = t.indexOf(`<!-- ${mark}: begin -->\n`); const b = t.indexOf(`\n<!-- ${mark}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${mark}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(inside(t), 'utf8').digest('hex').slice(0, 8);
  ok(`docs/RULES-AUDIT-HISTORY.md keeps section 9's model row as pass NM left it, before pass NN changed it at Mikey's word, unchanged (digest ${dig(hist)}), and the row says so (a block edited by one letter, planted, caught)`,
    dig(hist) === '99ab0173' && audit.includes("Changed in place in pass NN, at Mikey's word, its pass NM words there too.") && dig(((i) => hist.slice(0, i) + 'about 41' + hist.slice(i + 8))(hist.lastIndexOf('about 40 percent of a week is the aim'))) !== '99ab0173', dig(hist)); }
// Pass NO (Mikey, opening pass NO: "Q109 - B" and "Q110 - B"): the two questions answered, each in one line in section 11 and in full in
// docs/RULES-AUDIT-HISTORY.md's pass NO block, none open after them and Q111 open until pass NP answered it; the four section 8 rows and section 10's heading and
// paragraph his answers changed kept as pass NN left them, each block held by its digest and each changed row saying so, and section 9's
// Q85 row naming them; a block edited by one letter, planted, caught.
{ const { createHash } = await import('node:crypto');   // imported here, as the blocks above import it inside their own
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass NO, word for word"; const rName = "RULES-AUDIT rows as pass NN left them, before pass NO changed them at Mikey's word, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const qs = inside(hist, qName); const rows = inside(hist, rName); const rowsList = rows.split('\n').filter(Boolean);
  const OPEN = ['| **The read-along (Mikey, pass MH', '| **More Info read aloud (Mikey, pass MI', "| **The light theme's lit sentence (Mikey, pass MI", '| **The reading light never moves the words (pass NC', '## 10. The plan, in Mikey', '**Four builds since pass NN'];
  // The plant edits the block's own first 'Q109 - B' (since pass NQ, whose blocks quote it too and come later in the file; until then the
  // last one in the file, which was this block's).
  const planted = ((i) => hist.slice(0, i) + 'Q109 - C' + hist.slice(i + 8))(hist.indexOf('Q109 - B', hist.indexOf(`<!-- ${qName}: begin -->`)));
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass NO, Q109 and Q110 (digest ${dig(qs)}), and the rows their answers changed as pass NN left them (digest ${dig(rows)}), unchanged; each answered in one line in section 11 with none open after it and Q111 open until pass NP answered it; each changed row saying so and section 9's Q85 row naming them (pass NO; a block edited by one letter, planted, caught)`,
    dig(qs) === 'a80080e5' && dig(rows) === '387e617c' && /^- Q109\. Answered in pass NO \(Mikey: "Q109 - B"\): .*The question as it stood: /m.test(qs) && /^- Q110\. Answered in pass NO \(Mikey: "Q110 - B"\): .*The question as it stood: /m.test(qs)
    && /\n- Q109\. Answered in pass NO \(Mikey: "Q109 - B"\)\. Its rule lives in section 10 /.test(audit) && /\n- Q110\. Answered in pass NO \(Mikey: "Q110 - B"\)\. Its rule lives in section 8 /.test(audit) && !/\n- Q1(09|10)\. (?!Answered)/.test(audit) && (/\n- Q111\. (?!Answered)/.test(audit) || /\n- Q111\. Answered in pass NP \(Mikey: "Q111 - A"\)\. /.test(audit))
    && rowsList.length === OPEN.length && OPEN.every((w, k) => rowsList[k].startsWith(w)) && audit.split("Changed in place in pass NO, at Mikey's word (his answer to Q110), its pass NN words").length - 1 === 4
    && audit.includes("Changed in place in pass NO, at Mikey's word (his answer to Q109), its pass NN words in docs/RULES-AUDIT-HISTORY.md.") && auditMoved.includes("Changed in pass NO, at Mikey's word (his answers to Q109 and Q110), each saying so,")
    && dig(inside(planted, qName)) !== dig(qs), JSON.stringify({ qs: dig(qs), rows: dig(rows), n: rowsList.length })); }
// Pass NP's first batch (the whole reads of RULES-AUDIT pass NM owed, on Fable): the rows changed at Mikey's word (his answer to Q110,
// and his message opening pass NN on the four builds and on Fable) and the rows corrected under his answer to Q85, each block kept as
// pass NO left them in docs/RULES-AUDIT-HISTORY.md and held by its digest, every row opening as its list says, each changed or corrected
// row saying so, as many times as the rows of its kind, and section 9's Q85 row naming them; a block edited by one letter inside it,
// planted, caught.
{ const { createHash } = await import('node:crypto');   // imported here, as the blocks above import it inside their own
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const auditThen = withMovedRows(withOldSection2(audit, hist), hist);   // since pass NQ: section 2's corrected lines read where they are kept; since pass NX the moved lists too (withMovedRows)
  const wName = "RULES-AUDIT rows as pass NO left them, before pass NP's first batch changed them at Mikey's word, word for word"; const qName = "RULES-AUDIT rows as pass NO left them, before pass NP's first batch corrected them under Q85, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const word = inside(hist, wName); const q85 = inside(hist, qName); const wordRows = word.split('\n').filter(Boolean); const q85Rows = q85.split('\n').filter(Boolean);
  const OPEN_WORD = ["- **Since pass MH (Mikey's notes of October 12 and 13, 2026):**", "- **Since pass MI (Mikey's notes and answers of October 13, 2026):**", "**The audio ledger in two builds (Mikey, pass NJ:", "| **The art ledger in two builds (Mikey, pass NJ,", "| **A pass of six lessons in two waves, tried (Mikey's answer to Q101", "| **What pass NM learned (Claude's, from the reads and the checks):**", "- Q108. Answered in pass NM (Mikey: \"Three lessons, about 15\""];
  const OPEN_Q85 = ["- **Since pass NL (Mikey's answers to Q105 to Q107", "| Titles are stored in sentence case and shown in title case", "| **A long story at a course's first finish and again at mastery (Mikey, pass MH", "| **Prompts for Nano Banana 2 (pass MC, Mikey:", "| **Say it together, one word in five silly ways (Mikey, pass MR, Q67", "| Reflections (Wonder): after every two different lessons worked", "| **Every pop-up is one Overlay (pass MB", "| **The read-along (Mikey, pass MH", "| **Light-theme changes at Mikey's word (pass MH", "| **One rule for where a sentence ends (pass MN", "| **The light theme's lit sentence (Mikey, pass MI", "| **Light-theme changes in pass MQ, at Mikey's word", "| **Light-theme changes in passes MS and MT", "| **No short line kept to the left beside centered words", "| **Speech parts kept whole on the page", "| **Every color edged (Mikey's answer to Q90", "| **Which model a task runs on (Mikey, pass NC", "Pass LR (Mikey: never forget):"];
  const changed = (auditThen.match(/Changed in place in pass NP, at Mikey's word \([^)]*\), its pass NO words in docs\/RULES-AUDIT-HISTORY\.md\./g) || []).length;
  const corrected = auditThen.split("Corrected in place in pass NP, under Mikey's answer to Q85, its pass NO words in docs/RULES-AUDIT-HISTORY.md.").length - 1;
  const plant = (name, from, to) => { const a = hist.indexOf(`<!-- ${name}: begin -->`); const b = hist.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : hist.indexOf(from, a); return i < 0 || i > b ? hist : hist.slice(0, i) + to + hist.slice(i + from.length); };   // inside its own block, never an older one with the same words
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the rows pass NP's first batch changed at Mikey's word (digest ${dig(word)}) and corrected under Q85 (digest ${dig(q85)}) as pass NO left them, unchanged, each row opening as its list says; each changed or corrected row saying so and section 9's Q85 row naming them (pass NP's first batch; a block edited by one letter inside it, planted, caught)`,
    dig(word) === '880a07c4' && dig(q85) === '686cde7f' && wordRows.length === OPEN_WORD.length && OPEN_WORD.every((w, k) => wordRows[k].startsWith(w)) && q85Rows.length === OPEN_Q85.length && OPEN_Q85.every((w, k) => q85Rows[k].startsWith(w))
    && changed === OPEN_WORD.length && corrected === OPEN_Q85.length && auditThen.includes("Changed in pass NP's first batch, at Mikey's word (") && auditThen.includes("Corrected in pass NP's first batch, under Mikey's answer to Q85, each saying so,")
    && dig(inside(plant(wName, 'lights the sentence being read', 'lights the sentence being reed'), wName)) !== dig(word) && dig(inside(plant(qName, 'Sixteen pop-ups use it', 'Sixteen pop-ups use at'), qName)) !== dig(q85),
    JSON.stringify({ word: dig(word), q85: dig(q85), nWord: wordRows.length, nQ85: q85Rows.length, changed, corrected })); }
// Pass NP's records (Mikey, opening pass NP: "Q111 - A"): Q111 answered, in one line in section 11 and in full in docs/RULES-AUDIT-HISTORY.md's
// pass NP block for answered questions, with Q112 to Q114 raised after it; the two rows his answer changed (section 2's line for pass NO and
// section 8's read-along row, each corrected under Q85 too, for the places pass NP gave the read-along) and the row corrected under Q85 alone
// (section 7's row on the four Wonder voices), each kept as pass NP's first batch left them, each block held by its digest, every row opening
// as its list says, each changed or corrected row saying so, as many times as the rows of its kind, and section 9's Q85 row naming them; a
// block edited by one letter inside it, planted, caught.
{ const { createHash } = await import('node:crypto');   // imported here, as the blocks above import it inside their own
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const auditThen = withMovedRows(withOldSection2(audit, hist), hist);   // since pass NQ: section 2's corrected lines read where they are kept; since pass NX the moved lists too (withMovedRows)
  const qName = "RULES-AUDIT section 11's answered questions in pass NP, word for word"; const wName = "RULES-AUDIT rows as pass NP's first batch left them, before pass NP's records changed them at Mikey's word, word for word"; const cName = "RULES-AUDIT rows as pass NP's first batch left them, before pass NP's records corrected them under Q85, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const qs = inside(hist, qName); const word = inside(hist, wName); const q85 = inside(hist, cName); const wordRows = word.split('\n').filter(Boolean); const q85Rows = q85.split('\n').filter(Boolean);
  const OPEN_WORD = ["- **Since pass NO (Mikey's answers to Q109 and Q110):**", "| **The read-along (Mikey, pass MH"];
  const OPEN_Q85 = ["| **A pre-reader hears all four Wonder voices (Mikey, pass MH"];
  const said = (s) => auditThen.split(s).length - 1;
  const changed = said("Changed in place in pass NP's records, at Mikey's word (his answer to Q111) and under his answer to Q85, its words as pass NP's first batch wrote them in docs/RULES-AUDIT-HISTORY.md.") + said("Changed in place again in pass NP's records, at Mikey's word (his answer to Q111) and under his answer to Q85, its words as pass NP's first batch left them there too."); const corrected = said("Corrected in place again in pass NP (Mikey's answer to Q85), its pass NO words there too.");
  const raised = [112, 113, 114].every((n) => new RegExp(`\\n- Q${n}\\. `).test(auditThen));
  const plant = (name, from, to) => { const a = hist.indexOf(`<!-- ${name}: begin -->`); const b = hist.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : hist.indexOf(from, a); return i < 0 || i > b ? hist : hist.slice(0, i) + to + hist.slice(i + from.length); };   // inside its own block, never an older one with the same words
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the question answered in pass NP, Q111 (digest ${dig(qs)}), the rows his answer changed (digest ${dig(word)}) and the row corrected under Q85 (digest ${dig(q85)}) as pass NP's first batch left them, unchanged, each row opening as its list says; Q111 answered in one line in section 11 and Q112 to Q114 raised after it; each changed or corrected row saying so and section 9's Q85 row naming them (pass NP's records; a block edited by one letter inside it, planted, caught)`,
    dig(qs) === 'e7e8ebb4' && dig(word) === '6a73dcd5' && dig(q85) === '43b10f56' && /^- Q111\. Answered in pass NP \(Mikey: "Q111 - A"\): .*The question as it stood: Should a Wonder choice keep its green light/m.test(qs)
    && /\n- Q111\. Answered in pass NP \(Mikey: "Q111 - A"\)\. Its rule lives in section 8 /.test(auditThen) && raised
    && wordRows.length === OPEN_WORD.length && OPEN_WORD.every((w, k) => wordRows[k].startsWith(w)) && q85Rows.length === OPEN_Q85.length && OPEN_Q85.every((w, k) => q85Rows[k].startsWith(w))
    && changed === OPEN_WORD.length && corrected === OPEN_Q85.length && auditThen.includes("Changed in pass NP's records, at Mikey's word (his answer to Q111), each saying so,") && auditThen.includes("Corrected in pass NP's records, under Mikey's answer to Q85, saying so,")
    && dig(inside(plant(qName, 'keeps its light green', 'keeps its light greet'), qName)) !== dig(qs) && dig(inside(plant(wName, 'pulls me back up the page', 'pulls me back up the pace'), wName)) !== dig(word) && dig(inside(plant(cName, '138 of the 140 since pass NM', '138 of the 141 since pass NM'), cName)) !== dig(q85),
    JSON.stringify({ q: dig(qs), word: dig(word), q85: dig(q85), nWord: wordRows.length, nQ85: q85Rows.length, changed, corrected, raised })); }
// Pass NP's change of CLAUDE-PART-3.md's read-along line (round three's whole read of INDEPENDENT-CHECKS): the line as pass NO left it is
// kept word for word in docs/CLAUDE-HISTORY.md's pass NP block, held by its digest, and RULES-AUDIT section 9's row on CLAUDE.md lines
// names the change; the block edited by one letter, planted, caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const name = "CLAUDE-PART-3.md's read-along line as pass NO left it, before pass NP changed it, word for word";
  const inside = (t) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8); const kept = inside(hist);
  const planted = inside(hist.replace('(pass NO, Mikey', '(pass NO. Mikey'));
  ok(`docs/CLAUDE-HISTORY.md keeps CLAUDE-PART-3.md's read-along line as pass NO left it (digest ${dig(kept)}), and RULES-AUDIT section 9 names pass NP's change (round three; the block edited by one letter, planted, caught)`, dig(kept) === '12aabecc' && /^- The read-along, sentence by sentence \(pass NO, /.test(kept) && auditMoved.includes("Changed in pass NP, under Mikey's standing word of pass NG on CLAUDE.md: part three's read-along line of pass NO") && dig(planted) !== dig(kept), dig(kept)); }
// Pass NP's round three (Mikey's answer to Q85): the rows its whole reads of RULES-AUDIT found the code had outgrown, the browser tests'
// floors among them, kept as pass NP's records left them in a block of their own held by its digest, every row opening as the list says,
// each corrected row saying so, as many times as the rows, and section 9's Q85 row naming them; the block edited inside, planted, caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const name = "RULES-AUDIT rows as pass NP's records left them, before pass NP's round three corrected them under Q85, word for word";
  const inside = (t) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8); const kept = inside(hist); const rows = kept.split('\n').filter(Boolean);
  const OPEN_R3 = ["| **Pre-K's questions about a story and print and pictures, read (pass NM, the standards review, three lessons at Mikey'", "| **Follow the directions, a pre-reader's way to answer (pass MO, earmarks E12 and E13, Domain II):**", "| **The app says a lesson's sounds itself (Mikey's notes on Q51, pass MO: \"Just keeps saying the letter s for what seems", "| **Pass NM's banks worked out from what they say and show, scored blind two ways, and every reason held (pass NM, round", "| **No pre-K line or question waits under a short phone's fold (pass MZ, EARMARKS A80; Claude's design, the light theme ", "| **The reading light never moves the words (pass NC, EARMARKS A86; Claude's design; pass NO, Mikey's answer to Q110):**", "| **No word under the scroll cue on a short phone (pass NE, EARMARKS A63, and pass NF, EARMARKS A99 and A103; Claude's d", "| **A drawing beside its dots grows on a wide screen (pass ND, EARMARKS A88; Claude's design):**", "| **The Wonder words keep a hyphenated word whole (pass ND, round one's screen read and round two's code read; Claude's ", "| **Every drawing on an answer tile reads at its edge (pass ND, EARMARKS A89; Claude's design):**", "| **Every drawing on the dark theme's lesson paper reads at its edge (pass NE, EARMARKS A92; Claude's design):**", "| **An id is defined once (pass MX):**", "| **Which model a task runs on (Mikey, pass NC: \"If you are "];
  const said = audit.split("Corrected in place in pass NP's round three (Mikey's answer to Q85), its words as pass NP's records left them in docs/RULES-AUDIT-HISTORY.md.").length - 1;
  const FROM = "story and print and pictures, "; const planted = kept.replace(FROM, "story and print and pictures,x");
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the rows pass NP's round three corrected under Q85 as pass NP's records left them (digest ${dig(kept)}, ${rows.length} rows), each opening as its list says, each saying so and section 9's Q85 row naming them (a block edited inside, planted, caught)`,
    dig(kept) === 'c09eb78b' && rows.length === OPEN_R3.length && OPEN_R3.every((o, k) => rows[k].startsWith(o)) && said === OPEN_R3.length && auditMoved.includes("Corrected in pass NP's round three, under Mikey's answer to Q85, saying so,") && kept.includes(FROM) && dig(planted) !== dig(kept), JSON.stringify({ d: dig(kept), rows: rows.length, said })); }
// The algorithms note's Reflections paragraph says when a reflection comes and in what order, as nextWonder does (pass NQ, round
// one's code reads: it said a reflection came "after every WONDER_EVERY (2) finished rounds" and that "the theme met longest ago comes
// first", where nextWonder counted different modules worked since the last answer and put the rough patch's themes first, then the
// fewest answers, then the theme met longest ago, then the question answered longest ago, then the course's own question; since pass RB,
// Mikey's answer to Q171, a question that has rested may come before new ones, so the theme's turn is read before the fewest answers). The count
// is read from the paragraph and held to WONDER_EVERY and to nextWonder on logs: one module worked over and over is never due, as
// many different modules as the paragraph says are, failed rounds too. The order is read as the order the paragraph names its nine
// keys in (eight until pass RB, which put a question still resting last, WONDER_REST; six until pass QZ, which added after them a shared question before another course's, and an earlier grade's or this one's
// before a later grade's), and each key is held above the next by nextWonder on a log where the two disagree, with only two questions turned on
// (the second pair's case beside a calm one, since the rough patch's order holds only after a rough patch). MISS_STREAK and
// WONDER_MAX_REPEATS and WONDER_REST are read too. The old count and the old order, planted in the paragraph, are caught.
{ const section = (doc) => { const at = doc.indexOf('\n## Reflections\n'); if (at < 0) return ''; const end = doc.indexOf('\n## ', at + 5); return doc.slice(at, end < 0 ? doc.length : end).replace(/\s+/g, ' '); };
  const KEYS = [['the rough patch\'s failure and feelings', /the failure and feelings questions come first/], ['their ups-and-downs next', /the ups-and-downs ones next/],
    ['a question still resting last', /a question still resting comes last/], ['the theme met longest ago', /the one whose theme was met longest ago/], ['the fewest answers', /then the one answered fewest times/],
    ['the question answered longest ago', /then the one answered longest ago/], ['the course\'s own', /then one written for this course before one its stage shares/],
    ['the shared before another course\'s', /then one its stage shares before one written for another course/], ['a later grade\'s last', /one for an earlier grade or this one before one for a later grade/]];
  const at = (text) => KEYS.map(([, re]) => { const m = re.exec(text); return m ? m.index : -1; });
  const inOrder = (text) => { const p = at(text); return p.every((x) => x >= 0) && p.every((x, k) => k === 0 || x > p[k - 1]); };
  const count = (text) => { const m = /reflection is offered once `WONDER_EVERY` \((\d+)\) different modules have been worked since the last one was answered, pass or fail/.exec(text); return m ? Number(m[1]) : null; };
  const numberOf = (text, name) => { const m = new RegExp('`' + name + '` \\((\\d+)\\)').exec(text); return m ? Number(m[1]) : null; };
  const docRight = (doc) => { const t = section(doc); return count(t) === L.WONDER_EVERY && inOrder(t) && numberOf(t, 'MISS_STREAK') === L.MISS_STREAK && numberOf(t, 'WONDER_MAX_REPEATS') === L.WONDER_MAX_REPEATS && numberOf(t, 'WONDER_REST') === L.WONDER_REST; };
  // The code: logs a counting-k student could leave, every time an hour of September 1.
  const C = 'counting-k'; const T = (h) => `2026-09-01T${String(h).padStart(2, '0')}:00:00.000Z`;
  const mods = L.getCourse(C).modules.map((m) => m.id);
  const round = (id, h, passed) => { const n = L.moduleRules(id).questions; const flags = Array.from({ length: n }, (_, k) => passed || k === 0); return { type: 'attempt_completed', at: T(h), startedAt: T(h), moduleId: id, seed: 1, core: flags.map((c) => ({ correct: c })), review: null, coreCorrect: flags.filter(Boolean).length, coreTotal: n }; };
  const answered = (id, h) => L.makeWonderEvent(id, mods[0], T(h), 30, 5);
  // WONDER_REST answers of one question in the hour h, a minute's part each, so that whatever was answered before them has rested.
  const rested = (id, h) => Array.from({ length: L.WONDER_REST }, (_, k) => ({ ...answered(id, h), at: T(h).replace('00:00.000Z', `${String(Math.floor(k / 60)).padStart(2, '0')}:${String(k % 60).padStart(2, '0')}.000Z`) }));
  const due = (h, rough) => mods.slice(0, L.WONDER_EVERY).map((id, k) => round(id, h + k, !(rough && k === L.WONDER_EVERY - 1)));
  const onlyTwo = (a, b) => L.setWonderOn(L.setWonderOn(L.setAllWonder(L.emptyWonderReview(), false), a.id, true), b.id, true);
  const first = (events, a, b) => (L.nextWonder(events, C, onlyTwo(a, b)) || {}).id || null;
  const early = (theme, own = false) => L.WONDER.filter((w) => (w.stage || 'early') === 'early' && (w.theme || 'world') === theme && (own ? w.courseIds.includes(C) : w.courseIds.length === 0) && L.wonderAllowed(w, C, 'early'));
  // Two questions of one theme that belong to other courses, one of an earlier grade or kindergarten's and one of a later grade, the
  // later one written first in the file, so only the key puts the other ahead of it (counting-k's child is in kindergarten).
  const gradeOf = (w) => Math.min(...w.courseIds.map((id) => L.GRADES.indexOf(L.getCourse(id).grade))); const K = L.GRADES.indexOf('K');
  const others = L.WONDER.filter((w) => (w.stage || 'early') === 'early' && w.courseIds.length > 0 && !w.courseIds.includes(C) && L.wonderAllowed(w, C, 'early'));
  const farther = others.filter((w) => gradeOf(w) > K); const nearer = others.filter((w) => gradeOf(w) <= K);
  const [Lt, Nr] = farther.flatMap((a) => nearer.filter((b) => b.theme === a.theme && L.WONDER.indexOf(a) < L.WONDER.indexOf(b)).slice(0, 1).map((b) => [a, b]))[0] || [];
  const [Nr2, Sh] = nearer.flatMap((a) => L.WONDER.filter((b) => (b.stage || 'early') === 'early' && !b.courseIds.length && b.theme === a.theme && L.WONDER.indexOf(a) < L.WONDER.indexOf(b)).slice(0, 1).map((b) => [a, b]))[0] || [];
  const [F] = early('failure'); const [Fe] = early('feelings'); const [U] = early('ups-and-downs'); const [Wd, Wd2] = early('world'); const [own] = early('world', true);
  const counted = mods.length > L.WONDER_EVERY && L.nextWonder(mods.slice(0, L.WONDER_EVERY - 1).flatMap((id, k) => [round(id, 2 * k + 1, true), round(id, 2 * k + 2, true)]), C, L.emptyWonderReview()) === null
    && L.nextWonder(mods.slice(0, L.WONDER_EVERY).map((id, k) => round(id, k + 1, true)), C, L.emptyWonderReview()) !== null
    && L.nextWonder(mods.slice(0, L.WONDER_EVERY).map((id, k) => round(id, k + 1, false)), C, L.emptyWonderReview()) !== null;
  // Each key above the next: the question each key puts first, on a log where the next key would put the other first.
  const PAIRS = {
    'a rough patch puts a failure question answered once above a world question never answered, and a calm log does not': first([answered(F.id, 1), ...due(3, true)], F, Wd) === F.id && first([answered(F.id, 1), ...due(3, false)], F, Wd) === Wd.id,
    'a rough patch puts a feelings question answered once above an ups-and-downs question never answered': first([answered(Fe.id, 1), ...due(3, true)], Fe, U) === Fe.id,
    'a rough patch puts an ups-and-downs question answered once, and rested, above a world question never answered, and one still resting below it': first([answered(U.id, 1), ...rested(Wd2.id, 2), ...due(3, true)], U, Wd) === U.id && first([answered(U.id, 1), ...due(3, true)], U, Wd) === Wd.id,
    'a question still resting comes below a new one, though its theme was met longer ago': first([answered(Fe.id, 1), answered(Wd2.id, 5), ...due(7, false)], Wd, Fe) === Wd.id,
    'the theme met longest ago comes above the fewest answers, once a question has rested': first([answered(Fe.id, 1), ...rested(Wd2.id, 5), ...due(7, false)], Wd, Fe) === Fe.id,
    'the fewest answers come above the question answered longest ago': first([answered(Wd.id, 1), ...rested(Fe.id, 5), ...due(7, false)], Wd, Wd2) === Wd2.id,
    'the theme met longest ago comes above the question answered longest ago': first([answered(Wd.id, 1), answered(Fe.id, 3), answered(Wd2.id, 5), ...due(7, false)], Wd, Fe) === Fe.id,
    'the question answered longest ago comes above the course\'s own': first([answered(Wd.id, 1), answered(own.id, 3), ...due(5, false)], Wd, own) === Wd.id,
    'the course\'s own comes above its stage\'s, though written after it': L.WONDER.indexOf(Wd) < L.WONDER.indexOf(own) && first(due(1, false), Wd, own) === own.id,
    'a shared question comes above one written for another course, though written after it': !!Sh && first(due(1, false), Nr2, Sh) === Sh.id,
    'a question for this grade or an earlier one comes above one for a later grade, though written after it': !!Nr && first(due(1, false), Lt, Nr) === Nr.id,
  };
  const wrong = Object.entries(PAIRS).filter(([, held]) => !held).map(([name]) => name);
  // The old paragraph's count, and the order it gave until pass RB (the fewest answers first), planted.
  const NEW_COUNT = 'A reflection is offered once `WONDER_EVERY` (2) different modules have been worked since\nthe last one was answered, pass or fail:';
  const NEW_ORDER = 'question still resting comes last, then the one whose theme was met longest ago\n(a theme never met first), then the one answered fewest times, then the one answered longest ago,';
  const oldCount = algo.replace(NEW_COUNT, 'A reflection is offered after every `WONDER_EVERY` (2) finished rounds, pass or fail,\nsince the last one was answered:');
  const oldOrder = algo.replace(NEW_ORDER, 'question answered fewest times comes first, then the one whose theme was met longest ago\n(a theme never met first), then the one answered longest ago,');
  // A near miss of the order alone: two keys side by side swapped, every phrase still there.
  const LAST_TWO = 'then the one answered longest ago, then one written for this\ncourse before one its stage shares,';
  const swapped = algo.replace(LAST_TWO, 'then one written for this\ncourse before one its stage shares, then the one answered longest ago,');
  // Pass QZ's last key left out of the paragraph, planted.
  const noLater = algo.replace('one for an earlier grade or this one before one for a\nlater grade', 'one for any grade');
  ok(`the algorithms note's Reflections paragraph says a reflection comes once WONDER_EVERY (${L.WONDER_EVERY}) different modules are worked, and names nextWonder's order, rough patch, one still resting last, theme met longest ago, fewest answers, answered longest ago, the course's own, the shared before another course's, a later grade's last, each held above the next by nextWonder (pass NQ, round one's code reads; the old count, the old order, two keys swapped and the later grade's key left out, planted, caught)`,
    !!(F && Fe && U && Wd && Wd2 && own) && docRight(algo) && counted && wrong.length === 0 && oldCount !== algo && !docRight(oldCount) && oldOrder !== algo && !docRight(oldOrder) && swapped !== algo && !docRight(swapped) && noLater !== algo && !docRight(noLater),
    JSON.stringify({ count: count(section(algo)), at: at(section(algo)), counted, wrong, picked: [F, Fe, U, Wd, Wd2, own].map((w) => w && w.id) })); }
// The README's Confidence paragraph and the plain-English summary's confidence line say what the code does (pass NQ, engineer F2; F's
// report, item 6). The README said two quick wrong answers earn "a quiet "guessing?" on the report", where only Who Needs Help names
// them, and that the score is built from timing; the plain-English line counted speed in the score and said the formula is printed on
// every report. Both are read word for word, and the code is run at what they say: the count and the seconds of guessing against Who
// Needs Help (classView) at them and just past them, time against computeConfidence (the same rounds at two seconds an answer and at
// twenty score the same), and the rules against every report's definitions (CONFIDENCE_RULES) and the Key Words. The old words and two
// wrong numbers, planted, are caught.
{ const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8'); const plain = readFileSync(new URL('../docs/EDUSPHERE-IN-PLAIN-ENGLISH.md', import.meta.url), 'utf8');
  const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5 }; const num = (w) => (WORDS[String(w).toLowerCase()] !== undefined ? WORDS[String(w).toLowerCase()] : Number(w));
  const ID = 'count-to-5'; const N = L.moduleRules(ID).questions; const T = (i) => `2026-10-0${i}T12:00:00.000Z`;
  const round = (i, flags, ms) => ({ type: 'attempt_completed', at: T(i), startedAt: T(i), moduleId: ID, seed: i, core: flags.map((c, j) => ({ correct: !!c, timeMs: Array.isArray(ms) ? ms[j] : ms })), review: null, coreCorrect: flags.filter(Boolean).length, coreTotal: flags.length });
  // Who Needs Help on a latest round whose first answers are wrong at the times given, the rest right at nine seconds.
  const named = (wrongMs) => { const flags = Array.from({ length: N }, (_, j) => (j < wrongMs.length ? 0 : 1)); const ms = flags.map((c, j) => (j < wrongMs.length ? wrongMs[j] : 9000));
    const ev = [L.makeCoursesEnabledEvent(['counting-k'], T(1)), round(2, Array(N).fill(1), 9000), round(3, flags, ms)]; return L.classView([{ id: 's', label: 'Sam', events: ev }], T(9))[0].reasons.some((r) => /signs of guessing/.test(r)); };
  const guessAt = (wrong, secs) => wrong >= 1 && named(Array(wrong).fill(secs * 1000 - 1)) && !named(Array(wrong - 1).fill(secs * 1000 - 1)) && !named(Array(wrong).fill(secs * 1000));
  const timeFree = () => [[1, 1, 1, 1, 1], [0, 0, 1, 1, 1], [1, 0, 0, 0, 0]].every((f) => L.computeConfidence(ID, [round(2, Array(N).fill(1), 2000), round(3, f.slice(0, N), 2000)]).score === L.computeConfidence(ID, [round(2, Array(N).fill(1), 20000), round(3, f.slice(0, N), 20000)]).score);
  const carried = () => L.CONFIDENCE_RULES.every((r) => L.buildReport('Sam', []).definitions.includes(r)) && L.EXPLANATIONS.some((x) => /^Confidence/.test(x.term));
  const README_NOW = /\*\*Confidence, not just correctness\.\*\* Each module carries a score from 1 to 5 built\nfrom passing it, a flawless latest round, a run of correct answers and how its questions\nfare when they come back\. Time never changes the score\. (\w+) or more wrong answers in the\nlatest round, each in under (\w+) seconds, name the module under signs of guessing on Who\nNeeds Help, because tapping fast usually means not thinking\. The report's Key Words give\nthe rules in plain words\./;
  const readmeRight = (t) => { const m = README_NOW.exec(t); return !!m && guessAt(num(m[1]), num(m[2])) && timeFree() && carried(); };
  const plainRight = (t) => /^- \*\*Confidence score, 1 to 5\.\*\* Built from passing, a flawless latest round, a run of correct answers, and later recall\. Time never changes it\. Quick wrong answers are named as signs of guessing on Who Needs Help instead\. Every report carries the rules in its definitions, and its Key Words say them in plain words\.$/m.test(t) && timeFree() && carried();
  const at = README_NOW.exec(readme); const para = at ? at[0] : '';
  const PLANTS = {
    "the README's old paragraph": [readme.replace(para, '**Confidence, not just correctness.** Each module carries a score from 1 to 5 built\nfrom mastery, streaks, timing and how the material fares when it comes back. Two\nwrong answers in under four seconds earns a quiet "guessing?" on the report, because\ntapping fast usually means not thinking.'), plain],
    'three wrong answers': [readme.replace(para, para.replace('Two or more wrong', 'Three or more wrong')), plain],
    'under five seconds': [readme.replace(para, para.replace('in under four seconds', 'in under five seconds')), plain],
    "the plain-English summary's old line": [readme, plain.replace(/^- \*\*Confidence score, 1 to 5\.\*\*.*$/m, () => "- **Confidence score, 1 to 5.** Built from correct answers, streaks, speed against the student's own pace, and later recall. The formula is printed on every report.")],
  };
  const uncaught = Object.entries(PLANTS).filter(([, [r, p]]) => r === readme && p === plain || (readmeRight(r) && plainRight(p))).map(([name]) => name);
  ok(`the README's Confidence paragraph and the plain-English summary's confidence line say what the code does: guessing is named on Who Needs Help at two or more wrong answers in the latest round under four seconds each, time never changes the score, and every report carries the rules in its definitions with the Key Words saying them in words (pass NQ, F2; ${Object.keys(PLANTS).length} old words and wrong numbers planted, each caught)`,
    !!para && readmeRight(readme) && plainRight(plain) && uncaught.length === 0, JSON.stringify({ readme: !!para && readmeRight(readme), plain: plainRight(plain), uncaught })); }
// Pass NQ's records (Mikey, opening pass NQ: "Q112 - C", "Q113 - A", "Q114 - A", "Q115 - A" and "Q116 - A"): the five questions answered,
// each in one line in section 11 and in full in docs/RULES-AUDIT-HISTORY.md's pass NQ block for answered questions, with Q117 and Q119
// asked after them and Q118 withdrawn in round three before it was asked, its line quoting DECISIONS (2026-09-22, pass L) as DECISIONS has
// it (its premise was untrue to that record; the line as it was asked, planted, caught); section 2 as pass NP left it, rewritten whole at
// his answer to Q116, its old heading and lines in a block of their own (which the checks above that read its corrected lines read through
// withOldSection2); the rows his answers changed and the rows corrected under his answer to Q85 (fourteen since round three's whole read,
// section 3's restated floors among them), each kept as pass NP left them; and CLAUDE-PART-3's read-along line and CLAUDE-PART-2's Running
// check.sh line as pass NP left them, in docs/CLAUDE-HISTORY.md, the second since its start command names CHECK_TIMES_FILE (engineer B's
// second round) and since round three's records read the project's step-times file and about three hours, and since that read CLAUDE.md's
// four lines it corrected (the Backups line, and three on check.sh's time) in a block of their own. Each block is held by its digest,
// every row opening as its list says, each changed or corrected row saying so, as many times as its rows, and section 9's rows naming
// them; one letter edited inside each block, planted, is caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const claudeHist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8'); const part3 = readFileSync(new URL('../CLAUDE-PART-3.md', import.meta.url), 'utf8');
  const part2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8'); const manual = readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8');
  const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass NQ, word for word"; const sName = OLD_SECTION_2;
  const wName = "RULES-AUDIT rows as pass NP left them, before pass NQ changed them at Mikey's word, word for word"; const cName = "RULES-AUDIT rows as pass NP left them, before pass NQ corrected them under Q85, word for word";
  const lName = "CLAUDE-PART-3.md's read-along line as pass NP left it, before pass NQ changed it, word for word";
  const kName = "CLAUDE-PART-2.md's line on running check.sh as pass NP left it, before pass NQ changed it, word for word";
  const mName = "CLAUDE.md lines as pass NP left them, before pass NQ corrected them, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };   // inside its own block, never an older one with the same words
  const qs = inside(hist, qName); const s2 = inside(hist, sName); const word = inside(hist, wName); const q85 = inside(hist, cName); const line = inside(claudeHist, lName); const runLine = inside(claudeHist, kName); const mdLines = inside(claudeHist, mName);
  const wordRows = word.split('\n').filter(Boolean); const q85Rows = q85.split('\n').filter(Boolean);
  const ANSWERS = { 112: 'Q112 - C', 113: 'Q113 - A', 114: 'Q114 - A', 115: 'Q115 - A', 116: 'Q116 - A' };
  const answered = Object.entries(ANSWERS).every(([n, x]) => new RegExp(`^- Q${n}\\. Answered in pass NQ \\(Mikey: "${x}"\\): .*The question as it stood: `, 'm').test(qs) && audit.includes(`\n- Q${n}. Answered in pass NQ (Mikey: "${x}"). Its rule lives in `));
  const raised = [117, 118, 119].every((n) => new RegExp(`\\n- Q${n}\\. `).test(audit));
  // Q118, withdrawn in round three before it was asked: its line says so and quotes DECISIONS' pass L line as DECISIONS has it.
  const PASS_L = 'Backups no longer download when a course is finished (students saw the note); the two triggers left are an educator signing out after changes and a student tapping Exit.';
  const withdrawn = (t) => t.includes(`\n- Q118. Withdrawn in pass NQ's round three, before it was asked. It said no record took out the backup when a student finishes a course, and DECISIONS does (2026-09-22, pass L: "${PASS_L}"). Nothing is asked;`) && dec.includes(PASS_L);
  const asAsked = audit.replace(/\n- Q118\. [^\n]*/, () => '\n- Q118. A backup when a student finishes a course. No record says the course trigger was removed.');
  const OPEN_WORD = ['| **Two people who look alike, read by machine (pass MX, rou', "| **Hair written alike, read by machine (pass NC, round two'", "| **Hair near alike, and Mike's haircut his own (pass ND, ro", '| **Look echoes read across a pre-K subject (pass NF, EARMAR', "**The app's own sounds are measured against recordings (pass", "| **The app's picture-like drawings, painted as their own se", "| **An outcome's two halves, read one way at both ages (pass", "| **Follow the directions, a pre-reader's way to answer (pas", '| **The read-along (Mikey, pass MH: "At least on dark theme,', '| **Light-theme changes in pass MO, at Mikey\'s word (Q54: "Q', '| **Light-theme changes in pass MM, as fixes the checks aske', '| **Every game opens on its welcome (Mikey, pass MP: "I thin', '| **Light-theme changes in pass MP, at Mikey\'s word (Q56: "Q', '| **Light-theme changes in pass MQ, at Mikey\'s word (Q62: "Q', '| **No word spills out of its box, and no speaker pushes cen', "| **No pre-K line or question waits under a short phone's fo", "| **A column of one-picture answers is a phone's width on an", "| **A83's last four, and the drawings' edges on their own pa", '| **No word under the scroll cue on a short phone (pass NE, ', '| **Every drawing on an answer tile reads at its edge (pass ', "| **Every drawing on the dark theme's lesson paper reads at ", '| **A student signed out after fifteen quiet minutes (Mikey,', '| **Checks learned in pass MU:** a sound nobody can hear whe', '| **Checks learned in pass MM:** a pre-K bank is read on eve', '| **Which model a task runs on (Mikey, pass NC: "If you are ', "| **A pass of six lessons in two waves, tried (Mikey's answe", "| **What pass NO learned (Claude's, from the lead's look and", "## 10. The plan, in Mikey's order (updated 2026-10-06, pass ", '5. The depth program: long stories for the early courses (L1'];
  const OPEN_Q85 = ['| **Short runs across a paragraph break ', '| **Even stretches and Then after Then a', '| **No choking hazard in a pre-K story o', '| **A young child near a height, water o', '**The tag floor (pass MJ, the second rea',
    '| **Confidence, 1 to 5:** 1 once practic', '| Reflections (Wonder): after every two ', '| Placement: none below grade 3; a per-s', '| The class view: a need score (3 per mo', '| **The light review, the fourth exposur',
    '- Weekly summaries, when they exist, car', '- Q89. Answered in pass NE (Mikey: "Q89 ', '- Q90. Answered in pass NF (Mikey: "Q90 ', '- Q106. Answered in pass NL (Mikey: "Q10'];
  const said = (re) => (audit.match(re) || []).length;
  const changed = said(/Changed in place in pass NQ, at Mikey's word \(his answer to Q11[2-6], "Q11[2-6] - [AC]"\)[^|]*?its pass NP words in docs\/RULES-AUDIT-HISTORY\.md\./g);
  const corrected = said(/Corrected in place in pass NQ, under Mikey's answer to Q85, its pass NP words in docs\/RULES-AUDIT-HISTORY\.md\./g);
  const s2Now = audit.includes('\n## 2. The product, as it stands (rewritten in pass NQ at Mikey\'s answer to Q116, "Q116 - A", as the app today)\n') && !audit.includes('## 2. The product, as it stands (walked in pass LD');
  const plants = [dig(inside(plant(hist, qName, 'Should the reason after a wrong tap stay at full ink', 'Should the reason after a wrong tap stay at fall ink'), qName)) !== dig(qs),
    dig(inside(plant(hist, sName, 'with the students\' pictures; Educator Login', 'with the students\' pictures, Educator Login'), sName)) !== dig(s2),
    dig(inside(plant(hist, wName, 'which practises the expressive half', 'which practices the expressive half'), wName)) !== dig(word),
    dig(inside(plant(hist, cName, 'places one notch conservatively', 'places one notch conservatively.'), cName)) !== dig(q85),
    dig(inside(plant(claudeHist, lName, 'until it reads 4.5 to 1; and the app keeps', 'until it reads 4.5 to 1, and the app keeps'), lName)) !== dig(line),
    dig(inside(plant(claudeHist, kName, 'past one call\'s limit. Start it detached', 'past one call\'s limit; start it detached'), kName)) !== dig(runLine),
    dig(inside(plant(claudeHist, mName, 'which takes about two and a half hours,', 'which takes about two and a half hours;'), mName)) !== dig(mdLines), !withdrawn(asAsked)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass NQ, Q112 to Q116 (digest ${dig(qs)}), section 2 as pass NP left it (digest ${dig(s2)}), the rows Mikey's answers changed (digest ${dig(word)}, ${wordRows.length} lines) and the rows corrected under Q85 (digest ${dig(q85)}, ${q85Rows.length} rows), and docs/CLAUDE-HISTORY.md part three's read-along line (digest ${dig(line)}) and part two's Running check.sh line (digest ${dig(runLine)}), and CLAUDE.md's four lines corrected after round three's records read (digest ${dig(mdLines)}), unchanged, part two's new line naming the project's step-times file, and CLAUDE.md's new lines the two backup triggers and about three hours; each question answered in one line in section 11, Q117 and Q119 asked after them and Q118 withdrawn; section 2 rewritten; each changed or corrected row saying so and section 9's rows naming them (pass NQ's records; one letter edited inside each block, and Q118 as it was asked, planted, caught)`,
    dig(qs) === '75a0ea61' && dig(s2) === 'aa27a83e' && dig(word) === '5378e934' && dig(q85) === '72e6ca23' && dig(line) === '876436f6' && dig(runLine) === 'e6dad857' && dig(mdLines) === '5ad4a45a' && answered && raised && withdrawn(audit) && !/\n- Q11[2-6]\. (?!Answered)/.test(audit)
    && s2.startsWith('## 2. The product, as it stands (walked in pass LD') && /\n- \*\*Not built yet:\*\* [^\n]*\n$/.test(s2) && s2Now && withOldSection2(audit, hist) !== audit
    && wordRows.length === OPEN_WORD.length && OPEN_WORD.every((w, k) => wordRows[k].startsWith(w)) && q85Rows.length === OPEN_Q85.length && OPEN_Q85.every((w, k) => q85Rows[k].startsWith(w))
    && changed === wordRows.length - 1 && corrected === q85Rows.length   // every changed line but section 10's heading carries its sentence
    && auditMoved.includes("Changed in pass NQ, at Mikey's word (his answers to Q112 to Q116), each saying so,") && auditMoved.includes("Corrected in pass NQ, under Mikey's answer to Q85, each saying so,")
    && /^- The read-along, sentence by sentence \(pass NO, /.test(line) && auditMoved.includes("Changed in pass NQ, under Mikey's standing word of pass NG on CLAUDE.md: part three's read-along line")
    && part3.includes('the reason after a wrong tap wears no faint and no mark on its clay strip, where none could be seen (since pass NQ, Mikey\'s answer to Q112, "Q112 - C"), the green strip keeping its faint') && plants.every(Boolean)
    && /^- Running check\.sh \(2026-09-28\): [^\n]*setsid nohup bash -c '\.\/check\.sh > /.test(runLine) && asOGTimes(part2).includes("setsid nohup bash -c 'CHECK_TIMES_FILE=<the project>/docs/CHECK-TIMES.md ./check.sh > /tmp/check.log 2>&1;")
    && asOGTimes(part2).includes("- Running check.sh (2026-09-28): it takes about three hours (187 minutes in pass NP's final run and 191 in pass NQ's mid-pass run;") && part2.includes("names the project's step-times file, or records no step times; EARMARKS L20)")
    && auditMoved.includes("and part two's line Running check.sh (2026-09-28) starts check.sh with CHECK_TIMES_FILE naming the project's step-times file, docs/CHECK-TIMES.md")
    && mdLines.split('\n').filter(Boolean).length === 4 && mdLines.startsWith('Then `src/logic.mjs`, then `src/ui.jsx`, then the tests.') && mdLines.includes('\n- Backups (2026-09-20): `autoBackup(reason)` runs on sign-out, first sign-in of the day and course finish,')
    && manual.includes('\n- Backups (2026-09-20): `autoBackup(reason)` runs when a student taps Exit and when an educator signs out, only if something changed,') && !manual.includes('first sign-in of the day and course finish, and saves')
    && asOGTimes(manual).split("about three hours (187 minutes in pass NP's final run and 191 in pass NQ's mid-pass run)").length === 3 && asOGTimes(manual).includes('`./check.sh`, which takes about three hours,') && !/about two and a half hours/.test(manual)
    && auditMoved.includes("Corrected in pass NQ too, under the same word, after round three's records read: four lines of CLAUDE.md itself, the line Backups (2026-09-20),"),
    JSON.stringify({ q: dig(qs), s: dig(s2), w: dig(word), c: dig(q85), l: dig(line), k: dig(runLine), m: dig(mdLines), nWord: wordRows.length, nQ85: q85Rows.length, changed, corrected, answered, raised, withdrawn: withdrawn(audit), s2Now, plants })); }
// The commit message's title (CLAUDE-PART-2's Commit message line, Mikey, 2026-09-24: "a GitHub title of 72 characters or fewer"): round
// three's records read of pass NQ found pass NQ's title 115 characters, and pass NP's had been 91, with no check holding it, so the first
// line of docs/COMMIT-MESSAGE.md is held to 72 characters or fewer. Near miss: pass NQ's first title, 115 characters, put back, caught.
{ const msg = readFileSync(new URL('../docs/COMMIT-MESSAGE.md', import.meta.url), 'utf8');
  const titleOf = (t) => t.split('\n')[0]; const fits = (t) => titleOf(t).trim().length > 0 && [...titleOf(t)].length <= 72;
  const OLD_TITLE = "NQ: the checks' own tools (the planted-defect set, step times, the floor guard, the coverage receipt), Q112 to Q116";
  const planted = msg.replace(titleOf(msg), () => OLD_TITLE);
  ok(`docs/COMMIT-MESSAGE.md's first line, the GitHub title, is 72 characters or fewer (${[...titleOf(msg)].length}; CLAUDE-PART-2's Commit message line; pass NQ, round three's records read, which found 115; that title put back, planted, caught)`,
    fits(msg) && planted !== msg && [...OLD_TITLE].length === 115 && !fits(planted), titleOf(msg)); }
// Pass NR's records (Mikey, opening pass NR: "Q117 - A" and "Q119 - A"): the two questions answered, each in one line in section 11 and in
// full in docs/RULES-AUDIT-HISTORY.md's pass NR block for answered questions, with Q120 asked after them in section 11 and NEW-CHAT's open
// list, Q121 since round three's final read and Q122 since its screen read; the lines his answer to Q119 changed (the file's opening line, section 9's rows on the pass
// packet, on the records written once and, since round three's ripple read, on what pass NK learned, and section 10's heading and first
// step) and the rows the pass's work outgrew, corrected under his answer to Q85 (seventeen since round three's ripple read, twenty-two since the floors run
// after it and twenty-three since round three's screen read's fixes: section 2's five lines, section 5's two rows, section 6's one,
// section 7's seven, section 8's seven and section 9's one), each kept as pass NQ left
// them; section 9's new rows on Q117 and on the whole reads and the ripple read; INDEPENDENT-CHECKS' ripple read, its brief before the
// alignment read's and How item 14's sentence; and, in the records' second sitting, CLAUDE.md's first line and part two's Rules audit line
// changed to say what Q119 (a) made true, their words as pass NQ left them in docs/CLAUDE-HISTORY.md's pass NR block and section 9's row on
// CLAUDE.md lines naming the change. Each block is held by its digest, every row opening as its list says, each changed or corrected row
// saying so, as many times as its rows (section 10's heading, which can carry no sentence, aside), and section 9's row for Q85 naming them;
// one letter edited inside each block, planted, is caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const ic = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8'); const nc = readFileSync(new URL('../docs/NEW-CHAT.md', import.meta.url), 'utf8');
  const claudeHist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8'); const manual = readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8'); const part2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8');
  const kName = "CLAUDE.md's first line and CLAUDE-PART-2.md's Rules audit line as pass NQ left them, before pass NR changed them, word for word";
  const qName = "RULES-AUDIT section 11's answered questions in pass NR, word for word";
  const wName = "RULES-AUDIT rows as pass NQ left them, before pass NR changed them at Mikey's word, word for word";
  const cName = "RULES-AUDIT rows as pass NQ left them, before pass NR corrected them under Q85, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };   // inside its own block, never an older one with the same words
  const qs = inside(hist, qName); const word = inside(hist, wName); const q85 = inside(hist, cName); const claudeLines = inside(claudeHist, kName);
  const wordRows = word.split('\n').filter(Boolean); const q85Rows = q85.split('\n').filter(Boolean);
  const ANSWERS = { 117: 'Q117 - A', 119: 'Q119 - A' };
  const answered = Object.entries(ANSWERS).every(([n, x]) => new RegExp(`^- Q${n}\\. Answered in pass NR \\(Mikey: "${x}"\\): .*The question as it stood: `, 'm').test(qs) && audit.includes(`\n- Q${n}. Answered in pass NR (Mikey: "${x}"). Its rule lives in `));
  // Since pass NS, which answered them, a line for each in section 11, as pass NQ's block reads Q117 to Q119 (their words as asked are held
  // in pass NS's block for answered questions, below).
  const raised = [120, 121, 122].every((n) => new RegExp(`\\n- Q${n}\\. `).test(audit));
  const OPEN_WORD = ['Written 2026-10-06 (pass LD, rewritten in pass LE', "| **The pass packet (Mikey's answer to Q95, pass NH", '| **The records written once, each count filled in', "| **What pass NK learned (Claude's", "## 10. The plan, in Mikey's order (updated 2026-10-06", '1. This file complete and read by every chat (since pass NH'];
  const OPEN_Q85 = ['- **My Classroom:** ', '- **Practice:** ', '- **Wonder questions:** ', '- **What pre-K teaches:** ', "- **The educator's report:** ", '| **Say it together, one word in five silly ways', "| **Domain III's predictions, retelling and book handling", '| **A heard question prints none of the words it asks about', "| **A lesson's own reset bounds every reader", "| **The report's own words about a lesson say what", '| The class view: a need score', '| **The weekly note and Since you last looked', '| **A lesson named in a sentence keeps its name', '| **The light review, the fourth exposure', '| **A pre-reader hears all four Wonder voices', "| **No pre-K line or question waits under a short phone's fold", '| **The reading light never moves the words', "| **The picture to match draws at its answers' size", '| **No word under the scroll cue on a short phone', "| **A lesson's words keep a hyphenated word whole", '| **Every drawing on an answer tile reads at its edge', "| **Every drawing on the dark theme's lesson paper reads at its edge", '| **An id is defined once (pass MX)'];
  // The two CLAUDE lines (Q119 (a)): each says the weekly whole reads, the ripple read and what a lesson pass's alignment and final reads
  // read, the last marked Claude's reading since round three's final read, the old words of both kept, and section 9's row on CLAUDE.md
  // lines naming the change.
  const claudeNow = manual.split('\n')[0].endsWith("since Mikey's answer to Q119 (pass NR) the three are read whole once a week, in the tools pass, and in a lesson pass the ripple read reads the rows restating its changes, the alignment and final reads the records it changed and those rows (Claude's reading).")
    && part2.includes("since pass NR, at his answer to Q119, read whole once a week in the tools pass, and in a lesson pass the ripple read reads the rows restating its changes, the alignment and final reads the records it changed and those rows, Claude's reading)")
    && /^New chats: read docs\/NEW-CHAT\.md first, then the pass packet it asks for [^\n]*the alignment read and the final read read those three files whole\.\n- Rules audit \(2026-10-06, pass LD, Mikey\): [^\n]*the alignment read and the final read reading it whole\), and when a rule is added or changed/.test(claudeLines)
    && auditMoved.includes("Changed in pass NR, under Mikey's standing word of pass NG on CLAUDE.md: CLAUDE.md's first line and part two's line Rules audit (2026-10-06, pass LD, Mikey),")
    // CLAUDE.md's line on the rules test (pass NR, after its final run of 1:48 PM stopped out of memory): the run given 4 GB, its old words kept.
    && inside(claudeHist, "CLAUDE.md's line on the rules test as pass NQ left it, before pass NR changed it, word for word") === "- `node tests/logic.test.mjs` — rules only; fastest loop while changing logic.\n"
    && manual.includes("\n- `node --max-old-space-size=4096 tests/logic.test.mjs` — rules only;") && auditMoved.includes("Changed in pass NR too, under the same word, after its final check run of 1:48 PM stopped in its first step out of memory: CLAUDE.md's line on running the rules test alone");
  const said = (re) => (audit.match(re) || []).length;
  const changed = said(/Changed in place in pass NR, at Mikey's word \(his answer to Q119, "Q119 - A"\), its pass NQ words in docs\/RULES-AUDIT-HISTORY\.md\./g);
  const corrected = said(/Corrected in place in pass NR, under Mikey's answer to Q85, its pass NQ words in docs\/RULES-AUDIT-HISTORY\.md\./g);
  const rows = audit.includes("| **A long row's pass-by-pass history moved to the history file (Mikey's answer to Q117, pass NR, \"Q117 - A\";") && audit.includes("| **The long records read whole once a week, and a ripple read in each lesson pass (Mikey's answer to Q119, pass NR, \"Q119 - A\";")
    && auditMoved.includes("Changed in pass NR, at Mikey's word (his answers to Q117 and Q119), each saying so,") && auditMoved.includes("Corrected in pass NR, under Mikey's answer to Q85, each saying so,");
  const ripple = ic.includes('\n## The ripple read\n') && ic.indexOf('\n## The ripple read\n') < ic.indexOf('\n## The alignment read\n')
    && ic.includes('Since pass NR (Mikey\'s answer to Q119, "Q119 - A") the long files are read whole once a week, in the tools pass, and a lesson pass runs the ripple read in their place');
  const plants = [dig(inside(plant(hist, qName, 'The question as it stood: Moving a long row', 'The question as it stood: Moving a lung row'), qName)) !== dig(qs),
    dig(inside(plant(hist, wName, 'the alignment read and the final read read it whole. It holds', 'the alignment read and the final read rad it whole. It holds'), wName)) !== dig(word),
    dig(inside(plant(hist, cName, 'then Who needs help once there are two students.', 'then Who needs halp once there are two students.'), cName)) !== dig(q85),
    dig(inside(plant(claudeHist, kName, 'read those three files whole.', 'read those three files hole.'), kName)) !== dig(claudeLines)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass NR, Q117 and Q119 (digest ${dig(qs)}), the lines Mikey's answer to Q119 changed (digest ${dig(word)}, ${wordRows.length} lines) and the rows corrected under Q85 (digest ${dig(q85)}, ${q85Rows.length} rows), unchanged; each question answered in one line in section 11, Q120 asked after them there and in NEW-CHAT, Q121 since round three's final read and Q122 since its screen read; each changed or corrected row saying so and section 9's rows naming them; and INDEPENDENT-CHECKS' ripple read with How item 14's sentence; and docs/CLAUDE-HISTORY.md keeps CLAUDE.md's first line and part two's Rules audit line as pass NQ left them (digest ${dig(claudeLines)}), both lines now saying what Q119 (a) made true, their last clause marked Claude's reading (pass NR's records; one letter edited inside each block, planted, caught)`,
    dig(qs) === '0142f1fc' && dig(word) === 'a76755b1' && dig(q85) === '0a504952' && dig(claudeLines) === '7793c3e4' && claudeNow && answered && raised && !/\n- Q11[79]\. (?!Answered)/.test(audit)
    && wordRows.length === OPEN_WORD.length && OPEN_WORD.every((w, k) => wordRows[k].startsWith(w)) && q85Rows.length === OPEN_Q85.length && OPEN_Q85.every((w, k) => q85Rows[k].startsWith(w))
    && changed === wordRows.length - 1 && corrected === q85Rows.length && rows && ripple && plants.every(Boolean),
    JSON.stringify({ q: dig(qs), w: dig(word), c: dig(q85), k: dig(claudeLines), claudeNow, nWord: wordRows.length, nQ85: q85Rows.length, changed, corrected, answered, raised, rows, ripple, plants })); }
// Pass NS's records (Mikey, opening pass NS: "Q120 - A", "Q121 - A" and "Q122 - A"): the three questions answered, each in one line in
// section 11 and in full in docs/RULES-AUDIT-HISTORY.md's pass NS block for answered questions; the lines his answers changed (the file's
// opening line, section 6's row on a heard question, section 7's row on confidence, section 8's row on the grown-up's card, section 9's rows
// on what every pass reads, on the pass packet and on its honest count, and section 10's heading and first step), kept as pass NR left
// them; CLAUDE.md's first line and part two's Rules audit line, changed under his standing word of pass NG after his answer to Q120, their
// words as pass NR left them in docs/CLAUDE-HISTORY.md's pass NS block; and INDEPENDENT-CHECKS' How item 11, a packet for each agent. Each
// block is held by its digest, every row opening as its list says, each changed row saying so, as many times as its rows (section 10's
// heading, which can carry no sentence, aside), and section 9's rows naming them. And the pass packet's bullet, from pass NS on, gives the
// task packets (--task), each read whole with its bytes, and both counts (Q120 (a)). One letter edited inside each block, and a made pass
// NS entry with its bullet's --task taken out, planted, are each caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const ic = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8'); const dec = readFileSync(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8');
  const claudeHist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8'); const manual = readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8'); const part2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass NS, word for word";
  const wName = "RULES-AUDIT rows as pass NR left them, before pass NS changed them at Mikey's word, word for word";
  const kName = "CLAUDE.md's first line and CLAUDE-PART-2.md's Rules audit line as pass NR left them, before pass NS changed them, word for word";
  // Since pass NS's records read: part three's fifth line, which said a feature's rows come by the pass packet's areas, kept in its own block.
  const p3Name = "CLAUDE-PART-3.md's line on the history's index as pass NR left it, before pass NS's records read corrected it, word for word";
  const part3 = readFileSync(new URL('../CLAUDE-PART-3.md', import.meta.url), 'utf8');
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };   // inside its own block, never an older one with the same words
  const qs = inside(hist, qName); const word = inside(hist, wName); const claudeLines = inside(claudeHist, kName); const p3Line = inside(claudeHist, p3Name);
  const wordRows = word.split('\n').filter(Boolean);
  const ANSWERS = { 120: 'Q120 - A', 121: 'Q121 - A', 122: 'Q122 - A' };
  const answered = Object.entries(ANSWERS).every(([n, x]) => new RegExp(`^- Q${n}\\. Answered in pass NS \\(Mikey: "${x}"\\): .*The question as it stood: `, 'm').test(qs) && audit.includes(`\n- Q${n}. Answered in pass NS (Mikey: "${x}"). Its rule lives in `));
  const OPEN_WORD = ['Written 2026-10-06 (pass LD, rewritten in pass LE', '| **A heard question prints none of the words it asks about', '| **Confidence, 1 to 5:**', "| **The grown-up's card on a device with no voice", '| Every pass: read NEW-CHAT, the pass packet', "| **The pass packet (Mikey's answer to Q95, pass NH", "| **The pass packet's honest count (pass NQ", "## 10. The plan, in Mikey's order (updated 2026-10-06", '1. This file complete and read by every chat (since pass NH'];
  const said = (re) => (audit.match(re) || []).length;
  const changed = said(/Changed in place in pass NS, at Mikey's word \(his answer to Q12[0-2], "Q12[0-2] - A"\), its pass NR words in docs\/RULES-AUDIT-HISTORY\.md\./g);
  // The two CLAUDE lines (Q120 (a)): CLAUDE.md's first line names RULES-AUDIT's sections 9 to 11 and each agent's own rows, and keeps pass
  // NR's last clause word for word; part two's line names them too; their old words kept; section 9's row on CLAUDE.md lines naming the change.
  const claudeNow = /^New chats: read docs\/NEW-CHAT\.md first, then docs\/RULES-AUDIT\.md's sections 9 to 11 whole and the latest docs\/DECISIONS\.md entry, as NEW-CHAT says \(Mikey's answer to Q120, pass NS; from pass NH a pass packet stood in their place\); each agent is given a packet of its own task's rows of docs\/RULES-AUDIT\.md and docs\/EARMARKS\.md \(node tools\/pass-packet\.mjs --task\) and its brief in docs\/INDEPENDENT-CHECKS\.md, each read whole; since Mikey's answer to Q119 \(pass NR\) the three are read whole once a week/.test(manual.split('\n')[0])
    && part2.includes('since pass NS (Q120) sections 9 to 11 whole, each agent its own rows; since pass NR,')
    && /^New chats: read docs\/NEW-CHAT\.md first, then the pass packet it asks for [^\n]*\n- Rules audit \(2026-10-06, pass LD, Mikey\): [^\n]*since pass NR, at his answer to Q119, read whole once a week in the tools pass[^\n]*\n$/.test(claudeLines)
    && auditMoved.includes("Changed in pass NS, under Mikey's standing word of pass NG on CLAUDE.md, at his answer to Q120 (\"Q120 - A\"): CLAUDE.md's first line,");
  const rows = auditMoved.includes("Changed in pass NS, at Mikey's word (his answers to Q120, Q121 and Q122), each saying so,") && ic.includes('\n11. A packet for each agent (since pass NS, Mikey\'s answer to Q120, "Q120 - A";') && !ic.includes('\n11. The pass packet (since pass NH');
  // The task packets' form in the bullet, from pass NS on: --task, read whole, the bytes and both counts.
  const entriesOf = (text) => text.split(/\n(?=## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\))/).filter((e) => /^## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\)/.test(e));
  const codeOf = (e) => (e.match(/^## \d{4}-\d{2}-\d{2} \(pass ([A-Z]{2})\)/) || [])[1] || '';
  const taskForm = (e) => { const b = (e.match(/^- \*\*The pass packet\.\*\* .*$/m) || [''])[0]; return /node tools\/pass-packet\.mjs --task/.test(b) && /\bread whole\b/.test(b) && /\b\d{1,3}(?:,\d{3})+ bytes\b|\b\d+ bytes\b/.test(b) && /Findings traced to a line the packet left out: (\d+|none)\b/.test(b) && /Findings whose rule was in the packet and was missed: (\d+|none)\b/.test(b); };
  const unkept = entriesOf(dec).filter((e) => codeOf(e) >= 'NS' && codeOf(e).length === 2).filter((e) => !taskForm(e)).map((e) => e.slice(0, 30));
  const made = '## 2026-11-17 (pass NS): a made entry\n\n- **The pass packet.** The lead read RULES-AUDIT sections 9 to 11 whole (257,471 bytes), and each reader its own task packet, read whole (node tools/pass-packet.mjs --task --match \'a\', 36,077 bytes). Findings traced to a line the packet left out: none. Findings whose rule was in the packet and was missed: 1.\n';
  const plants = [dig(inside(plant(hist, qName, 'A rules packet for each agent, read whole,', 'A rules packet for each agent, read hole,'), qName)) !== dig(qs),
    dig(inside(plant(hist, wName, "a new chat's lead reads it through the pass packet", "a new chat's lead read it through the pass packet"), wName)) !== dig(word),
    dig(inside(plant(claudeHist, kName, 'then the pass packet it asks for', 'then the pass packet it asked for'), kName)) !== dig(claudeLines),
    taskForm(made), !taskForm(made.replace('pass-packet.mjs --task', 'pass-packet.mjs')),
    dig(inside(plant(claudeHist, p3Name, 'which the pass packet brings by area', 'which the pass packet brought by area'), p3Name)) !== dig(p3Line)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the questions answered in pass NS, Q120 to Q122 (digest ${dig(qs)}), and the lines Mikey's answers changed (digest ${dig(word)}, ${wordRows.length} lines), unchanged; each answered in one line in section 11, each changed row saying so and section 9's rows naming them, and INDEPENDENT-CHECKS' How item 11 a packet for each agent; docs/CLAUDE-HISTORY.md keeps CLAUDE.md's first line and part two's Rules audit line as pass NR left them (digest ${dig(claudeLines)}), and since pass NS's records read part three's fifth line (digest ${dig(p3Line)}), the lines saying what Q120 (a) made true; and the pass packet's bullet in every entry from pass NS on gives the task packets, read whole, their bytes and both counts (pass NS; one letter edited in each block and the bullet's --task taken out, planted, caught)`,
    dig(qs) === '28eeec29' && dig(word) === '672cd77e' && dig(claudeLines) === 'f705174f' && dig(p3Line) === '21b20699' && /^Since pass NL this file holds an index[^\n]*which the pass packet brings by area\.[^\n]*\n$/.test(p3Line) && part3.split('\n')[4].includes('which a task packet brings by its words.') && auditMoved.includes("At pass NS's records read (Fable), CLAUDE.md's first line says") && claudeNow && answered && !/\n- Q12[0-2]\. (?!Answered)/.test(audit)
    && wordRows.length === OPEN_WORD.length && OPEN_WORD.every((w, k) => wordRows[k].startsWith(w)) && changed === wordRows.length - 1 && rows && unkept.length === 0 && plants.every(Boolean),
    JSON.stringify({ q: dig(qs), w: dig(word), k: dig(claudeLines), p3: dig(p3Line), claudeNow, nWord: wordRows.length, changed, answered, rows, unkept, plants })); }
// Every name a CLAUDE file mentions is in the tree (pass NT, EARMARKS L31; pass NR's research sweep: Treude and Baltes, a preprint of June
// 8, 2026, found 23 percent of 612 repositories' agent files naming a function, file or script that no longer exists). Every session loads
// CLAUDE.md and its parts two and three, so a name there that the code has dropped sends a coder after something gone. Each code name the
// three files mention outside part three's index (camelCase, PascalCase with a capital inside, capitals joined by underscores, a data-
// attribute, a window.__ name, each also after a dot, and every word inside backticks) must stand whole in the code outside a comment, in
// src, tests, tools or .claude or in check.sh or build.sh, never only inside a longer name; each file path must be a file, and a bare file
// name, in backticks or in prose, a file somewhere in the tree outside a dot folder. Part three's index names the lines moved to
// docs/CLAUDE-HISTORY.md, so its names are read there (the index's own check, above). The few names the files mention that are not the
// project's code are listed with their reasons, each still mentioned and still absent from src, so the list cannot outlive them. Not read,
// so named here: a name a string in the code holds counts as there (event names and words check.sh prints live only in strings); a single
// word in capitals (STORIES, CONFIG) is not read as a name; and a path under dist/, which the build makes, is not read.
// And since pass NT (EARMARKS L34): a count of kindergarten's groups or of the free storefront's modules any of the three files states is
// the code's (subjectsForGrade('K') and the free courses' modules), since part two's line Module ids are global gave 234 modules, which the
// next free lesson makes stale; the line now names the rules test, which holds both, with the counts when it was written, so today the
// check reads no such count and holds the line by its words, and a count written back in the form the line had is read against the code.
// Since round one's code read of pass NT: a gone name inside a longer one (shareRound in shareRounds), each comment form, a name after a
// dot, a bare file name in prose and a stale count in any number of groups are planted too, each caught.
{ const { readdirSync, statSync, existsSync } = await import('node:fs'); const { join } = await import('node:path'); const { fileURLToPath } = await import('node:url');
  const ROOT = fileURLToPath(new URL('..', import.meta.url));
  const CLAUDE_NAMES_KEPT = { 'sessionStorage': "the artifact host blocks it (CLAUDE.md's Gotchas), so the app never calls it", 'keepOneFile': "CLAUDE.md's Backups line names it as gone", 'fontTools': "the Python tool the logo's font was subset with (part two's Fonts line), not the project's code",
    'CHANGES.md': "the retired changes-only zip's file, which CLAUDE.md's line on it names as left behind (pass JV)" };
  // The floor is the count the three files have, run once: 296 since pass NX, when part three's line of pass NM, which held 16 of the
  // names read, moved word for word to docs/CLAUDE-HISTORY.md, where the index's own check reads them (312 from pass NT to pass NW).
  const CLAUDE_NAMES_FLOOR = 296;
  const walk = (d, dots = true) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? (/^(node_modules|fixtures|out|art|planted)$/.test(f) || (!dots && f.startsWith('.')) ? [] : walk(p, dots)) : [p]; });
  // A file's code with its comments set aside: every block comment (a JSX {/* */} among them) blanked, then a line that opens as a comment,
  // and what follows // on a line (# in a shell script). A // inside a string sets the rest of its line aside too, which can only name a
  // name as missing, never pass one.
  const uncommented = (text, sh) => (sh ? text : text.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))).split('\n').map((l) => { const t = l.trimStart(); if (sh ? t.startsWith('#') : (t.startsWith('//') || t.startsWith('*'))) return ''; const k = sh ? l.search(/\s#/) : l.indexOf('//'); return k < 0 ? l : l.slice(0, k); }).join('\n');
  // This block's own lines are left out, since its list and its plants name the very names it reads for.
  const ownBlock = (t) => { const a = t.indexOf('  const CLAUDE_NAMES_KEPT = {'); const b = t.lastIndexOf('JSON.stringify({ missing, staleKept, readNow'); return a < 0 || b < 0 ? t : t.slice(0, a) + t.slice(t.indexOf('\n', b)); };
  const codeFiles = [...['src', 'tests', 'tools', '.claude'].flatMap((d) => walk(join(ROOT, d))), join(ROOT, 'check.sh'), join(ROOT, 'build.sh')].filter((p) => /\.(mjs|jsx|js|sh|json)$/.test(p));
  const code = codeFiles.map((p) => uncommented(p.endsWith('/tests/docs-sync.test.mjs') ? ownBlock(readFileSync(p, 'utf8')) : readFileSync(p, 'utf8'), /\.sh$/.test(p))).join('\n');
  const srcCode = walk(join(ROOT, 'src')).filter((p) => /\.(mjs|jsx)$/.test(p)).map((p) => uncommented(readFileSync(p, 'utf8'), false)).join('\n');
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const holds = (text, n) => new RegExp(`(?<![\\w$-])${esc(n)}(?![\\w$-])`).test(text);
  // A bare file name is read without regard to case, since Mikey's words quoted in the files say claude.md for CLAUDE.md.
  const baseNames = new Set(walk(ROOT, false).map((p) => p.slice(p.lastIndexOf('/') + 1).toLowerCase()));
  const PATH = /(?<![\w])((?:src|tests|tools|docs|icons|licenses|\.claude)\/[\w./-]+\.(?:mjs|jsx|json|js|md|csv|sh|svg|png|html))(?![\w])/g;
  const FILE = /^[\w-]+\.(?:mjs|jsx|json|js|md|csv|sh|svg|html)$/;
  const namesOf = (text) => { const names = new Set(); const paths = new Set([...text.matchAll(PATH)].map((m) => m[1])); const files = new Set(); const rest = text.replace(PATH, ' ');
    for (const m of rest.matchAll(/`([^`]+)`/g)) for (const t of m[1].split(/[\s/<>()[\],;:=+{}]+/)) { const w = t.replace(/\.$/, '');
      if (FILE.test(w)) files.add(w); else if (/^[A-Za-z_][\w$-]*$/.test(w) && w.length > 2 && !/^(node|bash|npm|tsc|const|let|import|from|return|true|false|null|grep|the|and)$/.test(w)) names.add(w); }
    for (const m of rest.replace(/`[^`]+`/g, ' ').matchAll(/(?<![\w/-])([A-Za-z][\w-]*\.(?:mjs|jsx|json|js|md|csv|sh|svg|html))(?![\w])/g)) files.add(m[1]);
    for (const m of rest.matchAll(/(?<![\w/-])([a-z]+[A-Z][A-Za-z0-9]*|[A-Z][a-z0-9]+[A-Z][A-Za-z0-9]*|[A-Z][A-Z0-9]*_[A-Z0-9_]+|data-[a-z-]+|window\.__\w+)(?![\w])/g)) names.add(m[1]);
    return { names, paths, files }; };
  const textsNow = ['CLAUDE.md', 'CLAUDE-PART-2.md', 'CLAUDE-PART-3.md'].map((f) => { let t = readFileSync(join(ROOT, f), 'utf8');
    if (f === 'CLAUDE-PART-3.md') { const a = t.indexOf('## Lines moved in pass NL'); const b = t.indexOf('## Lines added since pass NL'); t = a < 0 || b < a ? t : t.slice(0, a) + t.slice(b); } return [f, t]; });
  let read = 0;
  const missingIn = (texts, kept = CLAUDE_NAMES_KEPT, inCode = code) => { const out = []; read = 0; for (const [f, t] of texts) { const { names, paths, files } = namesOf(t); read += names.size + paths.size + files.size;
    for (const n of names) if (!holds(inCode, n) && !Object.prototype.hasOwnProperty.call(kept, n)) out.push(`${f}: ${n}`);
    for (const p of paths) if (!existsSync(join(ROOT, p))) out.push(`${f}: ${p} (no such file)`);
    for (const x of files) if (!baseNames.has(x.toLowerCase()) && !Object.prototype.hasOwnProperty.call(kept, x)) out.push(`${f}: ${x} (no file of that name)`); } return out; };
  const missing = missingIn(textsNow); const readNow = read; const all = textsNow.map(([, t]) => t).join('\n');
  const staleOf = (kept) => Object.keys(kept).filter((n) => !all.includes(n) || holds(srcCode, n)); const staleKept = staleOf(CLAUDE_NAMES_KEPT);
  const plantGone = missingIn([['CLAUDE.md', textsNow[0][1] + '\n- A line planted by pass NT: call `plantedGoneName` from tools/planted-missing.mjs, beside `planted-missing.sh`.\n']]);
  const plantDocs = missingIn([['CLAUDE.md', textsNow[0][1] + '\n- A line planted by pass NT: heldSoundSpoken says when a held sound was heard.\n']]);
  const plantComment = missingIn(textsNow, Object.fromEntries(Object.entries(CLAUDE_NAMES_KEPT).filter(([n]) => n !== 'keepOneFile')));
  const plantLonger = missingIn([['CLAUDE.md', textsNow[0][1] + '\n- A line planted by pass NT: shareRound(round) deals the cookies; `openModul` opens one.\n']]);
  const plantDotted = missingIn([['CLAUDE.md', textsNow[0][1] + '\n- A line planted by pass NT: CONFIG.GONE_SETTING and L.goneHelperOfOld, beside goneTool.mjs in prose.\n']]);
  const commentForms = [uncommented('x = 1; // goneName\n * goneName\n/* goneName */\ny = 2; /* goneName */ z = 3;\n{/* goneName */}', false), uncommented('run x # goneName\n# goneName', true)].every((t) => !t.includes('goneName'))
    && uncommented('keep = 1;', false).includes('keep') && uncommented('run keep', true).includes('keep');
  const plants = [plantGone.some((x) => x.endsWith(': plantedGoneName')), plantGone.some((x) => x.includes('tools/planted-missing.mjs (no such file)')), plantGone.some((x) => x.includes('planted-missing.sh (no file of that name)')), plantDocs.some((x) => x.endsWith(': heldSoundSpoken')), plantComment.length === 1 && plantComment[0] === 'CLAUDE.md: keepOneFile',
    plantLonger.some((x) => x.endsWith(': shareRound')) && plantLonger.some((x) => x.endsWith(': openModul')), plantDotted.some((x) => x.endsWith(': GONE_SETTING')) && plantDotted.some((x) => x.endsWith(': goneHelperOfOld')) && plantDotted.some((x) => x.includes('goneTool.mjs (no file of that name)')), commentForms,
    staleOf({ ...CLAUDE_NAMES_KEPT, plantedStaleName: 'a name no CLAUDE file mentions, planted' }).includes('plantedStaleName'), staleOf({ ...CLAUDE_NAMES_KEPT, useState: 'a name the code holds, planted' }).includes('useState')];
  // L34: a count of kindergarten's groups or of the free storefront's modules the files state is the code's, its plants made from the code.
  const WORDS = { nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20 };
  const groupsNow = L.subjectsForGrade('K').length; const freeNow = L.COURSES.filter(L.courseIsFree).reduce((n, c) => n + c.modules.length, 0);
  const countsWrong = (text) => { const out = [];
    for (const m of text.matchAll(/kindergarten folds into (\w+) groups/g)) { const n = WORDS[m[1]] || Number(m[1]); if (n !== groupsNow) out.push(`kindergarten folds into ${m[1]} groups, where the code has ${groupsNow}`); }
    for (const m of text.matchAll(/free storefront holds (\d+) modules/g)) if (Number(m[1]) !== freeNow) out.push(`the free storefront holds ${m[1]} modules, where the code has ${freeNow}`);
    return out; };
  const counts = countsWrong(all);
  const part2 = textsNow[1][1]; const NOW_WORDS = "the rules test holds kindergarten's groups and the free storefront's modules";
  const countPlants = [countsWrong(part2.replace(NOW_WORDS, `kindergarten folds into ${groupsNow} groups and the free storefront holds ${freeNow - 1} modules`)).length === 1,
    countsWrong(part2.replace(NOW_WORDS, `kindergarten folds into ${groupsNow - 1} groups and the free storefront holds ${freeNow} modules`)).length === 1,
    countsWrong(part2.replace(NOW_WORDS, `kindergarten folds into ${groupsNow} groups and the free storefront holds ${freeNow} modules`)).length === 0];
  ok(`every code name and file path the three CLAUDE files mention outside part three's index is in the tree: a name whole, outside a comment, in src, tests, tools or .claude, or in check.sh or build.sh, a path a file and a bare file name a file somewhere in the tree outside a dot folder (EARMARKS L31, pass NT; ${readNow} read, at least ${CLAUDE_NAMES_FLOOR}; ${Object.keys(CLAUDE_NAMES_KEPT).length} named as not the project's code, each with its reason, each still mentioned and none in src; not read: a name only a string holds counts as there, a single word in capitals, a path under dist/; a gone function, a missing tool, a missing file name, a name only the docs hold, a name only a code comment holds, a gone name inside a longer one, names after a dot and a bare file name in prose, planted, caught, every comment form set aside, and a kept name no file mentions and one src holds, each caught as stale); and a count of kindergarten's groups or the free storefront's modules the files state is the code's (EARMARKS L34; ${groupsNow} and ${freeNow} today; the files state none today, part two's line naming the rules test that holds them, held by its words; a stale count of each, made from the code, planted, caught, and the right counts passing)`,
    missing.length === 0 && staleKept.length === 0 && readNow >= CLAUDE_NAMES_FLOOR && plants.every(Boolean) && counts.length === 0 && countPlants.every(Boolean) && part2.includes(`all under Philosophy; ${NOW_WORDS} (nine groups and 102 modules when this line was written).`),
    JSON.stringify({ missing, staleKept, readNow, plants, counts, countPlants })); }
// Pass NT's records (Mikey, opening pass NT: "Q123 - A but we can alter the end a little: ...", and later in the pass his yes on the two
// phrases Claude offered): Q123 answered in one line in section 11 and in full in docs/RULES-AUDIT-HISTORY.md's pass NT block for answered
// questions; section 7's row on confidence, changed at his word, kept as pass NS left it in the pass NT block for his word; part two's line
// Module ids are global, changed under his standing word of pass NG on CLAUDE.md (EARMARKS L34), kept as pass NS left it in
// docs/CLAUDE-HISTORY.md's pass NT block; section 9's rows naming each change, and its new rows for L31, L34, L36 and what pass NT
// learned. Each block is held by its digest; one letter edited inside each, planted, is caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const claudeHist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8'); const part2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass NT, word for word";
  const wName = "RULES-AUDIT rows as pass NS left them, before pass NT changed them at Mikey's word, word for word";
  const kName = "CLAUDE-PART-2.md's line Module ids are global as pass NS left it, before pass NT changed it, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };
  const qs = inside(hist, qName); const word = inside(hist, wName); const kept = inside(claudeHist, kName);
  const ANSWER = 'Q123 - A but we can alter the end a little: "It stays down until the module\'s latest eight answers are all correct.  A secondary way to improve confidence is through recurring memory checks.  When at least two module questions return and they\'re answered correctly 80% or more of the time, student\'s can earn another point."';
  const LATER = 'Yes on the "can earn that point instead" and "questions that come back."';
  const answered = qs.startsWith(`- Q123. Answered in pass NT (Mikey: "${ANSWER}", and later in the pass: "${LATER}"): `) && qs.includes('The question as it stood: The Key Word\'s new sentence on what holds a confidence score down')
    && audit.includes(`\n- Q123. Answered in pass NT (Mikey: "${ANSWER}", and later in the pass: "${LATER}"). Its rule lives in section 7 (the row on confidence) and src/logic.mjs (EXPLANATIONS: What holds a confidence score down).`) && !/\n- Q123\. (?!Answered)/.test(audit);
  const wordRow = word.split('\n').filter(Boolean);
  const changed = (audit.match(/Changed in place in pass NT, at Mikey's word \(his answer to Q123\), its pass NS words in docs\/RULES-AUDIT-HISTORY\.md\./g) || []).length;
  const s9 = auditMoved.slice(auditMoved.indexOf('## 9. Process'), auditMoved.indexOf('\n## 10.'));   // since pass NX its moved lists read where they stood
  const named = s9.includes("Changed in pass NT, at Mikey's word (his answer to Q123), saying so, its pass NS words in docs/RULES-AUDIT-HISTORY.md's pass NT block for his word: section 7's row on confidence;")
    && s9.includes("Changed in pass NT, under Mikey's standing word of pass NG on CLAUDE.md (EARMARKS L34): part two's line Module ids are global (2026-09-29, pass GL),");
  const NEW_ROWS = ['| **Every name a CLAUDE file mentions is in the tree (pass NT, EARMARKS L31', "| **The floor guard's plants read the baseline, and the counts the CLAUDE files state are the code's (pass NT, EARMARKS L34", "| **The rules test's planted copies are released, and its memory said (pass NT, EARMARKS L36", '| **What pass NT learned ('];
  const rowsThere = NEW_ROWS.every((r) => s9.split('\n').some((l) => l.startsWith(r)));
  const claudeOk = /^- Module ids are global \(2026-09-29, pass GL\): [^\n]*kindergarten folds into thirteen groups and the free storefront holds 234 modules \(nine groups and 102 modules when this line was written\)\.\n$/.test(kept)
    && part2.includes("all under Philosophy; the rules test holds kindergarten's groups and the free storefront's modules (nine groups and 102 modules when this line was written).");
  const plants = [dig(inside(plant(hist, qName, 'can earn that point instead', 'can earn that point insted'), qName)) !== dig(qs),
    dig(inside(plant(hist, wName, 'computeConfidence never compares', 'computeConfidence never compared'), wName)) !== dig(word),
    dig(inside(plant(claudeHist, kName, 'the free storefront holds 234 modules', 'the free storefront holds 233 modules'), kName)) !== dig(kept)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the question answered in pass NT, Q123 (digest ${dig(qs)}), and section 7's row on confidence as pass NS left it (digest ${dig(word)}), unchanged, Q123 answered in one line in section 11 and the row saying it changed at his word; docs/CLAUDE-HISTORY.md keeps part two's line Module ids are global as pass NS left it (digest ${dig(kept)}); section 9's rows name both changes, and its rows for L31, L34, L36 and what pass NT learned are there (pass NT; one letter edited inside each block, planted, caught)`,
    dig(qs) === 'bf553318' && dig(word) === '85074b9f' && dig(kept) === '51b46257' && answered && wordRow.length === 1 && wordRow[0].startsWith('| **Confidence, 1 to 5:**') && changed === 1 && named && rowsThere && claudeOk && plants.every(Boolean),
    JSON.stringify({ q: dig(qs), w: dig(word), k: dig(kept), answered, rows: wordRow.length, changed, named, rowsThere, claudeOk, plants })); }
// Pass NU's record (round two's records read): section 8's row on the grown-up's card, corrected in place under Mikey's answer to Q85, since
// EARMARKS A172 counts Ready's margin after it from the Walkthrough Mode tab's foot where the tab shows, kept as pass NT left it in
// docs/RULES-AUDIT-HISTORY.md's pass NU block and held by its digest; the row saying so once and naming the tab, and section 9's row for Q85
// naming it. One letter edited inside the block, planted, is caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const cName = "RULES-AUDIT rows as pass NT left them, before pass NU corrected them under Q85, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };
  const q85 = inside(hist, cName); const rows = q85.split('\n').filter(Boolean);
  const card = audit.split('\n').find((l) => l.startsWith("| **The grown-up's card on a device with no voice")) || '';
  const corrected = card.split("Corrected in place in pass NU (Mikey's answer to Q85; round two's records read, which found its margin after Ready still counted from the screen's top alone after EARMARKS A172), its pass NT words in docs/RULES-AUDIT-HISTORY.md.").length - 1;
  const tab = card.includes("or since pass NU of the Walkthrough Mode tab's foot where the tab shows") && !rows.join('').includes("Walkthrough Mode tab");
  const s9 = auditMoved.slice(auditMoved.indexOf('## 9. Process'), auditMoved.indexOf('\n## 10.'));   // since pass NX its moved lists read where they stood
  const named = s9.includes("Corrected in pass NU, under Mikey's answer to Q85, saying so, its pass NT words in docs/RULES-AUDIT-HISTORY.md's pass NU block: section 8's row on the grown-up's card on a device with no voice,");
  const plants = [dig(inside(plant(hist, cName, 'brings the question back into view', 'brings the question back into veiw'), cName)) !== dig(q85)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps section 8's row on the grown-up's card as pass NT left it (digest ${dig(q85)}), unchanged; the row, corrected in place under Q85 since EARMARKS A172 counts Ready's margin from the Walkthrough Mode tab's foot, says so once and names the tab, and section 9's row for Q85 names it (pass NU, round two's records read; a letter edited inside the block, planted, caught)`,
    dig(q85) === '40e03ed6' && rows.length === 1 && rows[0].startsWith("| **The grown-up's card on a device with no voice") && corrected === 1 && tab && named && plants.every(Boolean),
    JSON.stringify({ c: dig(q85), rows: rows.length, corrected, tab, named, plants })); }
// Pass NV's record (check.sh's first run of the pass): section 8's row on no word under the scroll cue, corrected in place under Mikey's
// answer to Q85, since five of the cue's words test's floors, pass NR's counts, moved with the five pre-K yes or no banks EARMARKS A158
// grew, kept as pass NU left it in docs/RULES-AUDIT-HISTORY.md's pass NV block and held by its digest; the row saying so once and giving
// pass NV's counts, and section 9's row for Q85 naming it. One letter edited inside the block, planted, is caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const cName = "RULES-AUDIT rows as pass NU left them, before pass NV corrected them under Q85, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };
  const q85 = inside(hist, cName); const rows = q85.split('\n').filter(Boolean);
  const cue = audit.split('\n').find((l) => l.startsWith('| **No word under the scroll cue on a short phone')) || '';
  const corrected = cue.split("Corrected in place in pass NV, under Mikey's answer to Q85 (check.sh's first run of the pass found three of its floors over the counts the code has), its pass NU words in docs/RULES-AUDIT-HISTORY.md.").length - 1;
  const counts = cue.includes("since pass NV the five that moved are pass NV's counts") && cue.includes('3,536 and 3,645 states the reach reads') && !rows.join('').includes('pass NV');
  const s9 = auditMoved.slice(auditMoved.indexOf('## 9. Process'), auditMoved.indexOf('\n## 10.'));   // since pass NX its moved lists read where they stood
  const named = s9.includes("Corrected in pass NV, under Mikey's answer to Q85, saying so, its pass NU words in docs/RULES-AUDIT-HISTORY.md's pass NV block: section 8's row on no word under the scroll cue on a short phone,");
  const plants = [dig(inside(plant(hist, cName, 'the reach reads', 'the reech reads'), cName)) !== dig(q85)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps section 8's row on no word under the scroll cue as pass NU left it (digest ${dig(q85)}), unchanged; the row, corrected in place under Q85 since five of the cue's words test's floors are pass NV's counts, says so once and gives them, and section 9's row for Q85 names it (pass NV, check.sh's first run; a letter edited inside the block, planted, caught)`,
    dig(q85) === 'b7701f71' && rows.length === 1 && rows[0].startsWith('| **No word under the scroll cue on a short phone') && corrected === 1 && counts && named && plants.every(Boolean),
    JSON.stringify({ c: dig(q85), rows: rows.length, corrected, counts, named, plants })); }
// A screen change had its screen read, and every pass its alignment read (EARMARKS L29, pass NX; pass NR's weekly flow review, its second
// recommendation: passes NN, NO and NQ changed words on learner and educator screens with no screen read, and pass NP left out the
// alignment read for the third pass running), or since pass NY, in a pass that changed nothing a learner or an educator sees, its final
// read. Mikey's answer to Q127, "Q127- A", runs the alignment read "Only in a pass that changes a lesson, a bank, a story, a Wonder
// question, a standard's record or a screen a learner or an educator sees; any other pass names the node tools/content-diff.mjs run that
// shows it changed none of them, and its final read still reads conflicts, drift and the plan". This test cannot run a diff, so from pass
// NX on each DECISIONS entry says what one showed in one bullet, in one of two forms:
//   - **Screen words.** Changed: <what changed, on which screens>, read by <the read> screen read (<its model and count>; reports/<file>.md).
//     The alignment read: <the read> alignment read (<its model and count>; reports/<file>.md).
//   - **Screen words.** Unchanged: node tools/content-diff.mjs <the copy the pass began from> [--scope <courses>] changed no words a
//     learner or an educator sees (<what it listed, and where its output is kept>). The alignment read: <as above>; or, since Q127 (a),
//     the final read: <the read> final read (<its model and count>; reports/<file>.md).
// A changed bullet names a screen read and the alignment read, each with its report in the parenthesis after its name; an unchanged one
// names the content-diff run with its copy, and the alignment read or the final read with its report the same way (either is enough, and
// both may stand); "no screen read", "no alignment read" and "no final read" are never a name, and an entry holds exactly one such bullet.
// The content diff lists src/ui.jsx by its fingerprint alone (code:src/ui.jsx), so where that changed the bullet says what changed in it.
// Every entry from pass NX on is held, and the newest entry once it is pass NX's or later, or names no pass in the heading form, as the
// packet's honest count holds it; until pass NX's entry is written the newest is pass NW's, which is not held.
// Planted, each a made entry put before "## Open items" in a copy of the file and read as the newest, each giving exactly its faults: the
// two forms, passed, and since pass NY an unchanged bullet that names the final read with its report and no alignment read, and one that
// says no alignment read and names the final read, passed; a change that names no screen read, one that names it with no report, one whose
// report is the code read's, and one that says no screen read; no change with no content-diff run, and with the tool named and not run; no
// alignment read, one named with no report, and one that says no alignment read; since pass NY, an unchanged bullet that names neither
// read, one that names the final read with no report, one that says no final read, and a changed bullet that names the final read in place
// of the alignment read, each caught; no bullet, two bullets, a bullet that opens with neither word, a heading out of the form; a pass NX
// entry with no bullet under a pass NY entry in the form, caught, since every entry from pass NX on is held; and a pass NW entry with no
// bullet, not held.
{ const { readFileSync: readText } = await import('node:fs');
  const dec = readText(new URL('../docs/DECISIONS.md', import.meta.url), 'utf8'); const FROM = 'NX';
  const entriesOf = (text) => text.split(/\n(?=## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\))/).filter((e) => /^## \d{4}-\d{2}-\d{2} \(pass [A-Z]{2}\)/.test(e));
  const codeOf = (e) => (e.match(/^## \d{4}-\d{2}-\d{2} \(pass ([A-Z]{2})\)/) || [])[1] || '';
  // What an entry's Screen words bullet lacks, as plain reasons: none when the entry is in the form.
  const screenFaults = (entry) => { const bullets = entry.match(/^- \*\*Screen words\.\*\*.*$/gm) || [];
    if (bullets.length !== 1) return [bullets.length ? bullets.length + ' Screen words bullets' : 'no Screen words bullet'];
    const b = bullets[0]; const out = []; const how = (b.match(/^- \*\*Screen words\.\*\* (Changed|Unchanged)\b/) || [])[1];
    const readWith = (name) => new RegExp('\\b' + name + 's? \\([^()]*\\breports/[^\\s();,]+\\.md\\)').test(b) && !new RegExp('\\bno ' + name + 's?\\b', 'i').test(b);
    if (!how) out.push('opens with neither Changed nor Unchanged');
    if (how === 'Changed' && !readWith('screen read')) out.push('changed, and names no screen read with its report');
    if (how === 'Unchanged' && !/\bnode tools\/content-diff\.mjs \S+/.test(b)) out.push('unchanged, and names no content-diff run');
    // The reads a bullet must name: a changed one (or one that opens with neither word) the alignment read; an unchanged one, since
    // Mikey's answer to Q127 (a) in pass NY, the alignment read or the final read.
    const aligned = readWith('alignment read');
    if (how === 'Unchanged' && !aligned && !readWith('final read')) out.push('unchanged, and names neither the alignment read nor the final read with its report');
    if (how !== 'Unchanged' && !aligned) out.push('names no alignment read with its report');
    return out; };
  const newestHeld = (text) => { const heads = [...text.matchAll(/^## (\d{4}-\d{2}-\d{2})[^\n]*$/gm)]; const last = heads[heads.length - 1];
    if (!last) return { owed: true, faults: ['no dated entry'], code: '' };
    const code = (last[0].match(/\(pass ([A-Z]{2})\)/) || [])[1] || ''; if (code && code < FROM) return { owed: false, faults: [], code };
    const e = entriesOf(text).find((x) => x.startsWith(last[0] + '\n') || x === last[0]);
    return { owed: true, faults: e ? screenFaults(e) : ['its heading is not in the form "## <date> (pass XX)"'], code }; };
  const withEntry = (entry) => { const at = dec.lastIndexOf('\n## Open items'); return dec.slice(0, at) + '\n' + entry + dec.slice(at); };
  const head = '## 2026-11-22 (pass NX): a made entry\n\n- **The pass packet.** (made)\n';
  const al = ' The alignment read: round two\'s alignment read (Fable 5.2: 200,000 tokens; reports/r2-alignment-fable.md).';
  const changed = '- **Screen words.** Changed: the classroom card\'s Action Item line, read by round one\'s screen read (Opus 5.5: 300,000 tokens; reports/r1-screen-opus.md).';
  const unchanged = '- **Screen words.** Unchanged: node tools/content-diff.mjs /home/claude/nx/base changed no words a learner or an educator sees (its output in runs/content-diff.md).';
  // The final read, which an unchanged bullet may name in place of the alignment read since Mikey's answer to Q127 (a), pass NY.
  const fin = ' The final read: round one\'s final read (Fable 5.2: 180,000 tokens; reports/final-r1-fable.md).';
  const made = (bullet) => head + bullet + '\n';
  const PLANTS = [
    ['a change read by its screen read, and the alignment read', made(changed + al), ''],
    ['no change, by the content-diff run, and the alignment read', made(unchanged + al), ''],
    ['no change, by the content-diff run, and the final read with its report and no alignment read (Q127 (a))', made(unchanged + fin), ''],
    ['no change, a bullet that says no alignment read and names the final read with its report (Q127 (a))', made(unchanged + ' No alignment read ran, by Q127 (a).' + fin), ''],
    ['no change, naming neither the alignment read nor the final read', made(unchanged), 'unchanged, and names neither the alignment read nor the final read with its report'],
    ['no change, the final read named with no report', made(unchanged + ' The final read: round one\'s final read.'), 'unchanged, and names neither the alignment read nor the final read with its report'],
    ['no change, a bullet that says no final read', made(unchanged + ' No final read (reports/final-r1-fable.md) ran.'), 'unchanged, and names neither the alignment read nor the final read with its report'],
    ['a change that names the final read in place of the alignment read', made(changed + fin), 'names no alignment read with its report'],
    ['a change that names no screen read', made('- **Screen words.** Changed: the classroom card\'s Action Item line.' + al), 'changed, and names no screen read with its report'],
    ['a change whose screen read has no report', made('- **Screen words.** Changed: the classroom card\'s Action Item line, read by round one\'s screen read.' + al), 'changed, and names no screen read with its report'],
    ['a change whose only report is the code read\'s', made('- **Screen words.** Changed: the classroom card\'s Action Item line, read by round one\'s code read (Fable 5.2; reports/r1-code-fable.md).' + al), 'changed, and names no screen read with its report'],
    ['a change that says no screen read', made('- **Screen words.** Changed: the card\'s line, with no screen read (reports/r1-code-fable.md).' + al), 'changed, and names no screen read with its report'],
    ['no change, with no content-diff run', made('- **Screen words.** Unchanged, as the lead read the diff.' + al), 'unchanged, and names no content-diff run'],
    ['no change, the tool named and not run', made('- **Screen words.** Unchanged (tools/content-diff.mjs).' + al), 'unchanged, and names no content-diff run'],
    ['no alignment read', made(changed), 'names no alignment read with its report'],
    ['an alignment read with no report', made(changed + ' The alignment read: round two\'s alignment read.'), 'names no alignment read with its report'],
    ['a bullet that says no alignment read', made(changed + ' No alignment read (reports/r2-records-fable.md) ran.'), 'names no alignment read with its report'],
    ['no bullet', made('- **For future passes:** nothing new (made).'), 'no Screen words bullet'],
    ['two bullets', made(changed + al + '\n' + unchanged + al), '2 Screen words bullets'],
    ['a bullet that opens with neither word', made('- **Screen words.** Some changed: the card, read by round one\'s screen read (Opus 5.5; reports/r1-screen-opus.md).' + al), 'opens with neither Changed nor Unchanged'],
    ['a heading out of the form', made(changed + al).replace('(pass NX)', '(pass NX, a made heading)'), 'its heading is not in the form "## <date> (pass XX)"'],
  ];
  const wrong = PLANTS.filter(([, entry, want]) => newestHeld(withEntry(entry)).faults.join('; ') !== want || !newestHeld(withEntry(entry)).owed).map(([what, entry]) => what + ': ' + newestHeld(withEntry(entry)).faults.join('; '));
  const older = newestHeld(withEntry('## 2026-11-19 (pass NW): a made entry\n\n- **For future passes:** nothing new (made).\n'));
  // Every entry from pass NX on is held, the newest or not: a pass NX entry with no bullet under a pass NY entry in the form, planted, is caught.
  const unkeptOf = (text) => entriesOf(text).filter((e) => codeOf(e) >= FROM).map((e) => [e.slice(0, 30), screenFaults(e)]).filter(([, f]) => f.length);
  const under = unkeptOf(withEntry(made('- **For future passes:** nothing new (made).') + '\n' + made(changed + al).replace('2026-11-22 (pass NX)', '2026-11-23 (pass NY)')));
  const held = entriesOf(dec).filter((e) => codeOf(e) >= FROM); const unkept = unkeptOf(dec);
  const now = newestHeld(dec);
  ok(`from pass NX on, each DECISIONS entry's Screen words bullet says the pass changed screen words, with the screen read that read them and its alignment read, or changed none, with the content-diff run that shows it and its alignment read or, since Mikey's answer to Q127 (a), its final read, each read with its report, and the newest entry is held once it is pass NX's or later (EARMARKS L29; ${held.length} entries held; the newest is pass ${now.code || '?'}'s, ${now.owed ? 'held' : 'not yet held'}; ${PLANTS.length} made entries each giving exactly its faults, a pass NX entry with no bullet under a pass NY entry caught, and a pass NW entry with no bullet not held)`,
    dec.includes('\n## Open items') && unkept.length === 0 && now.faults.length === 0 && wrong.length === 0 && !older.owed && older.faults.length === 0 && under.length === 1 && under[0][1].join() === 'no Screen words bullet',
    JSON.stringify({ unkept, now, wrong, older, under })); }
// Pass NX's corrections (the week's tools pass, under Mikey's answer to Q85, "Q85 - B"): the week's whole reads of RULES-AUDIT and
// of INDEPENDENT-CHECKS found 96 lines saying what the code or the tree no longer does, each read against the tree before it changed.
// Their pass NW words are kept in docs/RULES-AUDIT-HISTORY.md's pass NX block for Q85, held by its digest, in RULES-AUDIT's order;
// each is found today by its first 60 characters, carries the note once and differs from its old words, and no other line carries
// the note; 69 of them gained a pointer to the line docs/CLAUDE-HISTORY.md keeps; and section 9's row for Q85 names them after its
// moved lists. One judge reads the live files and every plant: a letter edited inside the block, a corrected line put back to its
// pass NW words, its note taken out, the note on a line the block does not hold, and the row's naming changed.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = 'RULES-AUDIT rows as pass NW left them, before pass NX corrected them under Q85, word for word';
  const NOTE = "Corrected in place in pass NX, under Mikey's answer to Q85, its pass NW words in docs/RULES-AUDIT-HISTORY.md.";
  const NAMED = "Corrected in pass NX, the week's tools pass, under Mikey's answer to Q85, each saying so, their pass NW words in docs/RULES-AUDIT-HISTORY.md's pass NX block for Q85,";
  const POINTER = 'in docs/CLAUDE-HISTORY.md since pass';
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };
  // The judge: every fault it finds in a rules audit and a history, as words.
  const judge = (a, h) => { const block = inside(h, qName); const rows = block.split('\n').filter(Boolean); const lines = a.split('\n'); const faults = [];
    if (dig(block) !== '9114145b') faults.push("the block is not pass NX's");
    if (rows.length !== 96) faults.push(`${rows.length} rows in the block`);
    let gained = 0; let last = -1;
    for (const r of rows) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`${at.length} lines open as ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] <= last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now.split(NOTE).length !== 2) faults.push(`no note once: ${r.slice(0, 40)}`);
      if (now === r || now.replace(' ' + NOTE, '') === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
      if (now.split(POINTER).length > r.split(POINTER).length) gained += 1; }
    if (a.split(NOTE).length - 1 !== rows.length) faults.push(`${a.split(NOTE).length - 1} notes for ${rows.length} rows`);
    if (gained !== 69) faults.push(`${gained} lines gained a pointer to docs/CLAUDE-HISTORY.md`);
    const q85row = lines.find((l) => l.startsWith('| **A row of this file that no longer says what the code does')) || '';
    if (!q85row.includes(NAMED) || !q85row.includes('the 69 rows that named CLAUDE.md')) faults.push("section 9's row for Q85 does not name them");
    return faults; };
  const live = judge(audit, hist);
  const first = inside(hist, qName).split('\n')[0]; const firstNow = audit.split('\n').find((l) => first && l.startsWith(first.slice(0, 60))) || '';
  const plants = [judge(audit, plant(hist, qName, 'sixty-six kinds of letters question', 'sixty-six kinds of letter question')),
    judge(audit.replace(firstNow, first), hist), judge(audit.replace(firstNow, firstNow.replace(' ' + NOTE, '')), hist),
    judge(audit.replace(/(\n- Q14\. [^\n]*)/, `$1 ${NOTE}`), hist), judge(audit.replace(NAMED, NAMED.replace('pass NX block', 'pass NX blocks')), hist)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the 96 lines pass NX corrected under Q85 as pass NW left them (digest ${dig(inside(hist, qName))}), unchanged and in order; each says so once and no other line does, 69 point to the line docs/CLAUDE-HISTORY.md keeps, and section 9's row for Q85 names them (pass NX, the week's whole reads; five plants caught)`,
    live.length === 0 && firstNow !== '' && plants.every((f) => f.length > 0), JSON.stringify({ live: live.slice(0, 5), plants: plants.map((f) => f.slice(0, 2)) })); }
// Pass NX's moves (Mikey's answer to Q117, "Q117 - A"): section 9's two rows whose lists by pass were all but the whole of them, on
// section 11 and a kept CLAUDE.md line gone stale (16,624 characters as pass NW left it) and on correcting a row in place (27,623),
// keep their whole pass NW words in docs/RULES-AUDIT-HISTORY.md's pass NX block for Q117, held by its digest. Each row today opens
// with its old rule cell's first words word for word, then the one line saying where its lists went (MOVED_LINE, once), and ends
// with its old cells word for word, so its kept words and its lists from the block make its old words whole again and no sentence
// is lost; no sentence of its lists is left in the row; the Q85 row and the row on Q117 name the moves; and withMovedRows puts a
// list back where it stood for the old checks that read one. One judge reads the live files and every plant: a letter edited in the
// block, a kept word dropped, the one line taken out, a moved sentence left in the row too, a cell changed, and the view undone.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };
  const SENTENCE = /(?<=\.) (?=[A-Z])/;   // a list is read sentence by sentence, each starting with a capital after a full stop
  const MOVES = "Moved in pass NX, at Mikey's answer to Q117 (\"Q117 - A\"), each saying so, their whole pass NW words in docs/RULES-AUDIT-HISTORY.md's pass NX block for Q117:";
  const judge = (a, h, view = withMovedRows) => { const faults = []; const old = movedOld(h); const lines = a.split('\n');
    if (dig(inside(h, MOVED_Q117)) !== '3d9ae792') faults.push("the block is not pass NX's");
    if (old.length !== 2 || !old[0].startsWith('| **Section 11 keeps one line for each answered question') || !old[1].startsWith('| **A row of this file that no longer says what the code does')) faults.push('the block holds other rows');
    for (const o of old) { const title = o.slice(0, o.indexOf(':**') + 3); const now = lines.find((l) => l.startsWith(title)) || '';
      const m = now.match(MOVED_LINE); const cut = o.indexOf(' | ', 3); const oldRule = o.slice(0, cut); const oldCells = o.slice(cut);
      if (!m || now.split(m[0]).length !== 2) { faults.push(`no one line on where its lists went: ${title.slice(0, 40)}`); continue; }
      const keep = now.slice(0, m.index); const lists = oldRule.slice(keep.length + 1);
      if (!oldRule.startsWith(keep + ' ')) faults.push(`its kept words are not its old rule cell's first words: ${title.slice(0, 40)}`);
      if (!now.endsWith(oldCells)) faults.push(`its cells changed: ${title.slice(0, 40)}`);
      if (keep + ' ' + lists + oldCells !== o) faults.push(`its old words are not made whole again: ${title.slice(0, 40)}`);
      const left = lists.split(SENTENCE).filter((s) => s.length > 40 && now.includes(s));
      if (left.length) faults.push(`${left.length} sentences of its lists left in the row: ${title.slice(0, 40)}`);
      if (lists.length < 10000) faults.push(`its lists are ${lists.length} characters`); }
    if (!(lines.find((l) => l.startsWith('| **A row of this file that no longer says what the code does')) || '').includes(MOVES)) faults.push('the Q85 row does not name the moves');
    if (!a.includes("so the first moves came in pass NX, the week's tools pass:")) faults.push('the row on Q117 does not say the first moves came');
    const v = view(a, h); const nv = "Corrected in pass NV, under Mikey's answer to Q85, saying so,";
    if (!v.includes(nv) || a.includes(nv)) faults.push('the view does not put a moved list back');
    return faults; };
  const live = judge(audit, hist); const rows = audit.split('\n');
  const r586 = rows.find((l) => l.startsWith('| **Section 11 keeps one line for each answered question')) || ''; const p586 = (r586.match(MOVED_LINE) || [''])[0];
  // A whole sentence of row 586's moved lists (its second, as the judge splits them), put back after its one line, is a sentence left behind.
  const old586 = movedOld(hist)[0] || ''; const keep586 = p586 ? r586.slice(0, r586.indexOf(p586)) : '';
  const piece = old586.slice(keep586.length + 1, old586.indexOf(' | ', 3)).split(SENTENCE)[1] || 'no sentence';
  const leftIn = audit.replace(p586 || 'no line', p586 + ' ' + piece);
  const plants = [judge(audit, plant(hist, MOVED_Q117, 'the tracing line (it said every letter', 'the tracing line (it said evry letter')),
    judge(audit.replace(' as a kept CLAUDE.md line is since Q53;', ';'), hist), judge(audit.replace(p586 || 'no line', ''), hist), judge(leftIn, hist),
    judge(audit.replace('| CLAUDE.md, this file, docs/RULES-AUDIT-HISTORY.md | test (docs sync: the history\'s hash;', '| CLAUDE.md, this file | test (docs sync: the history\'s hash;'), hist),
    judge(audit, hist, (t) => t)];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps section 9's rows on section 11 and on correcting a row in place as pass NW left them (digest ${dig(inside(hist, MOVED_Q117))}), unchanged; each keeps its rule's words and its cells word for word with one line on where its lists went, so its old words are whole again with no sentence lost and none left behind, the moves are named, and the old checks read the lists where they stood (pass NX, Q117 (a); six plants caught)`,
    live.length === 0 && p586 !== '' && plants.every((f) => f.length > 0), JSON.stringify({ live: live.slice(0, 5), plants: plants.map((f) => f.slice(0, 2)) })); }
// Three of pass NX's corrections held to the code (the week's whole reads found each a pass or more behind it): section 2's line on a
// device with no voice gives GROWN_UP_CARD_BANKS' and GROWN_UP_CARD_HIDES' sizes as the code has them; section 7a's code list names
// only names src/logic.mjs or src/ui.jsx holds (it named SampleClassroomCards, which no file has); and section 8's row on lit letters
// in the dark theme gives LIT_LETTER_DARK's color as src/ui.jsx sets it (it gave pass MD's #A67A26). Each is proven failing on its pass
// NW words, which the history's pass NX block for Q85 keeps, and on a near miss.
{ const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const logicSrc = readFileSync(new URL('../src/logic.mjs', import.meta.url), 'utf8');
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const inWords = (n) => (n > 100 && n < 200 ? 'a hundred and ' + inWords(n - 100) : n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''));
  const lit = (ui.match(/const LIT_LETTER_DARK = '(#[0-9A-F]{6})'/) || [])[1];
  const banks = L.GROWN_UP_CARD_BANKS.size; const letters = [...L.GROWN_UP_CARD_BANKS].filter((b) => !L.GROWN_UP_CARD_OTHER.has(b)).length; const hides = L.GROWN_UP_CARD_HIDES.size;
  // A name the code defines: a word with a capital inside it or capitals joined by underscores, found as a whole word in either source.
  const defined = (name) => new RegExp(`\\b${name}\\b`).test(logicSrc) || new RegExp(`\\b${name}\\b`).test(ui);
  const judge = (a) => { const lines = a.split('\n'); const faults = [];
    const card = lines.find((l) => l.startsWith('- **A device with no voice:**')) || '';
    if (!card.includes(`so ${inWords(letters)} kinds of letters question and,`) || !card.includes(`(\`GROWN_UP_CARD_BANKS\`, ${banks} in all)`) || !card.includes(`and ${inWords(hides)} kinds hide their letter or picture`)) faults.push("section 2's card line is not the code's count");
    const code = lines.find((l) => l.startsWith('Every rule of this feature in one place, so a chat reads it whole. Code: src/logic.mjs (')) || '';
    const names = [...code.matchAll(/\b(?:[a-z]+[A-Z][A-Za-z0-9]*|[A-Z][a-z]+[A-Z][A-Za-z0-9]*|[A-Z][A-Z0-9]*_[A-Z0-9_]+)\b/g)].map((m) => m[0]);
    const missing = names.filter((n) => !defined(n));
    if (names.length < 19 || missing.length) faults.push(`section 7a's code list names ${missing.join(', ') || names.length + ' names'}`);
    const litRow = lines.find((l) => l.startsWith('| **Lit letters in the dark theme')) || '';
    if (!lit || !litRow.includes(`takes ${lit} (LIT_LETTER_DARK)`)) faults.push("section 8's lit letters row is not the code's color");
    return faults; };
  const qName = 'RULES-AUDIT rows as pass NW left them, before pass NX corrected them under Q85, word for word';
  const block = (() => { const o = `<!-- ${qName}: begin -->\n`; const a = hist.indexOf(o); const b = hist.indexOf(`<!-- ${qName}: end -->`); return a < 0 || b < a ? '' : hist.slice(a + o.length, b); })();
  const old = (start) => block.split('\n').find((l) => l.startsWith(start)) || '';   // a pass NW line, as the pass NX block keeps it
  const swap = (a, start) => { const now = a.split('\n').find((l) => l.startsWith(start)) || ''; const was = old(start); return now && was ? a.replace(now, was) : a; };
  const live = judge(audit);
  const plants = [judge(swap(audit, '- **A device with no voice:**')), judge(swap(audit, 'Every rule of this feature in one place, so a chat reads it whole.')), judge(swap(audit, '| **Lit letters in the dark theme')),
    judge(audit.replace(`(\`GROWN_UP_CARD_BANKS\`, ${banks} in all)`, `(\`GROWN_UP_CARD_BANKS\`, ${banks - 1} in all)`)), judge(audit.replace(', actionCount, TOUR_SAMPLE_ROSTER)', ', actionCount, TOUR_SAMPLE_ROSTERS)')),
    judge(audit.replace('takes #9C7020 (LIT_LETTER_DARK)', 'takes #9C7021 (LIT_LETTER_DARK)'))];
  ok(`section 2's line on a device with no voice gives the card's ${banks} banks, ${letters} of them letters kinds, and ${hides} hiding kinds as the code has them, section 7a's code list names only names the code holds, and section 8's lit letters row gives LIT_LETTER_DARK's ${lit} (pass NX, the week's whole reads; each line's pass NW words and three near misses caught)`,
    live.length === 0 && plants.every((f) => f.length > 0), JSON.stringify({ live, plants: plants.map((f) => f.slice(0, 2)) })); }
// Pass NX's CLAUDE changes (the week's tools pass, under Mikey's standing word of pass NG on CLAUDE.md: "You can change this file without
// my approval when you need to but just have the advisor double check the change to ensure accuracy and no unintended accidental
// changes."), each given to a Fable read before it stands. Part three's line of pass NM, one pass's design record, moved word for word
// to docs/CLAUDE-HISTORY.md in a block of its own, held by its digest, to make room in the three files' 64,000 bytes (the pass NL block
// above reads part three's index and parts against it too); the index's heading, which said every line it names is between the pass NL
// markers, names the pass NX block; a line added last to part three's last section, from the week's research sweep (Xu and Wu,
// arxiv.org 2610.30571), says that where a record and the tree disagree on a fact about the tree that no rule sets the tree stands and the record is
// corrected, and on a rule the rule stands until Mikey says otherwise; part two's line Running check.sh (2026-09-28), which said a run a
// restart killed writes no step times, says ./check.sh --from resumes it, its first words as pass NW left them, check.sh taking --from
// and keeping its record in /tmp as the line says; the old words of the heading and of that line kept in blocks of their own; and
// RULES-AUDIT section 9's row on section 11 and kept CLAUDE.md lines naming each change. One judge reads the live files and every plant,
// each plant giving exactly the one fault it is for: a letter edited inside each block, the Running check.sh line's first words edited,
// pass NW's heading, Running check.sh line and part three put back, the new line's rule half taken out, check.sh with no --from and with
// its record outside /tmp, and the row's sentence taken out.
{ const { createHash } = await import('node:crypto');
  const claudeHist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8'); const script = readFileSync(new URL('../check.sh', import.meta.url), 'utf8');
  const part2 = readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8'); const part3 = readFileSync(new URL('../CLAUDE-PART-3.md', import.meta.url), 'utf8');
  const mName = "CLAUDE-PART-3.md's line moved in pass NX, word for word";
  const hName = "CLAUDE-PART-3.md's index heading as pass NW left it, before pass NX changed it, word for word";
  const rName = "CLAUDE-PART-2.md's line on running check.sh as pass NW left it, before pass NX changed it, word for word";
  const inside = (t, name) => { const a = t.indexOf(`<!-- ${name}: begin -->\n`); const b = t.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : t.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (t) => createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 8);
  const plant = (t, name, from, to) => { const a = t.indexOf(`<!-- ${name}: begin -->`); const b = t.indexOf(`<!-- ${name}: end -->`); const i = a < 0 ? -1 : t.indexOf(from, a); return i < 0 || i > b ? t : t.slice(0, i) + to + t.slice(i + from.length); };   // inside its own block, never an older one with the same words
  const HEAD = '## Lines moved in pass NL (each word for word in docs/CLAUDE-HISTORY.md, between the markers "lines moved in pass NL"';
  const RUN = '- Running check.sh (2026-09-28): ';
  const RESUME = " Since pass NX ./check.sh --from <the killed step, as 13e> runs them, started the same detached way with a log and a done file of its own: it keeps the killed run's finished steps from their record in /tmp and writes the run's step times; where it refuses (check.sh says when), they run alone by hand and write none.";
  const RULE = "on a fact about the tree that no rule sets (a count, a name, a path, a value), the tree is what the app does, so the record is reported as stale and corrected in place (RULES-AUDIT under Q85), and the code is never changed to match it; on a rule, the rule stands until Mikey says otherwise, and the disagreement is reported.";
  const SAID = "Changed in pass NX, under Mikey's standing word of pass NG on CLAUDE.md: part three's line of pass NM (Questions about a story, print and pictures, and the voice card's last word),";
  // The judge: every fault it finds in part two, part three, the history, the rules audit and check.sh, as words.
  const judge = (p2, p3, h, a, sh) => { const faults = [];
    const moved = inside(h, mName); const head = inside(h, hName); const run = inside(h, rName);
    if (dig(moved) !== '27c7ac39' || !moved.startsWith("- Questions about a story, print and pictures, and the voice card's last word (pass NM, ") || moved.split('\n').filter(Boolean).length !== 1) faults.push("the moved block is not pass NX's, the line of pass NM alone, word for word");
    if (dig(head) !== 'ef444b94' || head !== HEAD + ')\n') faults.push("the heading's block is not the index heading as pass NW left it");
    if ((p3.split('\n').find((l) => l.startsWith('## Lines moved in pass NL')) || '') !== HEAD + ', the last between "line moved in pass NX")') faults.push('the index heading does not name the pass NX block');
    if (dig(run) !== '752a56b8' || !run.startsWith(RUN) || !run.endsWith(' its record naming them. It writes no step times.\n')) faults.push('the Running check.sh block is not the line as pass NW left it');
    const runNow = asOGTimes(p2.split('\n').find((l) => l.startsWith(RUN)) || '');   // since pass OH its time is pass OG's words read back (asOGTimes)
    if (!runNow.endsWith(' its record naming them.' + RESUME) || runNow.slice(0, runNow.length - RESUME.length) + ' It writes no step times.\n' !== run) faults.push("part two's Running check.sh line is not pass NW's with check.sh --from in its last sentence's place");
    if (!/^from=''; if \[ "\$\{1:-\}" = --from \]/m.test(sh) || !/^times_file=\/tmp\//m.test(sh)) faults.push('check.sh takes no --from, or keeps its record outside /tmp');
    const last = p3.slice(Math.max(0, p3.indexOf('\n## Lines added since pass NL\n'))).split('\n').filter((l) => l.startsWith('- '));
    const line = p3.includes('\n## Lines added since pass NL\n') ? last[last.length - 1] || '' : '';
    if (!line.startsWith("- When a record and the tree disagree (pass NX, the week's research sweep: Xu and Wu, arxiv.org 2610.30571, ") || !line.endsWith('): ' + RULE)) faults.push("part three's last line is not the line on a record and the tree, a fact's to the tree and a rule's standing");
    const row = a.split('\n').find((l) => l.startsWith('| **Section 11 keeps one line for each answered question')) || '';
    if (!row.includes(SAID) || !row.includes('(Xu and Wu, arxiv.org 2610.30571)') || !row.includes("part two's line Running check.sh (2026-09-28), which said a run a restart killed writes no step times,") || !row.includes("the heading's and that line's pass NW words kept in docs/CLAUDE-HISTORY.md's pass NX blocks")) faults.push("section 9's row does not name pass NX's changes");
    return faults; };
  const live = judge(part2, part3, claudeHist, audit, script);
  const runNow = part2.split('\n').find((l) => l.startsWith(RUN)) || ''; const runOld = inside(claudeHist, rName).replace(/\n$/, '');
  const withoutLine = part3.split('\n').filter((l) => !l.startsWith('- When a record and the tree disagree (pass NX, ')).join('\n');
  const PLANTS = [
    ["the moved block is not pass NX's", part2, part3, plant(claudeHist, mName, 'what "can ask" about a thing', 'what "can ask" about a think'), audit, script],
    ["the heading's block is not", part2, part3, plant(claudeHist, hName, 'between the markers', 'between the marker'), audit, script],
    ['the index heading does not name', part2, part3.replace(HEAD + ', the last between "line moved in pass NX")', HEAD + ')'), claudeHist, audit, script],
    ['the Running check.sh block is not', part2.replace("past one call's limit", 'past one calls limit'), part3, plant(claudeHist, rName, "past one call's limit", 'past one calls limit'), audit, script],
    ["part two's Running check.sh line is not", part2.replace("by Claude's reading, on the same copy", "by Claude's reading, on the copy"), part3, claudeHist, audit, script],
    ["part two's Running check.sh line is not", part2.replace(runNow, runOld), part3, claudeHist, audit, script],
    ['check.sh takes no --from', part2, part3, claudeHist, audit, script.replace('= --from ]', '= --frm ]')],
    ['check.sh takes no --from', part2, part3, claudeHist, audit, script.replace(/^times_file=\/tmp\//m, 'times_file=./')],
    ["part three's last line is not", part2, part3.replace('; on a rule, the rule stands until Mikey says otherwise, and the disagreement is reported.', '.'), claudeHist, audit, script],
    ["part three's last line is not", part2, withoutLine, claudeHist, audit, script],
    ["section 9's row does not name", part2, part3, claudeHist, audit.replace(/ Changed in pass NX, under Mikey's standing word of pass NG on CLAUDE\.md: part three's line of pass NM [^|]*?before it stands\./, ''), script]];
  const plants = PLANTS.map(([want, ...files]) => { const f = judge(...files); return f.length === 1 && f[0].startsWith(want) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/CLAUDE-HISTORY.md keeps part three's line of pass NM word for word in pass NX's block (digest ${dig(inside(claudeHist, mName))}), named last in part three's index, whose heading names the block (its pass NW words kept, digest ${dig(inside(claudeHist, hName))}); part three's last line holds a record that disagrees with the tree on a fact to the tree and leaves a rule standing; part two's Running check.sh line says ./check.sh --from resumes a run a restart killed, check.sh taking --from, its pass NW words kept (digest ${dig(inside(claudeHist, rName))}); and RULES-AUDIT section 9's row names each change (pass NX; ${PLANTS.length} plants, each giving exactly its fault)`,
    live.length === 0 && plants.every((p) => p === ''), JSON.stringify({ live, plants: plants.filter(Boolean) })); }
// Pass NX's end (the lead, under Mikey's answer to Q85, "Q85 - B"): ten rows the pass's own work made untrue or short (EARMARKS A159,
// L35, A180, L28 and L36, the pass packet's --screen-rows, check.sh's --from and the reader's line count) corrected in place at the
// pass's end, their pass NW words in docs/RULES-AUDIT-HISTORY.md's second pass NX block, held by its digest, in RULES-AUDIT's order; each
// is found today by its first 60 characters, carries the second note once and differs from its old words, no other line carries that
// note, and section 9's row for Q85 names them. And Q124, asked and answered in the pass's opening dialog: its one line in section 11
// and its full text in the history's pass NX block for answered questions, held by its digest. One judge reads the live files and the
// plants: a letter edited in either block, a corrected row put back to its pass NW words, its note taken out, the note on a row the
// block does not hold, the Q85 row's naming taken out, and the Q124 line's answer changed.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const bName = "RULES-AUDIT rows as pass NW left them, before pass NX's end corrected them under Q85, word for word";
  const qName = "RULES-AUDIT section 11's answered questions in pass NX, word for word";
  const NOTE2 = "Corrected in place at pass NX's end, under Mikey's answer to Q85, its pass NW words in docs/RULES-AUDIT-HISTORY.md's second pass NX block.";
  const NAMED2 = "Corrected at pass NX's end, under Mikey's answer to Q85, each saying so, their pass NW words in docs/RULES-AUDIT-HISTORY.md's second pass NX block for Q85:";
  const Q124 = '- Q124. Answered in pass NX (Mikey: "About 45", his choice in the pass\'s opening dialog). Its rule lives in docs/EARMARKS.md, L30';
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const block = inside(h, bName); const rows = block.split('\n').filter(Boolean); const lines = a.split('\n');
    if (dig(block) !== 'd057e67e') faults.push('the second block is not pass NX\'s');
    if (rows.length !== 10) faults.push(`${rows.length} rows in the second block`);
    let last = -1;
    for (const r of rows) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`a row found ${at.length} times: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`not corrected: ${r.slice(0, 40)}`);
      if (now.split(NOTE2).length !== 2) faults.push(`its note not once: ${r.slice(0, 40)}`); }
    const noted = lines.filter((l) => l.includes(NOTE2)).length; if (noted !== rows.length) faults.push(`${noted} rows carry the note`);
    const q85 = lines.find((l) => l.startsWith('| **A row of this file that no longer says what the code does is corrected in place')) || '';
    if (!q85.includes(NAMED2)) faults.push('the Q85 row does not name them');
    const qb = inside(h, qName); if (dig(qb) !== 'c959f3ee') faults.push("the answered block is not pass NX's");
    if (!qb.startsWith('- Q124. Answered in pass NX (Mikey: "About 45", his choice in the pass\'s opening dialog): ')) faults.push('the answered block is not Q124\'s');
    if (!a.includes('\n' + Q124)) faults.push('section 11 has no Q124 line in the form');
    return faults; };
  const live = judge(audit, hist);
  const first = inside(hist, bName).split('\n')[0] || '';
  const back = audit.split('\n').map((l) => (l.startsWith(first.slice(0, 60)) ? first : l)).join('\n');
  const PLANTS = [
    ["the second block is not pass NX's", audit, hist.replace(first.slice(0, 80), first.slice(0, 79) + (first[79] === 'x' ? 'y' : 'x'))],
    ['not corrected', back, hist],
    ['its note not once', audit.replace(' ' + NOTE2, ''), hist],
    ['11 rows carry the note', audit.replace('\n- Q123. Answered in pass NT', ' ' + NOTE2 + '\n- Q123. Answered in pass NT'), hist],
    ['the Q85 row does not name them', audit.replace(NAMED2, 'Corrected at the end:'), hist],
    ["the answered block is not pass NX's", audit, hist.replace('his choice in the pass\'s opening dialog): built', 'his choice in the opening dialog): built')],
    ['section 11 has no Q124 line in the form', audit.replace(Q124, Q124.replace('"About 45"', '"About 35"')), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok('docs/RULES-AUDIT-HISTORY.md keeps the ten rows pass NX corrected at its end as pass NW left them (digest d057e67e), each corrected in place and saying so once, the Q85 row naming them, and Q124 answered in one line in section 11 with its full text in the history (digest c959f3ee) (pass NX; a letter edited in each block, a row put back, its note taken out, the note on another row, the naming taken out and the answer changed, planted, each caught)',
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live, plants: plants.filter(Boolean) })); }
// Pass NY's records (the lead, at the pass's end): Mikey's answers Q125 to Q130, Q131 (asked and answered in the pass) and Q132 and
// Q133 (raised in the pass and answered at 3:08 PM), each in one line in section 11 and in full, as it stood, in
// docs/RULES-AUDIT-HISTORY.md's pass NY block for answered questions; the seven rows changed at his word (section 2's Let's Color line at his note under Q129 and his answer to Q131, section 3's row on
// a story picture's style at Q128, Q132 and Q133, section 5's read-aloud row at Q130, section 8's UI row at Q129 (a), section 9's rows on the week's
// passes at Q126, on triage at Q127 and, since round two's ripple read, on the checks in layers at Q127), their pass NX words in the pass NY block
// for his word; and the eight rows corrected under Q85 (section 6's one-word row in the pass's records; sections 3, 5, 6 and 9's rows on each
// face named, the prompts for Nano Banana 2, a question's own words, which model a task runs on, each agent's share and a blind read's
// by-design marks at round two's final and ripple reads; section 8's on words kept whole at its screen read), their pass NX words in the pass NY block for Q85, the Q85 row naming them. Each block is held by its digest, in RULES-AUDIT's
// order; each row is found today by its first 60 characters, carries its note once and differs from its old words. One judge reads the
// live files and the plants: a letter edited in each block, a changed row put back, its note taken out, the Q85 row's naming taken out,
// an answered line's answer changed, and Q133's answer changed.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass NY, word for word";
  const wName = "RULES-AUDIT rows as pass NX left them, before pass NY changed them at Mikey's word, word for word";
  const kName = "RULES-AUDIT rows as pass NX left them, before pass NY corrected them under Q85, word for word";
  const WORD = "its pass NX words in docs/RULES-AUDIT-HISTORY.md's pass NY block.";
  const NOTE85 = "Corrected in place in pass NY, under Mikey's answer to Q85, its pass NX words in docs/RULES-AUDIT-HISTORY.md's pass NY block for Q85.";
  const NAMED = "Corrected in pass NY, under Mikey's answer to Q85, each saying so, their pass NX words in docs/RULES-AUDIT-HISTORY.md's pass NY block for Q85:";
  const ANSWERS = { 125: '"Q125- A"', 126: '"Q126- the first pass after a reset can be the longest pass then we can move to your 30"', 127: '"Q127- A"', 128: '"Q128- C (let\'s prioritize this because I will be working on images soon).";', 129: '"A - Yes", "B - Yes", "C - Yes I wrote those.', 130: '"Q130 - A"', 132: '"Q132 - A"', 133: '"Q133 - A"', 131: '"Yes, the color pages can keep the colors from the child\'s previous coloring time even after timer resets."' };
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const lines = a.split('\n');
    const rowsOf = (name) => inside(h, name).split('\n').filter(Boolean);
    if (dig(inside(h, qName)) !== '974f1a20') faults.push("the answered block is not pass NY's");
    if (dig(inside(h, wName)) !== '3f3aa4e2') faults.push("the block for his word is not pass NY's");
    if (dig(inside(h, kName)) !== 'ee9e52ed') faults.push("the block for Q85 is not pass NY's");
    for (const [name, want, note] of [[wName, 7, WORD], [kName, 8, NOTE85]]) {
      const rows = rowsOf(name); if (rows.length !== want) faults.push(`${rows.length} rows in a block`); let last = -1;
      for (const r of rows) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`a row found ${at.length} times: ${r.slice(0, 40)}`); continue; }
        const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
        if (now === r) faults.push(`not changed: ${r.slice(0, 40)}`);
        if (now.split(note).length !== 2) faults.push(`its note not once: ${r.slice(0, 40)}`); } }
    const q85 = lines.find((l) => l.startsWith('| **A row of this file that no longer says what the code does is corrected in place')) || '';
    if (!q85.includes(NAMED)) faults.push('the Q85 row does not name it');
    const qb = rowsOf(qName);
    for (const n of [125, 126, 127, 128, 129, 130, 131, 132, 133]) {
      if (!qb.some((l) => l.startsWith(`- Q${n}. Answered in pass NY (Mikey: ${ANSWERS[n]}`))) faults.push(`the history has no full Q${n}`);
      if (!lines.some((l) => l.startsWith(`- Q${n}. Answered in pass NY (Mikey: ${ANSWERS[n]}`) && / Its rule lives in /.test(l))) faults.push(`section 11 has no Q${n} line in the form`); }
    return faults; };
  const live = judge(audit, hist);
  const first = inside(hist, wName).split('\n')[0] || '';
  const back = audit.split('\n').map((l) => (l.startsWith(first.slice(0, 60)) ? first : l)).join('\n');
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const PLANTS = [
    ["the answered block is not pass NY's", audit, flip(hist, qName)],
    ["the block for his word is not pass NY's", audit, flip(hist, wName)],
    ["the block for Q85 is not pass NY's", audit, flip(hist, kName)],
    ['not changed', back, hist],
    ['its note not once', audit.replace(' ' + NOTE85, ''), hist],
    ['the Q85 row does not name it', audit.replace(NAMED, 'Corrected in pass NY:'), hist],
    ['section 11 has no Q126 line in the form', audit.replace('- Q126. Answered in pass NY (Mikey: "Q126- the first pass', '- Q126. Answered in pass NY (Mikey: "Q126- the second pass'), hist],
    ['section 11 has no Q133 line in the form', audit.replace('- Q133. Answered in pass NY (Mikey: "Q133 - A")', '- Q133. Answered in pass NY (Mikey: "Q133 - B")'), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok('docs/RULES-AUDIT-HISTORY.md keeps pass NY\'s three blocks: Q125 to Q133 answered, each in full as it stood (digest 974f1a20) and in one line in section 11; the seven rows changed at Mikey\'s word as pass NX left them (digest 3f3aa4e2); and the eight rows corrected under Q85 (digest ee9e52ed), each changed in place and saying so once, the Q85 row naming them (pass NY; a letter edited in each block, a row put back, its note taken out, the naming taken out, an answer changed and Q133 gone, each caught)',
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live, plants: plants.filter(Boolean) })); }
// Pass NZ's block in docs/RULES-AUDIT-HISTORY.md: the rows pass NZ corrected under Mikey's answer to Q85, as pass NY left them, word for
// word, held by their digest; each row today is found by its first 60 characters, carries pass NZ's note once and differs from its old
// words, and the Q85 row names them. Plants: a letter changed in the block, a row put back as it stood, its note taken out and the Q85
// row's naming taken out, each caught.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8');
  const raNow = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const kName = "RULES-AUDIT rows as pass NY left them, before pass NZ corrected them under Q85, word for word";
  const kAt = hist.indexOf(`<!-- ${kName}: begin -->\n`), kEnd = hist.indexOf(`\n<!-- ${kName}: end -->`);
  const kept = kAt >= 0 && kEnd > kAt ? hist.slice(kAt + `<!-- ${kName}: begin -->\n`.length, kEnd) : '';
  const DIGEST = 'bb7454c87484603b587322d5058dd858394e0c637ccc1c1a4e416f51bacd9009';
  const NOTE = "Corrected in place in pass NZ, under Mikey's answer to Q85, its pass NY words in docs/RULES-AUDIT-HISTORY.md's pass NZ block for Q85.";
  const NAMED = "Corrected in pass NZ, under Mikey's answer to Q85, each saying so, their pass NY words in docs/RULES-AUDIT-HISTORY.md's pass NZ block for Q85:";
  const judge = (blk, raText) => { const rows = raText.split('\n'); const faults = [];
    if (createHash('sha256').update(blk, 'utf8').digest('hex') !== DIGEST) faults.push('digest');
    for (const old of blk.split('\n')) { const now = rows.filter((r) => r.startsWith(old.slice(0, 60)));
      if (now.length !== 1) { faults.push(`found ${now.length}`); continue; }
      if (now[0].split(NOTE).length !== 2) faults.push('note');
      if (now[0] === old) faults.push('unchanged'); }
    if (!raText.includes(NAMED)) faults.push('named');
    return faults; };
  const first = kept.split('\n')[0] || ''; const firstNow = raNow.split('\n').find((r) => first && r.startsWith(first.slice(0, 60))) || '';
  const PLANTS = [['digest', kept.replace(/a/, 'e'), raNow], ['unchanged', kept, raNow.replace(firstNow, first)], ['note', kept, raNow.replace(firstNow, firstNow.replace(' ' + NOTE, ''))], ['named', kept, raNow.replace(NAMED, '')]];
  const live = judge(kept, raNow);
  const plants = PLANTS.map(([want, a, r]) => (judge(a, r).some((x) => x.startsWith(want)) ? '' : want));
  ok(`docs/RULES-AUDIT-HISTORY.md keeps pass NZ's block: the ${kept.split('\n').length} rows corrected under Q85, as pass NY left them (digest ${DIGEST.slice(0, 8)}), each found today by its first 60 characters with pass NZ's note once and its words changed, and the Q85 row naming them; planted, a letter changed in the block, a row put back, its note taken out and the naming taken out, each caught`,
    kept.length > 0 && live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live, plants: plants.filter(Boolean) })); }
// Pass OA's records (the lead, at the pass's end): Mikey's answers Q134 (build mode until build 1 is painted) and Q135 (storage before
// young testers start), each in one line in section 11 and in full, as it was asked in the chat after pass NZ, in
// docs/RULES-AUDIT-HISTORY.md's pass OA block for answered questions; and the file's opening paragraph and five rows of section 9 changed at his answer to Q134 (the
// checks in layers, a pass of six lessons in two waves, the planted-defect set, the long records' whole reads and the ripple read, and
// the ripple read's manifest), their pass NZ words in the pass OA block for his word. Each block is held by its digest; each row is
// found today by its first 60 characters, carries its note once and differs from its old words, in RULES-AUDIT's order. One judge reads
// the live files and the plants: a letter edited in each block, a changed row put back, its note taken out, Q134's answer changed, and
// Q135's line gone.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass OA, word for word";
  const wName = "RULES-AUDIT rows as pass NZ left them, before pass OA changed them at Mikey's word, word for word";
  const WORD = "its pass NZ words in docs/RULES-AUDIT-HISTORY.md's pass OA block.";
  const ANSWERS = { 134: '"Q134 - I\'m leaning toward "A" but I worry because all of our checks are there for a reason and they are good at catching mistakes each time.  I want to move faster but don\'t want tp sacrifice quality."', 135: '"Q135 - A"' };
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const lines = a.split('\n');
    if (dig(inside(h, qName)) !== '97c3f8b3') faults.push("the answered block is not pass OA's");
    if (dig(inside(h, wName)) !== '464e71e2') faults.push("the block for his word is not pass OA's");
    const rows = inside(h, wName).split('\n').filter(Boolean); if (rows.length !== 6) faults.push(`${rows.length} rows in the block`); let last = -1;
    for (const r of rows) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`a row found ${at.length} times: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`not changed: ${r.slice(0, 40)}`);
      if (now.split(WORD).length !== 2) faults.push(`its note not once: ${r.slice(0, 40)}`); }
    const qb = inside(h, qName).split('\n').filter(Boolean);
    for (const n of [134, 135]) {
      if (!qb.some((l) => l.startsWith(`- Q${n}. Answered in pass OA (Mikey: ${ANSWERS[n]}`))) faults.push(`the history has no full Q${n}`);
      if (!lines.some((l) => l.startsWith(`- Q${n}. Answered in pass OA (Mikey: ${ANSWERS[n]}`) && / Its rule lives in /.test(l))) faults.push(`section 11 has no Q${n} line in the form`); }
    return faults; };
  const live = judge(audit, hist);
  const first = inside(hist, wName).split('\n')[0] || '';
  const back = audit.split('\n').map((l) => (l.startsWith(first.slice(0, 60)) ? first : l)).join('\n');
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const PLANTS = [
    ["the answered block is not pass OA's", audit, flip(hist, qName)],
    ["the block for his word is not pass OA's", audit, flip(hist, wName)],
    ['not changed', back, hist],
    ['its note not once', audit.replace(' Changed in place in pass OA, at Mikey\'s word (his answer to Q134), ' + WORD, ''), hist],
    ['section 11 has no Q134 line in the form', audit.replace('- Q134. Answered in pass OA (Mikey: "Q134 - I\'m leaning toward "A"', '- Q134. Answered in pass OA (Mikey: "Q134 - I\'m leaning toward "B"'), hist],
    ['section 11 has no Q135 line in the form', audit.replace('- Q135. Answered in pass OA (Mikey: "Q135 - A")', '- Q135. Answered in pass OA (Mikey: "Q135 - B")'), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OA's two blocks: Q134 and Q135 answered, each in full as it was asked (digest 97c3f8b3) and in one line in section 11; and the file's opening paragraph and five rows of section 9 changed at Mikey's answer to Q134 as pass NZ left them (digest 464e71e2), each changed in place and saying so once (pass OA; a letter edited in each block, a row put back, its note taken out, an answer changed and Q135's line changed, each caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live, plants: plants.filter(Boolean) })); }
// Pass OB's records (the lead, at the pass's end): Mikey's answer Q136 (the Dock note on a Mac), in one line in section 11 and in
// full, as it was asked in pass OA, in docs/RULES-AUDIT-HISTORY.md's pass OB block for answered questions; section 8's row on the
// Home Screen note changed at his answer, its pass OA words in the pass OB block for his word; and six lines corrected under his
// answer to Q85 (section 2's line on what pre-K teaches, section 6's row on every pre-K answer derived again, section 7's row on all
// four Wonder voices, section 8's rows on speech parts kept whole and on a pre-reader's voice card, and section 11's line on Q135),
// their pass OA words in the pass OB block for Q85, which the Q85 row names. Each block is held by its digest; each row is found
// today by its first 60 characters, carries its note once and differs from its old words, in RULES-AUDIT's order. One judge reads
// the live files and the plants: a letter edited in each block, a changed row put back, a note taken out, Q136's answer changed,
// and the Q85 row's naming taken out.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass OB, word for word";
  const wName = "RULES-AUDIT rows as pass OA left them, before pass OB changed them at Mikey's word, word for word";
  const kName = "RULES-AUDIT rows as pass OA left them, before pass OB corrected them under Q85, word for word";
  const WORD = "Changed in place in pass OB, at Mikey's word (his answer to Q136, \"Q136 - A\"), its pass OA words in docs/RULES-AUDIT-HISTORY.md's pass OB block.";
  const NOTE = "Corrected in place in pass OB, under Mikey's answer to Q85, its pass OA words in docs/RULES-AUDIT-HISTORY.md's pass OB block for Q85.";
  const NAMED = "Corrected in pass OB, under Mikey's answer to Q85, each saying so, their pass OA words in docs/RULES-AUDIT-HISTORY.md's pass OB block for Q85:";
  const DIGESTS = { [qName]: '60090397', [wName]: '94c3355c', [kName]: '89a89ec8' };
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, wName, kName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    for (const [name, note] of [[wName, WORD], [kName, NOTE]]) { let last = -1;
      for (const r of inside(h, name).split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
        const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
        if (now === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
        if (now.split(note).length !== 2) faults.push(`note: ${r.slice(0, 40)}`); } }
    if (!a.includes(NAMED)) faults.push('named');
    if (!inside(h, qName).split('\n').some((l) => l.startsWith('- Q136. Answered in pass OB (Mikey: "Q136 - A")'))) faults.push('the history has no full Q136');
    if (!lines.some((l) => l.startsWith('- Q136. Answered in pass OB (Mikey: "Q136 - A")') && / Its rule lives in /.test(l))) faults.push('section 11 has no Q136 line in the form');
    return faults; };
  const live = judge(audit, hist);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (name) => audit.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const PLANTS = [
    ['digest: ' + qName.slice(0, 40), audit, flip(hist, qName)], ['digest: ' + wName.slice(0, 40), audit, flip(hist, wName)], ['digest: ' + kName.slice(0, 40), audit, flip(hist, kName)],
    ['unchanged', back(wName), hist], ['unchanged', back(kName), hist],
    ['note', audit.replace(' ' + WORD, ''), hist], ['note', audit.replace(' ' + NOTE, ''), hist],
    ['named', audit.replace(NAMED, ''), hist],
    ['section 11 has no Q136 line in the form', audit.replace('- Q136. Answered in pass OB (Mikey: "Q136 - A")', '- Q136. Answered in pass OB (Mikey: "Q136 - B")'), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OB's three blocks: Q136 answered, in full as it was asked (digest 60090397) and in one line in section 11; section 8's row on the Home Screen note changed at Mikey's answer to Q136 as pass OA left it (digest 94c3355c); and six lines corrected under Q85 as pass OA left them (digest 89a89ec8), which the Q85 row names, each changed in place, found by its first 60 characters and saying where its old words are; planted, a letter edited in each block, each changed row put back, each note taken out, the Q85 row's naming taken out and Q136's answer changed, each caught",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live, plants: plants.filter(Boolean) })); }
// Pass OC's records (the lead, at the pass's end): Mikey's answers Q137 and Q138 (how to spend the week's last points, and finishing
// the pass in its week), each in one line in section 11 and in full, as it was asked in pass OC, in docs/RULES-AUDIT-HISTORY.md's pass
// OC block for answered questions; and four lines corrected under his answer to Q85 (section 2's line on what pre-K teaches, section 6's
// row on every pre-K answer derived again, section 7's row on all four Wonder voices and section 8's row on the picture to match), their
// pass OB words in the pass OC block for Q85, which the Q85 row names. Each block is held by its digest; each row is found today by its
// first 60 characters, carries its note once and differs from its old words, in RULES-AUDIT's order. One judge reads the live files and
// the plants: a letter edited in each block, a changed row put back, a note taken out, an answer changed and the Q85 row's naming taken out.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass OC, word for word";
  const kName = "RULES-AUDIT rows as pass OB left them, before pass OC corrected them under Q85, word for word";
  const NOTE = "Corrected in place in pass OC, under Mikey's answer to Q85, its pass OB words in docs/RULES-AUDIT-HISTORY.md's pass OC block for Q85.";
  const NAMED = "Corrected in pass OC, under Mikey's answer to Q85, each saying so, their pass OB words in docs/RULES-AUDIT-HISTORY.md's pass OC block for Q85:";
  const DIGESTS = { [qName]: '08c315f5', [kName]: '1584fcf2' };
  const ANSWERS = ['- Q137. Answered in pass OC (Mikey: "A")', '- Q138. Answered in pass OC (Mikey: "C")'];
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, kName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    let last = -1;
    for (const r of inside(h, kName).split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
      if (now.split(NOTE).length !== 2) faults.push(`note: ${r.slice(0, 40)}`); }
    if (!a.includes(NAMED)) faults.push('named');
    for (const ans of ANSWERS) { if (!inside(h, qName).split('\n').some((l) => l.startsWith(ans))) faults.push(`the history has no full ${ans.slice(2, 6)}`);
      if (!lines.some((l) => l.startsWith(ans) && / Its rule lives in /.test(l))) faults.push(`section 11 has no ${ans.slice(2, 6)} line in the form`); }
    return faults; };
  const live = judge(audit, hist);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (name) => audit.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const PLANTS = [
    ['digest: ' + qName.slice(0, 40), audit, flip(hist, qName)], ['digest: ' + kName.slice(0, 40), audit, flip(hist, kName)],
    ['unchanged', back(kName), hist], ['note', audit.replace(' ' + NOTE, ''), hist], ['named', audit.replace(NAMED, ''), hist],
    ['section 11 has no Q138 line in the form', audit.replace('- Q138. Answered in pass OC (Mikey: "C")', '- Q138. Answered in pass OC (Mikey: "B")'), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OC's two blocks: Q137 and Q138 answered, each in full as it was asked (digest 08c315f5) and in one line in section 11; and four lines corrected under Q85 as pass OB left them (digest 1584fcf2), which the Q85 row names, each changed in place, found by its first 60 characters and carrying its note once (a letter in each block, a row put back, a note and the naming taken out, and an answer changed, each planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live, plants: plants.filter(Boolean) })); }
// Pass OD's corrections (records engineer RA, under Mikey's answer to Q85, "Q85 - B"): pass OD's full records read (build mode's,
// every fourth pass, Mikey's answer to Q134) found 63 lines of this file saying what the tree no longer does, each read against the
// tree before it changed, and at the pass's records (records engineer REC) two more, section 2's lines on a device with no voice and on
// what pre-K teaches, which the pass's own lessons made stale. Their pass OC words are kept in docs/RULES-AUDIT-HISTORY.md's pass OD block for Q85, held by its digest, in
// RULES-AUDIT's order; each is found today by its first 60 characters, carries the note once and differs from its old words, no other
// line carries the note, and section 9's row for Q85 names them. Section 5 gains the rows reading passes OA's, OB's and OC's lessons
// (WR-RA1 MUST FIX 1), and at the records pass OD's own, each held here by its title, once. And the file's tables keep their shape: every row has its header's three
// cells (a pipe in a cell's words escaped), no blank line splits a table, and a heading never follows a table's last row without a
// blank line (sections 6, 7 and 10 had none until this pass). One judge reads the live files and every plant: a letter edited in the
// block, a corrected row put back, its note taken out, the note on a line the block does not hold, the Q85 row's naming taken out, a
// new row taken out, a bare pipe in a row, a blank line in a table and a heading put back against a table.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const kName = "RULES-AUDIT rows as pass OC left them, before pass OD corrected them under Q85, word for word";
  const NOTE = "Corrected in place in pass OD, under Mikey's answer to Q85, its pass OC words in docs/RULES-AUDIT-HISTORY.md's pass OD block for Q85.";
  const NAMED = "Corrected in pass OD, under Mikey's answer to Q85, each saying so, their pass OC words in docs/RULES-AUDIT-HISTORY.md's pass OD block for Q85:";
  const DIGEST = '4d2bb36f'; const ROWS = 66;   // 65 at the records; 66 at the short final read (section 2's Wonder line)
  const READ_ROWS = ["| **Domain I's self-concept, trying again and attention, read (pass OA,", "| **Domain I's classroom, rules and friends, with IX.C, read (pass OB,", "| **Domain III's interest in books, read (pass OC,", "| **Domain III's information from a book and Domain IV's writing in response and shared writing, read (pass OD,"];
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const cells = (l) => l.split(/(?<!\\)\|/).length - 2;
  const judge = (a, h) => { const faults = []; const lines = a.split('\n'); const rows = inside(h, kName).split('\n').filter(Boolean);
    if (dig(inside(h, kName)) !== DIGEST) faults.push('digest');
    if (rows.length !== ROWS) faults.push(`${rows.length} rows in the block`);
    let last = -1;
    for (const r of rows) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r || now.replace(' ' + NOTE, '') === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
      if (now.split(NOTE).length !== 2) faults.push(`note: ${r.slice(0, 40)}`); }
    if (a.split(NOTE).length - 1 !== rows.length) faults.push(`notes ${a.split(NOTE).length - 1} for ${rows.length} rows`);
    if (!a.includes(NAMED)) faults.push('named');
    for (const t of READ_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`read row: ${t.slice(5, 45)}`);
    lines.forEach((l, i) => { if (l.startsWith('|') && cells(l) !== 3) faults.push(`shape: line ${i + 1} has ${cells(l)} cells`);
      if (l === '' && i > 0 && lines[i - 1].startsWith('|') && (lines[i + 1] || '').startsWith('|')) faults.push(`shape: a blank line inside a table at ${i + 1}`);
      if (l.startsWith('#') && i > 0 && lines[i - 1].startsWith('|')) faults.push(`shape: a heading right after a table at ${i + 1}`); });
    return faults; };
  const live = judge(audit, hist);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOld = inside(hist, kName).split('\n')[0] || ''; const firstNow = audit.split('\n').find((l) => firstOld && l.startsWith(firstOld.slice(0, 60))) || '\u0000';
  const aRow = audit.split('\n').find((l) => l.startsWith(READ_ROWS[2])) || '\u0000'; const midRow = audit.split('\n').find((l) => l.startsWith(READ_ROWS[0])) || '\u0000';
  const PLANTS = [
    ['digest', audit, flip(hist, kName)], ['unchanged', audit.replace(firstNow, firstOld), hist], ['note', audit.replace(firstNow, firstNow.replace(' ' + NOTE, '')), hist],
    ['notes', audit.replace(/(\n- Q14\. [^\n]*)/, `$1 ${NOTE}`), hist], ['named', audit.replace(NAMED, ''), hist], ['read row', audit.replace(aRow + '\n', ''), hist],
    ['shape: line', audit.replace(aRow, aRow.replace(' read (pass OC,', ' read | (pass OC,')), hist],
    ['shape: a blank line inside', audit.replace(midRow + '\n', midRow + '\n\n'), hist], ['shape: a heading right after', audit.replace('\n\n## 7. ', '\n## 7. '), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the ${ROWS} lines pass OD corrected under Q85 as pass OC left them (digest ${DIGEST}), each changed in place, found by its first 60 characters and carrying its note once, no other line carrying it, and the Q85 row naming them; section 5's four rows reading passes OA's, OB's, OC's and OD's lessons each there once; and every table row of RULES-AUDIT has three cells, no blank line splits a table and no heading follows a table's last row (pass OD's full records read; a letter in the block, a row put back, its note taken out, the note on another line, the naming taken out, a read row taken out, a bare pipe, a blank line in a table and a heading against a table, each planted, caught)`,
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OE's records (records engineer REC, at the pass's end): Mikey's answer Q139 ("B": the Fable readers at effort "xhigh", every other
// Fable agent at the model's default), in one line in section 11 and in full, as it was asked in pass OE, in docs/RULES-AUDIT-HISTORY.md's
// pass OE block for answered questions; section 9's rows on which model a task runs on (his answer to Q139) and on build mode (his message
// of December 7, 2026: the old scoreboard and the new side by side in every delivery) changed at his word, their pass OD words in the pass
// OE block for his word, each carrying its own note once; six lines corrected under his answer to Q85 (section 2's lines on the Wonder
// questions and on what pre-K teaches, section 6's rows on every pre-K answer derived again and on no one word telling a yes or no answer,
// section 7's row on all four Wonder voices, and section 9's row on a check that reads its banks from the lessons), their pass OD
// words in the pass OE block for Q85, which the Q85 row names; section 5's row reading the pass's lessons
// and section 9's row on what pass OE learned, each there once; and CLAUDE.md's line on running the rules test, changed under Mikey's
// standing word of pass NG on CLAUDE.md, its pass OD words in docs/CLAUDE-HISTORY.md's pass OE block (held by its digest), the line now
// naming the block runner's form, and section 9's row on CLAUDE.md lines naming it. Each block is held by its digest; each row is found
// today by its first 60 characters, carries its note once and differs from its old words, in RULES-AUDIT's order. One judge reads the live
// files and the plants: a letter edited in each block, a changed row put back, each note taken out, Q139's answer changed, the Q85 row's
// naming taken out, a new row taken out and CLAUDE.md's old line put back.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const chist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8'); const claude = readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass OE, word for word";
  const wName = "RULES-AUDIT rows as pass OD left them, before pass OE changed them at Mikey's word, word for word";
  const kName = "RULES-AUDIT rows as pass OD left them, before pass OE corrected them under Q85, word for word";
  const cName = "CLAUDE.md's line on the rules test as pass OD left it, before pass OE changed it, word for word";
  const WORDS = ["Changed in place in pass OE, at Mikey's word (his answer to Q139, \"B\"), its pass OD words in docs/RULES-AUDIT-HISTORY.md's pass OE block.",
    "Changed in place in pass OE, at Mikey's word (his message of December 7, 2026), its pass OD words in docs/RULES-AUDIT-HISTORY.md's pass OE block."];
  const NOTE = "Corrected in place in pass OE, under Mikey's answer to Q85, its pass OD words in docs/RULES-AUDIT-HISTORY.md's pass OE block for Q85.";
  const NAMED = "Corrected in pass OE, under Mikey's answer to Q85, each saying so, their pass OD words in docs/RULES-AUDIT-HISTORY.md's pass OE block for Q85:";
  const CLAUDE_NAMED = "Changed in pass OE, under Mikey's standing word of pass NG on CLAUDE.md: CLAUDE.md's line on running the rules test alone";
  const NEW_ROWS = ["| **Domain V's counting, quick looks, showing a number, and parts and wholes, read (pass OE,", "| **What pass OE learned (Claude's, from the build and the reads):**"];
  const DIGESTS = { [qName]: '21ce6e32', [wName]: '9c91df2d', [kName]: '7772b680', [cName]: 'c66f8414' };
  const ANSWER = '- Q139. Answered in pass OE (Mikey: "B")';
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h, ch, cl) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, wName, kName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    if (dig(inside(ch, cName)) !== DIGESTS[cName]) faults.push('digest: CLAUDE.md');
    for (const [name, notes] of [[wName, WORDS], [kName, [NOTE]]]) { let last = -1;
      for (const r of inside(h, name).split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
        const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
        if (now === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
        if (notes.filter((n) => now.split(n).length === 2).length !== 1 || notes.some((n) => now.split(n).length > 2)) faults.push(`note: ${r.slice(0, 40)}`); } }
    if (a.split(NOTE).length - 1 !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('notes on rows the block does not hold');
    if (!a.includes(NAMED)) faults.push('named');
    if (!a.includes(CLAUDE_NAMED)) faults.push('CLAUDE.md change not named');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    if (!inside(h, qName).split('\n').some((l) => l.startsWith(ANSWER))) faults.push('the history has no full Q139');
    if (!lines.some((l) => l.startsWith(ANSWER) && / Its rule lives in /.test(l))) faults.push('section 11 has no Q139 line in the form');
    const old = inside(ch, cName); const ruleLine = cl.split('\n').find((l) => l.startsWith('- `node --max-old-space-size=4096 tests/logic.test.mjs`')) || '';
    if (!old || cl.split('\n').includes(old) || !ruleLine.includes('{ await (async () => { ... })(); }')) faults.push('CLAUDE.md line');
    return faults; };
  const live = judge(audit, hist, chist, claude);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (name) => audit.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const readRow = audit.split('\n').find((l) => l.startsWith(NEW_ROWS[0])) || '\u0000';
  const claudeNow = claude.split('\n').find((l) => l.startsWith('- `node --max-old-space-size=4096 tests/logic.test.mjs`')) || '\u0000';
  const PLANTS = [
    ['digest: ' + qName.slice(0, 40), audit, flip(hist, qName), chist, claude], ['digest: ' + wName.slice(0, 40), audit, flip(hist, wName), chist, claude],
    ['digest: ' + kName.slice(0, 40), audit, flip(hist, kName), chist, claude], ['digest: CLAUDE.md', audit, hist, flip(chist, cName), claude],
    ['unchanged', back(wName), hist, chist, claude], ['unchanged', back(kName), hist, chist, claude],
    ['note', audit.replace(' ' + WORDS[0], ''), hist, chist, claude], ['note', audit.replace(' ' + WORDS[1], ''), hist, chist, claude], ['note', audit.replace(' ' + NOTE, ''), hist, chist, claude],
    ['named', audit.replace(NAMED, ''), hist, chist, claude], ['CLAUDE.md change not named', audit.replace(CLAUDE_NAMED, ''), hist, chist, claude],
    ['new row', audit.replace(readRow + '\n', ''), hist, chist, claude],
    ['section 11 has no Q139 line in the form', audit.replace(ANSWER, '- Q139. Answered in pass OE (Mikey: "C")'), hist, chist, claude],
    ['CLAUDE.md line', audit, hist, chist, claude.replace(claudeNow, inside(chist, cName))],
  ];
  const plants = PLANTS.map(([want, a, h, ch, cl]) => { const f = judge(a, h, ch, cl); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OE's three blocks: Q139 answered, in full as it was asked (digest 21ce6e32) and in one line in section 11; section 9's rows on which model a task runs on and on build mode as pass OD left them, changed at Mikey's word (digest 9c91df2d), each carrying its own note once; and six lines corrected under Q85 as pass OD left them (digest 7772b680), which the Q85 row names, each changed in place, found by its first 60 characters and carrying its note once; section 5's row reading pass OE's lessons and the row on what pass OE learned there once; and CLAUDE.md's line on the rules test as pass OD left it in docs/CLAUDE-HISTORY.md (digest c66f8414), the line now naming the block runner's form and section 9's row naming the change (a letter in each block, a row put back, each note, the namings and a new row taken out, Q139's answer changed and the old line put back, each planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OF's records (the lead, at the pass's end): Mikey's answer to Q140 ("Let's do enough to test both the 4 minute rule and the hour long
// cache setting even if that means breaking it into two small passes."), in one line in section 11 and in full, as it was asked, in
// docs/RULES-AUDIT-HISTORY.md's pass OF block for answered questions; six lines corrected under his answer to Q85 (section 2's lines on the
// Wonder questions and on what pre-K teaches, section 6's rows on every pre-K answer derived again and on no one word telling a yes or no
// answer, section 7's row on all four Wonder voices and section 9's row on a check that reads its banks from the lessons), their pass OE
// words in the pass OF block for Q85, which the Q85 row names; and three new rows, section 5's reading the pass's lessons and section 9's
// on an agent's cache kept warm (Q140) and on what pass OF learned, each there once. Each block is held by its digest; each row is found
// today by its first 60 characters, carries its note once and differs from its old words, in RULES-AUDIT's order. One judge reads the
// live files and the plants: a letter edited in each block, a corrected row put back, its note taken out, the Q85 row's naming taken out,
// each new row taken out and Q140's answer changed.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass OF, word for word";
  const kName = "RULES-AUDIT rows as pass OE left them, before pass OF corrected them under Q85, word for word";
  const NOTE = "Corrected in place in pass OF, under Mikey's answer to Q85, its pass OE words in docs/RULES-AUDIT-HISTORY.md's pass OF block for Q85.";
  const NAMED = "Corrected in pass OF, under Mikey's answer to Q85, each saying so, their pass OE words in docs/RULES-AUDIT-HISTORY.md's pass OF block for Q85:";
  const NEW_ROWS = ["| **Domain V's making shapes, read (pass OF,", "| **An agent's cache kept warm, tried (Mikey's answer to Q140, pass OF:", "| **What pass OF learned (Claude's, from the build and the reads):**"];
  const DIGESTS = { [qName]: '13e3d860', [kName]: '9f10ad30' };
  const ANSWER = '- Q140. Answered in pass OF (Mikey: "Let\'s do enough to test both the 4 minute rule and the hour long cache setting';
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, kName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    let last = -1;
    for (const r of inside(h, kName).split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
      if (now.split(NOTE).length !== 2) faults.push(`note: ${r.slice(0, 40)}`); }
    if (a.split(NOTE).length - 1 !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('notes on rows the block does not hold');
    if (!a.includes(NAMED)) faults.push('named');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    if (!inside(h, qName).split('\n').some((l) => l.startsWith(ANSWER))) faults.push('the history has no full Q140');
    if (!lines.some((l) => l.startsWith(ANSWER) && / Its rule lives in /.test(l))) faults.push('section 11 has no Q140 line in the form');
    return faults; };
  const live = judge(audit, hist);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (name) => audit.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const PLANTS = [
    ['digest: ' + qName.slice(0, 40), audit, flip(hist, qName)], ['digest: ' + kName.slice(0, 40), audit, flip(hist, kName)],
    ['unchanged', back(kName), hist], ['note', audit.replace(' ' + NOTE, ''), hist], ['named', audit.replace(NAMED, ''), hist],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(5, 45), audit.replace(rowOf(t) + '\n', ''), hist]),
    ['section 11 has no Q140 line in the form', audit.replace(ANSWER, '- Q140. Answered in pass OF (Mikey: "B'), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OF's two blocks: Q140 and Q141 answered, in full as each was asked (digest 13e3d860) and in one line in section 11; and the six lines pass OF corrected under Mikey's answer to Q85 as pass OE left them (digest 9f10ad30), each changed in place, found by its first 60 characters and carrying its note once, the Q85 row naming them; and the pass's three new rows, each once (a letter edited in each block, a row put back, its note, the naming and each new row taken out and Q140's answer changed, planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OG's records (the lead): Mikey's answers to Q142 (on its card, "A", the pictures alone) and Q145 (on its card, "Gemini too,
// trial first"), and later Q146 and Q143 (on its card, "Pull request on GitHub"), each in one line in section 11 and in full in
// docs/RULES-AUDIT-HISTORY.md's pass OG block for answered questions;
// two section 5 rows (the prompts and the coloring trial), Q141's line, after the pass's Fable read section 2's line on Let's
// Color, section 5's row on the art ledger in two builds, section 8's row on licensing and section 10's step on the
// illustrations, and after its short final read Q140's line, changed at his word (his answers to Q141, Q142 and Q145),
// their pass OF words in the pass OG block for rows, each changed in place, found by its first 60 characters and carrying its note
// once; and section 9's new row on what pass OG learned, there once. Each block is held by its digest. One judge reads the live files
// and the plants: a letter edited in each block, a changed row put back, its note taken out, the new row taken out and Q142's and
// Q145's answers changed (Q142's since the pass's Fable read, which found its line unread).
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass OG, word for word";
  const kName = "RULES-AUDIT rows as pass OF left them, before pass OG changed them at Mikey's word, word for word";
  const NOTE = "Changed in pass OG at Mikey's word (his answers to Q141, Q142 and Q145), its pass OF words in docs/RULES-AUDIT-HISTORY.md's pass OG block.";
  const NEW_ROWS = ["| **What pass OG learned (Claude's, from the move to Nano Banana 3 and the first thread):**"];
  const DIGESTS = { [qName]: '2ab2c0f7', [kName]: '16afde7d' };
  const ANSWER = '- Q145. Answered in pass OG (Mikey: "Gemini too, trial first", on its card)';
  const ANSWER_142 = '- Q142. Answered in pass OG (Mikey: "A", on its card, pictures only)';
  const ANSWER_143 = '- Q143. Answered in pass OG (Mikey: "Pull request on GitHub", on its card)';
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, kName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    let last = -1;
    for (const r of inside(h, kName).split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
      if (now.split(NOTE).length !== 2) faults.push(`note: ${r.slice(0, 40)}`); }
    if (a.split(NOTE).length - 1 !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('notes on rows the block does not hold');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    if (!inside(h, qName).split('\n').some((l) => l.startsWith(ANSWER))) faults.push('the history has no full Q145');
    if (!lines.some((l) => l.startsWith(ANSWER) && / Its rule lives in /.test(l))) faults.push('section 11 has no Q145 line in the form');
    if (!inside(h, qName).split('\n').some((l) => l.startsWith(ANSWER_142))) faults.push('the history has no full Q142');
    if (!lines.some((l) => l.startsWith(ANSWER_142) && / Its rule lives in /.test(l))) faults.push('section 11 has no Q142 line in the form');
    if (!inside(h, qName).split('\n').some((l) => l.startsWith(ANSWER_143))) faults.push('the history has no full Q143');
    if (!lines.some((l) => l.startsWith(ANSWER_143) && / Its rule lives in /.test(l))) faults.push('section 11 has no Q143 line in the form');
    return faults; };
  const live = judge(audit, hist);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (name) => audit.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const PLANTS = [
    ['digest: ' + qName.slice(0, 40), audit, flip(hist, qName)], ['digest: ' + kName.slice(0, 40), audit, flip(hist, kName)],
    ['unchanged', back(kName), hist], ['note', audit.replace(' ' + NOTE, ''), hist],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(5, 45), audit.replace(rowOf(t) + '\n', ''), hist]),
    ['section 11 has no Q145 line in the form', audit.replace(ANSWER, '- Q145. Answered in pass OG (Mikey: "Keep Leonardo for them"'), hist],
    ['section 11 has no Q142 line in the form', audit.replace(ANSWER_142, '- Q142. Answered in pass OG (Mikey: "B", on its card, pictures only)'), hist],
    ['section 11 has no Q143 line in the form', audit.replace(ANSWER_143, '- Q143. Open since pass OG (Mikey: "Pull request on GitHub", on its card)'), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OG's two blocks: Q142, Q143, Q145 and Q146 answered, in full (digest 2ab2c0f7) and in one line in section 11; and the rows and Q141's line pass OG changed at Mikey's word (eight in all) as pass OF left them (digest 16afde7d), each changed in place, found by its first 60 characters and carrying its note once; and section 9's row on what pass OG learned, once (a letter edited in each block, a row put back, its note and the new row taken out and Q142's, Q143's and Q145's answers changed, planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OH's records (the records engineer, at the pass's end): Mikey's answers to Q147 to Q154 (given on December 10, 2026, between
// passes OG and OH: "147: A", "148: B but what is Bluebonnet?", "149: A", "150: A", "151: A", "152: B", "Q153- B" with his note at
// 7:10 AM, and "Q154- A"), each in one line in section 11 and in full, as it was asked, in docs/RULES-AUDIT-HISTORY.md's pass OH block
// for answered questions; nine lines corrected under his answer to Q85 (section 2's lines on the Wonder questions and on what pre-K
// teaches, section 6's rows on every pre-K answer derived again and on no one word telling a yes or no answer, section 7's row on all
// four Wonder voices, section 8's rows on the fold check's, the tile edges' and the paper edges' floors, and section 9's row on a check
// that reads its banks from the lessons), their pass OG words in the pass OH block for Q85, which the Q85 row names, and 48 lines more
// corrected at pass OH's full records read, added to the same block in file order (section 5's row on a plan listed whole, Mikey's
// "we can mark as not ready until we fulfill the standards", and section 8's row on a quick look's cover, new with them); section 5's row
// reading the pass's lessons and section 9's row on what pass OH learned, each there once; and the ten CLAUDE lines docs/NEW-CHAT.md
// listed as stale on December 10 (a pull request, app.js and dist/index.html, about four hours, the 2026 TEKS), changed under Mikey's
// standing word of pass NG on CLAUDE.md, their pass OG words in docs/CLAUDE-HISTORY.md's two pass OH blocks, each held by its digest,
// each old line in no CLAUDE file today and each changed line found once by the words it opens with, the three time lines today's with
// pass OG's time put back (asOGTimes, which the older checks read), and section 9's row on CLAUDE.md lines naming the change. One judge
// reads the live files and the plants: a letter edited in each block, a corrected row put back, its note taken out, the Q85 row's naming
// and the CLAUDE naming taken out, each new row taken out, Q153's answer changed and an old CLAUDE line put back.
// Since pass OM's full records read, the pass OH block's Wonder questions row is put back to pass OG's 455 and 185 (git, baa1ef9), where it had been copied from the live file after the counts moved; its digest b51a42db.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const chist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8');
  const claude = { manual: readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8'), part2: readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8') };
  const qName = "RULES-AUDIT section 11's answered questions in pass OH, word for word";
  const kName = "RULES-AUDIT rows as pass OG left them, before pass OH corrected them under Q85, word for word";
  const NOTE = "Corrected in place in pass OH, under Mikey's answer to Q85, its pass OG words in docs/RULES-AUDIT-HISTORY.md's pass OH block for Q85.";
  const NAMED = "Corrected in pass OH, under Mikey's answer to Q85, each saying so, their pass OG words in docs/RULES-AUDIT-HISTORY.md's pass OH block for Q85:";
  const CLAUDE_NAMED = "Changed in pass OH, under Mikey's standing word of pass NG on CLAUDE.md: the stale lines docs/NEW-CHAT.md listed on December 10, 2026,";
  const NEW_ROWS = ["| **Domain V's position words, read (pass OH,", "| **What pass OH learned (Claude's, from the build and the reads):**", "| **A plan listed whole is marked not ready until every code has a lesson", "| **A quick look's cover, as a child meets it (pass OE,"];
  const DIGESTS = { [qName]: 'c3cdcda3', [kName]: 'b51a42db', manual: 'e2d30fc1', part2: '80b0680f' };
  const ANSWERS = ['- Q147. Answered in pass OH (Mikey: "147: A")', '- Q148. Answered in pass OH (Mikey: "148: B but what is Bluebonnet?")', '- Q149. Answered in pass OH (Mikey: "149: A")',
    '- Q150. Answered in pass OH (Mikey: "150: A")', '- Q151. Answered in pass OH (Mikey: "151: A")', '- Q152. Answered in pass OH (Mikey: "152: B")',
    '- Q153. Answered in pass OH (Mikey: "Q153- B", and at 7:10 AM "153 - split by depth', '- Q154. Answered in pass OH (Mikey: "Q154- A")'];
  const OPENS = { manual: ['Then `src/logic.mjs`, then `src/ui.jsx`, then the tests.', '- `./check.sh` — runs everything', '- `index.html` — the standalone product', '- In the browser test, `window.__eduTest.openModule(id)`', '- Mikey merges and pulls each pull request (Q143)', '- check.sh takes about four hours ('],
    part2: ['- Commit message (2026-09-24, Mikey): ', '- Running check.sh (2026-09-28): ', '- Delivering (2026-10-03, Mikey): ', '- Accuracy first, then new material (Mikey, 2026-10-04, pass JZ): '] };
  const TIMED = { manual: [0, 1, 5], part2: [1] };   // the lines whose only change is check.sh's time
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h, ch, cl) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, kName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    for (const which of ['manual', 'part2']) if (dig(ohBlock(ch, which)) !== DIGESTS[which]) faults.push(`digest: CLAUDE ${which}`);
    let last = -1;
    for (const r of inside(h, kName).split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
      if (now.split(NOTE).length !== 2) faults.push(`note: ${r.slice(0, 40)}`); }
    if (a.split(NOTE).length - 1 !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('notes on rows the block does not hold');
    if (!a.includes(NAMED)) faults.push('named');
    if (!a.includes(CLAUDE_NAMED)) faults.push('CLAUDE change not named');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    for (const ans of ANSWERS) { if (!inside(h, qName).split('\n').some((l) => l.startsWith(ans))) faults.push(`the history has no full ${ans.slice(2, 6)}`);
      if (!lines.some((l) => l.startsWith(ans) && / Its rule lives in /.test(l))) faults.push(`section 11 has no ${ans.slice(2, 6)} line in the form`); }
    for (const which of ['manual', 'part2']) { const old = ohBlock(ch, which).split('\n'); const now = cl[which].split('\n');
      if (old.length !== OPENS[which].length) { faults.push(`CLAUDE ${which}: the block holds ${old.length} lines`); continue; }
      OPENS[which].forEach((open, k) => { const at = now.filter((l) => l.startsWith(open));
        if (now.includes(old[k]) || at.length !== 1) faults.push(`CLAUDE ${which} line: ${open.slice(0, 30)}`);
        else if (TIMED[which].includes(k) && asOGTimes(asOKRuns(at[0])) !== old[k]) faults.push(`CLAUDE ${which} time: ${open.slice(0, 30)}`); }); }
    return faults; };
  const live = judge(audit, hist, chist, claude);
  const flip = (t, name, get = inside) => { const b = get(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (name) => audit.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const oldZip = ohBlock(chist, 'manual').split('\n')[4] || '\u0000'; const nowZip = claude.manual.split('\n').find((l) => l.startsWith(OPENS.manual[4])) || '\u0000';
  const PLANTS = [
    ['digest: ' + qName.slice(0, 40), audit, flip(hist, qName), chist, claude], ['digest: ' + kName.slice(0, 40), audit, flip(hist, kName), chist, claude],
    ['digest: CLAUDE manual', audit, hist, flip(chist, 'manual', ohBlock), claude], ['digest: CLAUDE part2', audit, hist, flip(chist, 'part2', ohBlock), claude],
    ['unchanged', back(kName), hist, chist, claude], ['note', audit.replace(' ' + NOTE, ''), hist, chist, claude], ['named', audit.replace(NAMED, ''), hist, chist, claude],
    ['CLAUDE change not named', audit.replace(CLAUDE_NAMED, ''), hist, chist, claude],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(5, 45), audit.replace(rowOf(t) + '\n', ''), hist, chist, claude]),
    ['section 11 has no Q153 line in the form', audit.replace(ANSWERS[6], '- Q153. Answered in pass OH (Mikey: "Q153- A", and at 7:10 AM "153 - split by depth'), hist, chist, claude],
    ['CLAUDE manual line', audit, hist, chist, { ...claude, manual: claude.manual.replace(nowZip, oldZip) }],
    ['CLAUDE part2 time', audit, hist, chist, { ...claude, part2: claude.part2.replace("(245 minutes in pass OF's run and 254 in pass OG's;", "(245 minutes in pass OF's run;") }],
  ];
  const plants = PLANTS.map(([want, a, h, ch, cl]) => { const f = judge(a, h, ch, cl); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OH's two blocks: Q147 to Q154 answered, in full as each was asked (digest c3cdcda3) and in one line in section 11; and the 57 lines pass OH corrected under Mikey's answer to Q85 as pass OG left them (nine at its records, 48 more at its full records read; digest b51a42db), each changed in place, found by its first 60 characters and carrying its note once, the Q85 row naming them; section 5's rows reading pass OH's lessons and on a plan listed whole, section 8's row on a quick look's cover and the row on what pass OH learned, each once; and docs/CLAUDE-HISTORY.md keeps the ten CLAUDE lines pass OH changed as pass OG left them (digests e2d30fc1 and 80b0680f), none in a CLAUDE file today, each changed line there once, the time lines differing only in check.sh's time, and section 9's row naming the change (a letter edited in each block, a row put back, its note, both namings and each new row taken out, Q153's answer changed, an old CLAUDE line put back and a time line's words changed, planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OI's records (the records engineer, at the pass's end): Mikey's answer to Q155 ("Q155 - A", December 14, 2026 at 21:49 UTC, as
// pass OI began), in one line in section 11 and in full, as it was asked, in docs/RULES-AUDIT-HISTORY.md's pass OI block for answered
// questions; section 3's row on who meets whom changed at that answer (a module story brings in at most two of the core cast, a long
// story no cap), its pass OH words in the pass OI block for Q155, carrying its note once and the rule's words; eleven lines corrected
// under his answer to Q85 (section 2's lines on the Wonder questions and on what pre-K teaches, section 6's rows on every pre-K answer
// derived again and on no one word telling a yes or no answer, section 7's row on all four Wonder voices, section 8's rows on the fold
// check, the reading light, the picture to match, the tile edges and the paper edges, and section 9's row on a check that reads its
// banks from the lessons), their pass OH words in the pass OI block for Q85, which the Q85 row names, each found once by its first 60
// characters, in file order, changed and carrying its note once; and section 5's row reading the pass's lessons and section 9's row on
// what pass OI learned, each there once. One judge reads the live files and the plants: a letter edited in each block, a corrected row
// put back, its note taken out, the Q85 row's naming taken out, section 3's row put back and its rule's words taken out, each new row
// taken out, and Q155's answer changed.
// Since pass OM's full records read, the pass OI block's Wonder questions row is put back to pass OH's 458 and 188 (git, ca8f8ba), where it had been copied from the live file after the counts moved; its digest 0128d829.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const qName = "RULES-AUDIT section 11's answered questions in pass OI, word for word";
  const mName = "RULES-AUDIT rows as pass OH left them, before pass OI changed them at Mikey's word, word for word";
  const kName = "RULES-AUDIT rows as pass OH left them, before pass OI corrected them under Q85, word for word";
  const NOTE = "Corrected in place in pass OI, under Mikey's answer to Q85, its pass OH words in docs/RULES-AUDIT-HISTORY.md's pass OI block for Q85.";
  const MNOTE = "Changed in place in pass OI, at Mikey's answer to Q155, its pass OH words in docs/RULES-AUDIT-HISTORY.md's pass OI block for Q155.";
  const RULE = 'a module story brings in at most two of the core cast, and a long story has no cap';
  const NAMED = "Corrected in pass OI, under Mikey's answer to Q85, each saying so, their pass OH words in docs/RULES-AUDIT-HISTORY.md's pass OI block for Q85:";
  const NEW_ROWS = ["| **Domain V's copying patterns, read (pass OI,", "| **What pass OI learned (Claude's, from the build, the reads and two restarts):**"];
  const DIGESTS = { [qName]: '201e2ae6', [mName]: 'b8655aef', [kName]: '0128d829' };
  const ANSWER = '- Q155. Answered in pass OI (Mikey: "Q155 - A"';
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, mName, kName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    let last = -1;
    for (const r of inside(h, kName).split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`unchanged: ${r.slice(0, 40)}`);
      if (now.split(NOTE).length !== 2) faults.push(`note: ${r.slice(0, 40)}`); }
    if (a.split(NOTE).length - 1 !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('notes on rows the block does not hold');
    if (!a.includes(NAMED)) faults.push('named');
    for (const r of inside(h, mName).split('\n').filter(Boolean)) { const at = lines.filter((l) => l.startsWith(r.slice(0, 60)));
      if (at.length !== 1) { faults.push(`Q155 row found ${at.length}`); continue; }
      if (at[0] === r) faults.push('Q155 row unchanged');
      if (at[0].split(MNOTE).length !== 2) faults.push('Q155 row note');
      if (!at[0].includes(RULE)) faults.push('Q155 row rule'); }
    if (a.split(MNOTE).length - 1 !== inside(h, mName).split('\n').filter(Boolean).length) faults.push('Q155 notes on rows the block does not hold');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    if (!inside(h, qName).split('\n').some((l) => l.startsWith(ANSWER))) faults.push('the history has no full Q155');
    if (!lines.some((l) => l.startsWith(ANSWER) && / Its rule lives in /.test(l))) faults.push('section 11 has no Q155 line in the form');
    return faults; };
  const live = judge(audit, hist);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (name) => audit.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const PLANTS = [
    ['digest: ' + qName.slice(0, 40), audit, flip(hist, qName)], ['digest: ' + mName.slice(0, 40), audit, flip(hist, mName)], ['digest: ' + kName.slice(0, 40), audit, flip(hist, kName)],
    ['unchanged', back(kName), hist], ['note', audit.replace(' ' + NOTE, ''), hist], ['named', audit.replace(NAMED, ''), hist],
    ['Q155 row unchanged', back(mName), hist], ['Q155 row rule', audit.replace(RULE, 'a module story brings in as many of the core cast as it needs'), hist],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(5, 45), audit.replace(rowOf(t) + '\n', ''), hist]),
    ['section 11 has no Q155 line in the form', audit.replace(ANSWER, '- Q155. Answered in pass OI (Mikey: "Q155 - B"'), hist],
  ];
  const plants = PLANTS.map(([want, a, h]) => { const f = judge(a, h); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OI's three blocks: Q155 answered, in full as it was asked (digest 201e2ae6) and in one line in section 11; section 3's row on who meets whom changed at Mikey's answer to Q155 as pass OH left it (digest b8655aef), the row carrying its note once and the rule's words; and the 11 lines pass OI corrected under Mikey's answer to Q85 as pass OH left them (digest 0128d829), each changed in place, found by its first 60 characters and carrying its note once, the Q85 row naming them; section 5's row reading pass OI's lessons and the row on what pass OI learned, each once (a letter edited in each block, a row put back, its note, the naming, the rule's words and each new row taken out, and Q155's answer changed, planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OJ's records (the records engineer, at the pass's end): Mikey's answer to Q156 ("Yes to the Fable read", December 15, 2026 at
// 13:40 UTC, as pass OJ began, to the flow review's fifth recommendation, offered with no number in pass OI's delivery message), in one
// line in section 11 and in full, as it was asked, in docs/RULES-AUDIT-HISTORY.md's pass OJ block for answered questions; the rows and
// lines changed at his word, Q156 or his choice of December 14, 2026 (option A, "15 lessons after each reset, two waves"), their pass OI
// words in the pass OJ block for his word, each found once by its first 60 characters, changed and carrying the note of each word it
// was changed at, and no other row carrying one; the lines corrected under his answer to Q85 (section 2's lines on the Wonder questions
// and on what pre-K teaches, section 6's rows on every pre-K answer derived again and on no one word telling a yes or no answer, section
// 7's row on all four Wonder voices, section 8's row on every drawing on an answer tile, and section 9's rows on what pass MN's checks
// learned, on a check that reads its banks from the lessons and on what pass OF learned), their pass OI words in the pass OJ block for
// Q85, which the Q85 row names, each found once in file order, changed and carrying its note once; INDEPENDENT-CHECKS' How items 2 and 11,
// their pass OI words in the pass OJ block for INDEPENDENT-CHECKS, each carrying its notes; part two's line Rules audit, its pass OI words
// in docs/CLAUDE-HISTORY.md's pass OJ block, the old line in no CLAUDE file and the new one saying both words, CLAUDE.md's added line on
// the Fable reader, and section 9's row on CLAUDE.md lines naming the change; section 5's row reading the pass's lessons, section 9's
// row on the December 14 choice and, since pass OJ's final read (its M4), section 9's row on what pass OJ learned, each there once. One judge reads the live files and the plants: a letter edited in each block, a row of
// each block put back, a note taken out, the Q85 row's naming and the CLAUDE naming taken out, each new row taken out, Q156's answer
// changed, the old Rules audit line put back and CLAUDE.md's new line taken out.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const icNow = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8'); const chist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8');
  const claude = { manual: readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8'), part2: readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8') };
  const qName = "RULES-AUDIT section 11's answered questions in pass OJ, word for word";
  const mName = "RULES-AUDIT rows as pass OI left them, before pass OJ changed them at Mikey's word, word for word";
  const kName = "RULES-AUDIT rows as pass OI left them, before pass OJ corrected them under Q85, word for word";
  const iName = "INDEPENDENT-CHECKS lines as pass OI left them, before pass OJ changed them, word for word";
  const cName = "CLAUDE-PART-2.md's line Rules audit as pass OI left it, before pass OJ changed it, word for word";
  const NOTE = "Corrected in place in pass OJ, under Mikey's answer to Q85, its pass OI words in docs/RULES-AUDIT-HISTORY.md's pass OJ block for Q85.";
  const WORD = ["Changed in place in pass OJ, at Mikey's answer to Q156, its pass OI words in docs/RULES-AUDIT-HISTORY.md's pass OJ block for his word.",
    "Changed in place in pass OJ, at Mikey's choice of December 14, 2026, its pass OI words in docs/RULES-AUDIT-HISTORY.md's pass OJ block for his word."];
  const INOTES = ["Corrected in place in pass OJ, under Mikey's answer to Q85, its pass OI words in docs/RULES-AUDIT-HISTORY.md's pass OJ block for INDEPENDENT-CHECKS.",
    "Changed in place in pass OJ, at Mikey's answer to Q156, its pass OI words in docs/RULES-AUDIT-HISTORY.md's pass OJ block for INDEPENDENT-CHECKS.",
    "Changed in place in pass OJ, at Mikey's choice of December 14, 2026, its pass OI words in docs/RULES-AUDIT-HISTORY.md's pass OJ block for INDEPENDENT-CHECKS."];
  const NAMED = "Corrected in pass OJ, under Mikey's answer to Q85, each saying so, their pass OI words in docs/RULES-AUDIT-HISTORY.md's pass OJ block for Q85:";
  const CLAUDE_NAMED = "Changed in pass OJ, under Mikey's standing word of pass NG on CLAUDE.md, at his answer to Q156";
  const NEW_ROWS = ["| **Domain V's capacity, read (pass OJ,", "| **Fifteen lessons after each reset, in two waves (Mikey's choice of December 14, 2026,",
    "| **What pass OJ learned (Claude's, from the build, the reads and the report-file trial):**"];   // the learned row since the final read's M4
  const ANSWER = '- Q156. Answered in pass OJ (Mikey: "Yes to the Fable read"';
  // The line as pass PP left it, at Mikey's words of December 24 on models (a reader of its own, on Fable through pass PP and on Opus since); its
  // words until then are in docs/CLAUDE-HISTORY.md, held by pass QQ's block at the end of this file. Pass QV changed it at his word of December 28,
  // 2026 (Opus, and before any engineer); its pass QR words are in docs/CLAUDE-HISTORY.md's pass QV block.
  const MANUAL_LINE = "Since Mikey's answer to Q156 (pass OJ) a reader of its own (on Opus, at his word of December 28, 2026) reads those sections whole at each pass's start, before any engineer, and returns the rows that bind the pass, which the lead reads.";
  const RULES_OPEN = '- Rules audit (2026-10-06, pass LD, Mikey): ';
  const DIGESTS = { [qName]: '22517652', [mName]: '27520174', [kName]: 'ab2a8981', [iName]: 'e4ed4c2f', [cName]: '17adce4d' };
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const count = (t, s) => t.split(s).length - 1;
  // Each old line found once by its first 60 characters in the live file, in file order, changed, and carrying its notes (some of them).
  const held = (faults, live, block, notes, tag, any) => { const lines = live.split('\n'); let last = -1;
    for (const r of block.split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`${tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`${tag} out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`${tag} unchanged: ${r.slice(0, 40)}`);
      const carried = notes.filter((n) => count(now, n) === 1); if (notes.some((n) => count(now, n) > 1) || (any ? carried.length === 0 : carried.length !== notes.length)) faults.push(`${tag} note: ${r.slice(0, 40)}`); } };
  const judge = (a, h, ic, ch, cl) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, mName, kName, iName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    if (dig(inside(ch, cName)) !== DIGESTS[cName]) faults.push('digest: CLAUDE');
    held(faults, a, inside(h, kName), [NOTE], 'Q85', false);
    if (count(a, NOTE) !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('Q85 notes on rows the block does not hold');
    held(faults, a, inside(h, mName), WORD, 'word', true);
    const worded = lines.filter((l) => WORD.some((n) => l.includes(n))).length; if (worded !== inside(h, mName).split('\n').filter(Boolean).length) faults.push('word notes on rows the block does not hold');
    held(faults, ic, inside(h, iName), INOTES, 'checks', true);
    if (!a.includes(NAMED)) faults.push('named');
    if (!a.includes(CLAUDE_NAMED)) faults.push('CLAUDE change not named');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    if (!inside(h, qName).split('\n').some((l) => l.startsWith(ANSWER))) faults.push('the history has no full Q156');
    if (!lines.some((l) => l.startsWith(ANSWER) && / Its rule lives in /.test(l))) faults.push('section 11 has no Q156 line in the form');
    const oldRule = inside(ch, cName); const nowRule = cl.part2.split('\n').filter((l) => l.startsWith(RULES_OPEN));
    if (cl.part2.split('\n').includes(oldRule) || cl.manual.split('\n').includes(oldRule) || nowRule.length !== 1 || !nowRule[0].includes('every other week at the reset') || !nowRule[0].includes('since Q156')) faults.push('CLAUDE part2 line');
    if (cl.manual.split('\n').filter((l) => l === MANUAL_LINE).length !== 1) faults.push('CLAUDE manual line');
    return faults; };
  const live = judge(audit, hist, icNow, chist, claude);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (live, name) => live.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const PLANTS = [
    ...[qName, mName, kName, iName].map((n) => ['digest: ' + n.slice(0, 40), audit, flip(hist, n), icNow, chist, claude]), ['digest: CLAUDE', audit, hist, icNow, flip(chist, cName), claude],
    ['Q85 unchanged', back(audit, kName), hist, icNow, chist, claude], ['word unchanged', back(audit, mName), hist, icNow, chist, claude], ['checks unchanged', audit, hist, back(icNow, iName), chist, claude],
    ['Q85 note', audit.replace(' ' + NOTE, ''), hist, icNow, chist, claude], ['word note', audit.split('\n').map((l) => l.replace(' ' + WORD[0], '').replace(' ' + WORD[1], '')).join('\n'), hist, icNow, chist, claude],
    ['named', audit.replace(NAMED, ''), hist, icNow, chist, claude], ['CLAUDE change not named', audit.replace(CLAUDE_NAMED, ''), hist, icNow, chist, claude],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(5, 45), audit.replace(rowOf(t) + '\n', ''), hist, icNow, chist, claude]),
    ['section 11 has no Q156 line in the form', audit.replace(ANSWER, '- Q156. Answered in pass OJ (Mikey: "No to the Fable read"'), hist, icNow, chist, claude],
    ['CLAUDE part2 line', audit, hist, icNow, chist, { ...claude, part2: claude.part2.split('\n').map((l) => (l.startsWith(RULES_OPEN) ? inside(chist, cName) : l)).join('\n') }],
    ['CLAUDE manual line', audit, hist, icNow, chist, { ...claude, manual: claude.manual.replace(MANUAL_LINE, '') }],
  ];
  const plants = PLANTS.map(([want, a, h, ic, ch, cl]) => { const f = judge(a, h, ic, ch, cl); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OJ's four blocks: Q156 answered, in full as it was asked (digest 22517652) and in one line in section 11; the 8 rows and lines changed at Mikey's answer to Q156 or his choice of December 14, 2026 as pass OI left them (digest 27520174), each carrying the note of each word it was changed at; the 9 lines corrected under his answer to Q85 as pass OI left them (digest ab2a8981), each carrying its note once, the Q85 row naming them; and INDEPENDENT-CHECKS' How items 2 and 11 (digest e4ed4c2f), each with its notes; each changed line found once by its first 60 characters, in file order; part two's line Rules audit as pass OI left it in docs/CLAUDE-HISTORY.md (digest 17adce4d), the old line in no CLAUDE file, the new one saying both words and CLAUDE.md's added line on the Fable reader there once, section 9's row on CLAUDE.md lines naming the change; section 5's row reading pass OJ's lessons, section 9's row on the December 14 choice and the row on what pass OJ learned, each once (a letter edited in each block, a row of each block put back, its notes, the naming, each new row and CLAUDE.md's line taken out, the old CLAUDE line put back and Q156's answer changed, planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OK's records (the records engineer, before the final read): the lines corrected under Mikey's answer to Q85 (section 2's lines
// on the Wonder questions and on what pre-K teaches, section 6's rows on every pre-K answer derived again and on no one word telling a
// yes or no answer, section 7's row on all four Wonder voices, and section 9's rows on a check that reads its banks from the lessons, on
// which model a task runs on, on what pass NP learned, on the planted-defect set, on a blind read's by-design marks and on two session
// hooks), their pass OJ words in docs/RULES-AUDIT-HISTORY.md's pass OK block for Q85, which the Q85 row names, each found once by its
// first 60 characters, in file order, changed and carrying its note once; INDEPENDENT-CHECKS' When line on every fourth pass of build
// mode, the lesson brief's line on its checklist form and the final read's line on build mode, their pass OJ words in the pass OK
// block for INDEPENDENT-CHECKS, each carrying its note (since the final read, the Q85 block's first row as pass OJ left it, 462 and 192,
// copied from git where it had been copied from the live file after the counts moved, its digest eef051a4, and pass OJ's own block's
// row the same, ab2a8981); CLAUDE.md's model map line and part two's line
// Rules audit, changed at reader CR's read (its S1, S5, C1 and C2), their pass OJ words in docs/CLAUDE-HISTORY.md's pass OK block, the
// old lines in no CLAUDE file and the new ones saying the flow review every other week and the reset of the week's usage, section 9's row
// on CLAUDE.md lines naming the change; and section 5's row on Domain V's weight and section 11's Q160, each there once. One judge reads
// the live files and the plants: a letter edited in each block, a row of each block put back, a note taken out, the Q85 row's naming and
// the CLAUDE naming taken out, each new row taken out, and each old CLAUDE line put back.
{ const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const icNow = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8'); const chist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8');
  const claude = { manual: readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8'), part2: readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8') };
  const kName = "RULES-AUDIT rows as pass OJ left them, before pass OK corrected them under Q85, word for word";
  const iName = "INDEPENDENT-CHECKS lines as pass OJ left them, before pass OK changed them, word for word";
  const cName = "CLAUDE.md's model map line and CLAUDE-PART-2.md's line Rules audit as pass OJ left them, before pass OK changed them, word for word";
  const NOTE = "Corrected in place in pass OK, under Mikey's answer to Q85, its pass OJ words in docs/RULES-AUDIT-HISTORY.md's pass OK block for Q85.";
  const INOTE = "Corrected in place in pass OK, under Mikey's answer to Q85, its pass OJ words in docs/RULES-AUDIT-HISTORY.md's pass OK block for INDEPENDENT-CHECKS.";
  const NAMED = "Corrected in pass OK, under Mikey's answer to Q85, each saying so, their pass OJ words in docs/RULES-AUDIT-HISTORY.md's pass OK block for Q85:";
  const CLAUDE_NAMED = "Changed in pass OK, under Mikey's standing word of pass NG on CLAUDE.md, at reader CR's read of pass OJ's CLAUDE changes";
  // Q160's line by its number since pass OL, which recorded Mikey's answer to it ("Q160 - A") in section 11's one-line form.
  const NEW_ROWS = ["| **Domain V's weight, read (pass OK,", '- Q160. '];
  const MAP_OPEN = '- The model map (since pass PP,';   /* since pass NG until pass PP, which changed it at Mikey's words of December 24 (its old words are held by pass QQ's block, below) */ const RULES_OPEN = '- Rules audit (2026-10-06, pass LD, Mikey): ';
  const DIGESTS = { [kName]: 'eef051a4', [iName]: '0db6483e', [cName]: 'eee72002' };
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const count = (t, s) => t.split(s).length - 1;
  // Each old line found once by its first 60 characters in the live file, in file order, changed, and carrying its note once.
  const held = (faults, live, block, note, tag) => { const lines = live.split('\n'); let last = -1;
    for (const r of block.split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`${tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`${tag} out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`${tag} unchanged: ${r.slice(0, 40)}`);
      if (count(now, note) !== 1) faults.push(`${tag} note: ${r.slice(0, 40)}`); } };
  const judge = (a, h, ic, ch, cl) => { const faults = []; const lines = a.split('\n');
    for (const name of [kName, iName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    if (dig(inside(ch, cName)) !== DIGESTS[cName]) faults.push('digest: CLAUDE');
    held(faults, a, inside(h, kName), NOTE, 'Q85');
    if (count(a, NOTE) !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('Q85 notes on rows the block does not hold');
    held(faults, ic, inside(h, iName), INOTE, 'checks');
    if (!a.includes(NAMED)) faults.push('named');
    if (!a.includes(CLAUDE_NAMED)) faults.push('CLAUDE change not named');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(2, 45)}`);
    const [oldMap, oldRule] = inside(ch, cName).split('\n'); const both = [...cl.manual.split('\n'), ...cl.part2.split('\n')];
    const nowMap = cl.manual.split('\n').filter((l) => l.startsWith(MAP_OPEN)); const nowRule = cl.part2.split('\n').filter((l) => l.startsWith(RULES_OPEN));
    if (!oldMap || both.includes(oldMap) || nowMap.length !== 1 || !nowMap[0].includes('Opus does everything else')) faults.push('CLAUDE model map line');
    if (!oldRule || both.includes(oldRule) || nowRule.length !== 1 || !nowRule[0].includes("every other week at the reset of the week's usage") || !nowRule[0].includes('December 14, 2026')) faults.push('CLAUDE part2 line');
    return faults; };
  const live = judge(audit, hist, icNow, chist, claude);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (live, name) => live.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const [oldMap, oldRule] = inside(chist, cName).split('\n');
  const PLANTS = [
    ...[kName, iName].map((n) => ['digest: ' + n.slice(0, 40), audit, flip(hist, n), icNow, chist, claude]), ['digest: CLAUDE', audit, hist, icNow, flip(chist, cName), claude],
    ['Q85 unchanged', back(audit, kName), hist, icNow, chist, claude], ['checks unchanged', audit, hist, back(icNow, iName), chist, claude],
    ['Q85 note', audit.replace(' ' + NOTE, ''), hist, icNow, chist, claude], ['checks note', audit, hist, icNow.replace(' ' + INOTE, ''), chist, claude],
    ['named', audit.replace(NAMED, ''), hist, icNow, chist, claude], ['CLAUDE change not named', audit.replace(CLAUDE_NAMED, ''), hist, icNow, chist, claude],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(2, 45), audit.replace(rowOf(t) + '\n', ''), hist, icNow, chist, claude]),
    ['CLAUDE model map line', audit, hist, icNow, chist, { ...claude, manual: claude.manual.split('\n').map((l) => (l.startsWith(MAP_OPEN) ? oldMap : l)).join('\n') }],
    ['CLAUDE part2 line', audit, hist, icNow, chist, { ...claude, part2: claude.part2.split('\n').map((l) => (l.startsWith(RULES_OPEN) ? oldRule : l)).join('\n') }],
  ];
  const plants = PLANTS.map(([want, a, h, ic, ch, cl]) => { const f = judge(a, h, ic, ch, cl); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OK's two blocks: the 12 lines corrected under Mikey's answer to Q85 as pass OJ left them (digest eef051a4), each carrying its note once, the Q85 row naming them, and INDEPENDENT-CHECKS' When line on every fourth pass of build mode, the lesson brief's checklist line and the final read's line on build mode (digest 0db6483e), each carrying its note; each changed line found once by its first 60 characters, in file order; CLAUDE.md's model map line and part two's line Rules audit as pass OJ left them in docs/CLAUDE-HISTORY.md (digest eee72002), the old lines in no CLAUDE file and the new ones saying the flow review every other week and the reset of the week's usage, section 9's row on CLAUDE.md lines naming the change; section 5's row on Domain V's weight and section 11's Q160, each once (a letter edited in each block, a row of each block put back, each note, the naming, each new row taken out, and each old CLAUDE line put back, planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) })); }
// Pass OL's records (the records engineer): Mikey's answers to Q157 to Q160 ("Q157 - B", "Q158 - A", "Q159 - A" and "Q160 - A", one
// message at 03:45 UTC on December 17, 2026, as pass OL began), each in one line in section 11 and in full, as section 11 held it after
// pass OK, in docs/RULES-AUDIT-HISTORY.md's pass OL block for answered questions; section 9's rows on the checks learned in pass MS and
// on build mode (Q158) and on an agent's cache kept warm (Q159), their pass OK words in the pass OL block for his word, each found once
// by its first 60 characters, in file order, changed and carrying the note of the word it was changed at, and no other row carrying
// one; INDEPENDENT-CHECKS' How item 7 (Q159), its pass OK words in the pass OL block for INDEPENDENT-CHECKS, carrying its note;
// CLAUDE.md's line in its reading order and its Commands line (Q158), their pass OK words in docs/CLAUDE-HISTORY.md's pass OL block, the
// old lines in no CLAUDE file and the new ones naming Q158 and the pre-check, section 9's row on CLAUDE.md lines naming the change; and
// section 7's row on every kind held (Q157) and section 9's row on a pass begun before the last one is merged (Q160), each there once.
// One judge reads the live files and the plants: a letter edited in each block, a row of each block put back, a note taken out, the
// CLAUDE naming taken out, each new row taken out, Q157's answer changed and each old CLAUDE line put back.
{ await (async () => { const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const icNow = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8'); const chist = readFileSync(new URL('../docs/CLAUDE-HISTORY.md', import.meta.url), 'utf8');
  const claude = { manual: readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8'), part2: readFileSync(new URL('../CLAUDE-PART-2.md', import.meta.url), 'utf8') };
  const qName = "RULES-AUDIT section 11's answered questions in pass OL, word for word";
  const mName = "RULES-AUDIT rows as pass OK left them, before pass OL changed them at Mikey's word, word for word";
  const iName = "INDEPENDENT-CHECKS lines as pass OK left them, before pass OL changed them, word for word";
  const cName = "CLAUDE.md lines as pass OK left them, before pass OL changed them, word for word";
  const WORD = ["Changed in place in pass OL, at Mikey's answer to Q158, its pass OK words in docs/RULES-AUDIT-HISTORY.md's pass OL block for his word.",
    "Changed in place in pass OL, at Mikey's answer to Q159, its pass OK words in docs/RULES-AUDIT-HISTORY.md's pass OL block for his word."];
  const INOTE = "Changed in place in pass OL, at Mikey's answer to Q159, its pass OK words in docs/RULES-AUDIT-HISTORY.md's pass OL block for INDEPENDENT-CHECKS.";
  const CLAUDE_NAMED = "Changed in pass OL, under Mikey's standing word of pass NG on CLAUDE.md, at his answer to Q158";
  const NEW_ROWS = ["| **Every kind held, tried on one lesson (Mikey's answer to Q157, pass OL,", "| **A pass may start before the last one is merged (Mikey's answer to Q160, pass OL,"];
  const ANSWERS = ['- Q157. Answered in pass OL (Mikey: "Q157 - B"', '- Q158. Answered in pass OL (Mikey: "Q158 - A"', '- Q159. Answered in pass OL (Mikey: "Q159 - A"', '- Q160. Answered in pass OL (Mikey: "Q160 - A"'];
  const OPENS = ['Then `src/logic.mjs`, then `src/ui.jsx`, then the tests.', '- `./check.sh` — runs everything'];
  const DIGESTS = { [qName]: 'd85549b6', [mName]: '17a68262', [iName]: '9aa33b9a', [cName]: '03696347' };
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const count = (t, s) => t.split(s).length - 1;
  // Each old line found once by its first 60 characters in the live file, in file order, changed, and carrying one of its notes once.
  const held = (faults, live, block, notes, tag) => { const lines = live.split('\n'); let last = -1;
    for (const r of block.split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`${tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`${tag} out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`${tag} unchanged: ${r.slice(0, 40)}`);
      if (notes.filter((n) => count(now, n) === 1).length !== 1 || notes.some((n) => count(now, n) > 1)) faults.push(`${tag} note: ${r.slice(0, 40)}`); } };
  const judge = (a, h, ic, ch, cl) => { const faults = []; const lines = a.split('\n');
    for (const name of [qName, mName, iName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    if (dig(inside(ch, cName)) !== DIGESTS[cName]) faults.push('digest: CLAUDE');
    held(faults, a, inside(h, mName), WORD, 'word');
    if (lines.filter((l) => WORD.some((n) => l.includes(n))).length !== inside(h, mName).split('\n').filter(Boolean).length) faults.push('word notes on rows the block does not hold');
    held(faults, ic, inside(h, iName), [INOTE], 'checks');
    if (!a.includes(CLAUDE_NAMED)) faults.push('CLAUDE change not named');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    for (const ans of ANSWERS) { if (!inside(h, qName).split('\n').some((l) => l.startsWith(ans))) faults.push(`the history has no full ${ans.slice(2, 6)}`);
      if (!lines.some((l) => l.startsWith(ans) && / Its rule lives in /.test(l))) faults.push(`section 11 has no ${ans.slice(2, 6)} line in the form`); }
    const old = inside(ch, cName).split('\n'); const now = cl.manual.split('\n'); const both = [...now, ...cl.part2.split('\n')];
    if (old.length !== OPENS.length) faults.push(`CLAUDE: the block holds ${old.length} lines`);
    else OPENS.forEach((open, k) => { const at = now.filter((l) => l.startsWith(open));
      if (both.includes(old[k]) || at.length !== 1 || !at[0].includes("Mikey's answer to Q158, pass OL") || !at[0].includes('ten-minute pre-check')) faults.push(`CLAUDE line: ${open.slice(0, 30)}`); });
    return faults; };
  const live = judge(audit, hist, icNow, chist, claude);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (live, name) => live.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 60)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const [old1, old2] = inside(chist, cName).split('\n');
  const PLANTS = [
    ...[qName, mName, iName].map((n) => ['digest: ' + n.slice(0, 40), audit, flip(hist, n), icNow, chist, claude]), ['digest: CLAUDE', audit, hist, icNow, flip(chist, cName), claude],
    ['word unchanged', back(audit, mName), hist, icNow, chist, claude], ['checks unchanged', audit, hist, back(icNow, iName), chist, claude],
    ['word note', audit.split('\n').map((l) => l.replace(' ' + WORD[0], '').replace(' ' + WORD[1], '')).join('\n'), hist, icNow, chist, claude],
    ['checks note', audit, hist, icNow.replace(' ' + INOTE, ''), chist, claude],
    ['CLAUDE change not named', audit.replace(CLAUDE_NAMED, ''), hist, icNow, chist, claude],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(5, 45), audit.replace(rowOf(t) + '\n', ''), hist, icNow, chist, claude]),
    ['section 11 has no Q157 line in the form', audit.replace(ANSWERS[0], '- Q157. Answered in pass OL (Mikey: "Q157 - A"'), hist, icNow, chist, claude],
    ['CLAUDE line', audit, hist, icNow, chist, { ...claude, manual: claude.manual.split('\n').map((l) => (l.startsWith(OPENS[0]) ? old1 : l)).join('\n') }],
    ['CLAUDE line', audit, hist, icNow, chist, { ...claude, manual: claude.manual.split('\n').map((l) => (l.startsWith(OPENS[1]) ? old2 : l)).join('\n') }],
  ];
  const plants = PLANTS.map(([want, a, h, ic, ch, cl]) => { const f = judge(a, h, ic, ch, cl); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok("docs/RULES-AUDIT-HISTORY.md keeps pass OL's three blocks: Q157 to Q160 answered, in full as each was asked (digest d85549b6) and in one line in section 11; section 9's rows on the checks learned in pass MS, on build mode and on an agent's cache kept warm as pass OK left them (digest 17a68262), each carrying the note of the answer it was changed at; and INDEPENDENT-CHECKS' How item 7 (digest 9aa33b9a), with its note; each changed line found once by its first 60 characters, in file order; CLAUDE.md's reading order and Commands lines as pass OK left them in docs/CLAUDE-HISTORY.md (digest 03696347), the old lines in no CLAUDE file and the new ones naming Q158 and the pre-check, section 9's row on CLAUDE.md lines naming the change; section 7's row on every kind held and section 9's row on a pass begun before the last one is merged, each once (a letter edited in each block, a row of each block put back, each note, the naming, each new row taken out, Q157's answer changed and each old CLAUDE line put back, planted, caught)",
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) }));
})(); }
// Pass OM's full records read (its records engineer, REC-B): the rows and lines of RULES-AUDIT the seven Fable readers found stale and
// the records engineer read against pass OM's tree, corrected under Mikey's answer to Q85, their pass OL words in docs/RULES-AUDIT-HISTORY.md's
// pass OM block for the full records read, which the Q85 row names, each found once by its first 100 characters, in file order, changed
// and carrying its note once; the INDEPENDENT-CHECKS lines it corrected (among them the four that still gave the full records read every
// fourth pass, A263), their pass OL words in the same block, each with its note; and section 9's rows on what passes OK and OL learned,
// added in DECISIONS' own words, each there once. One judge reads the live files and the plants: a letter edited in each block, a row
// of each block put back, a note taken out, the Q85 row's naming taken out and each new row taken out.
{ await (async () => {
  const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const icNow = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8');
  const kName = "RULES-AUDIT rows as pass OL left them, before pass OM's full records read corrected them under Q85, word for word";
  const iName = "INDEPENDENT-CHECKS lines as pass OL left them, before pass OM's full records read corrected them, word for word";
  const NOTE = "Corrected in place in pass OM's full records read, under Mikey's answer to Q85, its pass OL words in docs/RULES-AUDIT-HISTORY.md's pass OM block for the full records read.";
  const INOTE = "Corrected in place in pass OM's full records read, under Mikey's answer to Q85, its pass OL words in docs/RULES-AUDIT-HISTORY.md's pass OM block for the full records read, with INDEPENDENT-CHECKS' lines.";
  const NAMED = "Corrected in pass OM's full records read, under Mikey's answer to Q85, each saying so, their pass OL words in docs/RULES-AUDIT-HISTORY.md's pass OM block for the full records read:";
  const NEW_ROWS = ["| **What pass OK learned (Claude's, from the build and the reads; added by pass OM's full records read", "| **What pass OL learned (Claude's, from the build and the reads; added by pass OM's full records read"];
  // 00916a22 to 58e849dd at the final read (records engineer REC-C, final-a.md's S4): section 6's row on every pre-K answer derived
  // again and section 9's row on a check reading its banks from the lessons joined the block, 57 rows to 59.
  const DIGESTS = { [kName]: '58e849dd', [iName]: '4228ae05' };
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const count = (t, s) => t.split(s).length - 1;
  // Each old line found once by its first 100 characters in the live file (100, since two lines of INDEPENDENT-CHECKS share their first
  // 60), in file order, changed, and carrying its note once.
  const held = (faults, live, block, note, tag) => { const lines = live.split('\n'); let last = -1;
    for (const r of block.split('\n').filter(Boolean)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 100)) ? i : -1)).filter((i) => i >= 0);
      if (at.length !== 1) { faults.push(`${tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
      const now = lines[at[0]]; if (at[0] < last) faults.push(`${tag} out of order: ${r.slice(0, 40)}`); last = at[0];
      if (now === r) faults.push(`${tag} unchanged: ${r.slice(0, 40)}`);
      if (count(now, note) !== 1) faults.push(`${tag} note: ${r.slice(0, 40)}`); } };
  const judge = (a, h, ic) => { const faults = []; const lines = a.split('\n');
    for (const name of [kName, iName]) if (dig(inside(h, name)) !== DIGESTS[name]) faults.push(`digest: ${name.slice(0, 40)}`);
    held(faults, a, inside(h, kName), NOTE, 'Q85');
    if (count(a, NOTE) !== inside(h, kName).split('\n').filter(Boolean).length) faults.push('Q85 notes on rows the block does not hold');
    held(faults, ic, inside(h, iName), INOTE, 'checks');
    if (count(ic, INOTE) !== inside(h, iName).split('\n').filter(Boolean).length) faults.push('checks notes on lines the block does not hold');
    if (!a.includes(NAMED)) faults.push('named');
    for (const t of NEW_ROWS) if (lines.filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t.slice(5, 45)}`);
    return faults; };
  const live = judge(audit, hist, icNow);
  const flip = (t, name) => { const b = inside(t, name); const at = Math.min(80, b.length - 1); return t.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const firstOf = (name) => inside(hist, name).split('\n')[0] || '';
  const back = (now, name) => now.split('\n').map((l) => (l.startsWith(firstOf(name).slice(0, 100)) ? firstOf(name) : l)).join('\n');
  const rowOf = (t) => audit.split('\n').find((l) => l.startsWith(t)) || '\u0000';
  const PLANTS = [
    ...[kName, iName].map((n) => ['digest: ' + n.slice(0, 40), audit, flip(hist, n), icNow]),
    ['Q85 unchanged', back(audit, kName), hist, icNow], ['checks unchanged', audit, hist, back(icNow, iName)],
    ['Q85 note', audit.replace(' ' + NOTE, ''), hist, icNow], ['checks note', audit, hist, icNow.replace(' ' + INOTE, '')],
    ['named', audit.replace(NAMED, ''), hist, icNow],
    ...NEW_ROWS.map((t) => ['new row: ' + t.slice(5, 45), audit.replace(rowOf(t) + '\n', ''), hist, icNow]),
  ];
  const plants = PLANTS.map(([want, a, h, ic]) => { const f = judge(a, h, ic); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/RULES-AUDIT-HISTORY.md keeps pass OM's full records read's block: the ${inside(hist, kName).split('\n').filter(Boolean).length} rows and lines of RULES-AUDIT it corrected under Mikey's answer to Q85 as pass OL left them (digest 58e849dd), each carrying its note once, the Q85 row naming them, and the ${inside(hist, iName).split('\n').filter(Boolean).length} lines of INDEPENDENT-CHECKS (digest 4228ae05), each with its note; each changed line found once by its first 100 characters, in file order; and section 9's rows on what passes OK and OL learned, each once (a letter edited in each block, a row of each block put back, each note, the naming and each new row taken out, planted, caught)`,
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) }));
})(); }
// No test or tool loads a package from a machine's own folder (pass OG): four browser tests required Playwright or sharp from
// /home/claude/.npm-global, where the old chats kept npm's global folder, so check.sh's first full run in a thread failed five steps
// that never started. A package outside the repository is found by `npm root -g`, wherever the machine keeps it. The judge reads every
// script check.sh runs from tests/, tests/e2e/ and tools/, and finds a require or import whose quoted path starts at /home/ or /Users/;
// a comment naming such a folder is fine. A planted line is caught.
{ await (async () => {
  const { readdirSync } = await import('node:fs');
  const folders = ['../tests/', '../tests/e2e/', '../tools/'];
  const files = folders.flatMap((d) => readdirSync(new URL(d, import.meta.url)).filter((f) => f.endsWith('.mjs')).map((f) => d + f));
  const PATH_LOAD = /(?:require|import)\s*\(\s*['"`](?:\/home\/|\/Users\/)/;
  const judge = (text) => text.split('\n').filter((l) => !/^\s*\/\//.test(l) && PATH_LOAD.test(l));
  const found = files.flatMap((f) => judge(readFileSync(new URL(f, import.meta.url), 'utf8')).map((l) => `${f.slice(3)}: ${l.trim().slice(0, 80)}`));
  const REQ = 'requ' + 'ire';   // split, so this file's own plant is not a line the judge finds
  const planted = judge(`const { chromium } = ${REQ}('/home/claude/.npm-global/lib/node_modules/playwright');\n// ${REQ}('/home/claude/x') in a comment\nconst s = cr(import.meta.url)(\`\${G}/sharp\`);`);
  ok(`no test or tool loads a package by a machine's own folder (${files.length} scripts read; a planted require caught, a comment and npm root's path passed)`,
    found.length === 0 && planted.length === 1, JSON.stringify(found.slice(0, 5)));
})(); }
// Part two's line Accuracy first, then new material, changed in pass ON under Mikey's standing word of pass NG on CLAUDE.md, when the
// social studies plans moved to the TEKS Adopted 2026: its pass OM words stay in docs/CLAUDE-HISTORY.md under a digest, they are in no
// CLAUDE file any more, and the new line names the 2026 sections. The sections themselves are held to the plans by the coverage test's
// table of editions. Plants: a letter edited in the block, the old line put back, and the new line naming the 2022 sections.
{ await (async () => { const { createHash } = await import('node:crypto'); const readAt = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
  const name = 'CLAUDE-PART-2.md line as pass OM left it, before pass ON changed it, word for word'; const chist = readAt('docs/CLAUDE-HISTORY.md'); const part2 = readAt('CLAUDE-PART-2.md'); const others = readAt('CLAUDE.md') + readAt('CLAUDE-PART-3.md');
  const inside = (h) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const judge = (h, p2) => { const faults = []; const old = inside(h); if (createHash('sha256').update(old, 'utf8').digest('hex').slice(0, 8) !== 'e1a745f2') faults.push('digest');
    if (`${p2}\n${others}`.split('\n').includes(old)) faults.push('the old line is still in a CLAUDE file');
    const now = p2.split('\n').filter((l) => l.startsWith(old.slice(0, 60) || '?')); if (now.length !== 1 || !now[0].includes('cite the TEKS Adopted 2026') || /113\.11 to 113\.20/.test(now[0])) faults.push('the new line does not name the 2026 edition');
    return faults; };
  const live = judge(chist, part2); const old = inside(chist); const now = part2.split('\n').find((l) => l.startsWith(old.slice(0, 60)));
  const plants = [judge(chist.replace(old, old.replace('comes', 'came')), part2), judge(chist, `${part2}${old}\n`), judge(chist, part2.replace(now, now.replace('Adopted 2026', 'Adopted 2022')))];
  ok('docs/CLAUDE-HISTORY.md keeps part two\'s line Accuracy first, then new material as pass OM left it, and the line now names the social studies TEKS Adopted 2026 (pass ON; three plants caught)', live.length === 0 && plants.every((f) => f.length >= 1), live.join('; '));
})(); }
// Pass ON's records (its records engineer, REC): Q162's answer, the four rows of RULES-AUDIT Mikey's word changed (the newest edition, a
// plan listed whole, the models, a pass begun before a merge), the fourteen the pass's own work made stale, and INDEPENDENT-CHECKS' line on
// models. Each keeps the words pass OM left in docs/RULES-AUDIT-HISTORY.md's pass ON blocks and carries a note saying which block; the Q85
// row names the fourteen; the pass's seven new rows are each there once; and Q162 stands in section 11 in one line, in the block in full.
// One judge reads the live files and the plants: a letter edited in each block, a row of each block put back, each note taken out, the
// naming taken out, each new row taken out, and Q162's line taken out.
{ await (async () => {
  const { createHash } = await import('node:crypto');
  const hist = readFileSync(new URL('../docs/RULES-AUDIT-HISTORY.md', import.meta.url), 'utf8'); const audit = readFileSync(new URL('../docs/RULES-AUDIT.md', import.meta.url), 'utf8');
  const icNow = readFileSync(new URL('../docs/INDEPENDENT-CHECKS.md', import.meta.url), 'utf8');
  // The three blocks of changed lines: its name, the digest of its old words, the note each changed line carries, and the file it is in.
  const BLOCKS = [
    { name: 'RULES-AUDIT rows as pass OM left them, before pass ON corrected them under Q85, word for word', digest: '134afc0e', tag: 'Q85', file: 'audit',
      note: "Corrected in place in pass ON, under Mikey's answer to Q85, its pass OM words in docs/RULES-AUDIT-HISTORY.md's pass ON block for Q85." },
    { name: "RULES-AUDIT rows as pass OM left them, before Mikey's word changed them in pass ON, word for word", digest: '32785a99', tag: 'word', file: 'audit',
      note: "Changed in place in pass ON, at Mikey's word, its pass OM words in docs/RULES-AUDIT-HISTORY.md's pass ON block for his word." },
    { name: "INDEPENDENT-CHECKS lines as pass OM left them, before Mikey's word changed them in pass ON, word for word", digest: 'd55472da', tag: 'checks', file: 'ic',
      note: "Changed in place in pass ON, at Mikey's word on the models, its pass OM words in docs/RULES-AUDIT-HISTORY.md's pass ON block for INDEPENDENT-CHECKS." },
  ];
  const ASKED = { name: "RULES-AUDIT section 11's answered questions in pass ON, word for word", digest: 'b62b00d6' };
  const NAMED = "Corrected in pass ON, under Mikey's answer to Q85, each saying so, their pass OM words in docs/RULES-AUDIT-HISTORY.md's pass ON block for Q85:";
  const Q162 = '- Q162. Answered in pass ON (Mikey: option B on its card, "All at once, this pass", tapped on December 22, 2026 at 06:20 UTC).';
  const NEW_ROWS = ["| **Domain VI's pushes and pulls, read (pass ON", "| **Domain VI's weather, day and night, and seasons, read (pass ON", '| **TEKS rows quoted as published, held to saved texts (pass ON',
    '| **One bank never answers another in the same round (pass ON', '| **An educator is never signed out while a print is open (pass ON', '| **A record says a standard was taught, never satisfied, and says when only in part (pass ON', '| **What pass ON learned'];
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const count = (t, s) => t.split(s).length - 1;
  const rowsOf = (h, b) => inside(h, b.name).split('\n').filter(Boolean);
  const judge = (a, h, ic) => { const faults = [];
    for (const b of BLOCKS) { const live = b.file === 'audit' ? a : ic; const lines = live.split('\n'); let last = -1;
      if (dig(inside(h, b.name)) !== b.digest) faults.push(`digest ${b.tag}`);
      if (count(live, b.note) !== rowsOf(h, b).length) faults.push(`notes ${b.tag}`);
      for (const r of rowsOf(h, b)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`${b.tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
        if (at[0] < last) faults.push(`${b.tag} out of order: ${r.slice(0, 40)}`); last = at[0];
        if (lines[at[0]] === r) faults.push(`unchanged ${b.tag}`); if (count(lines[at[0]], b.note) !== 1) faults.push(`note ${b.tag}: ${r.slice(0, 40)}`); } }
    if (dig(inside(h, ASKED.name)) !== ASKED.digest) faults.push('digest asked');
    if (a.split('\n').filter((l) => l.startsWith(Q162)).length !== 1) faults.push('Q162');
    if (!a.includes(NAMED)) faults.push('named');
    for (const t of NEW_ROWS) if (a.split('\n').filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t}`);
    return faults; };
  const live = judge(audit, hist, icNow);
  const flip = (name) => { const b = inside(hist, name); const at = Math.min(80, b.length - 1); return hist.replace(b, b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const back = (b, now) => { const r = rowsOf(hist, b)[0] || '\u0000'; return now.split('\n').map((l) => (l.startsWith(r.slice(0, 60)) ? r : l)).join('\n'); };
  const without = (t) => audit.split('\n').filter((l) => !l.startsWith(t)).join('\n');
  const on = (b, change) => (b.file === 'audit' ? [change(audit), hist, icNow] : [audit, hist, change(icNow)]);
  const PLANTS = [
    ...BLOCKS.map((b) => [`digest ${b.tag}`, audit, flip(b.name), icNow]), ['digest asked', audit, flip(ASKED.name), icNow],
    ...BLOCKS.map((b) => [`unchanged ${b.tag}`, ...on(b, (now) => back(b, now))]), ...BLOCKS.map((b) => [`note ${b.tag}`, ...on(b, (now) => now.replace(` ${b.note}`, ''))]),
    ['named', audit.replace(NAMED, ''), hist, icNow], ['Q162', without(Q162), hist, icNow], ...NEW_ROWS.map((t) => [`new row: ${t}`, without(t), hist, icNow]),
  ];
  const plants = PLANTS.map(([want, a, h, ic]) => { const f = judge(a, h, ic); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/RULES-AUDIT-HISTORY.md keeps pass ON's four blocks: Q162 as it was asked, in one line in section 11; the ${rowsOf(hist, BLOCKS[1]).length} rows Mikey's word changed and the ${rowsOf(hist, BLOCKS[0]).length} corrected under Q85, which the Q85 row names, and INDEPENDENT-CHECKS' line on models, each as pass OM left it, found once and in file order, changed and carrying its note once; and the pass's ${NEW_ROWS.length} new rows, each once (${PLANTS.length} plants caught)`,
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) }));
})(); }
// Pass OO's records (the pass's records engineer, REC): the rows of RULES-AUDIT the pass's twenty-nine lessons made stale were corrected under
// Mikey's answer to Q85, and INDEPENDENT-CHECKS' count of time-jumps with them. Each keeps the words pass ON left in
// docs/RULES-AUDIT-HISTORY.md's pass OO blocks and carries a note saying which block; the Q85 row names them; and the pass's new rows are each
// there once. One judge reads the live files and the plants: a letter edited in each block, a row of each put back, each note taken out, the
// naming taken out, and each new row taken out.
{ await (async () => {
  const { createHash } = await import('node:crypto'); const readAt = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const hist = readAt('docs/RULES-AUDIT-HISTORY.md'); const audit = readAt('docs/RULES-AUDIT.md'); const icNow = readAt('docs/INDEPENDENT-CHECKS.md');
  const BLOCKS = [
    { name: 'RULES-AUDIT rows as pass ON left them, before pass OO corrected them under Q85, word for word', digest: '9d351355', tag: 'Q85', file: 'audit', note: "Corrected in place in pass OO, under Mikey's answer to Q85, its pass ON words in docs/RULES-AUDIT-HISTORY.md's pass OO block for Q85." },
    { name: 'INDEPENDENT-CHECKS lines as pass ON left them, before pass OO corrected them, word for word', digest: '70b1ffee', tag: 'checks', file: 'ic', note: "Corrected in place in pass OO, its pass ON words in docs/RULES-AUDIT-HISTORY.md's pass OO block for INDEPENDENT-CHECKS." },
  ];
  const NAMED = "Corrected in pass OO, under Mikey's answer to Q85, each saying so, their pass ON words in docs/RULES-AUDIT-HISTORY.md's pass OO block for Q85:";
  const NEW_ROWS = [
    "| **Domain VI's tools, read (pass OO",
    "| **Domain VI's asking questions, read (pass OO",
    "| **Domain VI's simple investigations, read (pass OO",
    "| **Domain VI's living things as they grow, read (pass OO",
    "| **Domain VI's needs of living things, read (pass OO",
    "| **Domain VI's rocks, soil, sand and water, read (pass OO",
    "| **Domain VI's caring for the Earth, read (pass OO",
    "| **Domain VI's materials and tools for building, read (pass OO",
    "| **Domain VI's problems and solutions, read (pass OO",
    "| **Domain VII's people and family traditions, read (pass OO",
    "| **Domain VII's buying and needs, read (pass OO",
    "| **Domain VII's geography, read (pass OO",
    "| **The flags, a pledge and a fair vote (pass OO",
    "| **One made-up child's name stands for one child, and no two sound nearly alike, in the pre-K lessons and their stories (pass OO",
    "| **A pre-K lesson that leaves something to EARMARKS E12 or E13 has one entry there, each code it cites in part named, and quotes a progression whole (pass OO",
    "| **A painting never takes away a thing its line names and draws (pass OO",
    "| **A picture row asks only for what its prompt paints, and paints nobody by accident (pass OO",
    "| **No question of a first round asks what an earlier explanation of that round told (pass OO",
    "| **What the app says after a wrong tap is one sentence, and it is said (pass OO",
    "| **Four picture tiles stand two by two, and two or three in one row (pass OO",
    "| **On a dark tile dark hair is drawn lighter, and a line inside a cream or white part stays dark ink (pass OO",
    "| **Every pre-K bank that stands three scenes under a picture of its own is measured on the screen, and a drawing's clip has a name of its own (pass OO",
    "| **An early Wonder voice is a small child's own memory, told in its own time (pass OO",
    "| **The machine's memory is shared by turns, and nothing heavy runs beside check.sh (pass OO",
    "| **The screens' file is read by node itself (pass OO",
    "| **What pass OO learned",
  ];
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8); const count = (t, s) => t.split(s).length - 1;
  const rowsOf = (h, b) => inside(h, b.name).split('\n').filter(Boolean);
  const judge = (a, h, ic) => { const faults = [];
    for (const b of BLOCKS) { const live = b.file === 'audit' ? a : ic; const lines = live.split('\n'); let last = -1;
      if (dig(inside(h, b.name)) !== b.digest) faults.push(`digest ${b.tag}`);
      if (count(live, b.note) !== rowsOf(h, b).length) faults.push(`notes ${b.tag}`);
      for (const r of rowsOf(h, b)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`${b.tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
        if (at[0] < last) faults.push(`${b.tag} out of order: ${r.slice(0, 40)}`); last = at[0];
        if (lines[at[0]] === r) faults.push(`unchanged ${b.tag}`); if (count(lines[at[0]], b.note) !== 1) faults.push(`note ${b.tag}: ${r.slice(0, 40)}`); } }
    if (!a.includes(NAMED)) faults.push('named');
    for (const t of NEW_ROWS) if (a.split('\n').filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t}`);
    return faults; };
  const live = judge(audit, hist, icNow);
  const flip = (name) => { const b = inside(hist, name); const at = Math.min(80, b.length - 1); return hist.replace(b, () => b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const back = (b, now) => { const r = rowsOf(hist, b)[0] || '\u0000'; return now.split('\n').map((l) => (l.startsWith(r.slice(0, 60)) ? r : l)).join('\n'); };
  const without = (t) => audit.split('\n').filter((l) => !l.startsWith(t)).join('\n');
  const on = (b, change) => (b.file === 'audit' ? [change(audit), hist, icNow] : [audit, hist, change(icNow)]);
  const PLANTS = [
    ...BLOCKS.map((b) => [`digest ${b.tag}`, audit, flip(b.name), icNow]), ...BLOCKS.map((b) => [`unchanged ${b.tag}`, ...on(b, (now) => back(b, now))]),
    ...BLOCKS.map((b) => [`note ${b.tag}`, ...on(b, (now) => now.replace(` ${b.note}`, ''))]), ['named', audit.replace(NAMED, ''), hist, icNow],
    ...NEW_ROWS.map((t) => [`new row: ${t}`, without(t), hist, icNow]),
  ];
  const plants = PLANTS.map(([want, a, h, ic]) => { const f = judge(a, h, ic); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/RULES-AUDIT-HISTORY.md keeps pass OO's two blocks: the ${rowsOf(hist, BLOCKS[0]).length} rows corrected under Q85, which the Q85 row names, and INDEPENDENT-CHECKS' count of time-jumps, each as pass ON left it, found once and in file order, changed and carrying its note once; and the pass's ${NEW_ROWS.length} new rows, each once (${PLANTS.length} plants caught)`,
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) }));
})(); }
// Pass PP's records (the pass's records engineer, REC): the rows of RULES-AUDIT the pass's twenty-five lessons and kindergarten's fixes made
// stale were corrected under Mikey's answer to Q85, INDEPENDENT-CHECKS' count of early questions with them, and the row on the flags changed
// at his word on the pledge. Each keeps the words pass OO left in docs/RULES-AUDIT-HISTORY.md's pass PP blocks and carries a note saying which
// block; the Q85 row names them; and the pass's new rows are each there once. One judge reads the live files and the plants, as pass OO's does.
{ await (async () => {
  const { createHash } = await import('node:crypto'); const readAt = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const hist = readAt('docs/RULES-AUDIT-HISTORY.md'); const audit = readAt('docs/RULES-AUDIT.md'); const icNow = readAt('docs/INDEPENDENT-CHECKS.md');
  const BLOCKS = [
    { name: 'RULES-AUDIT rows as pass OO left them, before pass PP corrected them under Q85, word for word', digest: '006ccef0', tag: 'Q85', file: 'audit', note: "Corrected in place in pass PP, under Mikey's answer to Q85, its pass OO words in docs/RULES-AUDIT-HISTORY.md's pass PP block for Q85." },
    { name: "RULES-AUDIT rows as pass OO left them, before Mikey's word changed them in pass PP, word for word", digest: 'e38352aa', tag: 'word', file: 'audit', note: "Changed in place in pass PP, at Mikey's word, its pass OO words in docs/RULES-AUDIT-HISTORY.md's pass PP block for his word." },
    { name: 'INDEPENDENT-CHECKS lines as pass OO left them, before pass PP corrected them, word for word', digest: '0f7b13cb', tag: 'checks', file: 'ic', note: "Corrected in place in pass PP, its pass OO words in docs/RULES-AUDIT-HISTORY.md's pass PP block for INDEPENDENT-CHECKS." },
  ];
  const NAMED = "Corrected in pass PP, under Mikey's answer to Q85, each saying so, their pass OO words in docs/RULES-AUDIT-HISTORY.md's pass PP block for Q85:";
  const NEW_ROWS = [
    "| **Domain VIII's art, read (pass PP",
    "| **Friends' art and learning tools (pass PP",
    "| **Domain VIII's music, dance and pretending, read (pass PP",
    "| **Domain IX's moving, read (pass PP",
    "| **Domain IX's food, health and safety, read (pass PP",
    "| **Health is taught with no calorie target and no talk of weight (pass HM's own line",
    "| **Kindergarten's facts and safety lines are held true (pass PP",
    "| **How a pre-K lesson ends (pass PP",
    "| **No bank id is written twice (pass PP",
    "| **The whole rules test may run in three line ranges side by side while a pass is being built (pass PP",
    "| **What pass PP learned",
  ];
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8); const count = (t, s) => t.split(s).length - 1;
  const rowsOf = (h, b) => inside(h, b.name).split('\n').filter(Boolean);
  const judge = (a, h, ic) => { const faults = [];
    for (const b of BLOCKS) { const live = b.file === 'audit' ? a : ic; const lines = live.split('\n'); let last = -1;
      if (dig(inside(h, b.name)) !== b.digest) faults.push(`digest ${b.tag}`);
      if (count(live, b.note) !== rowsOf(h, b).length) faults.push(`notes ${b.tag}`);
      for (const r of rowsOf(h, b)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`${b.tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
        if (at[0] < last) faults.push(`${b.tag} out of order: ${r.slice(0, 40)}`); last = at[0];
        if (lines[at[0]] === r) faults.push(`unchanged ${b.tag}`); if (count(lines[at[0]], b.note) !== 1) faults.push(`note ${b.tag}: ${r.slice(0, 40)}`); } }
    if (!a.includes(NAMED)) faults.push('named');
    for (const t of NEW_ROWS) if (a.split('\n').filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t}`);
    return faults; };
  const live = judge(audit, hist, icNow);
  const flip = (name) => { const b = inside(hist, name); const at = Math.min(80, b.length - 1); return hist.replace(b, () => b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const back = (b, now) => { const r = rowsOf(hist, b)[0] || '\u0000'; return now.split('\n').map((l) => (l.startsWith(r.slice(0, 60)) ? r : l)).join('\n'); };
  const without = (t) => audit.split('\n').filter((l) => !l.startsWith(t)).join('\n');
  const on = (b, change) => (b.file === 'audit' ? [change(audit), hist, icNow] : [audit, hist, change(icNow)]);
  const PLANTS = [
    ...BLOCKS.map((b) => [`digest ${b.tag}`, audit, flip(b.name), icNow]), ...BLOCKS.map((b) => [`unchanged ${b.tag}`, ...on(b, (now) => back(b, now))]),
    ...BLOCKS.map((b) => [`note ${b.tag}`, ...on(b, (now) => now.replace(` ${b.note}`, ''))]), ['named', audit.replace(NAMED, ''), hist, icNow],
    ...NEW_ROWS.map((t) => [`new row: ${t}`, without(t), hist, icNow]),
  ];
  const plants = PLANTS.map(([want, a, h, ic]) => { const f = judge(a, h, ic); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/RULES-AUDIT-HISTORY.md keeps pass PP's three blocks: the ${rowsOf(hist, BLOCKS[0]).length} rows corrected under Q85, which the Q85 row names, the row on the flags Mikey's word changed, and INDEPENDENT-CHECKS' count of early questions, each as pass OO left it, found once and in file order, changed and carrying its note once; and the pass's ${NEW_ROWS.length} new rows, each once (${PLANTS.length} plants caught)`,
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) }));
})(); }
// Pass QQ's records (the pass's records engineer, REC): the rows of RULES-AUDIT that kindergarten's rebuilt Counting and the spelling test's new
// reader made stale were corrected under Mikey's answer to Q85, and INDEPENDENT-CHECKS' count of early questions with them. Each keeps the words
// pass PP left in docs/RULES-AUDIT-HISTORY.md's pass QQ blocks and carries a note saying which block; the Q85 row names them; the pass's new
// rows are each there once; and the two lines of CLAUDE.md that pass PP changed at Mikey's words on models keep their old words in
// docs/CLAUDE-HISTORY.md. One judge reads the live files and the plants, as pass PP's does.
{ await (async () => {
  const { createHash } = await import('node:crypto'); const readAt = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const claudeHist = readAt('docs/CLAUDE-HISTORY.md'); const manual = readAt('CLAUDE.md'); const hist = readAt('docs/RULES-AUDIT-HISTORY.md'); const audit = readAt('docs/RULES-AUDIT.md'); const icNow = readAt('docs/INDEPENDENT-CHECKS.md');
  const BLOCKS = [
    { name: 'RULES-AUDIT rows as pass PP left them, before pass QQ corrected them under Q85, word for word', digest: '10a153f2', tag: 'Q85', file: 'audit', note: "Corrected in place in pass QQ, under Mikey's answer to Q85, its pass PP words in docs/RULES-AUDIT-HISTORY.md's pass QQ block for Q85." },
    { name: 'INDEPENDENT-CHECKS lines as pass PP left them, before pass QQ corrected them, word for word', digest: '099ed8e9', tag: 'checks', file: 'ic', note: "Corrected in place in pass QQ, its pass PP words in docs/RULES-AUDIT-HISTORY.md's pass QQ block for INDEPENDENT-CHECKS." },
  ];
  const CLAUDE_OLD = { name: 'CLAUDE.md lines as pass OO left them, before pass PP changed them, word for word', digest: 'd987565f' };
  const NAMED = "Corrected in pass QQ, under Mikey's answer to Q85, each saying so, their pass PP words in docs/RULES-AUDIT-HISTORY.md's pass QQ block for Q85:";
  const NEW_ROWS = [
    "| **Kindergarten's Counting, read (pass QQ",
    "| **A number is traced the way handwriting programs teach it (pass QQ",
    "| **Kindergarten Counting's drawings are worked out from their numbers (pass QQ",
    "| **A lesson on a topic Texas teaches in another grade stays where it is, if it is accurate (Mikey",
    "| **Every wrong tap in kindergarten's Counting says why, and its reason is true (pass QQ",
    "| **A trick a child might learn is measured in every bank of a rebuilt lesson (pass QQ",
    "| **A number sentence on a button is said in words (pass QQ",
    "| **Two passes may ship as one (pass QQ",
    "| **What pass QQ learned",
  ];
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8); const count = (t, s) => t.split(s).length - 1;
  const rowsOf = (h, b) => inside(h, b.name).split('\n').filter(Boolean);
  const judge = (a, h, ic, ch = claudeHist, m = manual) => { const faults = [];
    const kept = inside(ch, CLAUDE_OLD.name); if (dig(kept) !== CLAUDE_OLD.digest || kept.split('\n').length !== 2 || kept.split('\n').some((l) => m.includes(l))) faults.push('CLAUDE lines');
    for (const b of BLOCKS) { const live = b.file === 'audit' ? a : ic; const lines = live.split('\n'); let last = -1;
      if (dig(inside(h, b.name)) !== b.digest) faults.push(`digest ${b.tag}`);
      if (count(live, b.note) !== rowsOf(h, b).length) faults.push(`notes ${b.tag}`);
      for (const r of rowsOf(h, b)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`${b.tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
        if (at[0] < last) faults.push(`${b.tag} out of order: ${r.slice(0, 40)}`); last = at[0];
        if (lines[at[0]] === r) faults.push(`unchanged ${b.tag}`); if (count(lines[at[0]], b.note) !== 1) faults.push(`note ${b.tag}: ${r.slice(0, 40)}`); } }
    if (!a.includes(NAMED)) faults.push('named');
    for (const t of NEW_ROWS) if (a.split('\n').filter((l) => l.startsWith(t)).length !== 1) faults.push(`new row: ${t}`);
    return faults; };
  const live = judge(audit, hist, icNow);
  const flip = (name) => { const b = inside(hist, name); const at = Math.min(80, b.length - 1); return hist.replace(b, () => b.slice(0, at) + (b[at] === 'x' ? 'y' : 'x') + b.slice(at + 1)); };
  const back = (b, now) => { const r = rowsOf(hist, b)[0] || '\u0000'; return now.split('\n').map((l) => (l.startsWith(r.slice(0, 60)) ? r : l)).join('\n'); };
  const without = (t) => audit.split('\n').filter((l) => !l.startsWith(t)).join('\n');
  const on = (b, change) => (b.file === 'audit' ? [change(audit), hist, icNow] : [audit, hist, change(icNow)]);
  const PLANTS = [
    ...BLOCKS.map((b) => [`digest ${b.tag}`, audit, flip(b.name), icNow]), ...BLOCKS.map((b) => [`unchanged ${b.tag}`, ...on(b, (now) => back(b, now))]),
    ...BLOCKS.map((b) => [`note ${b.tag}`, ...on(b, (now) => now.replace(` ${b.note}`, ''))]), ['named', audit.replace(NAMED, ''), hist, icNow],
    ['CLAUDE lines', audit, hist, icNow, claudeHist.replace(inside(claudeHist, CLAUDE_OLD.name), (x) => x.slice(1))], ['CLAUDE lines', audit, hist, icNow, claudeHist, `${manual}\n${inside(claudeHist, CLAUDE_OLD.name)}`],
    ...NEW_ROWS.map((t) => [`new row: ${t}`, without(t), hist, icNow]),
  ];
  const plants = PLANTS.map(([want, ...files]) => { const f = judge(...files); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/RULES-AUDIT-HISTORY.md keeps pass QQ's two blocks: the ${rowsOf(hist, BLOCKS[0]).length} rows corrected under Q85, which the Q85 row names, and INDEPENDENT-CHECKS' count of early questions, each as pass PP left it, found once and in file order, changed and carrying its note once; the pass's ${NEW_ROWS.length} new rows, each once; and CLAUDE.md's two lines on models as they stood until pass PP, word for word in docs/CLAUDE-HISTORY.md and no longer in CLAUDE.md (${PLANTS.length} plants caught)`,
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) }));
})(); }
// Pass QR's records (fixer FL, then records engineer REC): the rows of RULES-AUDIT that kindergarten's Letters and Science made stale were corrected
// under Mikey's answer to Q85, and two lines of INDEPENDENT-CHECKS with them. Each keeps the words pass QQ left in
// docs/RULES-AUDIT-HISTORY.md's pass QR blocks, carries a note saying which block, and the Q85 row names them; and the pass's new rows are each
// there once. Q163 stands in section 11 in one line and in the history in full, and part two's Running check.sh line as pass QQ left it is in
// docs/CLAUDE-HISTORY.md and no longer in part two. One judge reads the live files and the plants, as pass QQ's does.
{ await (async () => {
  const { createHash } = await import('node:crypto'); const readAt = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const hist = readAt('docs/RULES-AUDIT-HISTORY.md'); const audit = readAt('docs/RULES-AUDIT.md'); const icNow = readAt('docs/INDEPENDENT-CHECKS.md');
  const BLOCKS = [
    { name: 'RULES-AUDIT rows as pass QQ left them, before pass QR corrected them under Q85, word for word', digest: '60e2cfbc', tag: 'Q85', file: 'audit', note: "Corrected in place in pass QR, under Mikey's answer to Q85, its pass QQ words in docs/RULES-AUDIT-HISTORY.md's pass QR block for Q85." },
    { name: 'INDEPENDENT-CHECKS lines as pass QQ left them, before pass QR corrected them, word for word', digest: '271337a8', tag: 'checks', file: 'ic', note: "Corrected in place in pass QR, its pass QQ words in docs/RULES-AUDIT-HISTORY.md's pass QR block for INDEPENDENT-CHECKS." },
  ];
  const ASKED = { name: "RULES-AUDIT section 11's answered questions in pass QR, word for word", digest: '6b5c27a0' }; const Q163 = '- Q163. Answered in pass QR (Mikey: "Let\'s do guns in grade 3", ';
  const PART_OLD = { name: 'CLAUDE-PART-2.md line as pass QQ left it, before pass QR changed it, word for word', digest: '5281304b' }; const claudeHist = readAt('docs/CLAUDE-HISTORY.md'); const part2 = readAt('CLAUDE-PART-2.md');
  const NAMED = "Corrected in pass QR, under Mikey's answer to Q85, each saying so, their pass QQ words in docs/RULES-AUDIT-HISTORY.md's pass QR block for Q85:";
  const NEW_ROWS = [
    "| **Kindergarten's Letters, read (pass QR",
    "| **Kindergarten's Science, read (pass QR",
    "| **No one answer carries a bank (pass QR",
    "| **A reason tells the true cause (pass QR",
    "| **A course's order is written once, and the next lesson is found by its place (pass QR",
    "| **What pass QR learned",
    "| **check.sh runs in lanes (pass QR",
  ];
  const inside = (h, name) => { const a = h.indexOf(`<!-- ${name}: begin -->\n`); const b = h.indexOf(`\n<!-- ${name}: end -->`); return a < 0 || b < a ? '' : h.slice(a + `<!-- ${name}: begin -->\n`.length, b); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8); const count = (t, s) => t.split(s).length - 1;
  const rowsOf = (h, b) => inside(h, b.name).split('\n').filter(Boolean);
  const judge = (a, h, ic, ch = claudeHist, p2 = part2) => { const faults = [];
    if (dig(inside(h, ASKED.name)) !== ASKED.digest) faults.push('digest asked'); if (a.split('\n').filter((l) => l.startsWith(Q163)).length !== 1 || /\n- Q163\. Open/.test(a)) faults.push('Q163');
    const kept = inside(ch, PART_OLD.name); if (dig(kept) !== PART_OLD.digest || p2.includes(kept) || !p2.includes('./check.sh --lanes 3 > /tmp/check.log')) faults.push('part two');
    for (const b of BLOCKS) { const live = b.file === 'audit' ? a : ic; const lines = live.split('\n'); let last = -1;
      if (dig(inside(h, b.name)) !== b.digest) faults.push(`digest ${b.tag}`); if (count(live, b.note) !== rowsOf(h, b).length) faults.push(`notes ${b.tag}`);
      for (const r of rowsOf(h, b)) { const at = lines.map((l, i) => (l.startsWith(r.slice(0, 60)) ? i : -1)).filter((i) => i >= 0);
        if (at.length !== 1) { faults.push(`${b.tag} found ${at.length}: ${r.slice(0, 40)}`); continue; }
        if (at[0] < last) faults.push(`${b.tag} out of order: ${r.slice(0, 40)}`); last = at[0];
        if (lines[at[0]] === r) faults.push(`unchanged ${b.tag}`); if (count(lines[at[0]], b.note) !== 1) faults.push(`note ${b.tag}: ${r.slice(0, 40)}`); } }
    if (!a.includes(NAMED)) faults.push('named');
    for (const r of NEW_ROWS) if (a.split('\n').filter((l) => l.startsWith(r)).length !== 1) faults.push(`new row: ${r}`);
    return faults; };
  const live = judge(audit, hist, icNow);
  const flip = (name) => { const b = inside(hist, name); return hist.replace(b, () => b.slice(0, 80) + (b[80] === 'x' ? 'y' : 'x') + b.slice(81)); };
  const back = (b, now) => { const r = rowsOf(hist, b)[0] || '\u0000'; return now.split('\n').map((l) => (l.startsWith(r.slice(0, 60)) ? r : l)).join('\n'); };
  const on = (b, change) => (b.file === 'audit' ? [change(audit), hist, icNow] : [audit, hist, change(icNow)]);
  const PLANTS = [...BLOCKS.map((b) => [`digest ${b.tag}`, audit, flip(b.name), icNow]), ...BLOCKS.map((b) => [`unchanged ${b.tag}`, ...on(b, (now) => back(b, now))]), ...BLOCKS.map((b) => [`note ${b.tag}`, ...on(b, (now) => now.replace(` ${b.note}`, ''))]), ['named', audit.replace(NAMED, ''), hist, icNow],
    ['digest asked', audit, flip(ASKED.name), icNow], ['Q163', audit.split('\n').filter((l) => !l.startsWith(Q163)).join('\n'), hist, icNow], ['part two', audit, hist, icNow, claudeHist.replace(inside(claudeHist, PART_OLD.name), (x) => x.slice(1))], ['part two', audit, hist, icNow, claudeHist, `${part2}\n${inside(claudeHist, PART_OLD.name)}`],
    ...NEW_ROWS.map((r) => [`new row: ${r}`, audit.split('\n').filter((l) => !l.startsWith(r)).join('\n'), hist, icNow])];
  const plants = PLANTS.map(([want, ...files]) => { const f = judge(...files); return f.some((x) => x.startsWith(want)) ? '' : `${want}: ${f.join(' | ') || 'no fault'}`; });
  ok(`docs/RULES-AUDIT-HISTORY.md keeps pass QR's two blocks: the ${rowsOf(hist, BLOCKS[0]).length} rows corrected under Q85, which the Q85 row names, and INDEPENDENT-CHECKS' lines on the grown-up's card and on the early questions, each as pass QQ left it, found once and in file order, changed and carrying its note once; the pass's ${NEW_ROWS.length} new rows, each once; Q163 as it was asked, answered in one line in section 11; and part two's Running check.sh line as pass QQ left it, in docs/CLAUDE-HISTORY.md and no longer in part two (${PLANTS.length} plants caught)`,
    live.length === 0 && plants.every((x) => x === ''), JSON.stringify({ live: live.slice(0, 6), plants: plants.filter(Boolean) }));
})(); }

// Pass QU's one line corrected under Q85 (the stories line, once 31 of kindergarten's lessons had no story yet): its old words stand in the
// history by their digest, the live line is changed and carries its note once, the Q85 row names it, and the passes' new rows stand once each.
{ const { createHash } = await import('node:crypto'); const at = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const hist = at('docs/RULES-AUDIT-HISTORY.md'); const audit = at('docs/RULES-AUDIT.md'); const NAME = 'RULES-AUDIT row as pass QR left it, before pass QU corrected it under Q85, word for word'; const NOTE = "Corrected in place in pass QU, under Mikey's answer to Q85, its pass QR words in docs/RULES-AUDIT-HISTORY.md's pass QU block for Q85.";
  const NAMED = "Corrected in pass QU, under Mikey's answer to Q85, saying so,"; const START = "- **Stories and Let's Read:** ";
  const NEW = ["| **A course that needs a parent's consent never opens by itself (pass QT", "| **Kindergarten's courses, whole since pass QU", '| **A true thing is never called wrong because it fits', '| **What passes QS, QT and QU learned'];
  const judge = (a, h) => { const from = h.indexOf(`<!-- ${NAME}: begin -->\n`); const to = h.indexOf(`\n<!-- ${NAME}: end -->`); const kept = from < 0 || to < from ? '' : h.slice(from + `<!-- ${NAME}: begin -->\n`.length, to);
    const live = a.split('\n').filter((l) => l.startsWith(START)); const faults = [];
    if (createHash('sha256').update(kept, 'utf8').digest('hex').slice(0, 8) !== '5ca23849') faults.push('digest'); if (live.length !== 1 || live[0] === kept) faults.push('unchanged');
    if (a.split(NOTE).length !== 2 || !(live[0] || '').includes(NOTE)) faults.push('note'); if (!a.includes(NAMED)) faults.push('named');
    for (const r of NEW) if (a.split('\n').filter((l) => l.startsWith(r)).length !== 1) faults.push(`row ${r.slice(4, 30)}`); return faults.join(); };
  const old = hist.slice(hist.indexOf(`<!-- ${NAME}: begin -->\n`) + `<!-- ${NAME}: begin -->\n`.length, hist.indexOf(`\n<!-- ${NAME}: end -->`));
  const plants = [judge(audit, hist.replace(old, () => 'x' + old)) === 'digest', judge(audit.split('\n').map((l) => (l.startsWith(START) ? old : l)).join('\n'), hist) === 'unchanged,note', judge(audit.replace(NAMED, ''), hist) === 'named',
    NEW.every((r) => judge(audit.split('\n').filter((l) => !l.startsWith(r)).join('\n'), hist) === `row ${r.slice(4, 30)}`)];
  ok("docs/RULES-AUDIT-HISTORY.md keeps the stories line pass QU corrected as pass QR left it, the live line changed and carrying its note once, the Q85 row naming it, and the new rows of passes QS, QT and QU each once (a digest broken, the old line put back, the name taken out and each row taken out, planted, caught)", judge(audit, hist) === '' && plants.every(Boolean), JSON.stringify([judge(audit, hist), plants])); }
// Pass QU's second set of records: Q164, Q165 and Q166, answered on their cards before the delivery, each in one line in section 11 and in
// full in the history; and the two rows fixer MF's mend of grade 1's bare vowels made stale, their old words kept there. Each block is held
// by its digest, and every fault is planted.
{ const { createHash } = await import('node:crypto'); const at = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8'); const hist = at('docs/RULES-AUDIT-HISTORY.md'); const audit = at('docs/RULES-AUDIT.md');
  const BLOCKS = [["RULES-AUDIT section 11's answered questions in pass QU, word for word", '1ddc4f53'], ["RULES-AUDIT rows as pass QR left them, before pass QU's records corrected them under Q85, word for word", '2847ed20']];
  const NOTE = "Corrected in place in pass QU's records, under Mikey's answer to Q85, its earlier words in docs/RULES-AUDIT-HISTORY.md's second pass QU block for Q85.";
  const LINES = ['- Q164. Answered in pass QU (Mikey: option A on its card, "Leave the lesson as it is", ', '- Q165. Answered in pass QU (Mikey: option A on its card, "Show a note when assigning", ', '- Q166. Answered in pass QU (Mikey: option A on its card, "Keep the gentle line", '];
  const inside = (h, n) => { const o = `<!-- ${n}: begin -->\n`; const i = h.indexOf(o); const j = h.indexOf(`\n<!-- ${n}: end -->`); return i < 0 || j < i ? '' : h.slice(i + o.length, j); };
  const judge = (a, h) => { const faults = BLOCKS.flatMap(([n, d], i) => (createHash('sha256').update(inside(h, n), 'utf8').digest('hex').slice(0, 8) === d ? [] : [`digest ${i}`])); const live = a.split('\n');
    for (const l of LINES) if (live.filter((x) => x.startsWith(l) && / Its rule lives in /.test(x)).length !== 1 || a.includes(`\n${l.slice(0, 7)} Open`)) faults.push(l.slice(2, 6));
    if (live.filter((x) => x.split(NOTE).length === 2).length !== 2 || inside(hist, BLOCKS[1][0]).split('\n').some((r) => live.includes(r))) faults.push('rows'); return faults.join(); };
  const flip = (n) => { const b = inside(hist, n); return hist.replace(b, () => 'x' + b); };
  const plants = [judge(audit, flip(BLOCKS[0][0])) === 'digest 0', judge(audit, flip(BLOCKS[1][0])) === 'digest 1', judge(audit.replace(NOTE, ''), hist) === 'rows',
    LINES.every((l) => judge(audit.replace(l, () => `${l.slice(0, 7)} Open (`), hist) === l.slice(2, 6))];
  ok("docs/RULES-AUDIT-HISTORY.md keeps Q164, Q165 and Q166 as they were asked, each answered in one line in section 11, and the two rows on grade 1's bare vowels as pass QR left them, each changed and carrying its note once (each digest broken, a note taken out and each answer turned back to Open, planted, caught)", judge(audit, hist) === '' && plants.every(Boolean), JSON.stringify([judge(audit, hist), plants])); }
// Pass QV's records: the lines and rows made stale by grade 1's rebuild, their pass QU words in the history by a digest, each live line changed, the
// five that are rows or lines of their own carrying the note once, and the Q85 row naming them; CLAUDE.md's line on the read at a pass's start as pass QR
// left it, in docs/CLAUDE-HISTORY.md by its digest; the pass's new rows, each once; and Q167 as it was asked, by its digest, answered in one line in section 11. Every fault is planted.
{ const { createHash } = await import('node:crypto'); const at = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8'); const hist = at('docs/RULES-AUDIT-HISTORY.md'); const audit = at('docs/RULES-AUDIT.md'); const manual = at('docs/CLAUDE-HISTORY.md');
  const ROWS = 'RULES-AUDIT rows as pass QU left them, before pass QV corrected them under Q85, word for word'; const LINE = 'CLAUDE.md line as pass QR left it, before pass QV changed it, word for word';
  const NOTE = "Corrected in place in pass QV, under Mikey's answer to Q85, its pass QU words in docs/RULES-AUDIT-HISTORY.md's pass QV block for Q85."; const NAMED = "Corrected in pass QV, under Mikey's answer to Q85, their pass QU words in";
  const ASKED = "RULES-AUDIT section 11's answered questions in pass QV, word for word"; const Q167 = '- Q167. Answered in pass QV (Mikey: option A on its card, "Gentle and true", ';
  const NEW = ["| **Grade 1's math, reading, writing and speaking, whole since pass QV", '| **What pass QV learned', '| **Finishing a course opens its next one once (pass QV', '| **A course that became two stays whole for a child who had it (pass QV', '| **The rules are read before anything is built, and Opus reads them'];
  const inside = (h, n) => { const o = `<!-- ${n}: begin -->\n`; const i = h.indexOf(o); const j = h.indexOf(`\n<!-- ${n}: end -->`); return i < 0 || j < i ? '' : h.slice(i + o.length, j); };
  const dig = (x) => createHash('sha256').update(x, 'utf8').digest('hex').slice(0, 8);
  const judge = (a, h, m) => { const faults = []; const live = a.split('\n'); if (dig(inside(h, ROWS)) !== '414787d3') faults.push('digest'); if (dig(inside(m, LINE)) !== '13785857') faults.push('manual');
    if (dig(inside(h, ASKED)) !== '2cc25259') faults.push('asked'); if (live.filter((l) => l.startsWith(Q167) && / Its rule lives in /.test(l)).length !== 1 || a.includes('\n- Q167. Open')) faults.push('Q167');
    if (inside(hist, ROWS).split('\n').some((r) => live.includes(r))) faults.push('unchanged'); if (live.filter((l) => l.split(NOTE).length === 2).length !== 5 || a.split(NOTE).length !== 6) faults.push('note'); if (!a.includes(NAMED)) faults.push('named');
    for (const r of NEW) if (live.filter((l) => l.startsWith(r)).length !== 1) faults.push(`row ${r.slice(4, 30)}`); return faults.join(); };
  const old = inside(hist, ROWS); const back = old.split('\n')[2];
  const plants = [judge(audit, hist.replace(old, () => 'x' + old), manual) === 'digest', judge(audit, hist, manual.replace(inside(manual, LINE), (x) => 'x' + x)) === 'manual', judge(audit + '\n' + back, hist, manual) === 'unchanged',
    judge(audit, hist.replace(inside(hist, ASKED), (x) => 'x' + x), manual) === 'asked', judge(audit.replace(Q167, () => '- Q167. Open ('), hist, manual) === 'Q167',
    judge(audit.replace(NOTE, ''), hist, manual) === 'note', judge(audit.replace(NAMED, ''), hist, manual) === 'named', NEW.every((r) => judge(audit.split('\n').filter((l) => !l.startsWith(r)).join('\n'), hist, manual).includes(`row ${r.slice(4, 30)}`))];
  ok(`docs/RULES-AUDIT-HISTORY.md keeps the ${old.split('\n').length} lines pass QV corrected as pass QU left them, five carrying their note once and the Q85 row naming all; docs/CLAUDE-HISTORY.md keeps CLAUDE.md's line on the start read; and the pass's ${NEW.length} new rows stand once each; and Q167 is kept as it was asked and answered in one line (a digest broken in each, an old line put back, Q167 turned back to Open, a note and the name taken out and each row taken out, planted, caught)`, judge(audit, hist, manual) === '' && plants.every(Boolean), JSON.stringify([judge(audit, hist, manual), plants])); }
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (CLAUDE.md, 2026-09-23)
