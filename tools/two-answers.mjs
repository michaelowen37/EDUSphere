// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// -----------------------------------------------------------------------------------------------------------------
// A second right answer, looked for (pass QW, BKX; Claude's design from the flow review of December 29, 2026).
//
// In plain terms: the fault that readers find most is a wrong choice that is right too. A child taps it, is told no, and was not wrong.
// It hides because most banks draw their wrong choices by chance: a reader who sees five questions of a bank may never meet the one
// where the second right answer is offered, and a reader who sees the key reads the wrong choices as wrong. So this tool prints each
// bank as a table: every different question of it, and beside each question every choice it is ever offered with, in the order of the
// alphabet, and no key. The reader marks each choice that could be true, as a child who wants it to be true would, and any question with
// two marks is a finding to look at. Pictures are put in words by the app's own describeChoice, as a screen reader says them.
//
// What it cannot do: it does not know what is true, so it never says a bank is clean. One thing it can see alone: a question with the
// very same words, picture and choices whose answer is one choice in one deal and another in the next. It names those at the end of a bank.
//
// Run: node tools/two-answers.mjs <bank, lesson or course id ...> [--seeds 1500] [--whole 40] [--some 12] [--tree <folder>] [--key]
//   a bank of --whole different questions or fewer is printed whole; a bigger one prints --some of them, as unlike one another as its
//   seeds give, and says "N of M". --key prints the answers too, after each bank, for the look at the rows a reader marked.
//   Letters stand for choices only where that makes the table shorter; the list above the table says which is which.
//      node tools/two-answers.mjs --rules   the five faults a script can see, over pre-K 3 to grade 1 (below); exit code 1 when one stands
//      node tools/two-answers.mjs --lists   two lists for a reader, never a fault by themselves: reasons with no new word, and who questions of names alone
// Exit code 0 (it reports; the reader decides), or 2 for an id that is no bank, lesson or course.
// --selftest: six second right answers that readers found in passes QV and QW, each in words near those it stood in, dealt by chance as
// its bank dealt it: five are in the table with both right choices on one line, and the sixth, from a bank of thousands, is not, which
// is what N of M warns of; the packs' five questions show fewer; and the table never prints a key unless asked.
// -----------------------------------------------------------------------------------------------------------------
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve, join, dirname } from 'node:path';

const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
// A choice in words: the app's own words for it, or its drawing key after a question mark where the app has none.
const said = (L, c, q) => { const s = String(c); const d = clean(L.describeChoice(s, q)); return d === s && /^[a-z]+:/.test(s) ? '?' + s : d; };

// A question's picture in words, whatever holds it: one drawing, several side by side, a pair, a row, a picture graph or print.
export function seen(L, v) {
  if (!v) return '';
  if (v.kind === 'pair') return `${seen(L, v.a)} ${v.stack ? 'above' : 'beside'} ${seen(L, v.b)}`;
  if (v.kind === 'row' && Array.isArray(v.items)) return v.items.map((x) => seen(L, x)).join(', ');
  if (v.kind === 'icon' || v.kind === 'pic') return said(L, `icon:${v.name}`);
  if (v.kind === 'picto') return 'graph: ' + v.rows.map((r) => `${r.count} ${r.icon}`).join(', ');
  if (v.kind === 'print') return `printed: ${v.text}`;
  if (v.kind === 'dots') return `${v.count} dots`;
  if (typeof v.show === 'string') return v.show.split('+').map((p) => said(L, `${v.kind}:${p}`)).join(' + ');
  return '?' + JSON.stringify(v).slice(0, 160);
}

// Every different question of a bank over its seeds, each with every choice it is offered with. Two questions are the same here when
// their words and their picture are, whatever their answer. Where the answer of one question turns with its choices (Which of these came
// last?), each set of choices is a question of its own, since only the set says what is asked.
export function gather(make, seeds) {
  const rows = new Map(); let type = '';
  for (let s = 1; s <= seeds; s++) {
    const q = make(s); if (!q) continue; type = q.type;
    const k = JSON.stringify([q.story || '', q.prompt || '', q.visual || null]); const set = (q.choices || []).map(String).sort().join('|');
    if (!rows.has(k)) rows.set(k, new Map()); const sets = rows.get(k);
    if (!sets.has(set)) sets.set(set, { q, choices: new Map(), keys: new Set() });
    const r = sets.get(set); r.keys.add(String(q.answer)); for (const c of q.choices || []) r.choices.set(String(c), q);
  }
  const out = [];
  for (const sets of rows.values()) { const all = [...sets.values()]; const keys = new Set(all.flatMap((r) => [...r.keys]));
    if (keys.size > 1) out.push(...all); else out.push({ q: all[0].q, choices: new Map(all.flatMap((r) => [...r.choices])), keys }); }
  return { rows: out, type };
}

// Some questions of a big bank, each next one sharing the least words, picture and choices with those already taken.
function some(rows, n) {
  const left = [...rows]; const got = []; const used = new Map(); const times = (k) => used.get(k) || 0;
  const marks = (r) => [`p${r.q.prompt}`, `s${r.q.story}`, `v${JSON.stringify(r.q.visual)}`, ...[...r.keys].map((k) => `k${k}`)];
  while (got.length < n && left.length) { let best = 0; let low = Infinity; left.forEach((r, i) => { const w = marks(r).reduce((t, k) => t + times(k), 0); if (w < low) { low = w; best = i; } }); const r = left.splice(best, 1)[0]; got.push(r); for (const k of marks(r)) used.set(k, times(k) + 1); }
  return got;
}

const letter = (i) => (i < 26 ? String.fromCharCode(97 + i) : letter(Math.floor(i / 26) - 1) + String.fromCharCode(97 + (i % 26)));

// One bank as a table: its name and count, the words every row shares, then a line a question with its choices, and no key.
export function table(L, id, make, { seeds = 1500, whole = 40, some: few = 12, key = false } = {}) {
  const { rows, type } = gather(make, seeds); if (!rows.length) return { text: `${id}: no questions`, rows: 0, shown: 0, turned: 0 };
  const kept = rows.length <= whole ? rows : some(rows, few); const out = [];
  const order = type === 'order' || rows.some((r) => r.q.pick); const tap = rows.some((r) => r.choices.size);
  const words = (r) => [...r.choices].map(([c, q]) => said(L, c, q)).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  // The question's words, with a part that every row shares said once above the table.
  const one = (f) => (kept.length > 1 && kept.every((r) => clean(f(r)) === clean(f(kept[0]))) ? clean(f(kept[0])) : '');
  const prompt = one((r) => r.q.prompt); const story = one((r) => r.q.story);
  const lists = kept.map(words); const all = [...new Set(lists.flat())].sort(); const flat = lists.reduce((t, l) => t + l.join(' / ').length, 0);
  const same = kept.length > 1 && lists.every((l) => l.join('|') === lists[0].join('|'));
  const coded = !same && all.reduce((t, c) => t + c.length + 6, 0) + lists.reduce((t, l) => t + 2 * Math.min(l.length, all.length - l.length + 1), 0) < 0.9 * flat;
  const code = new Map(all.map((c, i) => [c, letter(i)]));
  out.push(`## ${id}, ${kept.length === rows.length ? `all ${rows.length}` : `${kept.length} of ${rows.length}`}${order ? ', tapped in order' : ''}${tap ? '' : ', no choices to tap'}${story ? ` | ${story}` : ''}${prompt ? ` | ${prompt}` : ''}${same ? ` | choices: ${lists[0].join(' / ')}` : ''}`);
  if (coded) out.push('choices: ' + all.map((c) => `(${code.get(c)}) ${c}`).join(' '));
  // A question offered with every choice of the table, or all but a few, says so in fewer words.
  const letters = (l) => { const out2 = all.filter((c) => !l.includes(c)); return !out2.length ? 'all' : out2.length < l.length - 1 ? 'all but ' + out2.map((c) => code.get(c)).join(' ') : l.map((c) => code.get(c)).join(' '); };
  kept.forEach((r, i) => { const pic = seen(L, r.q.visual); const ask = [pic ? `[${pic}]` : '', story ? '' : clean(r.q.story), prompt ? '' : clean(r.q.prompt)].filter(Boolean).join(' ');
    out.push(`${i + 1}. ${ask || '(as above)'}${same || !tap ? '' : ` => ${coded ? letters(lists[i]) : lists[i].join(' / ')}`}`); });
  const turned = order ? [] : rows.filter((r) => r.keys.size > 1);
  if (turned.length) out.push(`!! ${turned.length} question${turned.length === 1 ? '' : 's'} with two answers for the same choices: ` + turned.slice(0, 4).map((r) => `"${clean(`${r.q.story || ''} ${r.q.prompt}`)}" ${words(r).join(' / ')}`).join('; '));
  if (key) out.push('Key: ' + kept.map((r, i) => `${i + 1} ${[...r.keys].map((k) => (order ? k : said(L, k, r.q))).join(' or ')}`).join(' | '));
  return { text: out.join('\n'), rows: rows.length, shown: kept.length, turned: turned.length, lists, asks: kept.map((r) => clean(`${r.q.story || ''} ${r.q.prompt}`)) };
}

// The banks an id names: a bank itself, a lesson's banks or every lesson's of a course, in the order a child meets them.
export function banksOf(L, id) {
  const course = L.COURSES.find((c) => c.id === id); if (course) return course.modules.flatMap((m) => m.generators.map((g) => [m, g]));
  const mod = L.COURSES.flatMap((c) => c.modules).find((m) => m.id === id); if (mod) return mod.generators.map((g) => [mod, g]);
  return Object.hasOwn(L.GENERATORS, id) ? [[null, id]] : null;
}

// Six second right answers readers found, each in the words it had, with the wrong choices its bank drew from and how many it dealt.
// both: the key, and the choice that was right as well. say is the reader's reason.
export const PAST = [
  { was: 'qwg-riddle, texas-on-the-map (GX3, M1)', prompt: 'What am I?', rows: [['Hardly any rain falls on me. Low bushes and cactus grow here.', 'The Chihuahuan Desert'], ['Bring lots of water if you visit. The sun is hot, and my land is very dry.', 'The Chihuahuan Desert'], ['I am a city. I am in the far west of Texas, right by a big river.', 'El Paso'], ['I am full of water, and I run past El Paso.', 'The Rio Grande'], ['I am a state, and Mexico is south of me.', 'Texas'], ['Spin me around!', 'A globe']], pool: ['The Chihuahuan Desert', 'El Paso', 'The Rio Grande', 'Texas', 'North America', 'A globe'], deal: 2, both: ['Hardly any rain falls on me.', 'The Chihuahuan Desert', 'El Paso'], say: 'the lesson says El Paso is in the desert and hardly any rain falls there' },
  { was: 'qwd-water-leaf, puddle-to-ocean (GX2)', prompt: 'There is no wind. What does it do?', rows: [['A leaf falls on a puddle.', 'It stays about where it is'], ['A leaf falls on a creek.', 'It rides away'], ['A leaf falls on the ocean, past the place where waves break.', 'It goes up and down on waves']], pool: ['It stays about where it is', 'It rides away', 'It goes up and down on waves'], deal: 2, both: ['A leaf falls on the ocean', 'It goes up and down on waves', 'It stays about where it is'], say: 'a wave passes under a floating thing, which stays about where it is' },
  { was: 'qwt-clap-when, listen-and-answer (GX2)', prompt: 'What do you do?', rows: [['The singer calls, clap with me!', 'Clap along with the beat'], ['The song is over.', 'Clap now'], ['The singer sings softly, all alone.', 'Wait and listen']], pool: ['Clap now', 'Clap along with the beat', 'Wait and listen'], deal: 2, both: ['The singer calls', 'Clap along with the beat', 'Clap now'], say: 'the lesson says you can clap now, along with the beat' },
  { was: 'qwo-june-why, juneteenth (GX5)', prompt: 'Why did it take so long?', rows: [['After the news came to Galveston, it still took weeks and months to reach other towns.', 'News went by horse and by foot'], ['The news took more than two years to come to Texas.', 'Texas was far, and the war went on']], pool: ['People liked to keep it secret', 'Nobody could read', 'The clocks were wrong', 'It was too cold'], deal: 2, both: ['After the news came', 'News went by horse and by foot', 'People liked to keep it secret'], say: 'the lesson says some knew and did not tell' },
  { was: 'qvr7-ed-line, now-or-done (GA3, M3)', prompt: 'Which word fits?', rows: [['Yes, we are ___.', 'resting', ['rest', 'rested']], ['Last night, we ___.', 'rested', ['rest', 'resting']], ['We ___ every day.', 'rest', ['rested', 'resting']]], both: ['Yes, we are', 'resting', 'rested'], say: 'yes, we are rested, is a good sentence' },
  // The one the table does not show: this bank had 4,492 different questions, so a reader is shown some of them, and ring stood in a row that
  // rhymes with king on 38 of 60,000 seeds. A bank this big needs a rule in the code (its rhymes named), not a reader.
  { was: 'qvr3-next, same-end-same-start (GA3, M2)', prompt: 'Which word comes next in the row?', big: true, rows: [...'mat pop mug jet ran wig sat drop tug log ten bin sun top cap bed kit rub hen lid mud job van zip hug net fox jar bus sob rag pen dig cot tin fan web hum lap vet'.split(' ').flatMap((a) => [1, 2, 3].map((n) => [`Row ${n} that rhymes with ${a}.`, a])), ['Bring. Wing. King.', 'sing']], pool: ['cup', 'red', 'fish', 'ring', 'leaf', 'duck', 'moon', 'sock', 'game', 'nest', 'dog', 'lamp', 'gate', 'pin', 'road', 'shell', 'corn', 'bike', 'hill', 'jam'], deal: 2, both: ['Bring. Wing. King.', 'sing', 'ring'], say: 'ring rhymes with king' },
];
// A bank made from one of them: its rows by turns and its wrong choices by chance from its pool, as the app's banks deal.
export const pastBank = (p) => (seed) => {
  let x = (seed * 2654435761) >>> 0; const rnd = (n) => { x = (Math.imul(x ^ (x >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return ((x ^ (x >>> 13)) >>> 0) % n; };
  const [story, answer, own] = p.rows[rnd(p.rows.length)]; const pool = (own || p.pool).filter((c) => c !== answer); const wrong = [];
  while (wrong.length < Math.min(own ? own.length : p.deal, pool.length)) { const c = pool[rnd(pool.length)]; if (!wrong.includes(c)) wrong.push(c); }
  const choices = [answer, ...wrong]; choices.push(...choices.splice(0, rnd(choices.length))); return { type: 'made', story, prompt: p.prompt, choices, answer };
};

export function selftest(L) {
  let pass = 0; let fail = 0; const ok = (good, name) => { if (good) pass += 1; else { fail += 1; console.log('  FAIL', name); } };
  // A question's line holds both right choices, so a reader of that line can mark two.
  const holds = (t, p) => t.asks.some((a, i) => a.startsWith(p.both[0]) && t.lists[i].includes(p.both[1]) && t.lists[i].includes(p.both[2]));
  let seenHere = 0; let seenFive = 0;
  for (const p of PAST) { const t = table(L, 'past', pastBank(p)); const here = holds(t, p); if (here) seenHere += 1;
    ok(here === !p.big, `the table ${p.big ? 'cannot show (too many questions to print)' : 'shows'} both right answers of ${p.was}`); ok(!/Key:/.test(t.text), `no key is printed for ${p.was}`);
    // The packs' way: five questions of the bank, each with the choices of its own deal.
    const five = []; const met = new Set(); for (let s = 1; five.length < 5 && s <= 600; s++) { const q = pastBank(p)(s); if (!met.has(q.story)) { met.add(q.story); five.push(q); } }
    if (five.some((q) => q.story.startsWith(p.both[0]) && q.choices.includes(p.both[1]) && q.choices.includes(p.both[2]))) seenFive += 1; }
  ok(seenHere === 5 && PAST.length === 6, `${seenHere} of 6 shown`); ok(seenFive < seenHere, `five questions a bank show fewer (${seenFive})`);
  // The one kind it sees alone: the same words and choices with two answers. Its near misses are not named: an answer that turns with the
  // choices shown (Which came last?), and those questions stand apart, each with its own choices.
  const turn = (s) => ({ type: 'made', story: null, prompt: 'Which is warm?', choices: s % 2 ? ['a coat', 'a hat', 'a fan'] : ['a hat', 'a coat', 'a fan'], answer: s % 2 ? 'a coat' : 'a hat' });
  const last = (s) => ({ type: 'made', story: null, prompt: 'Which of these came last?', choices: s % 2 ? ['one', 'two'] : ['two', 'three'], answer: s % 2 ? 'two' : 'three' });
  ok(table(L, 'turn', turn).turned === 1, 'two answers for the same choices are named'); const lt2 = table(L, 'last', last); ok(lt2.turned === 0 && lt2.rows === 2, 'an answer that turns with its choices is not, and each set of choices has a line');
  // A bank past the whole count says how many of how many, and the key is printed only when asked.
  const big = (s) => ({ type: 'made', story: null, prompt: `What is ${s % 60} and 1?`, choices: ['1', '2'], answer: '1' }); const b = table(L, 'big', big);
  ok(/12 of 60/.test(b.text) && b.shown === 12, 'a big bank says N of M'); ok(/Key: 1 /.test(table(L, 'big', big, { key: true }).text), 'the key is printed when asked');
  // A letter table says the same choices as a plain one, and real banks, lessons and courses are found by their ids.
  const long = PAST[0]; const lt = table(L, 'long', pastBank({ ...long, pool: long.pool.map((c) => c) })); ok(lt.lists.flat().every((c) => lt.text.includes(c)), 'every choice is in the table');
  const first = L.COURSES[0]; ok(banksOf(L, first.id).length >= banksOf(L, first.modules[0].id).length && banksOf(L, first.modules[0].generators[0]).length === 1 && banksOf(L, 'no-such-id') === null, 'an id names a course, a lesson or a bank');
  console.log(`second right answers shown: ${seenHere} of 6 by the table, ${seenFive} of 6 by five questions a bank`); console.log(`two-answers self-test: ${pass} passed, ${fail} failed`); return fail;
}

// -----------------------------------------------------------------------------------------------------------------
// Five faults a script can see with the key in hand (pass QZ, the cross-check of pre-K 3 to grade 1). In plain terms: a cold read of twenty lessons found
// five with a fault, four of them a second choice a child can fairly defend, and every one had passed a reader who saw the key. Each rule below is
// one of those faults, read over every question of a bank; the rules test runs them over the whole band, with the old words planted.
//   order    a question asking later, earlier, before or after (never right after, just before or next) offers one true choice, by the bank's own list
//   steps    a row called an algorithm leaves out no step between its first and its last
//   missing  a run of numbers never asks which number is missing, since every number not said is; it asks which was skipped, and offers one such
//   sameEar  two questions with the same words to the ear, one picture and the same choices have one answer, but where the voice is the lesson
//   broken   a reason never takes a choice that is a whole sentence as its subject (They wanted colder weather is not it.)
// A question is a plain row { bank, q, why } (rowsOf), why each wrong choice's sentence as it is said.
export const BAND = ['PK3', 'PK4', 'K', '1'];
export const rowsOf = (L, id, seeds = 150) => { const seen = new Map(); for (let s = 1; s <= seeds; s += 1) { const q = L.generateQuestion(id, s); if (q.type !== 'choice') continue;
  const k = JSON.stringify([q.story, q.prompt, q.answer, [...q.choices].sort(), q.visual]); if (!seen.has(k)) seen.set(k, { bank: id, q, why: Object.entries(q.whyNot || {}).map(([c, e]) => [c, said(L, c, q), L.whyNotSentence(e)]) }); } return [...seen.values()]; };
// The lists. A day's list is the app's own; the four tales of kindergarten's history are written out here from their lessons' lines, each with the
// words a question names its things by, so the reading never leans on the bank it reads.
const TALES = {
  'ck-sea-order': [['sea.leave', /left Spain/], ['sea.sail', /open ocean/], ['sea.reach', /island/]],
  'ck-gw-when': [['gw.boy', /a boy/], ['gw.general', /a general/], ['gw.president', /the president/]],
  'qxd-flag-order': [['ross.visit', /men came/], ['ross.snip', /cut the star|sewed the flag/], ['ross.ship', /flag went up/]],
  'ck-tex-when': [['tex.mexico', /part of Mexico/], ['tex.own', /its own country/], ['tex.state', /a state/]],
};
// Read one by one in pass QZ: the words before, after or later stand in the question, and only one thing offered ever happened there, or only two
// are offered and one is the earlier. A new bank that asks so joins this set only after such a read, or it goes in a list above.
const ORDER_TOLD = new Set(['p3-focus-first', 'p3-act-then', 'p3-day-told', 's1-stars', 'qxk-bug-next', 'qvs4-kind-word', 'p3-join-not-now', 'p3-fuel-before', 'sk-plant-which', 'sk-cast-read', 'qwa-first', 'ck-sea-facts', 'qxd-port-then',
  'qwh-which-source', 'qwj-ona-facts', 'qwm-com-facts', 'qwn-trav-facts', 'qwp-gush-facts', 'qwq-ruby-facts', 'qxk-warm-safe', 'agk-grow-ripe', 'p4-wx-day', 'p4-life-first', 'p4-again-become', 'p4-steps-tips']);
const ORDER_ASK = /^(?:Which|What|How)\b(?: \w+)?(?: \w+)? (?:comes?|came|happened|was|does|did|do|will)\b.*\b(?:later|earlier|before|after)\b/;
const NEAR_ASK = /\b(?:right|just) (?:before|after)\b|\bcomes? next\b/;
export function orderFaults(L, rows, todo = null) {
  const out = []; const days = { 'p3-day-later': L.OM1_DAY3, 'p4-day-next': L.OM1_DAY4, 'p4-day-before': L.OM1_DAY4 };
  for (const { bank, q } of rows) { if (!ORDER_ASK.test(q.prompt) || NEAR_ASK.test(q.prompt)) continue; let ok = null; const at = (x) => (list) => list.indexOf(x);
    if (days[bank]) { const day = days[bank]; const now = at(q.visual.show[0])(day); const up = /\b(?:later|after)\b/.test(q.prompt); ok = (c) => { const i = day.indexOf(String(c).slice(4)); return up ? i > now : i >= 0 && i < now; }; }
    else if (TALES[bank]) { const tale = TALES[bank]; const bound = (w) => { const m = new RegExp(`\\b${w}\\b(.*?)(?=\\b(?:and )?(?:before|after)\\b|\\?)`).exec(q.prompt); return m ? tale.findIndex(([, re]) => re.test(m[1])) : null; };
      const lo = bound('after'); const hi = bound('before'); if (lo === -1 || hi === -1) { out.push(`${bank}: a thing its list does not know: ${q.prompt}`); continue; } ok = (c) => { const i = tale.findIndex(([t]) => String(c) === `civic:${t}`); return i >= 0 && (lo === null || i > lo) && (hi === null || i < hi); }; }
    else { if (todo && !ORDER_TOLD.has(bank)) todo.add(bank); continue; }
    const right = q.choices.filter(ok); if (right.length !== 1 || right[0] !== q.answer) out.push(`${bank}: ${clean(`${q.story || ''} ${q.prompt}`)} ${right.map((c) => said(L, c, q)).join(' and ')}`); }
  return out; }
// A row of steps is steps.<step>.<step>...; the job is the list in QST1_JOBS that holds them all.
export const stepFaults = (L, rows) => rows.filter(({ q }) => /\b(?:is an algorithm|are the steps) for\b/.test(q.prompt) && /steps\./.test(q.answer)).filter(({ q }) => { const row = String(q.answer).replace(/^.*steps\./, '').split('.'); const job = Object.values(L.QST1_JOBS).find((j) => row.every((s) => j.includes(s)));
  return !job || row.some((s, i) => i && job.indexOf(s) !== job.indexOf(row[i - 1]) + 1); }).map(({ bank, q }) => `${bank}: ${q.prompt} ${q.answer}`);
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']; const TENS = { twenty: 20, thirty: 30 };
const numberIn = (w) => { const t = String(w).toLowerCase(); if (/^\d+$/.test(t)) return Number(t); if (ONES.includes(t)) return ONES.indexOf(t); const [a, b] = t.split('-'); return TENS[a] === undefined ? null : TENS[a] + (b ? ONES.indexOf(b) : 0); };
export const missingFaults = (rows) => rows.filter(({ q }) => /\bnumber\b.*\b(?:missing|left out|skip)/.test(q.prompt)).filter(({ q }) => { const run = (String(q.story || '').match(/[A-Za-z]+-[a-z]+|[A-Za-z]+|\d+/g) || []).map(numberIn).filter((n) => n !== null); if (run.length < 3) return false;
  const unsaid = q.choices.filter((c) => numberIn(c) !== null && !run.includes(numberIn(c))); const inside = unsaid.filter((c) => numberIn(c) > Math.min(...run) && numberIn(c) < Math.max(...run));
  return (/skip/.test(q.prompt) ? inside : unsaid).length !== 1; }).map(({ bank, q }) => `${bank}: ${q.story} ${q.prompt} ${q.choices.join(', ')}`);
// The lessons on how a voice says a thing: the voice is what they ask about, so there the ear alone decides.
export const VOICE_BANKS = new Set(['p3-tone-highlow', 'p3-tone-strong', 'p3-tone-who', 'p4-tone-feel', 'p4-tone-strong', 'qvr4-like-how']);
const heardWords = (t) => (clean(t).toLowerCase().match(/[a-z0-9']+/g) || []).join(' ');
export const sameEarFaults = (rows) => { const seen = new Map(); const out = []; for (const { bank, q } of rows) { if (VOICE_BANKS.has(bank)) continue; const k = `${bank}|${heardWords(`${q.story || ''} ${q.prompt}`)}|${JSON.stringify(q.visual || null)}|${[...q.choices].map(String).sort().join('/')}`;
  if (seen.has(k) && seen.get(k) !== q.answer) out.push(`${bank}: ${clean(`${q.story || ''} ${q.prompt}`)}`); else seen.set(k, q.answer); } return out; };
// A choice that is a whole sentence: somebody or something, and then what it is or does. How old they were, a stage where people can sing and To tell
// a grown-up are names of things, which a reason may take as its subject.
const DOES = '(?:is|are|was|were|am|has|have|had|did|does|do|can|could|will|would|came|went|got|gets|goes|made|makes|took|gave|said|says|saw|began|ended|wants?|likes?|became|kept|knew|read|wrote|built|broke|fell|threw|rode|sat|ran|met|led|won|swallowed|needs?|eats?|lives?|shows?|tells?|knows?|grows?|fits?|works?|comes?|puts?|gives?|feels?|[a-z]{2,}ed)';
const WHO = '(?:He|She|They|It|I|You|We|There|People|Everybody|Everyone|Nobody|Somebody|(?:The|His|Her|Its|My|Their|Our|One|Two|Both|No|Every|Some|All)(?: [A-Za-z\']+){0,3}|[A-Z][a-z]+(?: [A-Z][a-z]+)?)';
const WHOLE = new RegExp(`^${WHO}(?: (?:only|never|just|always|still))? ${DOES}\\b`);
const NAMED = /^(?:How|What|Where|Who|When|Why|Which|To|So|With|Because|If|About|Something|After|Before|In|On|At|For|From|Next|A|An)\b|^(?:The|One|Some|People|Somebody|Nobody)\b[^,]*\b(?:that|who|where|when)\b|^The \w+ of\b/;
const BROKEN = /^,? (?:(?:is|are) (?:not (?:it|so|why|right|true|one|what)\b|wrong\b|true\b|what\b|something\b|the\b|about\b|from\b)|comes? (?:too|later|sooner|earlier)\b|came\b|happened\b)/;
export const brokenFaults = (rows) => rows.flatMap(({ bank, why }) => why.filter(([, name, w]) => { const n = name.replace(/[.!?]$/, ''); return w.startsWith(n) && WHOLE.test(n) && !NAMED.test(n) && BROKEN.test(w.slice(n.length)); }).map(([, , w]) => `${bank}: ${w}`));
// Two lists a reader looks through; neither is a fault by itself. empty: a reason with no word the question and its choice have not said already. who: a
// who question of names alone, with no picture and nothing told, which only a child who remembers the lesson's people can answer.
const SMALL = new Set('the a an is are was were not to of in on it its that this what where which who do does did go goes and or for with be so they them he she his her we you your would mean but one right answer'.split(' '));
const stem = (w) => w.replace(/(?:ing|es|s|ed)$/, ''); const partsOf = (t) => (String(t).toLowerCase().match(/[a-z0-9']+/g) || []);
export const emptyReasons = (rows) => rows.flatMap(({ bank, q, why }) => why.filter(([, name, w]) => { const known = new Set(partsOf(`${name} ${q.prompt} ${q.story || ''}`).map(stem)); return !/^(?:Yes|No) would/.test(w) && partsOf(w).every((x) => SMALL.has(x) || known.has(stem(x))); }).map(([, , w]) => `${bank}: ${q.prompt} ${w}`));
export const whoAlone = (rows) => rows.filter(({ q }) => /^Who /.test(q.prompt) && !q.visual && !q.story && q.choices.every((c) => /^[A-Z][a-z]+$/.test(c))).map(({ bank, q }) => `${bank}: ${q.prompt} ${q.choices.join(', ')}`);
export function bandFaults(L, seeds = 150) { const rows = []; const seen = new Set(); for (const c of L.COURSES) if (BAND.includes(c.grade)) for (const m of c.modules) for (const g of m.generators) if (!seen.has(g)) { seen.add(g); rows.push(...rowsOf(L, g, seeds)); }
  const todo = new Set(); const order = orderFaults(L, rows, todo); return { banks: seen.size, rows, order, unlisted: [...todo], steps: stepFaults(L, rows), missing: missingFaults(rows), sameEar: sameEarFaults(rows), broken: [...new Set(brokenFaults(rows))] }; }

// Run by hand only (a tool another tool imports does nothing by itself).
if (process.argv[1] && process.argv[1].endsWith('two-answers.mjs')) {
  const args = process.argv.slice(2); const flag = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args.splice(i, 2)[1]; };
  const tree = resolve(flag('--tree', join(dirname(fileURLToPath(import.meta.url)), '..'))); const opts = { seeds: Number(flag('--seeds', 1500)), whole: Number(flag('--whole', 40)), some: Number(flag('--some', 12)), key: args.includes('--key') };
  const L = await import(pathToFileURL(join(tree, 'src/logic.mjs')).href);
  if (args.includes('--selftest')) process.exitCode = selftest(L) ? 1 : 0;
  else if (args.includes('--rules')) { const F = bandFaults(L); for (const k of ['order', 'unlisted', 'steps', 'missing', 'sameEar', 'broken']) { console.log(`${k}: ${F[k].length}`); for (const x of F[k].slice(0, 200)) console.log(`  ${x}`); } process.exitCode = ['order', 'unlisted', 'steps', 'missing', 'sameEar', 'broken'].some((k) => F[k].length) ? 1 : 0; }
  else if (args.includes('--lists')) { const F = bandFaults(L); for (const [k, list] of [['reasons with no new word', emptyReasons(F.rows)], ['who questions of names alone', whoAlone(F.rows)]]) { const by = new Map(); for (const x of new Set(list)) { const b = x.split(':')[0]; by.set(b, [...(by.get(b) || []), x]); } console.log(`${k}: ${by.size} banks`); for (const [, xs] of by) console.log(`  ${xs[0]}${xs.length > 1 ? ` (${xs.length})` : ''}`); } }
  else { const ids = args.filter((a) => !a.startsWith('--')); const bad = ids.filter((id) => !banksOf(L, id));
    if (!ids.length || bad.length) { console.error(ids.length ? `no bank, lesson or course: ${bad.join(', ')}` : 'name a bank, a lesson or a course'); process.exitCode = 2; }
    else { let banks = 0; let part = 0; let two = 0; let last = null; for (const id of ids) for (const [m, g] of banksOf(L, id)) { if (m && m !== last) { console.log(`\n# ${m.title} (${m.id})`); last = m; } const t = table(L, g, (s) => L.generateQuestion(g, s), opts); console.log(t.text); banks += 1; if (t.shown < t.rows) part += 1; two += t.turned; }
      console.log(`\n${banks} banks, ${banks - part} printed whole, ${part} in part; ${two} questions with two answers for the same choices`); } }
}
