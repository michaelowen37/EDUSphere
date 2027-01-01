// Every picture the app expects from Mikey has a row in the art ledger, so no photo is ever forgotten:
// story serials (S), coloring page serials (L), and nothing in the ledger that the app does not use.
import { readFileSync } from 'node:fs';
import { STORIES, COURSE_STORIES, MASTERY_STORIES, COLOR_PAGES } from '../src/stories.mjs';
import { stylesFor, ROW, TRY_ROW } from '../tools/coloring-levels.mjs';
import { MAP_SERIALS, MODULES, COURSES } from '../src/logic.mjs';
let pass = 0; let fail = 0;
const ok = (label, cond, detail = '') => { console.log((cond ? 'PASS' : 'FAIL') + ' - ' + label + (cond ? '' : '  ' + detail)); cond ? pass++ : fail++; };
const ledger = readFileSync('docs/ART-REQUESTS.md', 'utf8');
const rows = new Set([...ledger.matchAll(/^\| ((?:CS|[SLDMP])\d+) \|/gm)].map((m) => m[1]));
const lessonSerials = MODULES.flatMap((m) => (m.lesson && m.lesson.pictures || []).map((p) => p.serial));   // lesson pictures (pass JO)
const storySerials = Object.values(STORIES).flatMap((s) => [s.art, ...(s.more || []).map((m) => m.serial)]);
const letterSerials = 'abcdefghijklmnopqrstuvwxyz'.split('').map((ch, i) => `L${i + 1}`);
const drawingSerials = [...Array.from({ length: 27 }, (_, i) => `D${i + 1}`), ...Object.values(COLOR_PAGES).map(([serial]) => serial)];   // lesson pages D28 on (2026-09-24)
const courseSerials = [...Object.values(COURSE_STORIES), ...Object.values(MASTERY_STORIES)].flatMap((s) => [s.art, ...(s.more || []).map((m) => m.serial)]);   // doubled long stories carry five more (2026-09-24); the next long stories too (pass MH)
const missing = [...storySerials, ...letterSerials, ...drawingSerials, ...courseSerials, ...MAP_SERIALS, ...lessonSerials].filter((x) => !rows.has(x));
ok('every lesson picture has a ledger row and a serial of its own', lessonSerials.every((x) => rows.has(x)) && new Set(lessonSerials).size === lessonSerials.length && MODULES.every((m) => (m.lesson && m.lesson.pictures || []).every((p) => /^P\d+$/.test(p.serial) && p.alt && p.alt.length > 5)), lessonSerials.filter((x) => !rows.has(x)).join(','));
ok('every story picture has a ledger row', missing.filter((x) => x.startsWith('S')).length === 0, missing.filter((x) => x.startsWith('S')).join(','));
ok('every letter coloring page has a ledger row', missing.filter((x) => x.startsWith('L')).length === 0, missing.filter((x) => x.startsWith('L')).join(','));
ok('every drawing page has a ledger row', missing.filter((x) => x.startsWith('D')).length === 0, missing.filter((x) => x.startsWith('D')).join(','));
ok('every course story has a ledger row', missing.filter((x) => x.startsWith('CS')).length === 0, missing.filter((x) => x.startsWith('CS')).join(','));
ok('every map has a ledger row', missing.filter((x) => x.startsWith('M')).length === 0, missing.filter((x) => x.startsWith('M')).join(','));
const used = new Set([...storySerials, ...letterSerials, ...drawingSerials, ...courseSerials, ...MAP_SERIALS, ...lessonSerials]);
const orphans = [...rows].filter((x) => !used.has(x));
ok('the ledger has no rows the app does not use', orphans.length === 0, orphans.join(','));
// Better pages (pass LX): every G serial the screens name in BETTER_PAGES has a ledger row, and every G row is named there.
{
  const ui = readFileSync(new URL('../src/ui.jsx', import.meta.url), 'utf8');
  const block = ui.slice(ui.indexOf('const BETTER_PAGES = {'), ui.indexOf('};', ui.indexOf('const BETTER_PAGES = {')));
  const named = [...block.matchAll(/\['(G\d+)'/g)].map((m) => m[1]);
  const gRows = [...ledger.matchAll(/^\| (G\d+) \|/gm)].map((m) => m[1]);
  ok('every better coloring page has a ledger row, and the ledger has no G row the app does not use', named.length >= 1 && named.every((g) => gRows.includes(g)) && gRows.every((g) => named.includes(g)), `named ${named.join(',')} rows ${gRows.join(',')}`);
}
// Shelf pictures (pass MG, Mikey: the Surprise me row's picture, "You can create a Leonardo prompt for this one too."): every U
// serial the screens name in SHELF_ART has a ledger row with a prompt and a status, and every U row is named there, so a
// painting is never asked for that the app does not use, and the app never waits for one the ledger forgot.
{
  const ui = readFileSync(new URL('../src/ui.jsx', import.meta.url), 'utf8');
  const block = ui.slice(ui.indexOf('const SHELF_ART = {'), ui.indexOf('};', ui.indexOf('const SHELF_ART = {')));
  const named = [...block.matchAll(/'(U\d+)'/g)].map((m) => m[1]);
  const uRows = ledger.split('\n').filter((l) => /^\| U\d+ \|/.test(l));
  const uSerials = uRows.map((l) => l.split(' | ')[0].slice(2));
  // Since pass MI (Mikey's answer to Q33: "flat is okay.  We can make a prompt for the flat version of the 3D character so it
  // still matches in a way.") a head-and-shoulders portrait asks for the flat, outlined style, as the same person its 3D
  // character sheet shows; any other screen picture keeps the house 3D style.
  const flat = 'Style: Flat vector illustration with clean, even dark outlines';
  const whole = uRows.every((l) => { const cols = l.split(' | '); const portrait = /head-and-shoulders portrait/.test(cols[3] || ''); return cols.length === 6 && (portrait ? cols[3].includes(flat) && /drawn flat and outlined/.test(cols[3]) && /Character: C\d+\.$/.test(cols[3].trim()) : cols[3].includes('Style: Clean 3D vector illustration')) && /^text, words, letters/.test(cols[4]) && /\| (?:Needed|Done) \|$/.test(l); });
  ok('every shelf picture the screens name has a ledger row with its prompt, and the ledger has no U row the app does not use', named.length >= 1 && named.every((u) => uSerials.includes(u)) && uSerials.every((u) => named.includes(u)) && whole, `named ${named.join(',')} rows ${uSerials.join(',')}`);
}
// Lesson paintings keep one style (pass MF, Mikey's answer to Q8, "your choice"): a P row shows a real thing a lesson line
// names, not a story scene, so none takes a story subject's anchor (distinct geometric shapes would stylize a fire truck). Its
// framing follows what it shows (the picture check): a close-up for one thing, a straight-on view where a shape, a size
// or a length must read true (a close-up's perspective turns a circle oval and shrinks the far paper clips; never "flat",
// which an image model can read as flat design beside the 3D style, the alignment read), and a wide view
// where a whole landmark or place must show; each ends on soft shadows.
{
  const pRows = ledger.split('\n').filter((l) => /^\| P\d+ \|/.test(l));
  // A character note ends a prompt in the ledger's own form, Character: C13. (the code check: the first form written here was
  // one the ledger never uses, so a core-cast lesson painting would have failed with its anchor kept).
  // A story subject's anchor anywhere in the prompt fails too (the code check's second read: the test read only the end).
  const off = pRows.filter((l) => { const prompt = l.split(' | ')[3] || ''; return !/uncluttered layout, (?:dynamic close-up|a straight-on view|a wide view), soft shadows\.(?: Character: C\d+(?:, C\d+)*\.)?$/.test(prompt.trim()) || /distinct geometric shapes|heroic composition|soft cinematic lighting|character-focused|dreamy lighting/i.test(prompt); });
  const framed = (f) => pRows.filter((l) => (l.split(' | ')[3] || '').includes(`uncluttered layout, ${f}, soft shadows.`)).length;
  ok('every lesson painting ends on one of the three framings with soft shadows, whatever its subject (Q8)', pRows.length >= 100 && off.length === 0 && framed('a straight-on view') >= 20 && framed('a wide view') >= 10, off.map((l) => l.split(' | ')[0].slice(2)).join(','));
}
// Character notes (pass LX): a sheet note (Character: C1.) ends the prompt. The batch driver used to append a kept note after
// the negative prompt, so 19 rows told Leonardo to avoid the very character the picture should show.
{
  const bad = ledger.split('\n').filter((l) => /^\| (?:CS|[SPDLMG])\d+ \|/.test(l)).filter((l) => { const cols = l.split(' | '); return cols.length >= 6 && /Character: C\d/.test(cols[cols.length - 2]); });
  ok('no negative prompt names a character sheet (a sheet note ends the prompt)', bad.length === 0, bad.map((l) => l.split(' | ')[0].slice(2)).join(','));
}
// Coloring levels (pass LY, Mikey): every coloring page is a scene at its level, and its style line and negative prompt are
// the level's own (tools/coloring-levels.mjs), so a page can never drift back to one plain object or to a pre-K style in
// grade 2. A scene names more than one thing (a word that joins two things), a weak net under the hand review.
{
  const rows = ledger.split('\n').map((l) => ROW.exec(l)).filter(Boolean);
  const off = rows.filter(([, serial, page, , prompt, neg]) => { const s = stylesFor(serial, page); return !s || !prompt.endsWith(`, ${s.style}`) || neg !== s.negative; }).map((m) => m[1]);
  ok('every coloring page carries its level\'s style and negative prompt', rows.length >= 238 && off.length === 0, off.slice(0, 12).join(','));
  const lone = rows.filter(([, , , , prompt]) => !/,| and | with | beside | among | in | on | under | over | by | near /.test(prompt.slice(0, prompt.indexOf(', Style:')))).map((m) => m[1]);
  ok('every coloring page scene names more than one thing', lone.length === 0, lone.join(','));
  const levels = new Set(rows.map(([, serial, page]) => (stylesFor(serial, page) || {}).level));
  ok('the pages climb through every level, pre-K 3 to grade 2', ['PK3', 'PK4', 'K', '1', '2'].every((l) => levels.has(l)));
}
// Images to try (pass LZ, Mikey: "a separate section for desired images that may or may not work"): each try is a
// hoped-for version of a planned picture, so it names a row the ledger plans (same serial and page), whose safe version is
// painted if the try fails; a coloring page's try keeps its level's style and negative prompt.
{
  const lines = ledger.split('\n');
  const planned = new Map(lines.map((l) => /^\| ((?:CS|[A-Z])\d+) \| (.*?) \|/.exec(l)).filter(Boolean).map((m) => [m[1], m[2]]));
  const tries = lines.map((l) => TRY_ROW.exec(l)).filter(Boolean);
  const orphan = tries.filter(([, serial, page]) => planned.get(serial) !== page).map((m) => m[1]);
  const offLevel = tries.filter(([, serial, page, , prompt, neg]) => { if (!/^[DG]\d/.test(serial)) return false; const s = stylesFor(serial, page); return !s || !prompt.endsWith(`, ${s.style}`) || neg !== s.negative; }).map((m) => m[1]);
  ok('every image to try names a planned picture, and a coloring page\'s try keeps its level\'s style', tries.length >= 1 && orphan.length === 0 && offLevel.length === 0, [...orphan, ...offLevel].join(','));
}
// Lesson coloring pages (pass LZ): the scene lives twice, in COLOR_PAGES (src/stories.mjs) and in its ledger row, so the
// row must name the page the app uses (lesson-<module id>) and carry the same scene, with at most a check note after it.
{
  const rows = new Map(ledger.split('\n').map((l) => ROW.exec(l)).filter(Boolean).map(([, serial, page, scene]) => [serial, [page, scene]]));
  const drift = Object.entries(COLOR_PAGES).filter(([mid, [serial, scene]]) => { const r = rows.get(serial); return !r || r[0] !== `lesson-${mid}` || !(r[1] === scene || r[1].startsWith(`${scene} (check:`)); }).map(([, [serial]]) => serial);
  ok('every lesson coloring page has its page and scene in the ledger as the code has them', Object.keys(COLOR_PAGES).length >= 210 && drift.length === 0, drift.join(','));
}
// The Images to try section is the ledger's last, so a row appended at the end of the file lands in it: the section holds
// only Try rows, and a Try row sits nowhere else.
{
  const lines = ledger.split('\n'); const at = lines.findIndex((l) => l.startsWith('## Images to try'));
  const next = lines.findIndex((l, i) => i > at && l.startsWith('## ')); const end = next < 0 ? lines.length : next;
  const inside = lines.slice(at + 1, end).filter((l) => /^\| /.test(l) && !/^\| Serial \|/.test(l));
  const strays = lines.filter((l, i) => (i <= at || i >= end) && TRY_ROW.test(l));
  ok('the Images to try section holds only Try rows, and no Try row sits anywhere else', at > 0 && inside.length >= 1 && inside.every((l) => TRY_ROW.test(l)) && strays.length === 0, inside.filter((l) => !TRY_ROW.test(l)).map((l) => l.slice(0, 12)).join(','));
}
// Nano Banana 2 takes no negative prompt (pass MC, Mikey: "Yeah, let's fold into the prompt."), and Google documents none for
// Nano Banana 3, painted in the Gemini app since pass OG, so the spreadsheet a session pastes from carries each row's bans as
// closing sentences of its prompt. Every ban the ledger uses has its sentence,
// each said the way Google's guide for the model advises (what the picture is, never what it is not), the character-sheet note
// moves to its own column, and docs/LEONARDO-PROMPTS.csv is what the tool writes today.
{
  const { foldPrompt, ledgerRows, csvText, hasPerson, replanSerials, saysNot, REFERENCE_NAMES, CAST_ORDER, MODEL, PAINT_PLACE, HOUSE_STYLE, ratioFor, ratioSentence, referenceSentence, personOf, settingsFor, modelFor, COLORING_STYLES, COLORING_TRIAL, TRIAL_PAGES, TRIAL_GROUP, coloringKind, inColoringSet, gradeOfWhere, sceneWords, SCENE_WORDS_BAN, SCENE_WORDS_FROM } = await import('../tools/prompts-csv.mjs');
  const { GRADES } = await import('../src/logic.mjs');
  const earmarks = readFileSync('docs/EARMARKS.md', 'utf8');
  const all = ledgerRows(ledger); const unknown = new Set(); const noteLeft = []; const sheetsLost = []; const unwritten = []; const negative = [];
  for (const [serial, , , prompt, bans] of all) {
    const f = foldPrompt(prompt, bans); f.unknown.forEach((x) => unknown.add(x));
    if (/Character:/.test(f.prompt)) noteLeft.push(serial);
    // The note's sheets reach the column when the scene shows a person, and only then (a jar of soil in Chloe's story gets none).
    const named = ((/Character: ([C\d, ]+)\.\s*$/.exec(prompt) || [])[1] || '').trim();
    if (f.note !== named || f.sheets !== (f.person ? named : '')) sheetsLost.push(serial);
    if (/\btext\b|\bletters\b/.test(bans) && !/wordless|The only marks on the page/.test(f.prompt)) unwritten.push(serial);
    // The folded sentences, everything after the ledger's own prompt, say what the picture is.
    const body = prompt.replace(/\s*Character: [C\d, ]+\.\s*$/, '').trim();
    if (/\b(no|not|never|without|don't|avoid)\b/i.test(f.prompt.slice(body.length)) && !f.unknown.length) negative.push(serial);
  }
  ok('every ban in the ledger folds into its prompt as a sentence of its own, for a model with no negative prompt', all.length >= 4700 && unknown.size === 0 && unwritten.length === 0, [...unknown, ...unwritten.slice(0, 5)].join(','));
  ok('every folded sentence says what the picture is, never what it is not (Google: "Describe what you want, not what you don\'t want")', negative.length === 0, negative.slice(0, 6).join(','));
  // The ledger's own prompts still say what a picture is not in some rows (pass MC counted them when the fold arrived); the number
  // may only fall, and a new row says what the picture is (EARMARKS A13). 92 since pass ML (110 before, when 95 rows said it): First Steps' P17, S1421 and S1433
  // say what they show. 91 since pass NZ: S1567, whose prompt said "with no dog behind it", says an empty room behind the door (EARMARKS A189). 90 since pass PP, by its count.
  const NOT_PROMPT_LIMIT = 66; const saying = all.filter((r) => saysNot(r[3]));
  ok(`ledger prompts that say what the picture is not stay at or under ${NOT_PROMPT_LIMIT} and only fall (${saying.length} now)`, saying.length <= NOT_PROMPT_LIMIT && saysNot('A ball, no flowers') === 'no flowers' && saysNot('A ball among plain green leaves') === null, saying.slice(0, 3).map((r) => r[0]).join(','));
  ok('a character-sheet note leaves the folded prompt, and its sheets reach their column when the scene shows a person', noteLeft.length === 0 && sheetsLost.length === 0, [...noteLeft, ...sheetsLost].slice(0, 6).join(','));
  // Hands and skin are said only where a person is drawn: a clock's hands, a fox's face, a cube's flat face, a mother duck or a
  // class garden is not a person, and the model draws what the words name (the accuracy check, pass MC). These rows were wrong
  // once, both ways. A scene's mood of patient is no patient (pass NY: the moods put the word in seven rows that attach a sheet
  // and in S2015's, and the fold had read each as a person). Since Mikey's answer to Q133 (pass NY, "Q133 - A") the same reading
  // gives the ten subjects' story rows Reading's words or Science's, and the person reader's rows are named on both sides: people
  // the list had missed (a band voting, a speaker at a lectern, listeners, a crowded cafeteria, everyone laughing, two classes on a
  // rug, a bookkeeper, a manager, an official, experts, helpers, a guide, a club or a group at work, a figure speaking, a parade,
  // running legs, visitors walking) and no one where a person word is written or named (a list of customers, a letter signed by
  // students, a chart by student, a card's lines, bean children, family messages, a speech card's audience), each word's catch
  // planted beside it.
  const by = Object.fromEntries(all.map((r) => [r[0], r]));
  const noOne = ['P111', 'P18', 'P85', 'S874', 'S1188', 'S1706', 'S1707', 'S3826', 'S2', 'S31', 'P366', 'P75', 'S484', 'S1373', 'S2358', 'S96', 'S168', 'S1427', 'S3107', 'S2015', 'S1430', 'CS540', 'P81', 'S3807', 'S570', 'S3175', 'S3556', 'S3241', 'S1715', 'S3362', 'CS389', 'CS518', 'CS375', 'P127', 'S3653', 'CS280',
    'S2877', 'S2973', 'S3115', 'S3209', 'S3273', 'S3588', 'CS494', 'S2423', 'S2562', 'S3137', 'S2462', 'S1991', 'S1992', 'S2768'];
  const someone = ['S273', 'S442', 'S1450', 'P59', 'S57', 'S804', 'S2402', 'S1500', 'S1695', 'S1605', 'S2903', 'S2545', 'S1773', 'P46', 'S958', 'S40', 'CS412', 'CS477', 'CS583', 'S1208', 'S1418',
    'S577', 'S2924', 'S2964', 'S2975', 'S3022', 'S3024', 'S3096', 'S3195', 'S3365', 'S3448', 'S3453', 'S3506', 'S3523', 'S3573', 'S3574', 'S3575', 'S3612',
    'S3619', 'S3626', 'S3627', 'S3630', 'S3641', 'S3727', 'CS96', 'S1246', 'S1257', 'CS437', 'CS515', 'S2405', 'S1216'];
  // Each new word's catch, planted: [the words, whether a person is drawn].
  const CATCHES = [['a rubber band holding the sticks', false], ['a thin band of silt', false], ['A band room with a jar', false], ['A band voting behind a curtain', true],
    ['sound coming from its speaker', false], ['a small round speaker between them', false], ['A speaker pushing sound waves', false], ['A speaker pausing at a lectern', true],
    ['A crowded page of words', false], ['A crowded hall at night', true], ['a password manager open', false], ['A manager pinning a schedule', true],
    ['an official map of the county', false], ['An official painting a cross on a wheel', true], ['helper nineteen on the chart', false], ['Two medical helpers at a door', true],
    ['A school guide with a heading over each paragraph', false], ['a guide dog in a harness', false], ['A cave guide with a flashlight', true], ['a group chat on a phone', false], ['with a group practicing', true],
    ['a club roster', false], ['A robotics club counting money', true], ['A welded figure of bicycle parts', false], ['one figure speaking', true],
    ['a loud parade drum', false], ['The big drum booming in the parade', true], ['a table on four sturdy legs', false], ['his legs hanging off the dog bed', false], ['blood carrying oxygen to running legs', true],
    ['a good conductor of heat', false], ['a conductor holding up a flute', true], ['the names home and visitors ready', false], ['home 4, visitors 2', false], ['visitors walking', true],
    ['Two thought bubbles over a game: everyone will think I am bad', false], ['Three circles labeled everyone, some and one', false], ['a robot while everyone laughs', true],
    ['Two classes on a rug saying hello', true], ['A lifeguard chair beside the pool', false], ['A list of steps with a finger on the third one', true],
    ['a list of ten thousand customers', false], ['a letter signed by three students at the bottom', false], ['One chart of hours of sleep by student', false],
    ['A card with three lines: tell someone who has stood in the light', false], ['a row of tall bean children', false], ['A phone lighting up with family messages', false],
    ['Three questions on a note card, audience, occasion, purpose', false], ['a speaker\'s final question over a silent audience', true],
    ['a villager carrying water from the well', true], ['the classes schedule pinned to a board', false],
    // Round two's code read of pass NY: a card's lines end where something is set beside the card, a list's names where a word like a
    // begins someone new, and the family words and everybody each have a case.
    ['A card with two lines: stop, breathe, beside a girl reading it', true], ['a list of chores a mom holds up', true], ['a family chat on a phone', false],
    ['a family calendar on the fridge', false], ['family texts on a screen', false], ['everybody clapping', true]];
  const catchesMissed = CATCHES.filter(([words, drawn]) => hasPerson(words) !== drawn).map(([words]) => words);
  const handed = (s) => / Hands have five fingers/.test(foldPrompt(by[s][3], by[s][4]).prompt);
  const wrong = [...noOne.filter((s) => !by[s] || handed(s)), ...someone.filter((s) => !by[s] || !handed(s))];
  ok(`hands and skin are said where a person is drawn and nowhere else (clock hands, animal faces, solid faces, a class garden, a grown-up's shoe; since pass NY the person reader's rows and ${CATCHES.length} catches of its words)`, wrong.length === 0 && hasPerson('a crossing guard waving') && !hasPerson('the long hand on the 3') && !hasPerson('A clock with hands pointing to 3') && !hasPerson('a round clock with a plain white face, its only marks two black hands') && !hasPerson("a grown-up's big shoe") && hasPerson("a little boy's toes")
    && !hasPerson('A row of jars on a windowsill, wonder-filled and vibrant, stylized, curious, curious and patient') && !hasPerson('A progress bar on a laptop, wonder-filled and vibrant, stylized, curious, patient and hopeful') && hasPerson('a young patient on a clinic bed') && hasPerson('a patient and a chart on a clinic bed') && catchesMissed.length === 0, [...wrong, ...catchesMissed].join(','));
  // A picture EARMARKS A6 lists asks for drawn writing its bans forbid, so its row waits to be re-planned.
  // The floor fell from 150 to 145 in pass QV (writer WY): grade 1's four handwriting stories were told anew around people and things,
  // what is written turned away or under a hand, so their eighteen rows were re-planned and left the list (163 before, 145 now).
  // It fell again, to 141, in round four (writer WZ): Past one hundred's story has cans and boxes in its pictures, each sign's blank back
  // toward us, so its four rows left the list (145 before, 141 now).
  // In pass QY four engineers planned such rows around things at once as they wrote each person's skin (kindergarten's Letters most of all,
  // its page turned away or its card's back toward us), so the count falls fast and the floor is only that the list is still read.
  const replan = replanSerials(earmarks); const csv = readFileSync('docs/LEONARDO-PROMPTS.csv', 'utf8').trim(); const want = csvText(ledger, earmarks);
  const waiting = want.split('\n').filter((l) => l.endsWith(',"Re-plan first (A6)"')).length;
  ok('every Needed picture EARMARKS A6 lists waits as Re-plan first (A6) in the spreadsheet', replan.size > 0 && waiting === all.filter((r) => replan.has(r[0]) && r[5] === 'Needed').length && waiting > 0, `${replan.size} listed, ${waiting} waiting`);
  // Pass MM (round two's picture check): a course reviewed at the refined standard plans every picture around things (the
  // picture brief, item 3), so no picture of its own may still wait under A6. First Sounds and Letters' eleven were planned
  // around things in its round one while the A6 list still named them, and the spreadsheet told Mikey to re-plan eleven
  // finished prompts. The reviewed courses are the coverage test's REVIEWED_PREK, read from its source so the two never differ.
  { const listed = (readFileSync('tests/coverage.test.mjs', 'utf8').match(/const REVIEWED_PREK = \[([^\]]*)\]/) || [, ''])[1];
    const reviewed = [...listed.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
    const coursesOf = (where) => new Set([...MODULES.filter((m) => m.id === where).map((m) => m.courseId), ...(MODULES.some((m) => m.courseId === where) ? [where] : [])]);
    const stale = all.filter((r) => replan.has(r[0]) && [...coursesOf(r[1])].some((c) => reviewed.includes(c))).map((r) => r[0]);
    ok(`no picture of a reviewed pre-K course still waits under EARMARKS A6 (${reviewed.length} courses read)`, reviewed.length >= 4 && stale.length === 0, stale.join(','));
  }
  // A scene after sunset folds its sun ban as a sun already set (round five's record read, pass MM: CS660's sky glows "just after
  // sunset, the sun already down", and "The sunlight comes from beyond the edge of the picture." could light it as day); a daytime
  // scene keeps the sunlight from beyond the edge.
  { const dusk = all.filter(([, , , prompt, bans]) => /after sunset|sun already down/i.test(String(prompt).split(/\s*Style:/)[0]) && String(bans).split(',').map((x) => x.trim()).includes('sun'));
    const wrong = dusk.filter(([, , , prompt, bans]) => !/The sun has already set below the edge of the picture/.test(foldPrompt(prompt, bans).prompt) || /The sunlight comes from beyond the edge/.test(foldPrompt(prompt, bans).prompt));
    const day = foldPrompt('A sunny park at noon, a girl on a swing. Style: Clean 3D vector illustration.', 'sun').prompt;
    ok(`a scene after sunset keeps its sun set in its folded prompt (${dusk.length} rows), and a daytime scene its sunlight from beyond the edge`, dusk.length >= 1 && wrong.length === 0 && /The sunlight comes from beyond the edge of the picture/.test(day), wrong.map((r) => r[0]).join(', ')); }
  // The character sheets are painted in the same sessions, so they are rows too (pass MC: the tool had read only six-column rows).
  const sheetsListed = all.filter((r) => r[1] === 'character sheet').map((r) => r[0]);
  ok('docs/LEONARDO-PROMPTS.csv is the folded spreadsheet the tool writes today (node tools/prompts-csv.mjs > docs/LEONARDO-PROMPTS.csv), character sheets included', csv === want && /"prompt \(bans folded in\)"/.test(csv.split('\n')[0]) && sheetsListed.length === (ledger.match(/^\| C\d+ \|/gm) || []).length && sheetsListed.length >= 14, `${csv.split('\n').length - 1} rows, ${want.split('\n').length - 1} from the ledger`);
  // Generation day (Mikey, pass MK): the rows come in his painting order, each person's references, then the pictures with that
  // person alone, person by person; then two or more of the cast; then the rest by grade from pre-K 3 up; then what has no grade.
  // Every row names its model, and every character sheet has its reference name (Mike - 1), one name each.
  // Since pass NJ in two builds (Mikey: "...so that I can prioritize the early learning designs/sounds and access them easily."): build
  // 1, pre-K 3 to grade 1 with every character reference at every age, then build 2, grade 2 and up, each in that order inside it, and
  // docs/LEONARDO-PROMPTS-EARLY.csv is build 1 alone with the same numbers.
  { const parse = (line) => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/""/g, '"'));
    const lines = want.split('\n').slice(1).map(parse); const head = parse(want.split('\n')[0]); const col = (n) => head.indexOf(n);
    const { BUILDS, EARLY_GRADES, buildOf } = await import('../tools/prompts-csv.mjs');
    const waiting = Object.values(COLORING_TRIAL).includes('waiting'); const moved = Object.values(COLORING_TRIAL).some((s) => s !== 'failed');
    const builds = []; for (const l of lines) if (builds[builds.length - 1] !== l[col('build')]) builds.push(l[col('build')]);
    const order = (b) => {
      const mine = lines.filter((l) => l[col('build')] === BUILDS[b]);
      const groups = []; for (const l of mine) if (groups[groups.length - 1] !== l[col('group')]) groups.push(l[col('group')]);
      const trialGroup = b === 1 && waiting ? groups[0] : null; const colorGroup = moved ? groups[groups.length - 1] : null;
      const middle = groups.slice(trialGroup ? 1 : 0, colorGroup ? -1 : undefined);
      const castGroups = CAST_ORDER.flatMap((p) => [`${p}: references`, p]).filter((g) => middle.includes(g));
      const gradeGroups = middle.slice(castGroups.length + (middle.includes('Two or more of the cast') ? 1 : 0));
      return { mine, groups, trialGroup, colorGroup, middle, castGroups, gradeGroups };
    };
    const one = order(1); const two = order(2);
    const label = (g) => ({ PK3: 'Pre-K 3', PK4: 'Pre-K 4', K: 'Kindergarten', 1: 'Grade 1' }[g]);
    ok('the spreadsheet runs in two builds, build 1 (pre-K 3 to grade 1, with every character reference) and then build 2 (grade 2 and up), each in Mikey\'s painting order: in build 1 the coloring trial first while it waits, then each person\'s references and their pictures, person by person, then two or more of the cast, then by grade from pre-K 3 to grade 1, then the coloring pages, level by level; in build 2 the same from grade 2, its last grade group the maps; numbered from 1 through both, each group once in its build (pass NJ)',
      head[1] === 'build' && builds.join('|') === `${BUILDS[1]}|${BUILDS[2]}` && lines.every((l, k) => Number(l[col('order')]) === k + 1)
      && [one, two].every((o) => o.groups.length === new Set(o.groups).size && o.middle.slice(0, o.castGroups.length).join() === o.castGroups.join() && (!moved || /, painted last, level by level in each level's coloring style/.test(o.colorGroup)))
      && one.castGroups[0] === 'Mike: references' && one.gradeGroups.join('|') === EARLY_GRADES.map(label).join('|') && (!waiting || one.trialGroup === TRIAL_GROUP)
      && two.castGroups.every((g) => !/: references$/.test(g)) && two.gradeGroups[0] === 'Grade 2' && two.gradeGroups[two.gradeGroups.length - 1].startsWith('No grade') && !two.groups.includes(TRIAL_GROUP),
      `${one.groups.join(' | ')} || ${two.groups.join(' | ')}`);
    // What goes in each build: every character sheet and Wonder portrait in build 1 (all seven people at every age, the older ones too,
    // as Mikey asked), every lesson, story and long story picture by its course's grade, the maps in build 2, and the early file the
    // same rows as build 1, numbered the same.
    const early = readFileSync('docs/LEONARDO-PROMPTS-EARLY.csv', 'utf8').trim();
    const wrongBuild = lines.filter((l) => { const s = l[col('serial')]; const g = l[col('grade')]; const b = l[col('build')] === BUILDS[1] ? 1 : 2;
      if (/^[CU]\d/.test(s)) return b !== 1; if (/^M\d/.test(s)) return b !== 2; if (l[col('group')] === TRIAL_GROUP) return b !== 1;
      return g ? b !== (['Pre-K 3', 'Pre-K 4', 'Kindergarten', 'Grade 1'].includes(g) ? 1 : 2) : false; }).map((l) => l[col('serial')]);
    const sheetsIn1 = one.mine.filter((l) => /^C\d/.test(l[col('serial')])).length;
    const want1 = csvText(ledger, earmarks, { build: 1 });
    ok('every character sheet and Wonder portrait is in build 1, every picture with a grade is in its grade\'s build and every map in build 2, and docs/LEONARDO-PROMPTS-EARLY.csv is build 1 alone, its rows numbered as in the whole spreadsheet (node tools/prompts-csv.mjs --build 1) (pass NJ)',
      wrongBuild.length === 0 && sheetsIn1 === sheetsListed.length && early === want1 && want1.split('\n').length - 1 === one.mine.length && want1.split('\n')[1] === want.split('\n')[1]
      && buildOf({ serial: 'C99', grade: null, where: 'character sheet' }) === 1 && buildOf({ serial: 'M9', grade: null, where: 'x' }) === 2 && buildOf({ serial: 'S1', grade: '2', where: 'x' }) === 2 && buildOf({ serial: 'S1', grade: '1', where: 'x' }) === 1,
      `${wrongBuild.slice(0, 8).join(',')}; sheets in build 1 ${sheetsIn1} of ${sheetsListed.length}; early file ${early === want1 ? 'matches' : 'differs'}`);
    // Since round one's code read: every Let's Color page (each drawing page, letter page and the star) is in build 1, since a page opens
    // for each lesson passed (coloringUnlocked) and pre-K 3 to grade 1 hold more lessons than Let's Color has pages, so a child opens
    // every one before grade 2. The rule by a page's style level, planted, put the last four drawing pages (D24 to D27) in build 2.
    { const { COLORING_PICTURES } = await import('../src/logic.mjs'); const { levelOf } = await import('../tools/coloring-levels.mjs');
      const earlyLessons = MODULES.filter((m) => { const c = COURSES.find((x) => x.id === m.courseId); return c && EARLY_GRADES.includes(String(c.grade)); }).length;
      const pageRows = lines.filter((l) => !l[col('grade')] && /^[DLG]\d/.test(l[col('serial')]));
      const notIn1 = pageRows.filter((l) => l[col('build')] !== BUILDS[1]).map((l) => l[col('serial')]);
      const byLevel = pageRows.filter((l) => { const s = l[col('serial')]; const lv = /^L\d/.test(s) ? 'L' : levelOf(s, l[col('where')]); return !(lv === 'L' || EARLY_GRADES.includes(String(lv))); }).map((l) => l[col('serial')]);
      ok(`every Let's Color page (${pageRows.length} rows: the drawing pages, the letter pages and the star) is in build 1, since a child opens all ${COLORING_PICTURES.length} before grade 2 (${earlyLessons} lessons from pre-K 3 to grade 1); the rule by style level, planted, is caught (round one's code read)`,
        1 + earlyLessons >= COLORING_PICTURES.length && pageRows.length >= 50 && notIn1.length === 0 && ['D24', 'D25', 'D26', 'D27'].every((x) => byLevel.includes(x)),
        JSON.stringify({ notIn1, byLevel, earlyLessons })); }
    // Since round one's code read the group of pictures with no grade names only what is in it, build by build: the Wonder portraits sit
    // in their persons' groups, build 2's group is the maps, and build 1's holds the Let's Color pages only if their trial fails (until
    // then they are painted last, in the coloring set). A name that names the portraits, as pass NI's did, planted, is caught.
    { const pc = await import('../tools/prompts-csv.mjs');
      const kindOf = (serial) => (/^M\d/.test(serial) ? 'maps' : /^U\d/.test(serial) ? 'Wonder portraits' : /^D\d/.test(serial) ? "Let's Color drawing pages" : /^L\d/.test(serial) ? 'letter pages' : /^G\d/.test(serial) ? 'the star' : 'other');
      const namesWhatItHolds = (name, serials) => { const named = (name.split('No grade: ')[1] || '').split(/, and |, | and /).filter(Boolean); const held = [...new Set(serials.map(kindOf))]; return named.length === held.length && held.every((k) => named.includes(k)); };
      const noGrade = lines.filter((l) => /^No grade/.test(l[col('group')]));
      const groups = [...new Set(noGrade.map((l) => l[col('group')]))];
      const was = { ...pc.COLORING_TRIAL }; pc.COLORING_TRIAL.pages = 'failed'; pc.COLORING_TRIAL.letters = 'failed';
      const ifFailed = pc.noGradeGroupName(1); Object.assign(pc.COLORING_TRIAL, was);
      ok(`the group of pictures with no grade names only what is in it: build 2's is ${JSON.stringify(pc.noGradeGroupName(2))} and holds the ${noGrade.length} maps, build 1 has none while the Let's Color trial waits, and with the trial failed build 1's names its pages; a name with the Wonder portraits, planted, is caught (round one's code read)`,
        groups.length === 1 && groups[0] === pc.noGradeGroupName(2) && namesWhatItHolds(groups[0], noGrade.map((l) => l[col('serial')])) && noGrade.every((l) => l[col('build')] === BUILDS[2])
        && pc.noGradeGroupName(1) === 'No grade' && ifFailed === "No grade: Let's Color drawing pages, letter pages and the star" && !/portrait/i.test(groups[0] + ifFailed)
        && !namesWhatItHolds('No grade: Wonder portraits and maps', noGrade.map((l) => l[col('serial')])),
        JSON.stringify({ groups, ifFailed, serials: noGrade.map((l) => l[col('serial')]) })); }
    const names = Object.values(REFERENCE_NAMES); const inColorGroup = (l) => moved && /, painted last, level by level in each level's coloring style/.test(l[col('group')]);   // the coloring groups of both builds (pass NJ; on Lucid Origin until pass OG)
    // Every row names its model: Nano Banana 3 for every painting, reference and map (Nano Banana 2.1 in Leonardo until pass OG),
    // and since Mikey's answer to Q145 (pass OG) for every coloring and letter page too, where from pass ML to pass OF a coloring
    // page named Lucid Origin, said with its fallback while the trial waited.
    const trialLines = lines.filter((l) => l[col('group')] === TRIAL_GROUP);
    ok('every row names its model and its settings: Nano Banana 3 for every picture, coloring pages too since Q145; every character sheet has a reference name of its own, and a picture names each reference it needs',
      MODEL === 'Nano Banana 3' && lines.every((l) => l[col('settings')].length > 20) && sheetsListed.every((s) => REFERENCE_NAMES[s]) && new Set(names).size === names.length
      && lines.every((l) => l[col('model')] === modelFor(l[col('serial')]) && l[col('model')] === MODEL)
      && lines.filter((l) => coloringKind(l[col('serial')]) && l[col('group')] !== TRIAL_GROUP).every((l) => inColorGroup(l) === inColoringSet(l[col('serial')]))
      && lines.filter((l) => l[col('references to attach')]).every((l) => l[col('references to attach')].split(', ').every((x) => /^[A-Z][a-z]+ - \d \(C\d+\)$/.test(x))), names.join(', '));
    // One face for each person at every age (pass QY, EARMARKS L14). In plain terms: each person's first reference is painted from its
    // words alone and stands first in their group, and every other age is an edit of that one picture, so its row attaches it, its prompt
    // opens by asking for the same person, and its settings say which picture to upload. Plants: a second age that attaches nobody, one
    // that opens as a new description, and a group whose first reference comes second, each caught; a one-age person (Jaxon) is let by.
    { const { FIRST_REFERENCE, referenceLabel } = await import('../tools/prompts-csv.mjs');
      const cell = (l, n) => l[col(n)];
      const offs = (rows) => CAST_ORDER.flatMap((who) => { const first = FIRST_REFERENCE[who];
        const mine = rows.filter((l) => cell(l, 'group') === `${who}: references`); const out = [];
        if (!mine.length || cell(mine[0], 'serial') !== first || cell(mine[0], 'references to attach')) out.push(`${who}: first`);
        for (const l of mine.slice(1)) if (cell(l, 'references to attach') !== referenceLabel(first) || !/^Using the attached reference image, show the same (man|woman) /.test(cell(l, 'prompt (bans folded in)')) || !cell(l, 'settings').includes(`upload ${referenceLabel(first)}`)) out.push(cell(l, 'serial'));
        return out; });
      const change = (serial, name, to) => lines.map((l) => (cell(l, 'serial') === serial ? l.map((x, i) => (i === col(name) ? to : x)) : l));
      const swapped = (() => { const at = lines.findIndex((l) => cell(l, 'serial') === FIRST_REFERENCE.Mike); const c = [...lines]; [c[at], c[at + 1]] = [c[at + 1], c[at]]; return c; })();
      ok(`every person's first reference is painted first, from its words alone, and each other age (${sheetsListed.length - CAST_ORDER.length}) is an edit that uploads it; an age that attaches nobody, one written as a new person and a first reference that comes second, planted, each caught (EARMARKS L14)`,
        sheetsListed.length >= 26 && offs(lines).length === 0 && offs(change('C15', 'references to attach', '')).join() === 'C15'
        && offs(change('C20', 'prompt (bans folded in)', 'A boy of fourteen with neat dark hair.')).join() === 'C20' && offs(swapped).includes('Mike: first'), offs(lines).join(', ')); }
    // The trial (Q44, and Q145 since pass OG): five pages, one each of pre-K 3, pre-K 4, kindergarten and grade 2 and one letter
    // page, each painted once on Nano Banana 3 with no reference and no style, then saved as its level's coloring style, and none of
    // them listed again later while the trial waits (until pass OG each was listed twice, on Nano Banana 2.1 and on Lucid Origin).
    const trialSerials = TRIAL_PAGES.filter((s) => COLORING_TRIAL[coloringKind(s)] === 'waiting');
    ok('the coloring trial lists each of its five pages once, on Nano Banana 3 with no reference, each saved as its level\'s coloring style once approved, and not again later while it waits (Q44, Q145)',
      TRIAL_PAGES.length === 5 && TRIAL_PAGES.every((s) => coloringKind(s)) && TRIAL_PAGES.some((s) => coloringKind(s) === 'letters')
      && trialLines.length === trialSerials.length && trialSerials.every((s, i) => trialLines[i][col('serial')] === s && trialLines[i][col('model')] === MODEL)
      && trialLines.every((l) => /no custom style; no reference, so the page is judged on its words alone, and once approved it is saved as the custom style @/.test(l[col('settings')]) && l[col('status')] === 'Trial')
      && new Set(trialLines.map((l) => /saved as the custom style (@\w+)$/.exec(l[col('settings')])[1])).size === trialLines.length
      && lines.filter((l) => trialSerials.includes(l[col('serial')])).length === trialLines.length,
      trialLines.map((l) => `${l[col('serial')]}:${l[col('model')]}`).join(','));
    // A story's pictures stand together (pass QY): its children keep their clothes only when its pictures are painted in one chat
    // (docs/LEONARDO-BRIEF.md, How to keep them consistent, step 6), so inside a build and a group no other picture comes between two
    // of one story's. The plant is the ledger's own order, where a story's first and later pictures stand hundreds of rows apart.
    const storyApart = (ls) => { const last = new Map(); const apart = new Set(); ls.forEach((l, i) => { const s = l[col('serial')]; if (!/^C?S\d/.test(s)) return;
      const key = [s.replace(/\d+/, ''), l[col('where')], l[col('build')], l[col('group')]].join('|'); if (last.has(key) && last.get(key) !== i - 1) apart.add(key); last.set(key, i); }); return [...apart]; };
    const ledgerAt = new Map([...readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').matchAll(/^\| ([A-Z]+\d+) \|/gm)].map((m, i) => [m[1], i]));
    ok('the spreadsheet lists each story\'s pictures one after another inside its group, and the ledger\'s own order would not',
      storyApart(lines).length === 0 && storyApart([...lines].sort((x, y) => ledgerAt.get(x[col('serial')]) - ledgerAt.get(y[col('serial')]))).length > 100, storyApart(lines).slice(0, 5).join(' ; '));
    // A coloring page picks its level's coloring style, saved from the level's approved trial page, so a level's outlines stay alike
    // (a Style Reference on Lucid Origin until pass OG); the trial row of each level names the same style.
    const styleOfTrial = Object.fromEntries(trialLines.map((l) => [/saved as the custom style (@\w+)$/.exec(l[col('settings')])[1], l[col('serial')]]));
    ok('every coloring page picks its level\'s coloring style, one style a level, each a trial page\'s where its level has one (Q44, Q145)',
      lines.filter(inColorGroup).every((l) => { const m = /the custom style (@\w+), saved from (the approved (\w+)|.+ first approved pages), so the outlines of a level stay alike$/.exec(l[col('settings')]);
        return m && Object.values(COLORING_STYLES).includes(m[1]) && (!m[3] || styleOfTrial[m[1]] === m[3] || !waiting) && !l[col('settings')].includes(HOUSE_STYLE); })
      && new Set(Object.values(COLORING_STYLES)).size === Object.keys(COLORING_STYLES).length && (!moved || lines.filter(inColorGroup).length >= 25),
      String(lines.filter(inColorGroup).length));
    // Leonardo's page for Lucid Origin took a prompt of up to 2,000 characters; since pass OG the pages are on Nano Banana 3, and the
    // 2,000 characters stay a ceiling, since a page's prompt should stay short and plain.
    const long = lines.filter((l) => coloringKind(l[col('serial')]) && l[col('prompt (bans folded in)')].length >= 2000).map((l) => l[col('serial')]);
    ok('every coloring page\'s folded prompt stays under 2,000 characters (Lucid Origin\'s limit until pass OG, kept as a ceiling)', long.length === 0 && lines.some((l) => coloringKind(l[col('serial')])), long.join(','));
    // Since pass OG (Nano Banana 3 in the Gemini app, Mikey's answers to Q141 and Q142): a row painted there says so first in its
    // settings, with the shape it is asked at, 2K and how many images (since Q145 every row, coloring pages too);
    // every prompt ends by asking for its shape in words, the one way Google documents ("Prompt for your desired aspect ratio"),
    // and a prompt whose row uploads references opens by naming the person each one shows, in the order listed, as Google's guide
    // asks ("assign a distinct name to each character or object in your prompt"), a Wonder portrait aside, whose prompt opens on
    // its sheet. The custom style is picked where the look comes from it and never on a flat portrait, a coloring page or a map.
    // The shapes and image counts are written here as numbers, not read from the tool (a test that compares a tool with its own
    // constant pins nothing; pass OG's Fable read planted 16:9 paintings, square sheets, square maps and four-image paintings, and
    // the first form of this check passed them all): 4:3 for a story, long-story or lesson painting, 3:2 for a character sheet,
    // 1:1 for a Wonder portrait and every coloring and letter page, and each map the ratio nearest its box; four images for a
    // sheet or a coloring page, two for the rest.
    const SHAPE_BY_KIND = { S: '4:3', CS: '4:3', P: '4:3', C: '3:2', U: '1:1', D: '1:1', L: '1:1', G: '1:1' };
    const MAP_SHAPES = { M1: '3:2', M2: '1:1', M3: '3:2', M4: '5:4', M5: '5:4', M6: '5:4', M7: '5:4' };
    const IMAGES_BY_KIND = { S: 2, CS: 2, P: 2, M: 2, U: 2, C: 4, D: 4, L: 4, G: 4 };
    const kindOfSerial = (s) => (/^(CS|[A-Z])\d/.exec(s) || [])[1];
    const promptOf = (l) => l[col('prompt (bans folded in)')]; const settingsOf = (l) => l[col('settings')];
    const shapeOf = (l) => /^(\d+:\d+) \(asked in the prompt\)/.exec(settingsOf(l).split(', ').slice(1).join(', '));
    const refsOf = (l) => l[col('references to attach')].split(', ').filter(Boolean);
    // What a row's naming sentence must be, worked out here from the references column alone (the person before " - ", in order).
    const namingFor = (l) => { const who = refsOf(l).map((x) => x.split(' - ')[0]); if (!who.length || /^[UC]\d/.test(l[col('serial')])) return '';
      const keep = 'the face, eye color, skin tone, hair color and build shown';
      if (who.length === 1) return `The attached reference image shows ${who[0]}, who keeps ${keep} there.`;
      const list = who.length === 2 ? who.join(' and ') : `${who.slice(0, -1).join(', ')} and ${who[who.length - 1]}`;
      return `The attached reference images show, in order, ${list}, each keeping ${keep} in their own image.`; };
    const judge = (rows) => {
      const place = rows.filter((l) => { const k = kindOfSerial(l[col('serial')]); const n = /, 2K, (\d+) images/.exec(settingsOf(l));
        return !(settingsOf(l).startsWith(`${PAINT_PLACE}, `) && shapeOf(l) && n && Number(n[1]) === IMAGES_BY_KIND[k]); });
      const shape = rows.filter((l) => { const s = l[col('serial')]; const want = MAP_SHAPES[s] || SHAPE_BY_KIND[kindOfSerial(s)]; const got = (shapeOf(l) || [])[1];
        return !want || got !== want || !promptOf(l).endsWith(` ${ratioSentence(want)}`); });
      const names = rows.filter((l) => { const opens = namingFor(l);
        return opens ? !promptOf(l).startsWith(`${opens} `) : /^The attached reference image/.test(promptOf(l)); });
      const style = rows.filter((l) => { const picks = settingsOf(l).includes(HOUSE_STYLE); return /^[UDLGM]\d/.test(l[col('serial')]) ? picks : !picks; });
      return { place, shape, names, style }; };
    const faults = judge(lines); const countOf = (f) => f.place.length + f.shape.length + f.names.length + f.style.length;
    // Plants, each one row changed in a copy and judged by the same judge as the live rows: a painting at 16:9, a character sheet
    // square, a map square, a painting at four images, a row with references and no naming sentence, its references named in
    // reverse, the house style on a coloring page; and two levels given one coloring style.
    const firstOf = (re) => lines.find((l) => re.test(l[col('serial')]));
    const twoRefRow = lines.find((l) => refsOf(l).length >= 2 && !/^U\d/.test(l[col('serial')]));
    const swap = (l, i, v) => { const c = l.slice(); c[col(i)] = v; return c; };
    const reshape = (l, from, to) => swap(swap(l, 'settings', settingsOf(l).replace(`${from} (asked in the prompt)`, `${to} (asked in the prompt)`)), 'prompt (bans folded in)', promptOf(l).replace(` ${ratioSentence(from)}`, ` ${ratioSentence(to)}`));
    const plantRows = {
      'a painting at 16:9': [reshape(firstOf(/^S\d/), '4:3', '16:9'), 'shape'],
      'a character sheet square': [reshape(firstOf(/^C\d/), '3:2', '1:1'), 'shape'],
      'a map square': [reshape(firstOf(/^M1$/), '3:2', '1:1'), 'shape'],
      'a painting at four images': [swap(firstOf(/^S\d/), 'settings', settingsOf(firstOf(/^S\d/)).replace(', 2 images', ', 4 images')), 'place'],
      'no naming sentence': [swap(twoRefRow, 'prompt (bans folded in)', promptOf(twoRefRow).slice(namingFor(twoRefRow).length + 1)), 'names'],
      'references named in reverse': [swap(twoRefRow, 'references to attach', refsOf(twoRefRow).slice().reverse().join(', ')), 'names'],
      'the house style on a coloring page': [swap(firstOf(/^D\d/), 'settings', `${settingsOf(firstOf(/^D\d/))}; ${HOUSE_STYLE}`), 'style'] };
    const caught = Object.entries(plantRows).map(([what, [row, kind]]) => [what, judge([row])[kind].length === 1]);
    const stylesApart = (m) => new Set(Object.values(m)).size === Object.keys(m).length;
    caught.push(['two levels sharing a style', !stylesApart({ ...COLORING_STYLES, PK4: COLORING_STYLES.PK3 })]);
    // A coloring page whose trial failed goes to the paintings' model in the Gemini app, square, with no custom style.
    const wasTrial = { ...COLORING_TRIAL }; COLORING_TRIAL.pages = 'failed'; const failedPage = settingsFor('D40'); Object.assign(COLORING_TRIAL, wasTrial);
    const twoNamed = referenceSentence('S1', ['C14', 'C1']); const oneNamed = referenceSentence('S1', ['C7']);
    ok(`every row says where it is painted (all ${lines.length} in the ${PAINT_PLACE}), with the shape and the number of images its kind takes, written here as numbers; every prompt ends by asking for that shape; every row that uploads references opens by naming each person in the references column's order; and the custom style ${HOUSE_STYLE} is picked only where the look comes from it (pass OG; ${caught.length} plants, each caught: ${caught.map(([w]) => w).join(', ')})`,
      countOf(faults) === 0 && caught.every(([, c]) => c) && stylesApart(COLORING_STYLES)
      // The place and the styles' names, written here as words too (the short final read changed each in a copy, and the check passed).
      && PAINT_PLACE === 'Gemini app' && HOUSE_STYLE === '@wisehuman' && Object.keys(COLORING_STYLES).length === 6
      && ['PK3 @coloringpk3', 'PK4 @coloringpk4', 'K @coloringk', '1 @coloring1', '2 @coloring2', 'L @letterpages'].every((x) => COLORING_STYLES[x.split(' ')[0]] === x.split(' ')[1])
      && twoNamed === 'The attached reference images show, in order, Georgette and Mike, each keeping the face, eye color, skin tone, hair color and build shown in their own image.'
      && oneNamed.startsWith('The attached reference image shows Savanah, ') && referenceSentence('U5', ['C2']) === '' && referenceSentence('S1', []) === ''
      && ratioSentence('4:3') === 'The image is 4:3, in landscape.' && ratioSentence('2:3') === 'The image is 2:3, in portrait.' && ratioSentence('1:1') === 'The image is square, 1:1.'
      && failedPage.startsWith(`${PAINT_PLACE}, 1:1 (asked in the prompt), 2K, 4 images`) && !failedPage.includes(HOUSE_STYLE) && COLORING_TRIAL.pages === wasTrial.pages
      && [twoNamed, oneNamed, ratioSentence('4:3'), ratioSentence('1:1')].every((t) => saysNot(t) === null) && personOf('C2') === 'Mike',
      JSON.stringify({ place: faults.place.slice(0, 3).map((l) => l[col('serial')]), shape: faults.shape.slice(0, 3).map((l) => l[col('serial')]), names: faults.names.slice(0, 3).map((l) => l[col('serial')]), style: faults.style.slice(0, 3).map((l) => l[col('serial')]), missed: caught.filter(([, c]) => !c).map(([w]) => w) })); }
  // Scene words (Mikey's answer to Q42, pass ML: "relax it for scene words only, from grade 3 up."): a row may show words only
  // when its bans say SCENE_WORDS_BAN, and then only in a story scene, a long story's scene or a lesson painting for grade 3 or
  // older; its prompt quotes one or two short words or phrases (letters, spaces and apostrophes, under 26 characters, never a
  // lone letter or a numeral, which a question could ask for), its check note spells each one out to be read letter by letter,
  // and the fold names them as the only writing. A quote in any other prompt fails, since only scene words are ever quoted.
  {
    const from = GRADES.indexOf(SCENE_WORDS_FROM); const bad = []; let rowsWithWords = 0;
    const fine = (w) => w.length >= 2 && w.length <= 25 && /^[A-Za-z][A-Za-z' ]*[A-Za-z]$/.test(w) && w.split(' ').some((x) => x.length >= 2);
    for (const [serial, where, scene, prompt, bans] of all) {
      const quoted = sceneWords(prompt); const banned = String(bans).split(',').map((x) => x.trim()).includes(SCENE_WORDS_BAN);
      if (!quoted.length && !banned) continue;
      rowsWithWords++;
      const g = GRADES.indexOf(String(gradeOfWhere(where))); const f = foldPrompt(prompt, bans);
      const okRow = banned && quoted.length >= 1 && quoted.length <= 2 && /^(S|CS|P)\d/.test(serial) && g >= from && quoted.every(fine)
        && /\(check: [^)]*letter by letter[^)]*\)/.test(scene) && quoted.every((w) => scene.includes(w))
        && f.prompt.includes(`The only writing in the picture is ${quoted.map((w) => `"${w}"`).join(' and ')}, spelled exactly so`) && !/\btext, words, letters\b/.test(bans);
      if (!okRow) bad.push(serial);
    }
    // The rule is proven on its near misses: a grade 2 row, a numeral, a lone letter and a coloring page all fail, and the fold
    // of a good row names its words.
    const near = (s, w, p) => { const g = GRADES.indexOf(String(gradeOfWhere(w))); return /^(S|CS|P)\d/.test(s) && g >= from && sceneWords(p).every(fine); };
    const proven = !near('S401', 'vowel-teams', 'a sign that reads "RAIN"') && !near('S2844', 'the-true-cost-of-credit', 'a sign that reads "OPEN 24"') && !near('S2844', 'the-true-cost-of-credit', 'a sign that reads "B"') && !near('D140', 'lesson-hundreds-tens-ones', 'a jar that reads "PENNIES"') && near('S2844', 'the-true-cost-of-credit', 'a sign that reads "CASH TODAY"')
      && foldPrompt('A shop whose sign reads "OPEN", a bus stop. Style: x.', `${SCENE_WORDS_BAN}, labels`).prompt.includes('The only writing in the picture is "OPEN", spelled exactly so');
    ok('scene words show only from grade 3 up, in story scenes and lesson paintings, quoted short and spelled out in the check note, and the fold names them as the only writing (Q42)', rowsWithWords >= 1 && bad.length === 0 && proven, bad.slice(0, 6).join(','));
  }
  // A sheet attached to a picture that never writes its character out paints whoever is there with that face, at the age the
  // sheet was drawn (the alignment read, pass MG: CS400's grocer would take Savanah's C7; EARMARKS A22). The look words are the
  // cast list's in docs/LEONARDO-BRIEF.md; the count may only fall, as A13's does.
  const LOOK = { Mike: ['brown eyes', 'sturdy', 'half-smile', 'shaved', 'bald', 'beard', 'black ring', 'rolled'], Chloe: ['wavy dark hair', 'patterned', 'paint'], Frederick: ['neat dark hair', 'glasses', 'gray hair', 'handlebar', 'mustache', 'lab coat'], Georgette: ['auburn', 'red button-front coat', 'red coat', 'knowing smile'], Savanah: ['copper-red', 'copper red', 'high bun', 'freckles', 'tattoo', 'tortoiseshell'], Jaxon: ['sandy', 'checkered', 'sly'], Harlow: ['blonde', 'pigtails', 'sage-green', 'blue eyes'] };
  const sheetOf = Object.fromEntries(sheetsListed.map((s) => [s, Object.keys(LOOK).find((n) => by[s][2].startsWith(n))]));
  // 121 since pass MK (124 before): Mike's three rows in The ball that rolled away write him out now. 118 since pass ML: Three
  // stones' S1, S29 and S1448 write him out too. 117 since pass NY: CS494's speech card, whose word audience the person reading
  // no longer takes for a person (Q133), attaches no sheet. 112 since pass QY: The robot that listened's five rows (CS373 to CS378) write Mike out.
  const UNWRITTEN_SHEET_LIMIT = 112; let attached = 0; const unwrittenSheets = [];
  for (const [serial, , , prompt, bans] of all) {
    const f = foldPrompt(prompt, bans); const body = f.prompt.toLowerCase();
    for (const s of (f.sheets || '').split(/[,\s]+/).filter(Boolean)) { attached++; const who = sheetOf[s]; if (!who || !LOOK[who].some((w) => body.includes(w))) unwrittenSheets.push(`${serial}:${s}`); }
  }
  ok(`attached character sheets whose picture never writes the character out stay at or under ${UNWRITTEN_SHEET_LIMIT} and only fall (${unwrittenSheets.length} of ${attached} now, EARMARKS A22)`, attached >= 170 && unwrittenSheets.length <= UNWRITTEN_SHEET_LIMIT && !unwrittenSheets.includes('CS473:C8'), unwrittenSheets.slice(0, 6).join(','));
}
// A lesson picture's alt is its ledger scene word for word, the check note aside (pass MN, round one's picture check: P150's alt said
// "a worried face" where its line, scene and prompt said scared, wide-open eyes, and a screen reader reads the alt). The 17 older
// paintings whose alt says the same scene in more or fewer words wait by name for their courses' reviews, and the list only falls.
{
  const ALT_WAITING = ['P24', 'P25', 'P27', 'P28', 'P36', 'P37', 'P38', 'P39', 'P40', 'P41', 'P42', 'P48', 'P49', 'P56', 'P66', 'P67', 'P70'];
  const sceneOf = {}; for (const m of ledger.matchAll(/^\| (P\d+) \| [^|]+ \| ([^|]+) \|/gm)) sceneOf[m[1]] = m[2].trim().replace(/ \(check: [^)]*\)$/, '');
  const pics = MODULES.flatMap((m) => (m.lesson && m.lesson.pictures) || []);
  const differ = pics.filter((p) => sceneOf[p.serial] !== p.alt).map((p) => p.serial);
  const unlisted = differ.filter((s) => !ALT_WAITING.includes(s)); const stale = ALT_WAITING.filter((s) => !differ.includes(s));
  // Its near misses: the alt P150 had, which fails, and the alt it has.
  const p150 = pics.find((p) => p.serial === 'P150'); const near = (alt) => sceneOf.P150 === alt;
  ok(`a lesson picture's alt is its ledger scene word for word (${pics.length} read; ${ALT_WAITING.length} older ones wait by name and only fall)`, pics.length >= 150 && unlisted.length === 0 && stale.length === 0 && !near('Two small children at the bottom of a tall playground slide, one grinning and one looking up at it with a worried face') && !!p150 && near(p150.alt), `differ: ${unlisted.join(', ')}; listed but matching: ${stale.join(', ')}`);
}
// A story picture's alt is its ledger scene word for word too, the check note aside (pass NZ, EARMARKS A189). In plain terms: a
// story picture lives in two places, its row in docs/ART-REQUESTS.md, which Mikey paints from, and its entry in src/stories.mjs,
// whose alt a screen reader says, and the two must say one scene. S1562's alt said a boy "saying his name fast, one blur" where its
// row said only "looking unsure, hands still", and each of pass NZ's rewritten rows changed in both places at once, so this check
// fails when either place is changed alone. Every story, long story and mastery story is read. The older pictures whose two places
// say the scene in other words wait by name (some of them describe what the painting will not show, a sign's name or a coin's name
// being said, S3672, S3680 and S3681 among them: round one's picture read of pass NZ, EARMARKS A199) for their courses' reviews (kindergarten's science, civics, health and
// letters rows from S3651 to S3793, where the row gained a color or a count its alt never took, two pre-K 4 rows and three of the
// picnic's), and the list only falls. Near misses: S1562's old alt, which fails, and the alt it has, which passes.
// Since round one's code read of pass NZ (its MUST FIX 3) the floor is the count the code reads, 4,733 pictures, where 4,700 let the
// mastery stories' pictures drop out of the read with the check still passing.
{
  const STORY_ALT_WAITING = 'S3651 S3652 S3653 S3655 S3656 S3657 S3661 S3662 S3663 S3666 S3667 S3668 S3670 S3671 S3672 S3673 S3675 S3676 S3677 S3678 S3680 S3685 S3686 S3687 S3688 S3690 S3691 S3692 S3695 S3696 S3697 S3698 S3700 S3703 S3705 S3706 S3707 S3708 S3709 S3710 S3712 S3713 S3715 S3716 S3717 S3718 S3720 S3721 S3722 S3723 S3725 S3726 S3727 S3728 S3730 S3731 S3732 S3733 S3735 S3736 S3737 S3738 S3740 S3741 S3742 S3747 S3748 S3750 S3751 S3752 S3753 S3755 S3756 S3757 S3758 S3760 S3761 S3762 S3763 S3764 S3765 S3767 S3768 S3770 S3771 S3776 S3778 S3781 S3785 S3791 S4075 S4081 CS619 CS622 CS623'.split(' ');
  const sceneOf = {}; for (const m of ledger.matchAll(/^\| ((?:S|CS)\d+) \| [^|]+ \| ([^|]+) \|/gm)) sceneOf[m[1]] = m[2].trim().replace(/ \(check: .*\)$/, '');
  const pics = [...Object.values(STORIES), ...Object.values(COURSE_STORIES), ...Object.values(MASTERY_STORIES)].flatMap((s) => [{ serial: s.art, alt: s.alt }, ...(s.more || [])]);
  const differ = pics.filter((p) => sceneOf[p.serial] !== p.alt).map((p) => p.serial);
  const unlisted = differ.filter((x) => !STORY_ALT_WAITING.includes(x)); const stale = STORY_ALT_WAITING.filter((x) => !differ.includes(x));
  const s1562 = pics.find((p) => p.serial === 'S1562'); const near = (alt) => sceneOf.S1562 === alt;
  // The floor's own plant: the mastery stories' pictures taken out of the read fall under it, so the floor holds them (it did not at 4,700).
  // 4,765 since pass OA's eight pre-K short stories brought 32 pictures (S4229 to S4260); the floor moves with the count the code reads.
  // 4,801 since pass OB's nine pre-K short stories brought 36 more (S4261 to S4296): with them the old floor no longer caught the
  // mastery stories' pictures dropping out of the read, which is the plant this floor is for.
  // 4,851 since pass OD's eight pre-K short stories brought 40 more (S4307 to S4346), after pass OC's ten (S4297 to S4306): with
  // them the floor of 4,801 no longer caught the mastery stories' pictures dropping out of the read.
  // 4,891 since pass OE's eight pre-K short stories brought 40 more (S4347 to S4386): with them the floor of 4,851 no longer
  // caught the mastery stories' pictures dropping out of the read.
  // 4,906 since pass OH's three pre-K short stories brought 15 more (S4397 to S4411), after pass OF's ten (S4387 to S4396): with
  // them the floor of 4,891 no longer caught the mastery stories' pictures dropping out of the read.
  // 4,916 since pass OI's two pre-K short stories brought 10 more (S4412 to S4421): with them the floor of 4,906 no longer caught
  // the mastery stories' pictures dropping out of the read.
  // 4,926 since pass OJ's two pre-K short stories brought 10 more (S4422 to S4431): with them the floor of 4,916 no longer caught
  // the mastery stories' pictures dropping out of the read.
  // 4,936 since pass OK's two pre-K short stories brought 10 more (S4432 to S4441): with them the floor of 4,926 no longer caught
  // the mastery stories' pictures dropping out of the read.
  // 4,991 since pass OM's eleven pre-K short stories brought 55 more (writer WA's six, S4442 to S4471, and writer WB's five, S4472 to
  // S4496): the floor moves with the count the code reads, five for each story.
  // 5,101 since pass OO's eighteen pre-K short stories brought 90 more (S4517 to S4606), five for each story, from pass ON's 5,011.
  // 5,126 since pass OO's wave C: writer WC2's five pre-K short stories brought 25 more (S4637 to S4661), five for each story, from
  // 5,101; writer WC1's six (S4607 to S4636) were not in that copy, and 5,156 since the merge brought them, 30 more.
  // 5,191 since pass PP's writer WB: seven pre-K short stories brought 35 more (S4697 to S4731), five for each story, from 5,156;
  // and 5,281 since the merge brought the pass's other eighteen, 90 more: 25 stories and 125 pictures (S4662 to S4786) in all, from 5,156 (code
  // read CR's F1: the floor stands between the 5,267 pictures without the mastery stories' and the 5,291 with them).
  // 5,312 since pass QQ's kindergarten Counting: five new short stories brought 25 more (S4787 to S4811) and its first long story 6 (CS661 to
  // CS666), 31 in all, from 5,281: the floor stands between the 5,298 pictures without the mastery stories' and the 5,322 with them.
  // 5,357 since pass QR's nine kindergarten Letters stories brought 45 more (S4812 to S4856, writer WL), from 5,312: the floor stands between
  // the 5,343 pictures without the mastery stories' and the 5,367 with them (worked out from those counts at the join; to be read at the run).
  // 5,572 since passes QS, QT and QU's 31 kindergarten short stories brought 155 more (S4917 to S5031 and S5037 to S5076, writers WR1, WR2 and
  // WR3), from 5,417: the floor stands between the 5,558 pictures without the mastery stories' and the 5,582 with them.
  // 5,584 since pass QU's two kindergarten long stories brought 12 more (CS667 to CS678, writer WR4), from 5,572: the floor stands between
  // the 5,570 pictures without the mastery stories' and the 5,594 with them.
  // 6,021 since pass QV's grade 1: 79 new short stories brought 395 pictures (S5077 to S5471) and seven long stories 42 (CS679 to CS720), 437 in
  // all, from 5,584 (writers WA to WH): the floor stands between the 6,007 pictures without the mastery stories' and the 6,031 with them.
  // 6,355 since pass QW's grade 1 science, social studies and music: 62 new short stories and four long ones, from 6,021 (writers WQ1 to WQ5):
  // the floor stands between the 6,341 pictures without the mastery stories' and the 6,365 with them.
  // 6,668 since pass QX's kindergarten and grade 1: 53 new short stories brought 265 pictures and eight long ones 48, from 6,355 (writers WY1 to WY4):
  // the floor stands between the 6,654 pictures without the mastery stories' and the 6,678 with them.
  // 6,698 since pass RA's six new lessons: six short stories brought 30 pictures (S6120 to S6149, writer SW), from 6,668: the floor stands between
  // the 6,684 pictures without the mastery stories' and the 6,780 with them.
  // 6,812 since pass RC's nineteen first long stories of the cut courses brought 114 pictures (CS1109 to CS1222), from 6,698: the floor stands
  // between the 6,798 pictures without the mastery stories' and the 7,002 with them.
  const ALT_FLOOR = 6812;
  const withoutMastery = [...Object.values(STORIES), ...Object.values(COURSE_STORIES)].flatMap((s) => [{ serial: s.art, alt: s.alt }, ...(s.more || [])]).length;
  ok(`a story picture's alt is its ledger scene word for word (${pics.length} read, ${withoutMastery} without the mastery stories'; ${STORY_ALT_WAITING.length} older ones wait by name and only fall)`, pics.length >= ALT_FLOOR && withoutMastery < ALT_FLOOR && unlisted.length === 0 && stale.length === 0 && !near('Elijah saying his name fast, one blur, his hands still and unsure') && !!s1562 && near(s1562.alt), `differ: ${unlisted.join(', ')}; listed but matching: ${stale.join(', ')}`);
}
// No build 1 story prompt names a child of its story (pass NZ, EARMARKS A189 and A20: "Ben clapping once", "Elijah looking unsure",
// "Ana at a second door", "Ben asking Omar for the word", and "my name is Ava", which this check found). In plain terms: Leonardo
// never sees the story, so a name paints a stranger; a prompt says a small boy and writes his look. For every story and long story a
// child can meet before grade 2, the names are the capitalized words its sentences use after a small word, and since round one's
// picture read of pass NZ any capitalized word no story writes in lowercase (a name the story only starts a sentence with), and none may stand in the words of its pictures'
// prompts before "Style:". A word a painter does understand is listed here with its kind and passes: a role said as a name, a
// place, a day or a month, a landmark, and a figure of history. A new word fails until it is read and listed, or the prompt is
// rewritten. Near misses: S303's old prompt, caught, and a prompt that says Dad, passed.
// Since round one's code read of pass NZ (its MUST FIX 3) the floor is the count the code reads, 1,366 pictures, where 1,000 let the
// mastery stories' pictures drop out of the read with the check still passing.
{
  const NOT_A_STORY_NAME = { Mom: 'a role', Dad: 'a role', Grandma: 'a role', Grandpa: 'a role', Earth: 'the planet', Texas: 'a place', Austin: 'a place', December: 'a month',
    Monday: 'a day', Tuesday: 'a day', Wednesday: 'a day', Thursday: 'a day', Liberty: 'a landmark (the Liberty Bell, the Statue of Liberty)', Bell: 'a landmark', Statue: 'a landmark', Socrates: 'a figure of history' };
  const promptOf = {}; for (const line of ledger.split('\n')) { const m = /^\| ((?:S|CS)\d+) \| /.exec(line); if (m) promptOf[m[1]] = (line.split(' | ')[3] || '').split('. Style:')[0]; }
  const gradeOf = (id) => (COURSES.find((c) => c.id === id || c.modules.some((m) => m.id === id)) || {}).grade;
  // A name is a capitalized word after a small word, or one no story ever writes in lowercase (Sam at a sentence's start), so a child
  // a story names only at its sentences' starts is read too (round one's picture read of pass NZ, which planted Sam in S1497).
  const lower = new Set([...Object.values(STORIES), ...Object.values(COURSE_STORIES), ...Object.values(MASTERY_STORIES)].flatMap((s) => (s.words || []).join(' ').match(/\b[a-z]+\b/g) || []));
  const namesIn = (words) => [...new Set([...[...words.join(' ').matchAll(/(?<=[a-z,] )[A-Z][a-z]+\b/g)].map((m) => m[0]), ...(words.join(' ').match(/\b[A-Z][a-z]+\b/g) || []).filter((w) => !lower.has(w.toLowerCase()))])].filter((w) => !NOT_A_STORY_NAME[w]);
  const named = (names, prompt) => names.filter((w) => new RegExp('\\b' + w + '\\b').test(prompt));
  // The floor is the count the code reads (round one's code read of pass NZ), and its plant: the mastery stories' pictures taken out of
  // the read fall under it.
  // 1,434 since pass OB (the story writer): pass OA's 32 pictures and pass OB's 36 are read too, and with them the floor of 1,366 no
  // longer caught the mastery stories' pictures dropping out of the read. The nine new stories are read only once their lessons exist,
  // since a story's grade comes from its lesson's course.
  // 1,484 since pass OD (the story writer): pass OC's 10 pictures and pass OD's 40 are read too, and with them the floor of 1,434
  // no longer caught the mastery stories' pictures dropping out of the read. The eight new stories are read only once their lessons
  // exist, so in a tree without those lessons 1,444 pictures are read and this floor fails, as it should.
  // 1,534 since pass OF (the lead, at the merge): pass OE's 40 pictures and pass OF's 10 are read too, and with them the floor of
  // 1,484 no longer caught the mastery stories' pictures dropping out of the read.
  // 1,589 since pass OM's eleven pre-K short stories (writer WA's six, S4442 to S4471, and writer WB's five, S4472 to S4496): with
  // their 55 pictures the floor of 1,534 no longer caught the mastery stories' pictures dropping out of the read; it moves by five for each story.
  // 1,699 since pass OO's eighteen pre-K short stories brought 90 more (S4517 to S4606), five for each story, from pass ON's 1,609.
  // 1,724 since pass OO's wave C: writer WC2's five pre-K short stories (S4637 to S4661), from 1,699, and 1,754 since the merge brought writer WC1's six,
  // 30 more.
  // 1,789 since pass PP's writer WB: seven pre-K short stories (S4697 to S4731), 35 more, from 1,754, once their lessons, which stand in the engineers'
  // copies, are merged (the read finds a story's grade by its lesson), and 1,879 since the merge brought the pass's other eighteen, 90 more:
  // 25 stories and 125 pictures in all, each a pre-K lesson's, from 1,754 (code read CR's F2).
  // 1,910 since pass QQ's kindergarten Counting: 25 short story pictures and 6 of its first long story, 31 more, from 1,879.
  // 2,015 since pass QR's 21 kindergarten short stories (S4812 to S4916), 105 more, from 1,910.
  // 2,170 since passes QS, QT and QU's 31 kindergarten short stories brought 155 more, from 2,015; 2,215 are read, 2,167 without the mastery stories'.
  // 2,182 since pass QU's two kindergarten long stories (CS667 to CS678, writer WR4) brought 12 more, from 2,170; 2,227 are read, 2,179 without the mastery stories'.
  // 2,619 since pass QV's grade 1 brought 437 more (79 short stories and seven long ones), from 2,182; 2,664 are read, 2,616 without the mastery stories'.
  // 3,288 since pass QX's 53 short stories and eight long ones brought 313 more, from 2,975; 3,311 are read, 3,263 without the mastery stories'.
  const NAME_FLOOR = 3288; const hits = []; let read = 0; let readMastery = 0;
  for (const [id, st] of [...Object.entries(STORIES), ...Object.entries(COURSE_STORIES), ...Object.entries(MASTERY_STORIES)]) {
    if (!['PK3', 'PK4', 'K', '1'].includes(gradeOf(id))) continue; const names = namesIn(st.words || []);
    for (const serial of [st.art, ...(st.more || []).map((m) => m.serial)]) { read++; if (Object.hasOwn(MASTERY_STORIES, id)) readMastery++; const found = named(names, promptOf[serial] || ''); if (found.length) hits.push(`${serial} (${found.join(', ')})`); } }
  const syllables = namesIn(STORIES.syllables.words);
  const proven = named(syllables, 'Ben clapping once, hands together, imaginative and expressive, storybook style, happy and proud').join() === 'Ben' && syllables.includes('Elijah')
    && named(namesIn(['Then Dad tapped the letter, and Ana said mmm.']), 'Dad tapping the M, saying mmm').length === 0
    && named(namesIn(STORIES['count-to-10'].words), 'Sam back at the bottom, finger on the first step').join() === 'Sam';
  ok(`no build 1 story prompt names a child of its story (${read} pictures of pre-K 3 to grade 1 read, ${readMastery} of them mastery stories'; ${Object.keys(NOT_A_STORY_NAME).length} words a painter understands listed; S303's old prompt caught)`, read >= NAME_FLOOR && read - readMastery < NAME_FLOOR && proven && hits.length === 0, hits.slice(0, 8).join('; '));
}
// Round one's picture fixes of pass NZ hold (round one's lesson read, its items 2 to 5). In plain terms: count-to-10 is the story of ten
// steps, so no row of it may paint its ladder with another count: each row that shows the ladder counts it exactly where the whole ladder
// shows (S240, the empty slide) or keeps part of it out of view where the picture is close on the boy and his dad, or hides it behind the
// slide (S1498, seen from the front, his dad waiting at the bottom), the same words in the prompt and the check note; S1563 reads on its
// own, a kindergarten teacher with a look of her own (read by eye against every early-years teacher, since tools/look-echoes.mjs reads
// pre-K rows and leaves teachers out) and three fingers counted exactly, with a check note; S3260 waves hello, where its hand raised in
// greeting repeated S3259's hand up at circle time; and S2718's computer has plain blank keys, in its prompt and its check note.
// Near misses: each row as round one read it, caught.
{
  const cells = {}; for (const line of ledger.split('\n')) { const m = /^\| ((?:S|CS)\d+) \| /.exec(line); if (m) { const parts = line.split(' | '); cells[m[1]] = { scene: parts[2] || '', prompt: (parts[3] || '').split('. Style:')[0] }; } }
  const noteOf = (serial) => ((/\(check: (.*)\)$/.exec(cells[serial].scene) || [])[1] || '');
  const LADDER_HELD = /\bexactly ten steps\b|\bof the ladder in view\b|\bthe ladder hidden\b/;
  const tenRows = [STORIES['count-to-10'].art, ...STORIES['count-to-10'].more.map((m) => m.serial)].filter((s) => /\bladder\b/.test(cells[s].prompt));
  const ladderOff = tenRows.filter((s) => !LADDER_HELD.test(cells[s].prompt) || !LADDER_HELD.test(noteOf(s)));
  const ROWS = { S1563: [/^A kindergarten teacher, a woman with /, /\bexactly three fingers\b/], S3260: [/\bwaving hello\b/], S2718: [/\bblank keys\b/] };
  const NOTES = { S1563: /\bexactly three fingers\b/, S3260: null, S2718: /\bkeys blank\b/ };
  const rowsOff = Object.entries(ROWS).filter(([s, res]) => !res.every((re) => re.test(cells[s].prompt)) || (NOTES[s] ? !NOTES[s].test(noteOf(s)) : !res.every((re) => re.test(cells[s].scene)))).map(([s]) => s);
  const R1 = { S240: 'The tall slide with its long ladder, cheerful and neat, colorful, geometric, cheerful and bright', S1563: 'The teacher saying it slowly, three fingers up, imaginative and expressive, storybook style, kind and patient', S3260: 'A small girl raising her hand in greeting as she says hello to a new boy, a small boy who smiles back', S2718: 'who sits on a chair beside a classroom computer whose screen shows only a soft blue glow' };
  // Since round two's code and lesson read (its item 10), S1563's teacher wears no red beside the story's boy in his red sweatshirt
  // (S1562 and S1564 on either side of her), her sweater olive-green, a color no early-years teacher wears; near miss: tomato red, caught.
  const redBeside = (prompt) => /\bred sweater\b/.test(prompt);
  const r1Caught = !LADDER_HELD.test(R1.S240) && !ROWS.S1563.every((re) => re.test(R1.S1563)) && !ROWS.S3260.every((re) => re.test(R1.S3260)) && !ROWS.S2718.every((re) => re.test(R1.S2718));
  ok(`round one's picture fixes of pass NZ hold: every count-to-10 row that shows its ladder counts ten steps or keeps the count out of view, in its prompt and its check note (${tenRows.length} rows), S1563 reads on its own with three fingers counted and no red sweater beside the boy's red, S3260 waves hello and S2718's keys are blank; planted, each row as round one read it, caught`,
    tenRows.length === 5 && ladderOff.length === 0 && rowsOff.length === 0 && r1Caught && !redBeside(cells.S1563.prompt) && redBeside('A kindergarten teacher, a woman with a short brown pixie cut and light tan skin, in a tomato-red sweater'), JSON.stringify({ ladderOff, rowsOff }));
}
// A story picture takes its course subject's style (pass MO, round one's picture check: Listen and Point's and First Sounds and
// Letters' twelve new rows took Math's "distinct geometric shapes" where their subject is Reading's "character-focused, dreamy
// lighting", the slip pass MM made on the long stories' rows). The anchors are tools/stories/batch.py's MOD table, read from the
// file, so the batches and this check share one source. Every story row (S and CS) of a subject the table gives words ends its
// style on its subject's anchor. Until pass NY the check read pre-K's S rows alone and let 141 rows of kindergarten and grade 1
// wait as a count (EARMARKS A45); pass NY, putting every row's subject words and mood in at Mikey's word ("all rows should be
// updated throughout"), ended those 141 on their own anchors, and the nine pre-K course rows of the picnic the check had never read
// (CS613 to CS634, Science's anchor on a Math course) and CS37 (none). The picnic's three wide views, a composition written for
// the whole blanket, are named. Proven failing on pass MO's frozen copy (the twelve) and on a row given another subject's anchor.
// Since Mikey's answer to Q133 (pass NY, "Q133 - A") the check reads every story row: a subject the table gives no words of its own
// ends on Reading's anchor where the spreadsheet's reading (tools/prompts-csv.mjs, hasPerson, on the prompt's words before its
// style) finds a person and on Science's where it finds none; planted, a row of people given Science's anchor and a row of things
// given Reading's, each caught.
{
  const py = readFileSync(new URL('../tools/stories/batch.py', import.meta.url), 'utf8');
  const modLine = py.split('\n').find((l) => l.startsWith('MOD = {')) || '';
  const anchors = Object.fromEntries([...modLine.matchAll(/'([A-Za-z]+)': \('[^']+', '([^']+)'\)/g)].map((m) => [m[1], m[2]]));
  // A course story's rows name their course (math-9), the other story rows their module.
  const courseOf = {}; for (const c of COURSES) { courseOf[c.id] = c; for (const m of c.modules) courseOf[m.id] = c; }
  const OWN_VIEW = new Set(['CS632', 'CS635', 'CS636']);   // the picnic's wide views from a little above, the whole blanket in view
  const { hasPerson } = await import('../tools/prompts-csv.mjs');
  // A row's anchor: its subject's, or for a subject with none of its own Reading's or Science's by the person reading (Q133).
  const anchorOf = (subject, prompt) => anchors[subject] || (hasPerson(String(prompt).split(/\s*Style:/)[0]) ? anchors.Reading : anchors.Science);
  const offRows = (text) => text.split('\n').filter((l) => /^\| C?S\d+ \|/.test(l)).map((l) => l.split(' | ')).filter((cols) => { const c = courseOf[(cols[1] || '').trim()]; const anchor = c && anchorOf(c.subject, cols[3] || ''); return anchor && !OWN_VIEW.has(cols[0].slice(2)) && !(cols[3] || '').includes(`uncluttered layout, ${anchor}.`); })
    .map((cols) => ({ serial: cols[0].slice(2), grade: courseOf[cols[1].trim()].grade }));
  const off = offRows(ledger);
  const swapped = ledger.replace(/(\| S3919 \|[^\n]*?)uncluttered layout, character-focused, dreamy lighting\./, '$1uncluttered layout, distinct geometric shapes.');
  // S494 (an Art row of a girl drawing cups, Reading's) given Science's anchor, and S496 (an Art row of cups alone, Science's) Reading's.
  const people = ledger.replace(/(\| S494 \|[^\n]*?)uncluttered layout, character-focused, dreamy lighting\./, '$1uncluttered layout, dynamic close-up, soft shadows.');
  const things = ledger.replace(/(\| S496 \|[^\n]*?)uncluttered layout, dynamic close-up, soft shadows\./, '$1uncluttered layout, character-focused, dreamy lighting.');
  const caught = offRows(swapped).some((r) => r.serial === 'S3919') && people !== ledger && offRows(people).some((r) => r.serial === 'S494') && things !== ledger && offRows(things).some((r) => r.serial === 'S496');
  const rowsRead = ledger.split('\n').filter((l) => /^\| C?S\d+ \|/.test(l) && courseOf[(l.split(' | ')[1] || '').trim()]).length;
  ok(`every story picture (S and CS) takes its course subject's style anchor, a subject the table gives none Reading's for people and Science's for things (Mikey's answer to Q133), but the picnic's three wide views (${Object.keys(anchors).length} subjects read from batch.py; ${rowsRead} rows read; none waits since pass NY, EARMARKS A45)`, Object.keys(anchors).length >= 5 && rowsRead >= 4733 && off.length === 0 && caught, `off: ${off.map((r) => r.serial).join(',')}`);
}
// A story row's modifier, Mikey's answer to Q128 (pass NY, November 23, 2026: "Q128- C (let's prioritize this because I will be
// working on images soon)."): a story scene or a long story's scene carries its subject's whole "Playful modifier" cell from
// docs/LEONARDO-BRIEF.md's table and then the scene's mood, two to four words of tools/stories/batch.py's MOOD_WORDS, in that order:
// "<scene>, imaginative and expressive, storybook style, delighted and warm. Style: ...". A scene holds commas, so the words before
// ". Style:" are read from their end: the mood is the last piece after a comma (a mood holds none), and the subject's cell stands
// just before it. Since his word of the same morning ("all rows should be updated throughout") every story row carries both: the
// 4,250 rows that had carried their subject's first clause alone, the 116 that had carried another subject's (Math's on
// kindergarten's civics, health, technology and letters rows and on grade 1's S350), the course stories' 58 first pictures in their
// older form ("warm and detailed, a scene that could hold a whole course") and 21 rows whose mood named a look took a mood each from
// two mood writers, who read every scene (pass NY). At Mikey's answers to Q132 and Q133 (the same afternoon: "Q132 - A", "Q133 - A")
// a beat in a Math course (its mood "gentle and warm") carries Math's words without the "cheerful and" a beat gave up in pass MN
// (RULES-AUDIT's row on each face named), "..., neat, colorful, geometric, gentle and warm", where 64 such rows had carried the mood
// alone, held by name until his answer; and a subject the table gives no words of its own carries Reading's words where the
// spreadsheet's reading finds a person and Science's where it finds none. Every row without its words and a mood fails, a new
// one too. The tools' table is the brief's: batch.py's MOD
// holds each subject's whole cell as the brief's table has it, word for word, and long-batch.py reads MOD and the mood words from
// batch.py. And the two tools write the rule: each runs with python3 on a copy of the files it reads and writes, as a writer runs it.
// Near misses, each caught: a mood row without the table's words, the table's words after the mood, a mood before the first clause
// alone, a cell of the wrong subject, a row with the table's words and no mood, a row in the older form (a new one and one of the
// rows that carried it until pass NY), a new row whose mood names a thing, a Math beat with "cheerful and" and one with its mood alone,
// as until Q132, a row of people of a subject with no words of its own given Science's and a row of things Reading's, and MOD's
// cell and the brief's each changed alone; and a new row with both passes.
{
  const py = readFileSync(new URL('../tools/stories/batch.py', import.meta.url), 'utf8');
  const lb = readFileSync(new URL('../tools/stories/long-batch.py', import.meta.url), 'utf8');
  const brief = readFileSync(new URL('../docs/LEONARDO-BRIEF.md', import.meta.url), 'utf8');
  // The tools' table: each subject's whole cell from batch.py's MOD line; and a list of words from a line of batch.py.
  const modOf = (text) => Object.fromEntries([...((text.split('\n').find((l) => l.startsWith('MOD = {')) || '').matchAll(/'([A-Za-z]+)': \('([^']+)', '[^']+'\)/g))].map((m) => [m[1], m[2]]));
  const wordsOf = (text, name) => ((new RegExp('^' + name + " = '([a-z ]+)'\\.split\\(\\)$", 'm').exec(text) || [])[1] || '').split(' ').filter(Boolean);
  // The brief's table: the playful modifier of each subject its first column names in words ("Reading and Writing" is two). A row
  // whose cell begins "as" gives no words of its own (the ten subjects of the table's last row), and the tools give such a subject Reading's for people and Science's for things.
  const briefCells = (text) => { const lines = text.split('\n'); const at = lines.findIndex((l) => /^\| Subject \| Playful modifier \|/.test(l)); const out = {};
    if (at < 0) return out;
    for (const l of lines.slice(at + 2)) { if (!l.startsWith('| ')) break; const cells = l.slice(2, -2).split(' | '); if (/^as /.test(cells[1])) continue; for (const s of cells[0].split(/, | and /)) out[s] = cells[1]; }
    return out; };
  const MOD = modOf(py); const BRIEF = briefCells(brief);
  const sameTable = (mod, cells) => Object.keys(mod).length >= 5 && Object.keys(cells).length === Object.keys(mod).length && Object.keys(mod).every((s) => mod[s] === cells[s]);
  const WORDS = new Set(wordsOf(py, 'MOOD_WORDS')); const JOIN = new Set(wordsOf(py, 'MOOD_JOINERS'));
  // A mood: two to four words of MOOD_WORDS, a joining word only between two of them (batch.py's mood_problem, the same rule), and
  // since round one's code read of pass NY never two joining words together and no word said twice, and since round two's never with
  // no joining word at all.
  const moodOk = (mood) => { const w = String(mood).split(' '); const said = w.filter((x) => !JOIN.has(x));
    return WORDS.size >= 20 && w.length >= 2 && w.length <= 4 && w.every((x) => WORDS.has(x) || JOIN.has(x)) && !JOIN.has(w[0]) && !JOIN.has(w[w.length - 1])
      && !w.some((x, i) => i > 0 && JOIN.has(x) && JOIN.has(w[i - 1])) && new Set(said).size === said.length
      && w.some((x) => JOIN.has(x)); };
  const subjectOf = {}; for (const c of COURSES) { subjectOf[c.id] = c.subject; for (const m of c.modules) subjectOf[m.id] = c.subject; }
  // A row's words (Mikey's answers to Q132 and Q133): its subject's cell, a Math beat's without "cheerful and", and a subject with no
  // words of its own Reading's or Science's by the spreadsheet's reading of a person in the words before its style.
  const { hasPerson } = await import('../tools/prompts-csv.mjs');
  const cellFor = (subject, head, mood, mod) => {
    if (!(subject in mod)) return hasPerson(head) ? mod.Reading : mod.Science;
    return mood === 'gentle and warm' && mod[subject].startsWith('cheerful and ') ? mod[subject].slice('cheerful and '.length) : mod[subject]; };
  const judge = (text, mod = MOD) => { const out = { both: 0, bad: [] };
    for (const line of text.split('\n')) {
      const m = /^\| ((S|CS)(\d+)) \| ([^|]+?) \| /.exec(line); if (!m) continue;
      const prompt = line.split(' | ')[3] || ''; const at = prompt.indexOf('. Style:'); const subject = subjectOf[m[4]];
      if (at < 0 || subject === undefined || !mod.Reading || !mod.Science) { out.bad.push(m[1] + ' (unread)'); continue; }
      const head = prompt.slice(0, at); const pieces = head.split(', '); const last = pieces[pieces.length - 1]; const cell = cellFor(subject, head, last, mod); const tail = ', ' + cell + ', ' + last;
      if (head.endsWith(tail) && head.length > tail.length) { if (moodOk(last)) out.both++; else out.bad.push(m[1] + ' (its words after the cell are not two to four words of MOOD_WORDS)'); continue; }
      out.bad.push(m[1] + ' (without its words and a mood)');
    }
    return out; };
  const now = judge(ledger);
  // The near misses, on S3923 (Listen and Point, Reading) as the rows carry it since pass NY, on S183 (Bigger and smaller, a Math beat; S3886 until pass RC, whose Friends and feelings lesson is now Health's), and on rows added
  // after the day's last serials.
  // The next free story serial, worked out from the ledger itself (pass OB, the story writer: the story tools' check below named S4261,
  // the next free serial through pass OA, which pass OB's own stories then took, so it failed on a serial written in). freeS(0) is the
  // first serial no row has yet, freeS(1) the one after it, and so on. The planted rows just below keep the serial S4261 on purpose:
  // they are judged by their words, and pass or fail the same beside the real row of that number.
  const lastS = Math.max(...[...ledger.matchAll(/^\| S(\d+) \|/gm)].map((m) => Number(m[1]))); const freeS = (k) => 'S' + (lastS + 1 + k);
  const rowS3923 = ledger.split('\n').find((l) => l.startsWith('| S3923 |')) || ''; const MINE = ', imaginative and expressive, storybook style, gentle and warm. Style:';
  const asS3923 = (words) => (rowS3923.includes(MINE) ? ledger.split(rowS3923).join(rowS3923.split(MINE).join(words + '. Style:')) : '');
  const added = (serial, module, modifier) => ledger + '\n| ' + serial + ' | ' + module + ' | A planted row | A small girl reading on a rug, ' + modifier + '. Style: Clean 3D vector illustration, balanced lighting, uncluttered layout, character-focused, dreamy lighting. | text, words | Needed |';
  const caught = (text, serial) => !!text && judge(text).bad.some((b) => b.split(' ')[0] === serial);
  const rowS183 = ledger.split('\n').find((l) => l.startsWith('| S183 |')) || ''; const BEAT_WORDS = ', neat, colorful, geometric, gentle and warm. Style:';
  const asRow = (row, from, to) => (row && row.includes(from) ? ledger.split(row).join(row.split(from).join(to)) : '');
  const rowS494 = ledger.split('\n').find((l) => l.startsWith('| S494 |')) || ''; const rowS496 = ledger.split('\n').find((l) => l.startsWith('| S496 |')) || '';
  const NEAR = {
    'a mood row without the table\'s words': caught(asS3923(', gentle and warm'), 'S3923'),
    'the table\'s words after the mood': caught(asS3923(', gentle and warm, imaginative and expressive, storybook style'), 'S3923'),
    'a mood before the first clause alone': caught(asS3923(', gentle and warm, imaginative and expressive'), 'S3923'),
    'a cell of the wrong subject': caught(asS3923(', cheerful and neat, colorful, geometric, gentle and warm'), 'S3923'),
    'a new row with the table\'s words and no mood': caught(added('S4261', 'two-ideas', 'imaginative and expressive, storybook style'), 'S4261'),
    'a new row in the older form': caught(added('CS661', 'listen-and-point-pk3', 'imaginative and expressive'), 'CS661'),
    'a row in the older form, as 4,250 were until pass NY': caught(asS3923(', imaginative and expressive'), 'S3923'),
    'a new row whose mood names a thing': caught(added('S4261', 'two-ideas', 'imaginative and expressive, storybook style, a red ball'), 'S4261'),
    'a new row whose mood says two joining words together': caught(added('S4261', 'two-ideas', 'imaginative and expressive, storybook style, calm and and warm'), 'S4261'),
    'a new row whose mood says one word twice': caught(added('S4261', 'two-ideas', 'imaginative and expressive, storybook style, calm calm'), 'S4261'),
    'a new row whose mood has no joining word': caught(added('S4261', 'two-ideas', 'imaginative and expressive, storybook style, calm patient'), 'S4261'),
    'a new row with both passes': !!rowS3923 && !caught(added('S4261', 'two-ideas', 'imaginative and expressive, storybook style, calm and warm'), 'S4261'),
    'a Math beat with "cheerful and", the whole cell': caught(asRow(rowS183, BEAT_WORDS, ', cheerful and neat, colorful, geometric, gentle and warm. Style:'), 'S183'),
    'a Math beat with its mood alone, as until Q132': caught(asRow(rowS183, BEAT_WORDS, ', gentle and warm. Style:'), 'S183'),
    'a row of people of a subject with no words of its own given Science\'s (Q133)': caught(asRow(rowS494, ', imaginative and expressive, storybook style, ', ', wonder-filled and vibrant, stylized, curious, '), 'S494'),
    'a row of things of a subject with no words of its own given Reading\'s (Q133)': caught(asRow(rowS496, ', wonder-filled and vibrant, stylized, curious, ', ', imaginative and expressive, storybook style, '), 'S496') };
  const missed = Object.keys(NEAR).filter((k) => !NEAR[k]);
  ok(`every story row carries its subject's whole modifier from docs/LEONARDO-BRIEF.md's table and then a mood, in that order (Mikey's answer to Q128, "Q128- C", and his word of pass NY, "all rows should be updated throughout"), a Math beat Math's words without "cheerful and" (Q132) and a subject with no words of its own Reading's for people and Science's for things (Q133) (${now.both} rows carry both; near misses caught: ${Object.keys(NEAR).length - missed.length} of ${Object.keys(NEAR).length})`,
    now.bad.length === 0 && now.both >= 4733 && missed.length === 0, `wrong: ${now.bad.slice(0, 8).join(', ')}; near misses missed: ${missed.join('; ')}`);
  // The tools' table is the brief's, and long-batch.py takes it and the mood words from batch.py. Planted: MOD's Reading cell
  // changed alone, and the brief's, each caught.
  const PY_CELL = "'Reading': ('imaginative and expressive, storybook style', "; const BRIEF_CELL = '| Reading and Writing | imaginative and expressive, storybook style |';
  const modAlone = py.includes(PY_CELL) && !sameTable(modOf(py.split(PY_CELL).join("'Reading': ('imaginative and expressive, picture-book style', ")), BRIEF);
  const briefAlone = brief.includes(BRIEF_CELL) && !sameTable(MOD, briefCells(brief.split(BRIEF_CELL).join('| Reading and Writing | imaginative and expressive, picture-book style |')));
  const longReads = lb.includes("open('tools/stories/batch.py')") && /^b = .*MOD = eval\(re\.search\(r'\^MOD = /m.test(lb) && /MOOD_WORDS = re\.search\(r"\^MOOD_WORDS = /.test(lb);
  ok(`the story tools' table is the brief's: tools/stories/batch.py's MOD holds each subject's whole playful modifier as docs/LEONARDO-BRIEF.md's table has it, word for word (${Object.keys(MOD).join(', ')}), and long-batch.py reads MOD and the mood words from batch.py; MOD's cell and the brief's, each changed alone, planted, caught (Q128 (c))`,
    sameTable(MOD, BRIEF) && modAlone && briefAlone && longReads, JSON.stringify({ MOD, BRIEF, modAlone, briefAlone, longReads }));
  // The two tools write the rule, each run with python3 on a copy of the files it reads and writes, beside the tree's src/logic.mjs
  // (which imports nothing). batch.py is given tools/stories/batch-example.py itself, its main picture's alt and its last picture's
  // changed and one picture added, so the example's own moods are read: it rewrites the main picture's older template row (an older
  // row read as the template's; planted in that form, since no row carries it after pass NY) and the last picture's (its own mood), and adds the next free S serial at the end of the story scenes with one blank
  // line before the Course stories heading (pass NY: the driver had stopped on any new row since S4228's row came to touch the
  // heading), each with Science's whole cell and a mood, keeping the rows whose alts it kept, a hand-written one among them; with
  // them, an Art story's main row (Elements of art, a subject with no words of its own in the table, its scene a girl at an art
  // table) takes Reading's words, its mood and Reading's anchor (Mikey's answer to Q133, pass NY), and a Math story's beat, its alt
  // changed with the mood "gentle and warm", Math's words without "cheerful and" (his answer to Q132), its other picture Math's whole
  // cell. Given a mood of each wrong kind (a thing, one word, a joining word at the end, none), it stops, names each picture with
  // why, and writes nothing, and given those beside a changed alt on a row with a check note, it names each under each of its two
  // stops and writes nothing; given the main alt changed
  // again, it rewrites the row it wrote (a row of the new form read as the template's, never as hand-written). long-batch.py, given
  // reading-3's and art-3's long stories as they stand with a story mood and one picture's own, writes their rows with Reading's
  // whole cell (art-3's of people too, Science's for its painting alone, by the person reading) and those moods, and given reading-3's with a mood of each wrong kind, stops and writes nothing.
  const { mkdtempSync, mkdirSync, copyFileSync, symlinkSync, writeFileSync, rmSync } = await import('node:fs'); const { spawnSync } = await import('node:child_process');
  const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('..', import.meta.url)); const dirs = [];
  // A copy of the files the story tools read and write, in a folder of its own.
  const copy = () => { const dir = mkdtempSync(join(tmpdir(), 'edu-batch-')); dirs.push(dir);
    for (const d of ['src', 'docs', 'tools/stories']) mkdirSync(join(dir, d), { recursive: true });
    symlinkSync(join(root, 'src/logic.mjs'), join(dir, 'src/logic.mjs'));
    // The person reading the drivers run (Q133): the spreadsheet's own, linked as logic.mjs is.
    for (const f of ['tools/prompts-csv.mjs', 'tools/coloring-levels.mjs']) symlinkSync(join(root, f), join(dir, f));
    for (const f of ['src/stories.mjs', 'docs/ART-REQUESTS.md', 'tools/stories/batch.py', 'tools/stories/long-batch.py']) copyFileSync(join(root, f), join(dir, f));
    return dir; };
  // A tool run on a copy with a batch file: its exit code and everything it printed.
  const runTool = (dir, tool, batch) => { writeFileSync(join(dir, 'batch-file.py'), batch); const r = spawnSync('python3', ['tools/stories/' + tool, 'batch-file.py'], { cwd: dir, encoding: 'utf8', timeout: 120000 });
    return { code: r.status, said: (r.stdout || '') + (r.stderr || '') + (r.error ? String(r.error) : '') }; };
  const fileOf = (dir, f) => readFileSync(join(dir, f), 'utf8');
  const rowOf = (dir, serial) => fileOf(dir, 'docs/ART-REQUESTS.md').split('\n').find((l) => l.startsWith('| ' + serial + ' |')) || '';
  // The words a row's prompt carries after its scene and its subject's cell, up to ". Style:" (its mood), or null.
  const moodAfter = (row, cell) => { const c = row.split(' | '); const lead = (c[2] || '').replace(/ \(check: .*\)$/, '') + ', ' + cell + ', '; return c[3] && c[3].startsWith(lead) ? c[3].slice(lead.length).split('. Style:')[0] : null; };
  const example = readFileSync(new URL('../tools/stories/batch-example.py', import.meta.url), 'utf8');
  // A story's words as a Python string the drivers read: apostrophes as APOS, every other mark kept.
  const pyString = (v) => JSON.stringify(String(v).replace(/'/g, 'APOS')).replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  // An Art story (Elements of art, grade 3), a subject with no words of its own in the table, its main alt changed, with a mood.
  const art = STORIES['elements-of-art'];
  const artStory = "\nNEW['elements-of-art'] = dict(about=" + pyString(art.about) + ', title=' + pyString(art.title) + ", bg='art room', mood='curious and bright', alt=" + pyString(art.alt + ' in the sun')
    + ', more=[' + art.more.map((m, i) => '(' + pyString(m.alt + (i === art.more.length - 1 ? ' in the sun' : '')) + ', ' + m.after + ')').join(', ') + '], words=[' + art.words.map(pyString).join(', ') + '])\n';
  // Its last picture, cups pinned on a wall, shows no one: given a new alt too, its row takes Science's words and anchor (round two's
  // code read of pass NY, its M2: with only the girl's row changed, a style_for that gave Reading's to every such subject passed).
  const artThings = art.more[art.more.length - 1];
  // The example's story with its main alt and its last picture's alt changed (the last keeps its own mood) and a picture added, and
  // the Art story; or, with bad moods, one of each kind the driver refuses, a thing (the main picture's own), one word (the last
  // picture's), a joining word at the end (the third extra picture's, its alt changed too) and none (the added picture, the story's
  // mood taken out); and with a hand-written row too, a changed alt on S442, whose row is planted with a check note, so both of the
  // driver's stops are printed.
  const BAD_MOODS = "_d.pop('mood', None); _d['alt_mood'] = 'a red ball'\n_d['more'][2] = (_d['more'][2][0] + ' on the mat', _d['more'][2][1], None, 'warm and')\n_d['more'][3] = _d['more'][3][:3] + ('warm',)\n"
    // Since round one's code read of pass NY, two pictures more whose moods say two joining words together and a word twice, and since
    // round two's a third whose mood has no joining word.
    + "_d['more'] = _d['more'] + [('The girl holding up the rock', 6, None, 'calm and and warm'), ('The girl holding up the pillow', 6, None, 'calm calm'), ('The girl holding up the cup', 6, None, 'calm patient')]\n";
  // A hand-written row is one the template did not write: S442 carries a check note, and since round one's code read of pass NY S441's
  // prompt carries a thing where its mood would be ("scene, cell, a red ball"), which template_start reads as no mood, so its alt
  // changed stops the driver as a hand-written row's does, where its words would be overwritten.
  const HAND_ALT = "_d['more'][0] = (_d['more'][0][0] + ' on the mat', _d['more'][0][1])\n_d['more'][1] = (_d['more'][1][0] + ' on the mat', _d['more'][1][1])\n";
  const changed = (alt, bad = '') => example + "\n_d = NEW['hard-or-soft']\n_d['alt'] = _d['alt'] + ' " + alt + "'\n"
    + "_d['more'] = _d['more'][:-1] + [(_d['more'][-1][0] + ' on the mat',) + tuple(_d['more'][-1][1:]), ('The girl smiling beside the sorted pairs', 6)]\n"
    + (bad ? BAD_MOODS + (bad === 'moods and hand' ? HAND_ALT : '') : artStory);
  let ran = {};
  try {
    const A = copy(); const S442 = rowOf(A, 'S442'); const handNote = ' | A hand pressing a hard rock and a soft pillow (check: one hand) | ';
    writeFileSync(join(A, 'docs/ART-REQUESTS.md'), fileOf(A, 'docs/ART-REQUESTS.md').split(S442).join(S442.split(' | A hand pressing a hard rock and a soft pillow | ').join(handNote)));
    // The main picture's row in the older form, its subject's first clause alone, as 4,250 rows were until pass NY.
    const S440 = rowOf(A, 'S440'); const S440old = S440.split(', ' + MOD.Science + ', curious and playful. Style:').join(', ' + MOD.Science.split(', ')[0] + '. Style:');
    writeFileSync(join(A, 'docs/ART-REQUESTS.md'), fileOf(A, 'docs/ART-REQUESTS.md').split(S440).join(S440old));
    const plantedOld = S440old !== S440 && S440old.includes(', wonder-filled and vibrant. Style:');
    // S441's prompt with a thing where its mood is, a hand-written row by template_start's reading (round one's code read of pass NY).
    const S441 = rowOf(A, 'S441'); const S441hand = S441.split(', ' + MOD.Science + ', ').length === 2 ? S441.replace(/(, wonder-filled and vibrant, stylized, curious, )[a-z ]+(\. Style:)/, '$1a red ball$2') : '';
    writeFileSync(join(A, 'docs/ART-REQUESTS.md'), fileOf(A, 'docs/ART-REQUESTS.md').split(S441).join(S441hand));
    const plantedHand = !!S441hand && S441hand !== S441 && S441hand.includes(', curious, a red ball. Style:');
    const ledgerA = fileOf(A, 'docs/ART-REQUESTS.md'); const storiesA = fileOf(A, 'src/stories.mjs'); const kept = ['S441', 'S442', 'S1740'].map((s) => rowOf(A, s));
    const reasons = ['S440 (not words of MOOD_WORDS: a red ball)', 'S1740 (begins or ends on a joining word)', 'S1741 (not two to four words)', freeS(0) + ' (no mood)', freeS(1) + ' (two joining words together)', freeS(2) + ' (one word said twice)', freeS(3) + ' (no joining word)'];
    const untouched = () => fileOf(A, 'docs/ART-REQUESTS.md') === ledgerA && fileOf(A, 'src/stories.mjs') === storiesA;
    const refused = runTool(A, 'batch.py', changed('in the sun', 'moods'));
    const refusedWell = refused.code === 1 && reasons.every((x) => refused.said.includes(x)) && !/hand-written/.test(refused.said) && untouched();
    const refusedBoth = runTool(A, 'batch.py', changed('in the sun', 'moods and hand'));
    const refusedBothWell = plantedHand && refusedBoth.code === 1 && rowOf(A, 'S442').includes('(check: one hand)') && /hand-written ledger rows and new alts[^\n]*S441, S442/.test(refusedBoth.said)
      && reasons.every((x) => refusedBoth.said.includes(x)) && untouched();
    const wrote = runTool(A, 'batch.py', changed('in the sun'));
    const main = rowOf(A, 'S440'); const last = rowOf(A, 'S1741'); const fresh = rowOf(A, freeS(0)); const sci = MOD.Science;
    const wroteWell = plantedOld && wrote.code === 0 && main.includes(' in the sun |') && moodOk(moodAfter(main, sci)) && moodOk(moodAfter(last, sci)) && moodAfter(last, sci) !== moodAfter(main, sci)
      && last.includes('minimalist bathroom background') && moodAfter(fresh, sci) === moodAfter(main, sci) && fileOf(A, 'docs/ART-REQUESTS.md').includes(fresh + '\n\n## Course stories (CS serials)')
      && kept.every((r, i) => !!r && rowOf(A, ['S441', 'S442', 'S1740'][i]) === r) && hasPerson(art.alt) && moodAfter(rowOf(A, art.art), MOD.Reading) === 'curious and bright' && rowOf(A, art.art).includes('uncluttered layout, character-focused, dreamy lighting.')
      && !hasPerson(artThings.alt + ' in the sun') && moodAfter(rowOf(A, artThings.serial), sci) === 'curious and bright' && rowOf(A, artThings.serial).includes(' in the sun |') && rowOf(A, artThings.serial).includes('uncluttered layout, dynamic close-up, soft shadows.');
    // Mikey's answers to Q132 and Q133 (pass NY): a Math story's beat whose alt changes, with the mood "gentle and warm", is written
    // with Math's words without "cheerful and", and its other picture with its own mood with Math's whole cell.
    const M = copy(); const tt = STORIES['telling-time'];
    const ttMore = tt.more.map((m, i) => '(' + pyString(m.alt + (i < 2 ? ' in the rain' : '')) + ', ' + m.after + (i === 0 ? ", None, 'calm and warm'" : i === 1 ? ", None, 'gentle and warm'" : '') + ')');
    const mathRan = runTool(M, 'batch.py', "NEW['telling-time'] = dict(about=" + pyString(tt.about) + ', title=' + pyString(tt.title) + ", bg='town square', mood='curious and bright', alt=" + pyString(tt.alt)
      + ', more=[' + ttMore.join(', ') + '], words=[' + tt.words.map(pyString).join(', ') + '])\n');
    const beatRow = rowOf(M, tt.more[1].serial); const calmRow = rowOf(M, tt.more[0].serial);
    const mathWell = mathRan.code === 0 && beatRow.includes(' in the rain |') && moodAfter(beatRow, 'neat, colorful, geometric') === 'gentle and warm' && !beatRow.includes('cheerful')
      && beatRow.includes('uncluttered layout, distinct geometric shapes.') && moodAfter(calmRow, MOD.Math) === 'calm and warm';
    const again = runTool(A, 'batch.py', changed('in the shade'));
    const againWell = again.code === 0 && rowOf(A, 'S440').includes(' in the shade |') && moodOk(moodAfter(rowOf(A, 'S440'), sci));
    const F = copy(); const story = COURSE_STORIES['reading-3']; const art3 = COURSE_STORIES['art-3']; const ledgerF = fileOf(F, 'docs/ART-REQUESTS.md'); const storiesF = fileOf(F, 'src/stories.mjs');
    // A long story as it stands, with a story mood and its third picture's own; or, for reading-3, no story mood and one picture's own
    // of each kind the driver refuses (a thing, one word, a joining word at the start), the last two with none.
    const own = (mood) => (mood ? ['', '', ", 'playful and bright'", '', ''] : [", 'a red ball'", ", 'warm'", ", 'and warm'", '', '']);
    const entry = (id, s, mood, owns = own(mood), alt = s.alt) => pyString(id) + ': dict(about=' + pyString(s.about) + ', alt=' + pyString(alt) + (mood ? ", mood='" + mood + "'" : '') + ', more=['
      + s.more.map((m, i) => '(' + pyString(m.alt) + ', ' + m.after + owns[i] + ')').join(', ') + '], words=[' + s.words.map(pyString).join(', ') + '])';
    // Since round one's code read of pass NY art-3's main picture is given a new scene, so its row takes the story's mood with it, where it
    // had kept "full of wonder", written for the scene it replaced; reading-3's keeps its scene and its own mood.
    // art-3's main picture is given a new scene of things alone (round two's code read of pass NY, its M2: a new scene of people kept the
    // old row's cell and anchor right by chance), so its row takes Science's words and anchor with the story's mood.
    const ART3_THINGS = 'A large painting of a boat in a storm on a museum wall';
    const longBatch = (mood) => 'NEW = { ' + entry('reading-3', story, mood) + (mood ? ', ' + entry('art-3', art3, mood, own(mood), ART3_THINGS) : '') + " }\nBG = { 'reading-3': 'classroom', 'art-3': 'museum' }\n";
    // The two faults since round one's code read of pass NY: the story's own mood says two joining words together, and its main picture
    // has a new scene, so the main row, which takes the story's mood, stops the driver (every picture has a mood of its own, all good
    // but the first, which says a word twice, and, since round two's code read, the second, which has no joining word).
    const longNew = 'NEW = { ' + entry('reading-3', story, 'calm and and warm', [", 'calm calm'", ", 'calm patient'", ", 'curious and warm'", ", 'curious and warm'", ", 'curious and warm'"], story.alt + ' in the sun') + " }\nBG = { 'reading-3': 'classroom' }\n";
    const longRefused = runTool(F, 'long-batch.py', longBatch(null));
    const longRefusedWell = longRefused.code === 1 && ['CS68 (not words of MOOD_WORDS: a red ball)', 'CS69 (not two to four words)', 'CS70 (begins or ends on a joining word)', 'CS71 (no mood)', 'CS72 (no mood)'].every((x) => longRefused.said.includes(x))
      && fileOf(F, 'docs/ART-REQUESTS.md') === ledgerF && fileOf(F, 'src/stories.mjs') === storiesF;
    const longNewRefused = runTool(F, 'long-batch.py', longNew);
    const longNewWell = longNewRefused.code === 1 && [`${story.art} (two joining words together)`, 'CS68 (one word said twice)', 'CS69 (no joining word)'].every((x) => longNewRefused.said.includes(x)) && !/CS7[0-2] \(/.test(longNewRefused.said)
      && fileOf(F, 'docs/ART-REQUESTS.md') === ledgerF && fileOf(F, 'src/stories.mjs') === storiesF;
    // Mikey's answer to Q132 in long-batch.py too: math-4's second picture with its own mood "gentle and warm" takes Math's words
    // without "cheerful and", its first the story's mood after Math's whole cell.
    const G = copy(); const m4 = COURSE_STORIES['math-4'];
    const mathLong = runTool(G, 'long-batch.py', 'NEW = { ' + entry('math-4', m4, 'curious and warm', ['', ", 'gentle and warm'", '', '', '']) + " }\nBG = { 'math-4': 'community center' }\n");
    const mathLongWell = mathLong.code === 0 && m4.more.length === 5 && moodAfter(rowOf(G, m4.more[1].serial), 'neat, colorful, geometric') === 'gentle and warm' && !rowOf(G, m4.more[1].serial).includes('cheerful')
      && moodAfter(rowOf(G, m4.more[0].serial), MOD.Math) === 'curious and warm';
    const readingMain = rowOf(F, story.art);
    const longWrote = runTool(F, 'long-batch.py', longBatch('curious and warm'));
    const longWroteWell = longWrote.code === 0 && story.more.length === 5 && art3.more.length === 5
      && [[story, () => MOD.Reading], [art3, (m) => (hasPerson(m.alt) ? MOD.Reading : sci)]].every(([s, cellOf]) => s.more.every((m, i) => moodAfter(rowOf(F, m.serial), cellOf(m)) === (i === 2 ? 'playful and bright' : 'curious and warm')))
      && art3.more.some((m) => hasPerson(m.alt)) && art3.more.some((m) => !hasPerson(m.alt)) && art3.more.every((m) => rowOf(F, m.serial).includes('uncluttered layout, ' + (hasPerson(m.alt) ? 'character-focused, dreamy lighting' : 'dynamic close-up, soft shadows') + '.'))
      && hasPerson(art3.alt) && !hasPerson(ART3_THINGS) && (rowOf(F, art3.art).split(' | ')[3] || '').startsWith(ART3_THINGS + ', ') && moodAfter(rowOf(F, art3.art), sci) === 'curious and warm' && rowOf(F, art3.art).includes('uncluttered layout, dynamic close-up, soft shadows.') && rowOf(F, story.art) === readingMain && moodAfter(readingMain, MOD.Reading) === 'proud and lively';
    ran = { refusedWell, refusedBothWell, wroteWell, againWell, mathWell, longRefusedWell, longNewWell, longWroteWell, mathLongWell, said: [refused, refusedBoth, wrote, again, mathRan, longRefused, longNewRefused, longWrote, mathLong].map((r) => r.code + ' ' + r.said.trim().slice(-240)) };
  } finally { for (const d of dirs) rmSync(d, { recursive: true, force: true }); }
  ok('the story tools write a story row\'s subject words and then its mood, and stop without one, each run on a copy (Q128 (c)): batch.py, given tools/stories/batch-example.py with alts changed and a picture added, rewrites an older template row and the picture with its own mood and adds the next free S serial before the Course stories heading, each with Science\'s whole cell and a mood, as an Art story\'s row of a girl takes Reading\'s words and anchor and its row of cups alone Science\'s (Q133), keeps the rows whose alts it kept, stops with nothing written on a mood of each wrong kind, alone and beside a hand-written row\'s new alt, naming each, and rewrites a row it wrote when its alt changes again; given a Math story\'s beat, writes Math\'s words without "cheerful and" (Q132); long-batch.py writes reading-3\'s rows with Reading\'s whole cell and art-3\'s with Reading\'s for its people and Science\'s for its painting alone, its main row\'s new scene of a painting alone taking Science\'s words and anchor (Q133), and math-4\'s beat with Math\'s words without "cheerful and" (Q132), with their moods, and stops with nothing written on a mood of each wrong kind',
    ran.refusedWell && ran.refusedBothWell && ran.wroteWell && ran.againWell && ran.mathWell && ran.longRefusedWell && ran.longNewWell && ran.longWroteWell && ran.mathLongWell, JSON.stringify(ran));
}
// Two people who look alike (pass MX, round two's content read: Gran's tangerine coat a lesson after a white-haired grandma's
// marigold sweater, the look class every pass since MO has met, each time found by a person reading). tools/look-echoes.mjs reads
// every pre-K story and painting row's people for their hair and clothing color families and lists two people of one kind (girl,
// boy, woman, man) in different lessons of the same course or the course before whose families both match, the looks themselves
// differing. A row from pass MX on (S4027 and P175 on) is held to none; the older pairs wait as a count that only falls (EARMARKS
// A73). Since the third read: a person a new row begins a look for (with, who has, of about eight with, teacher with) that the tool
// cannot read fails (Dex's dad, whose man bun had read as a second man, was read as no one); the people a new row meets again are
// named, each with the older rows it repeats (P175 paints Mia and Sam as their course draws them), where any look an older row gave
// had been excused, so someone given another's look word for word passed; and two people in one lesson are read too. The near misses:
// Gran's coat put back to tangerine; Noemi's dress as round two's fix first wrote it, cranberry, beside First steps' girl with short
// black hair in a red dress, which this check found; Noemi given that girl's look word for word; Dex given brown hair and a teal
// t-shirt beside Jasper in his own story; and Dex's dad with no hair written; while P175's Mia and Sam, named, pass.
// Since pass NQ (Mikey's answer to Q114, "Q114 - A") a look counts its hairstyle, garment and skin too, which sets the founding case apart
// (Gran's coat beside the grandma's sweater, her hair under a hat beside long loose hair), and with it Noemi's cranberry dress (her long hair
// and glasses beside the short black pixie cut S1468's girl has worn since pass ND re-picked her) and Dex's teal t-shirt (a mop beside
// Jasper's mohawk): the Q114 block at the end holds each as no pair. The plants here are each case alike in all four: Gran given the
// grandma's long loose white hair in a tangerine sweater; Noemi given S1468's look word for word as it stands; Noemi's cranberry dress with
// S1468's pixie cut; Jasper given brown curls in a green t-shirt beside P175's Sam, whose curly hair is the same hairstyle in another word,
// in one lesson (two looks written differently, so an echo, not a person met again); Dex's dad with no hair written, as before; and P175's
// Mia and Sam, named, pass only by their naming (with it taken out, caught), since (a) left P175 no pair outside the looks it repeats.
{ const { personReads, lookPairs: lookPairsWide, coursesBefore } = await import('../tools/look-echoes.mjs'); const lookPairs = (looks) => lookPairsWide(looks, coursesBefore);   // the reading this check was written with (pass NF, A97)
  // ECHO_WAITING: 80 until pass NQ, 0 since: Q114 (a) sets every one of the 80 older pairs apart by hairstyle or garment (or both).
  const NEW_FROM = { S: 4027, P: 175 }; const ECHO_WAITING = 0;
  // Since pass OA: Gemma and Wesley (pre-K 3) and Anjali and Jonah (pre-K 4) are the children two lessons each name, so each one's first story
  // row repeats the look the lesson's painting gives (P197, P198) and the other lesson's first row repeats both. Wesley's two rows name
  // each other, since P197 writes his look after "a little taller than her", where the look tool begins no look for him.
  const MET_AGAIN = { 'P175|girl': ['S176', 'S200'], 'P175|boy': ['S113', 'S200'],
    'S4229|girl': ['P197'], 'S4229|boy': ['S4233'], 'S4233|girl': ['P197', 'S4229'], 'S4233|boy': ['S4229'],
    'S4245|girl': ['P198'], 'S4245|boy': ['P198'], 'S4250|girl': ['P198', 'S4245'], 'S4249|boy': ['P198', 'S4245'],
    'P230|man': ['P228'], 'P228|man': ['P230'],   // pass OD: the teacher of We write together and Make it better, one class's teacher (round one's picture read)
    'S4245|woman': ['S4251'], 'S4251|woman': ['S4245'],   // Anjali and Jonah's teacher, on her bench in one story and on the floor beside Jonah in the other
    // Since pass OB (engineer B): Basil and Indira, whom Play beside, play with and My friends both name, are painted alike in both lessons
    // (P212 and P213, P214 and P215), so each lesson's first painting names the other's.
    'P212|boy': ['P214'], 'P212|girl': ['P214'], 'P214|boy': ['P212'], 'P214|girl': ['P212'] };
  const isNew = (serial) => { const m = /^([SP])(\d+)$/.exec(serial); return !!m && +m[2] >= NEW_FROM[m[1]]; };
  const judge = (text, metTable = MET_AGAIN) => { const all = personReads(text); const looks = all.filter((x) => x.read); const lookOf = new Map(looks.map((x) => [x.serial + '|' + x.group, x.look]));
    const metAgain = (x) => { const older = metTable[x.serial + '|' + x.group]; return !!older && older.every((s) => lookOf.get(s + '|' + x.group) === x.look); };
    const fresh = (x) => isNew(x.serial) && !metAgain(x); const pairs = lookPairs(looks);
    return { looks: looks.length, unread: all.filter((x) => !x.read && isNew(x.serial)), newer: pairs.filter((p) => (fresh(p[0]) || fresh(p[1])) && !(p.same && p.sameLesson)),
      waiting: pairs.filter((p) => !fresh(p[0]) && !fresh(p[1]) && !p.same), named: Object.keys(MET_AGAIN).every((k) => { const [s, g] = k.split('|'); return metAgain({ serial: s, group: g, look: lookOf.get(k) }); }) }; };
  const name = ([a, b]) => a.serial + ' and ' + b.serial + ' (' + a.group + ', ' + a.hair + ' hair, ' + a.clothing + ')';
  const pairOf = (r, x, y) => r.newer.some(([a, b]) => [a.serial, b.serial].includes(x) && [a.serial, b.serial].some((s) => y.test(s)));
  const now = judge(ledger);
  const plants = [pairOf(judge(ledger.replace('silver hair under a wide-brimmed cream felt hat and tan skin, in a long sapphire-blue coat', 'long white hair worn loose over her shoulders and light brown skin, in a long tangerine sweater')), 'S4038', /^S402[79]$/),
    pairOf(judge(ledger.split('long black hair, green-framed glasses and tan skin, in a caramel-brown dress').join('a short black pixie cut and light brown skin in a red dress')), 'S1468', /^S403[5-8]$/),
    pairOf(judge(ledger.split('long black hair, green-framed glasses and tan skin, in a caramel-brown dress').join('a short black pixie cut, in a cranberry dress')), 'S1468', /^S403[5-8]$/),
    judge(ledger.split('a short dark-brown mohawk, a gap-toothed grin and light brown skin, in a turquoise t-shirt').join('dark-brown curls, a gap-toothed grin and light brown skin, in a green t-shirt')).newer.some((p) => !p.same && p.sameLesson && [p[0].serial, p[1].serial].includes('P175')),
    judge(ledger.split('a short blond man bun, a blond goatee and light skin').join('a blond goatee and light skin')).unread.length > 0,
    now.named && judge(ledger, {}).newer.some(([a, b]) => a.serial === 'P175' || b.serial === 'P175')];
  ok(`no person a pre-K row writes from pass MX on looks like another of their kind in the same lesson, course or course before, by hair and clothing color, hairstyle, garment and skin since pass NQ (Q114 (a)), and every look such a row begins is read (${now.looks} looks read; P175's Mia and Sam named as met again; ${now.waiting.length} older pairs wait as a count that only falls, at most ${ECHO_WAITING}; six near misses)`,
    now.looks >= 500 && now.unread.length === 0 && now.newer.length === 0 && now.waiting.length <= ECHO_WAITING && plants.every(Boolean),
    `new pairs: ${now.newer.map(name).join('; ')}; unread: ${now.unread.map((x) => x.serial + ' ' + x.why).join('; ')}; waiting ${now.waiting.length}; near misses ${plants}`); }
// Hair written alike (pass NC, round two's content read): two people of one kind whose hair is the same color family and the same style
// words, whatever they wear, in the same course or the course before (hairPairs; a beard, glasses, graying and the like set two apart).
// A row from pass NC on (S4079 and P189 on) is held to none, and the older pairs wait as a count that only falls (EARMARKS A90). The
// near misses: Emeka's short wavy black hair and Astrid's mom's long blond braid put back, each caught beside the older row it echoed.
{ const { personReads, hairPairs: hairPairsWide, coursesBefore } = await import('../tools/look-echoes.mjs'); const hairPairs = (looks) => hairPairsWide(looks, coursesBefore);   // as written (pass NF, A97)
  const FROM = { S: 4079, P: 189 }; const HAIR_WAITING = 5;
  const isNew = (serial) => { const m = /^([SP])(\d+)$/.exec(serial); return !!m && +m[2] >= FROM[m[1]]; };
  const judge = (text) => { const pairs = hairPairs(personReads(text).filter((x) => x.read)); return { newer: pairs.filter(([a, b]) => isNew(a.serial) || isNew(b.serial)), waiting: pairs.filter(([a, b]) => !isNew(a.serial) && !isNew(b.serial)) }; };
  const now = judge(ledger); const swap = (from, to) => (ledger.includes(from) ? judge(ledger.split(from).join(to)) : null);
  const caughtBeside = (r, older) => !!r && r.newer.some(([a, b]) => [a.serial, b.serial].includes(older));
  const plants = [caughtBeside(swap('A small boy with short black locs and dark brown skin, in a lemon-yellow t-shirt', 'A small boy with short wavy black hair, in a lemon-yellow t-shirt'), 'S3987'),
    caughtBeside(swap('a mom with a short blond pixie cut and fair skin, in a coral blouse', 'a mom with long blond hair in a loose braid and fair skin, in a coral blouse'), 'S4039')];
  ok(`no person a pre-K row writes from pass NC on has hair written like another of their kind in the same course or course before, whatever they wear (${now.waiting.length} older pairs wait as a count that only falls, at most ${HAIR_WAITING}; two near misses)`,
    now.newer.length === 0 && now.waiting.length <= HAIR_WAITING && plants.every(Boolean), `new pairs: ${now.newer.map(([a, b]) => a.serial + ' and ' + b.serial).join('; ')}; waiting ${now.waiting.length}; near misses ${plants}`); }
// Hair near alike (pass ND, round one's story check): hairNearPairs reads one shared style word where hairPairs asks for all of them, so
// a row from pass ND on (S4099 and P194 on) is held to none, and the older pairs wait as a count that only falls. Its plants: Harriet's
// first look, a chin-length brown bob, caught beside say-it-to-fit's girl (S3997), and the car-seat girl's A90 pigtails beside S107's.
{ const { personReads, hairNearPairs: hairNearPairsWide, coursesBefore } = await import('../tools/look-echoes.mjs'); const hairNearPairs = (looks) => hairNearPairsWide(looks, coursesBefore);   // as written (pass NF, A97)
  // HAIR_NEAR_WAITING: 33 since round two's alignment read made the tool read a style word in its forms (curly as curls, braids as braid),
  // where it stood at 18 by the older reading; pass NC's ledger had 49 by the stricter one.
  const FROM = { S: 4099, P: 194 }; const HAIR_NEAR_WAITING = 33;
  const isNew = (serial) => { const m = /^([SP])(\d+)$/.exec(serial); return !!m && +m[2] >= FROM[m[1]]; };
  const pairsIn = (text) => hairNearPairs(personReads(text).filter((x) => x.read));
  const now = pairsIn(ledger); const newer = now.filter(([a, b]) => isNew(a.serial) || isNew(b.serial)); const waiting = now.filter(([a, b]) => !isNew(a.serial) && !isNew(b.serial));
  const has = (pairs, x, y) => pairs.some(([a, b]) => (a.serial === x && b.serial === y) || (a.serial === y && b.serial === x));
  const swap = (from, to) => (ledger.includes(from) ? pairsIn(ledger.split(from).join(to)) : []);
  const plants = [has(swap('a chin-length auburn bob, freckles and light brown skin', 'a chin-length brown bob, freckles and light brown skin'), 'S4107', 'S3997'),
    has(swap('a brown side braid tied with a yellow ribbon', 'short brown pigtails tied with yellow ribbons'), 'S4075', 'S107'),
    // Round two's alignment read: round one's look for the play-together boy, curls beside how-friends-feel's curly hair, put back.
    has(swap('small boy with two short black braids and light brown skin in a green shirt', 'small boy with short black curls in a green shirt'), 'S3915', 'S3907'),
    // Pass OC's round two (R2-O): Dorothy's first look, one high puff, beside S4152's two round puffs in First Steps, put back.
    swap('A small girl with short dark-brown twists and deep brown skin,', 'A small girl with dark-brown hair in one high puff and deep brown skin,').some(([a, b]) => [a.serial, b.serial].includes('S4152') && [a.serial, b.serial].some((s) => /^S430[2-6]$/.test(s)))];
  ok(`no person a pre-K row writes from pass ND on has hair sharing a style word and a color with another of their kind in the same course or course before (${waiting.length} older pairs wait as a count that only falls, at most ${HAIR_NEAR_WAITING}; four plants caught)`,
    newer.length === 0 && waiting.length <= HAIR_NEAR_WAITING && plants.every(Boolean), `new pairs: ${newer.map(([a, b, s]) => a.serial + ' and ' + b.serial + ' (' + s.join(', ') + ')').join('; ')}; waiting ${waiting.length}; plants ${plants}`); }
// The rows pass ND re-picked (the third read): A90's 52 older rows keep their serials, so the hair checks above held them only by their
// ceilings, never to none, and round one's look for S1468 made a new near pair under that ceiling, found only by round two's
// alignment read. Each re-picked row is in no pair it was not in before the pass: the pairs it is in today by the three readings (one
// distinctive hair word, hair written alike, and hair with clothing color), each of them on pass NC's ledger read by today's tool, are
// named (KEPT_ND), a new one fails, and one that is gone must leave the list. Its plant: S1468's round one look, a short black side
// ponytail, put back, caught.
{ const W = await import('../tools/look-echoes.mjs'); const { personReads } = W; const hairPairs = (r) => W.hairPairs(r, W.coursesBefore); const hairNearPairs = (r) => W.hairNearPairs(r, W.coursesBefore); const lookPairs = (r) => W.lookPairs(r, W.coursesBefore);   // as written (pass NF, A97)
  const REPICKED_ND = ['S1', 'S104', 'S105', 'S1397', 'S1398', 'S1448', 'S1468', 'S3894', 'S3895', 'S3896', 'S3897', 'S3898', 'S3899', 'S3900', 'S3901', 'S3902', 'S3903', 'S3904', 'S3905', 'S3906',
    'S3907', 'S3908', 'S3909', 'S3910', 'S3911', 'S3912', 'S3913', 'S3914', 'S3915', 'S3916', 'S3917', 'S3918', 'S3919', 'S3920', 'S3921', 'S3922', 'S3939', 'S3940', 'S3941', 'S3942',
    'S4063', 'S4064', 'S4065', 'S4066', 'S4071', 'S4072', 'S4073', 'S4074', 'S4075', 'S4076', 'S4077', 'S4078'];
  // KEPT_ND.look: 33 pairs named until pass NQ, none since: Q114 (a) sets every one apart by hairstyle or garment (each is listed, with its
  // words, in pass NQ's record of what the change did); the near and hair pairs read hair alone and stay as they were.
  // Since pass QY (writer QYP2) every pre-K 4 painting writes its people's skin, which sets five of the six near pairs apart;
  // the sixth, S3911's girl and pre-K 3's S4047, left with the skin QYP1 wrote for S4047's girl, so nothing is kept.
  const KEPT_ND = { near: [], hair: [], look: [] };
  const set = new Set(REPICKED_ND); const key = ([a, b]) => [a.serial, b.serial].sort((x, y) => +x.slice(1) - +y.slice(1)).join(' ');
  const mine = (pairs) => [...new Set(pairs.filter(([a, b]) => set.has(a.serial) || set.has(b.serial)).map(key))];
  const judge = (text) => { const reads = personReads(text).filter((x) => x.read); return { near: mine(hairNearPairs(reads)), hair: mine(hairPairs(reads)), look: mine(lookPairs(reads)) }; };
  const diff = (j) => Object.keys(KEPT_ND).flatMap((k) => [...j[k].filter((p) => !KEPT_ND[k].includes(p)).map((p) => 'new ' + k + ' pair ' + p), ...KEPT_ND[k].filter((p) => !j[k].includes(p)).map((p) => 'gone ' + k + ' pair ' + p)]);
  const now = diff(judge(ledger)); const LOOK = 'a small girl with a short black pixie cut and light brown skin in a red dress';
  const plant = ledger.includes(LOOK) ? diff(judge(ledger.split(LOOK).join('a small girl with a short black side ponytail in a red dress'))) : [];
  ok(`no row pass ND re-picked is in a pair it was not in before the pass, by one hair word, hair written alike or hair with clothing color (with hairstyle, garment and skin since pass NQ, Q114 (a)) (${REPICKED_ND.length} rows; ${KEPT_ND.near.length + KEPT_ND.hair.length + KEPT_ND.look.length} pairs named, each on pass NC's ledger; S1468's round one look, planted, caught)`,
    now.length === 0 && plant.some((d) => d.startsWith('new near pair') && d.includes('S1468')), `now: ${now.slice(0, 6).join('; ')}; plant: ${plant.slice(0, 4).join('; ')}`); }
// Mike's haircut is his (pass ND, round one's story check; pass MQ re-picked a boy with Mike at four's look): Mike, "a shaved-short
// haircut and curious brown eyes", is painted in every pre-K course, so no other pre-K boy wears a buzz cut, a crew cut or a
// shaved-short haircut. Its plant: A note for the fridge's boy given his first look, a red buzz cut, caught; Mike's own rows pass.
{ const { personReads } = await import('../tools/look-echoes.mjs');
  // Since pass OO (round one's story read of wave B, its S3): hair cropped close is that cut in other words, and to the eye it was
  // Mike's on Too small for a foot's boy, in Mike's own course, where this check read only buzz, crew and shaved. So the words a boy's
  // close crop is written in are read too (cropped close, close-cropped, cropped short); the boy's first look is planted on his row
  // and caught, and his new one, soft waves swept up and over to one side, passes. A grown-up's close crop is not read here: the
  // look readings and the picture brief's read by eye hold the grown-ups.
  // Since round two's story read (its S9): hair trimmed low is the same cut in yet other words, and The bridge that sagged's boy wore it
  // through round one's fixes, in Mike's own course, unseen by the words above. So trimmed low, trimmed close and trimmed short are read
  // too; his five rows' old words are planted on his first row and caught, and his new look, soft springy coils, passes.
  const MIKE = /shaved-short haircut(?:, olive-toned tan skin)? and curious brown eyes/; const SHORT_CUT = /\b(?:buzz cut|crew cut|shaved|cropped close|close-cropped|cropped short|trimmed (?:low|close|short))/;
  const offenders = (text) => personReads(text).filter((x) => x.group === 'boy' && SHORT_CUT.test(x.words) && !MIKE.test(x.words)).map((x) => x.serial);
  const mikes = personReads(ledger).filter((x) => x.group === 'boy' && MIKE.test(x.words)).length; const now = offenders(ledger);
  const plant = offenders(ledger.split('A small boy with wavy red hair over his ears, round cheeks and fair skin,').join('A small boy with a red buzz cut, round cheeks and fair skin,')).includes('S4103');
  const WAVES = 'A small boy with black hair in soft waves swept up and over to one side and medium brown skin,';
  const cropPlant = ledger.includes(WAVES) && offenders(ledger.split(WAVES).join('A small boy with black hair cropped close with a little swirl at the front and medium brown skin,')).includes('S4582');
  const COILS = 'A small boy with black hair in soft springy coils and dark brown skin,';
  const trimPlant = ledger.includes(COILS) && offenders(ledger.split(COILS).join('A small boy with black hair trimmed low with a sharp side part and dark brown skin,')).includes('S4602')
    && ['trimmed close to his head', 'trimmed short all over'].every((cut) => offenders(ledger.split(COILS).join(`A small boy with black hair ${cut} and dark brown skin,`)).includes('S4602'));
  ok(`no pre-K boy but Mike wears a buzz cut, a crew cut, a shaved-short haircut or hair cropped close or trimmed low (${mikes} rows of Mike read; the fridge boy's buzz cut and, since pass OO, the sock boy's close crop and the bridge boy's hair trimmed low, close and short planted, each caught)`, mikes >= 3 && now.length === 0 && plant && cropPlant && trimPlant, `${now.join(', ')}; plant ${plant}; crop plant ${cropPlant}; trim plant ${trimPlant}`); }
// No picture row names a person by a title and a name (pass OO, round one's story read of wave B, its S8): a prompt goes to the
// painter word for word, and a name in it ("his teacher, Ms. Selma, kneeling") is a word the painter may letter into the picture and
// tells it nothing about how anyone looks, so a row says the teacher and writes the look. Two of pass OO's paintings named their
// teachers (P267 and P279). Every row of the ledger is read for Ms., Mr., Mrs. or Miss before a name; both old phrases are planted
// and caught, and a row that says only the teacher passes.
{ const TITLED = /\b(?:Ms|Mr|Mrs|Miss)\.? [A-Z][a-z]+/;
  const named = (text) => text.split('\n').filter((line) => /^\| [A-Z]+\d+ \|/.test(line) && TITLED.test(line)).map((line) => line.split('|')[1].trim());
  const now = named(ledger);
  const plants = [['his teacher kneeling right beside him and holding a clean cardboard box', 'his teacher, Ms. Selma, kneeling right beside him and holding a clean cardboard box', 'P279'],
    ['her teacher beside her holding up a thermometer', 'her teacher, Ms. Fern, beside her holding up a thermometer', 'P267']];
  const caught = plants.every(([clean, old, serial]) => ledger.includes(clean) && named(ledger.split(clean).join(old)).join() === serial);
  ok('no picture row names a person by a title and a name, since a prompt writes a look and never a name (pass OO; P279\'s Ms. Selma and P267\'s Ms. Fern planted, each caught)', now.length === 0 && caught, `now: ${now.join(', ')}; plants caught ${caught}`); }
// A look read against its own subject too (EARMARKS A97, pass NF; Claude's design): the checks above read a row against its own course
// and the course one place before or after it in COURSES (coursesBefore), so pre-K 4's First Sounds and Letters met First Steps and never
// pre-K 3's Listen and point, the reading course a child meets the year before, where In it goes' boy first wore S3963's short straight
// red hair and gray top, found by eye (pass NE). The wide reading (coursesNear) adds the course of the same subject in the other pre-K
// grade. A row from pass NF on (S4127 and P197 on) is held to none by all three readings: hair and clothing color (a person met again
// named in MET_AGAIN_WIDE, pass OA's five the first), hair written alike, and one shared hair word. The older pairs only the wide reading finds wait as
// counts that only fall (EARMARKS A105): 53 by hair and clothing color, 17 by hair written alike, 35 by one shared hair word. Its plants,
// each a row appended for a lesson of pass NF and each caught by the wide reading beside the older row it echoes and not by the narrow
// one: a boy in Hear it in a word with S3963's short straight red hair, in a gray hoodie; a grandma in Look and write with S4111's short
// gray afro, in a red sweater; and a boy in Hear it in a word with short black locs like S3967's, in a green t-shirt. Since pass NQ (Mikey's
// answer to Q114, "Q114 - A") a look counts its garment too, so the boy's gray hoodie beside S3963's gray knit sweater is no pair (the Q114
// block at the end holds it), and the first plant gives him S3963's sweater as well, alike in all four.
{ const W = await import('../tools/look-echoes.mjs'); const { personReads } = W;
  // WIDE_WAITING.look: 53 until pass NQ, 1 since (S209's man, short black hair and a short black beard in a gray sweater, beside S1406's,
  // short black hair in a gray sweater: a beard is not among what (a) counts): Q114 (a) sets the other 52 apart by hairstyle or garment.
  // The hair readings read hair alone, and their 17 and 35 stay.
  // Since pass OB (engineer B): Basil and Indira, painted alike in Play beside, play with (P212) and My friends (P214), each named.
  const FROM = { S: 4127, P: 197 }; const WIDE_WAITING = { look: 1, hair: 17, near: 35 }; const MET_AGAIN_WIDE = { 'P230|man': ['P228'], 'P228|man': ['P230'], 'S4233|girl': ['S4229'], 'S4233|boy': ['S4229'], 'S4250|girl': ['S4245'], 'S4249|boy': ['S4245'], 'S4251|woman': ['S4245'], 'P214|boy': ['P212'], 'P214|girl': ['P212'] };   // pass OA: Gemma and Wesley, Anjali and Jonah and their teacher, each met again in their second lesson
  const isNew = (serial) => { const m = /^([SP])(\d+)$/.exec(serial); return !!m && +m[2] >= FROM[m[1]]; };
  const key = (p) => [p[0].serial, p[1].serial].sort().join(' ') + '|' + p[0].group + '|' + [p[0].look, p[1].look].sort().join(' || ');
  const metAgain = (p) => p.same && [[p[0], p[1]], [p[1], p[0]]].some(([x, y]) => isNew(x.serial) && (MET_AGAIN_WIDE[x.serial + '|' + x.group] || []).includes(y.serial));
  const READINGS = { look: (r, near) => W.lookPairs(r, near).filter((p) => !(p.same && p.sameLesson)), hair: W.hairPairs, near: W.hairNearPairs };
  const judge = (text) => { const reads = personReads(text).filter((x) => x.read); const out = {};
    for (const [k, f] of Object.entries(READINGS)) { const wide = f(reads, W.coursesNear); const narrow = new Set(f(reads, W.coursesBefore).map(key));
      out[k] = { newer: wide.filter((p) => (isNew(p[0].serial) || isNew(p[1].serial)) && !metAgain(p)), waiting: wide.filter((p) => !isNew(p[0].serial) && !isNew(p[1].serial) && !(k === 'look' && p.same) && !narrow.has(key(p))), narrowKeys: narrow }; }
    return out; };
  const now = judge(ledger);
  const row = (serial, module, person) => `\n| ${serial} | ${module} | A planted row (check: one person) | ${person}, standing in a sunny kitchen, warm and calm. Style: Clean 3D vector illustration. | none | Needed |\n`;
  const caught = (k, text, serial, older) => { const j = judge(text)[k]; const hit = j.newer.find((p) => [p[0].serial, p[1].serial].includes(serial) && [p[0].serial, p[1].serial].includes(older)); return !!hit && !j.narrowKeys.has(key(hit)); };
  const plants = [caught('look', ledger + row('S4127', 'hear-it-in-a-word', 'A small boy with short straight red hair, in a gray sweater'), 'S4127', 'S3963'),
    caught('hair', ledger + row('S4131', 'look-and-write', 'A grandma with a short gray afro, in a red sweater'), 'S4131', 'S4111'),
    caught('near', ledger + row('S4128', 'hear-it-in-a-word', 'A small boy with short black locs, in a green t-shirt'), 'S4128', 'S3967')];
  const counts = Object.keys(READINGS).map((k) => `${now[k].waiting.length} ${k}`).join(', ');
  ok(`no person a pre-K row writes from pass NF on looks like another of their kind in the course of the same subject in the other pre-K grade either, by hair and clothing color (with hairstyle, garment and skin since pass NQ, Q114 (a)), hair written alike or one shared hair word (EARMARKS A97; older pairs only that reading finds wait as counts that only fall, ${counts}, at most ${WIDE_WAITING.look}, ${WIDE_WAITING.hair} and ${WIDE_WAITING.near}; three plants caught beside the rows they echo, which the narrow reading misses)`,
    Object.keys(READINGS).every((k) => now[k].newer.length === 0 && now[k].waiting.length <= WIDE_WAITING[k]) && plants.every(Boolean),
    `new: ${Object.keys(READINGS).flatMap((k) => now[k].newer.map((p) => k + ' ' + p[0].serial + ' and ' + p[1].serial)).join('; ')}; waiting ${counts}; plants ${plants}`); }
// Two looks set apart by eye (pass OB, round one's story and picture read, its looks read by eye; fix engineer FB): Keeping a friend's
// Wyatt wore the colors of S3911's boy, a blond boy in navy seven lessons before him in First Steps, and of S200's in First Sounds and
// Letters, and Basil, of Play beside, play with and My friends, those of Play with a plan's S3971, a brown-haired boy in red in the course
// of the same subject a year on; the look tool set each pair apart by a hairstyle or a garment's word alone, which a child does not see.
// Each now wears a clothing color that sets him apart (Wyatt a teal sweater, Basil a bright pink t-shirt, in every row and alt), and this
// check holds the judgment: each row named here differs by hair or clothing color from every boy of the rows it was read beside. Plant:
// each look as round one read it, in its own rows, caught.
{ const { personReads } = await import('../tools/look-echoes.mjs');
  const APART = { P216: ['S3911', 'S200'], P217: ['S3911', 'S200'], P212: ['S3971'], P213: ['S3971'], P214: ['S3971'], P215: ['S3971'] };
  const beside = (text) => { const boys = personReads(text).filter((x) => x.read && x.group === 'boy');
    return Object.entries(APART).flatMap(([serial, olds]) => { const me = boys.filter((x) => x.serial === serial); if (me.length !== 1) return [`${serial} reads ${me.length} boys`];
      return olds.filter((o) => boys.some((b) => b.serial === o && b.hair === me[0].hair && b.clothing === me[0].clothing)).map((o) => `${serial} beside ${o}`); }); };
  const asRoundOne = ledger.split('\n').map((line) => (/^\| P21[2-7] \|/.test(line) ? line.split('in a teal sweater').join('in a navy-blue sweater').split('in a bright pink t-shirt').join('in a tomato-red t-shirt') : line)).join('\n');
  const now = beside(ledger); const was = beside(asRoundOne);
  ok(`Keeping a friend's Wyatt (P216, P217) and Basil of Play beside, play with and My friends (P212 to P215) each differ by hair or clothing color from the boys round one's read set them beside by eye (S3911 and S200; S3971), in every row they stand in (each look as round one read it, planted, ${was.length} pairs caught)`,
    now.length === 0 && was.length === 8, `now: ${now.join('; ')}; was: ${was.join('; ')}`); }
// Skin in a person's look (Mikey's answer to Q99, pass NJ: "Q99 - A"; EARMARKS A123): every row from pass NI's new serials on that paints a
// person writes skin in plain words (pass NI's writer began it; S4135 "warm brown skin"), and every character sheet and Wonder portrait
// writes its person's skin as docs/CHARACTERS.md's Skin table gives it (Mikey's words for five, Claude's choice for Frederick and Chloe at his
// word). An older row gains skin as its lesson is read again (the early build's rows before they are painted, EARMARKS L23), so the rows
// before pass NI are not read here. A coloring page (D, L or G) is line art with white insides, so it writes no skin (round two's whole read
// of EARMARKS: a skin word asks the painter for what the page's style forbids); a painting in color does. Plants: a new painting of a person
// with no skin, C1 without Mike's words, and a new coloring page asked for skin, each caught.
{ const { foldPrompt: fold, ledgerRows: rowsOf, hasPerson: person } = await import('../tools/prompts-csv.mjs');
  const FROM = { S: 4135, CS: 661, P: 197 };   // paintings in color only (round two: the coloring pages' D, L and G write no skin)
  const isNew = (serial) => { const m = /^(CS|[A-Z])(\d+)$/.exec(serial); return !!(m && FROM[m[1]] !== undefined && Number(m[2]) >= FROM[m[1]]); };
  const body = (prompt) => String(prompt).split(/\s*Style:/)[0];
  const skinless = (rows) => rows.filter(([serial, , scene, prompt]) => isNew(serial) && person(scene) && !/\bskin\b/i.test(body(prompt))).map((r) => r[0]);
  // A coloring page from pass NI's serials on that names skin (D301 and L27 and G2 on), which its white insides cannot show.
  const pageSkin = (rows) => rows.filter(([serial, , , prompt]) => { const m = /^([DLG])(\d+)$/.exec(serial); return !!m && Number(m[2]) >= ({ D: 301, L: 27, G: 2 })[m[1]] && /\bskin\b/i.test(body(prompt)); }).map((r) => r[0]);
  const cast = readFileSync('docs/CHARACTERS.md', 'utf8'); const table = (cast.split('## Skin, the same in every picture')[1] || '').split('\n## ')[0];
  const words = Object.fromEntries([...table.matchAll(/^\| (Mike|Savanah|Jaxon|Harlow|Georgette|Frederick|Chloe) \| ([a-z -]+skin[a-z -]*) \|/gm)].map((m) => [m[1], m[2].trim()]));
  const sheetPeople = { C1: 'Mike', C2: 'Mike', C3: 'Chloe', C4: 'Chloe', C12: 'Chloe', C5: 'Frederick', C6: 'Frederick', C13: 'Frederick', C7: 'Savanah', C8: 'Savanah', C9: 'Jaxon', C10: 'Harlow', C11: 'Georgette', C14: 'Georgette', C15: 'Mike', C16: 'Mike', C17: 'Mike', C18: 'Chloe', C19: 'Chloe', C20: 'Frederick', C21: 'Frederick', C22: 'Georgette', C23: 'Georgette', C24: 'Savanah', C25: 'Savanah', C26: 'Savanah', U2: 'Frederick', U3: 'Chloe', U4: 'Georgette', U5: 'Mike' };
  const looksOff = (rows) => Object.entries(sheetPeople).filter(([serial, who]) => { const r = rows.find((x) => x[0] === serial); if (!r || !words[who]) return true;
    const text = body(r[3]); const w = words[who]; return !text.includes(w); }).map(([s]) => s);   // the table's words exactly (round one's code read: U2's turned-round form had passed)
  const rows = rowsOf(ledger); const newPeople = rows.filter(([serial, , scene]) => isNew(serial) && person(scene)).length;
  const plantRow = ['S99999', 'q-v-and-y', 'A small boy smiling', 'A small boy with short black hair, in a red shirt, smiling. Style: Clean 3D vector illustration.', 'text', 'Needed'];
  const plantSheet = rows.map((r) => (r[0] === 'C1' ? [r[0], r[1], r[2], r[3].replace(`${words.Mike}, `, ''), r[4], r[5]] : r));
  const plantPage = ['D999', 'q-v-and-y', 'A girl coloring', 'A girl with light tan skin coloring a kite, in thick black outlines. Style: Clean black line art for a coloring page.', 'text', 'Needed'];
  ok(`every painting in color from pass NI's serials on that paints a person writes skin (${newPeople} rows), every character sheet and Wonder portrait writes its person's skin as docs/CHARACTERS.md gives it (${Object.keys(words).length} people, ${Object.keys(sheetPeople).length} rows), and no coloring page from pass NI's serials on asks for skin; a new painting with no skin, C1 without Mike's words and a new coloring page asked for skin, planted, each caught (Q99 (a), pass NJ; the coloring pages since round two's whole read)`,
    newPeople >= 8 && skinless(rows).length === 0 && Object.keys(words).length === 7 && looksOff(rows).length === 0 && pageSkin(rows).length === 0 && skinless([...rows, plantRow]).includes('S99999') && looksOff(plantSheet).includes('C1') && pageSkin([...rows, plantPage]).includes('D999'),
    `skinless ${skinless(rows).join(',')}; looks off ${looksOff(rows).join(',')}; coloring pages with skin ${pageSkin(rows).join(',')}; words ${JSON.stringify(words)}`); }
// The look tool counts skin, hairstyle and garment (pass NQ, Mikey's answer to Q114, "Q114 - A": "Count skin, hairstyle and garment too, so
// two people set apart by any of them no longer count as alike"). Three checks, their near misses on the real rows, each new rule proven
// failing with its guard taken out of a copy of the tool (the copy is written to a folder of its own and imported, as the rules test does).
// (1) Skin is read into its family from every form the rows write (light: pale white, fair, light and light tan; tan: tan, olive-toned tan
// and light brown; brown: medium, warm and deep brown), the cast's toned forms too; every skin a pre-K row writes today has a family, and a
// skin in words no family names, planted, is caught; and a look that writes its skin before its hair keeps its hair's own color.
// (2) The founding case's two grandmas (pass MX: S4038's Gran beside S4027's and S4029's grandma): Gran given the grandma's long loose white
// hair and a tangerine sweater is a pair, alike in everything; in a tangerine coat, alike in all but garment, no pair; with her own hair
// under her hat, alike in all but hairstyle, no pair; with deep brown skin beside the grandma's fair skin, alike in all but skin, no pair,
// and a pair again with skins of one family (light tan beside fair) or with one skin unwritten. Jasper given brown curls beside P175's Sam's
// curly hair is one hairstyle in two words, an echo. A hair pair (pass NC's plant, Emeka's short wavy black hair beside S3987's boy's) and a
// near hair pair (pass ND's plant, Harriet's chin-length brown bob beside S3997's girl's chin-length curls): with skins of two families none,
// with skins of one family still one. (3) What (a) set apart, held so it is never silent: the founding case as it was (Gran's tangerine
// coat), Noemi's cranberry dress beside S1468's girl, Dex's teal t-shirt beside Jasper's, and In it goes' boy's gray hoodie beside S3963's
// gray sweater are each no pair, and each a pair again with garment and hairstyle taken out of a copy, as before pass NQ.
{ const W = await import('../tools/look-echoes.mjs');
  const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs'); const { tmpdir } = await import('node:os'); const { join } = await import('node:path'); const { pathToFileURL } = await import('node:url');
  // Each as its rows stand since pass QY, when pre-K 4's older rows gained their people's skin; the plants of the grandmas are laid on the
  // grandma with her skin left out (BARE), as pass NQ wrote them, so that each near miss still turns on the one thing it names.
  const GRAN = 'silver hair under a wide-brimmed cream felt hat and tan skin, in a long sapphire-blue coat';   // S4038, Gran as she stands since pass MX
  const GRANDMA = 'long white hair worn loose over her shoulders and light brown skin, in a cozy marigold sweater';   // S4027 and S4029
  const LOOSE = 'long white hair worn loose over her shoulders'; const BARE = `${LOOSE}, in a cozy marigold sweater`; const JASPER = 'a short dark-brown mohawk, a gap-toothed grin and light brown skin, in a turquoise t-shirt';
  const row = (serial, module, person) => `\n| ${serial} | ${module} | A planted row (check: one person) | ${person}, standing in a sunny kitchen, warm and calm. Style: Clean 3D vector illustration. | none | Needed |\n`;
  const swap = (text, from, to) => text.split(from).join(to);
  const readsOf = (T, text) => T.personReads(text).filter((r) => r.read);
  // A pair of one group between a row x names and a row y names (serials by pattern).
  const has = (pairs, x, y, group) => pairs.some((p) => p[0].group === group && ((x.test(p[0].serial) && y.test(p[1].serial)) || (x.test(p[1].serial) && y.test(p[0].serial))));
  const gran = (T, words, grandma = BARE) => has(T.lookPairs(readsOf(T, swap(swap(ledger, GRAN, words), GRANDMA, grandma)), T.coursesNear), /^S4038$/, /^S402[79]$/, 'woman');
  const emeka = (T, mine, his) => has(T.hairPairs(readsOf(T, swap(swap(ledger, 'A small boy with short black locs and dark brown skin, in a lemon-yellow t-shirt', `A small boy with short wavy black hair${mine}, in a lemon-yellow t-shirt`), 'short wavy black hair and medium brown skin, in a white t-shirt', `short wavy black hair${his}, in a white t-shirt`)), T.coursesNear), /^S40(8[7-9]|90)$/, /^S39(8[7-9]|90)$/, 'boy');
  const harriet = (T, hers) => has(T.hairNearPairs(readsOf(T, swap(swap(ledger, 'a chin-length auburn bob, freckles and light brown skin', 'a chin-length brown bob, freckles and deep brown skin'), 'chin-length curly brown hair and light brown skin, in a gray t-shirt', `chin-length curly brown hair and ${hers} skin, in a gray t-shirt`)), T.coursesNear), /^S41(0[7-9]|10)$/, /^S3997$/, 'girl');
  const skinOf = (T, words) => { const x = T.personReads(row('S99990', 'which-way-we-read-pk', `A small boy with ${words}, in a red t-shirt`)).find((r) => r.group === 'boy'); return x && x.read ? `${x.hair} ${x.skin}` : 'unread'; };
  // (1) The skin a form is read as: each form the rows and the cast write, in a planted row, with its family.
  const FORMS = [['short black hair and pale white skin', 'black light'], ['short black hair and fair skin', 'black light'], ['short black hair and light skin', 'black light'], ['short black hair and light tan skin', 'black light'],
    ['short black hair and tan skin', 'black tan'], ['short black hair and olive-toned tan skin', 'black tan'], ['short black hair and light brown skin', 'black tan'], ['short black hair and medium brown skin', 'black brown'],
    ['short black hair and warm brown skin', 'black brown'], ['short black hair and deep brown skin', 'black brown'], ['short black hair and fair skin with a rosy tone', 'black light'], ['short black hair and light skin with a warm golden tone', 'black light'],
    ['short black hair and light skin with freckles', 'black light'], ['warm brown skin and short black hair', 'black brown']];
  const formsOff = (T) => FORMS.filter(([words, want]) => skinOf(T, words) !== want).map(([words]) => `${words}: ${skinOf(T, words)}`);
  const written = W.personReads(ledger).filter((x) => x.read && x.skinWords); const unplaced = (text) => W.personReads(text).filter((x) => x.read && x.skinWords && !x.skin).map((x) => `${x.serial} ${x.skinWords}`);
  const plantSkin = unplaced(ledger + row('S99991', 'which-way-we-read-pk', 'A small boy with short black hair and sun-kissed skin, in a red t-shirt')).some((s) => s.startsWith('S99991'));
  // (2) The near misses, each a test of a copy of the tool T that holds when the rule does.
  const NEAR = {
    'alike in everything, a pair': (T) => gran(T, `${LOOSE}, in a long tangerine sweater`),
    'alike in all but garment, no pair': (T) => !gran(T, `${LOOSE}, in a long tangerine coat`),
    'alike in all but hairstyle, no pair': (T) => !gran(T, 'silver hair under a wide-brimmed cream felt hat, in a long tangerine sweater'),
    'alike in all but skin, no pair': (T) => !gran(T, `${LOOSE} and deep brown skin, in a long tangerine sweater`, `${LOOSE} and fair skin, in a cozy marigold sweater`),
    'skins of one family, a pair': (T) => gran(T, `${LOOSE} and light tan skin, in a long tangerine sweater`, `${LOOSE} and fair skin, in a cozy marigold sweater`),
    'one skin unwritten, a pair': (T) => gran(T, `${LOOSE} and deep brown skin, in a long tangerine sweater`),
    'one hairstyle in two words, an echo': (T) => has(T.lookEchoes(readsOf(T, swap(ledger, JASPER, 'dark-brown curls and a gap-toothed grin, in a green t-shirt')), T.coursesNear), /^S40(2[7-9]|30)$/, /^P175$/, 'boy'),
    'a hair pair with skins of two families, none': (T) => !emeka(T, ' and deep brown skin', ' and fair skin'),
    'a hair pair with skins of one family, still one': (T) => emeka(T, ' and deep brown skin', ' and warm brown skin'),
    'a near hair pair with skins of two families, none': (T) => !harriet(T, 'fair'),
    'a near hair pair with skins of one family, still one': (T) => harriet(T, 'warm brown'),
    'every form read into its family, the hair kept its own': (T) => formsOff(T).length === 0 };
  // (3) What (a) set apart.
  const PAST = {
    'the founding case as it was, Gran in her tangerine coat': (T) => !gran(T, 'silver hair under a wide-brimmed cream felt hat, in a long tangerine coat'),
    "Noemi's cranberry dress beside S1468's girl": (T) => !has(T.lookPairs(readsOf(T, swap(ledger, 'in a caramel-brown dress', 'in a cranberry dress')), T.coursesNear), /^S403[5-8]$/, /^S1468$/, 'girl'),
    "Dex's teal t-shirt beside Jasper's": (T) => !T.lookPairs(readsOf(T, swap(ledger, 'a mop of reddish-brown hair over his forehead and light skin, in a tan t-shirt', 'a mop of brown hair over his forehead, in a teal t-shirt')), T.coursesNear).some((p) => p.some((x) => /mop of brown hair/.test(x.words)) && p.some((x) => /mohawk/.test(x.words))),
    "In it goes' boy's gray hoodie beside S3963's": (T) => !has(T.lookPairs(readsOf(T, ledger + row('S4127', 'hear-it-in-a-word', 'A small boy with short straight red hair, in a gray hoodie')), T.coursesNear), /^S4127$/, /^S3963$/, 'boy') };
  // Each guard, the words it is in the tool and its words taken out, and the near miss that must fail without it.
  const GUARDS = {
    'skin in lookPairs': [' && a.garment === b.garment && !skinApart(a, b)) pairs.push', ' && a.garment === b.garment) pairs.push', 'alike in all but skin, no pair'],
    'garment in lookPairs': [' && a.garment === b.garment && !skinApart', ' && !skinApart', 'alike in all but garment, no pair'],
    'hairstyle in lookPairs': [' && hairstyleOf(a) === hairstyleOf(b)', '', 'alike in all but hairstyle, no pair'],
    'a style word in its forms': ['.filter(Boolean).map((w) => NEAR_FORMS[w] || w))].sort()', '.filter(Boolean))].sort()', 'one hairstyle in two words, an echo'],
    'skin in hairPairs': [' && marks(a) === marks(b) && !skinApart(a, b)) pairs.push', ' && marks(a) === marks(b)) pairs.push', 'a hair pair with skins of two families, none'],
    'skin in hairNearPairs': [' || skinApart(a, b)) continue;', ') continue;', 'a near hair pair with skins of two families, none'],
    'a compound skin read before its parts': ["[['light', /\\blight[- ]tan\\b/], ", '[', 'every form read into its family, the hair kept its own'],
    'the hair read past the skin': [".find((piece) => !/\\bskin\\b/.test(piece)) || ''", '[0]', 'every form read into its family, the hair kept its own'] };
  const src = readFileSync(new URL('../tools/look-echoes.mjs', import.meta.url), 'utf8'); const logicAt = new URL('../src/logic.mjs', import.meta.url).href;
  const dir = mkdtempSync(join(tmpdir(), 'edu-looks-')); let copies = 0;
  // A copy of the tool with words taken out, or null when those words are not in it exactly once (the check then fails).
  const copyWithout = async (pairsOut) => { let text = src; for (const [from, to] of pairsOut) { if (text.split(from).length !== 2) return null; text = text.replace(from, to); }
    const f = join(dir, `look-echoes-copy-${++copies}.mjs`); writeFileSync(f, text.replace("from '../src/logic.mjs'", `from '${logicAt}'`)); return import(pathToFileURL(f).href); };
  const loose = []; let pastBack = false;
  try {
    for (const [name, [from, to, nearMiss]] of Object.entries(GUARDS)) { const T = await copyWithout([[from, to]]); if (!T || NEAR[nearMiss](T)) loose.push(name); }
    const before = await copyWithout([[GUARDS['garment in lookPairs'][0], GUARDS['garment in lookPairs'][1]], [GUARDS['hairstyle in lookPairs'][0], GUARDS['hairstyle in lookPairs'][1]]]);
    pastBack = !!before && Object.values(PAST).every((f) => !f(before));
  } finally { rmSync(dir, { recursive: true, force: true }); }
  const missed = Object.entries(NEAR).filter(([, f]) => !f(W)).map(([k]) => k); const pastHeld = Object.entries(PAST).filter(([, f]) => !f(W)).map(([k]) => k);
  ok(`the look tool reads skin into three families from every form the rows write and the cast's toned forms (${FORMS.length} forms), every skin a pre-K row writes today has one (${written.length} looks), a skin in words no family names, planted, is caught, and a look that writes its skin before its hair keeps its hair's own color (pass NQ, Q114 (a))`,
    written.length >= 150 && unplaced(ledger).length === 0 && plantSkin && formsOff(W).length === 0, `forms off: ${formsOff(W).join('; ')}; unplaced: ${unplaced(ledger).join('; ')}; planted caught ${plantSkin}`);
  ok(`two people count as alike only when hair and clothing color, hairstyle and garment all match and their skin does not set them apart, and skin sets apart a hair pair and a near hair pair: ${Object.keys(NEAR).length} near misses on the founding case's grandmas, Jasper and P175's Sam, and the hair plants of pass NC and pass ND, and each of ${Object.keys(GUARDS).length} guards taken out of a copy of the tool fails its own (pass NQ, Mikey's answer to Q114, "Q114 - A")`,
    missed.length === 0 && loose.length === 0, `near misses not held: ${missed.join('; ')}; guards whose removal no near miss caught: ${loose.join('; ')}`);
  ok(`what Q114 (a) set apart is held, never silent: the founding case as it was (Gran's tangerine coat beside the grandma's marigold sweater), Noemi's cranberry dress, Dex's teal t-shirt and In it goes' boy's gray hoodie are each no pair, and each a pair again with garment and hairstyle taken out of a copy, as before pass NQ`,
    pastHeld.length === 0 && pastBack, `paired still: ${pastHeld.join('; ')}; pairs again without garment and hairstyle: ${pastBack}`); }
// Since pass OD's round one (R1-L MUST FIX 3): a row's check clause names the hair its prompt gives. The merge gave three children of pass
// OD's lesson paintings new looks in the prompt and the alt and left the old look in the check (P229's "in short locs", P230's "blond hair
// in one high topknot", P231's "hair short and red, with bangs, and freckles"), so each row asked the painter for one child and the
// checker for another, and no test read it. Here each clause of a check that says a person's hair (the girl's, the boy's, the teacher's,
// cut at a comma that turns to his or her clothes) is read for its hair's color words (the look tool's HAIR_FAMILIES) and style words, and
// each must stand in what the prompt says of that person (from the person's word to the next person's, a teacher's look running on through
// "a man with" or "a woman with"), hyphens read as spaces. Read for pass OD's rows, P224 to P231 and S4307 to S4346; the three rows as the
// merge left them, planted, each caught.
{ const { HAIR_FAMILIES } = await import('../tools/look-echoes.mjs');
  const OD_SERIALS = new Set([...Array.from({ length: 8 }, (_, i) => `P${224 + i}`), ...Array.from({ length: 40 }, (_, i) => `S${4307 + i}`)]);
  const HAIRY = /\b(?:hair|haircut|bob|ponytail|pigtails|afro|curls|pixie|buns?|braids?|mohawk|puffs?|mop|topknot|crew cut|buzz|locs|dreadlocks|twists|cornrows|bangs|fade|beard)\b/;
  const STYLE = /\b(?:long|short|curly|straight|wavy|bob|bowl|fade|high top|ponytail|pigtails|afro|curls|pixie|buns?|braids?|mohawk|puffs?|mop|topknot|crew cut|buzz|locs|dreadlocks|twists|cornrows|bangs|spiky|loose|shoulder length|chin length|bald|beard|freckles)\b/g;
  const flat = (t) => String(t).toLowerCase().replace(/-/g, ' ');
  const COLORS = HAIR_FAMILIES.map(([, re]) => new RegExp(re.source.replace(/-/g, ' '), 'g'));
  const hairWords = (t) => [...new Set([...COLORS.flatMap((re) => [...flat(t).matchAll(re)].map((m) => m[0])), ...(flat(t).match(STYLE) || [])])];
  const segmentOf = (prompt, who) => { const p = flat(prompt); const hits = [...p.matchAll(/\b(girl|boy|teacher|mom|dad|grandma|grandpa|baby)\b/g)];
    return hits.map((h, i) => [h[1], p.slice(h.index, i + 1 < hits.length ? hits[i + 1].index : h.index + 240)]).filter(([w]) => w === who).map(([, s]) => s).join(' | '); };
  const clausesOf = (check) => String(check).split(';').map((c) => c.trim().replace(/, (?:his|her|their) .*$/, '')).map((c) => [/^the (girl|boy|teacher|mom|dad|grandma|grandpa)'s\b/.exec(c), c]).filter(([m, c]) => m && HAIRY.test(c)).map(([m, c]) => [m[1], c.slice(m[0].length)]);
  const offIn = (serial, prompt, check) => clausesOf(check).flatMap(([who, c]) => { const seg = segmentOf(prompt, who); return hairWords(c).filter((w) => !new RegExp(`\\b${w}\\b`).test(seg)).map((w) => `${serial} ${who}: ${w}`); });
  const rowsOf = (text) => text.split('\n').map((l) => /^\| ([SP]\d+) \| [^|]+ \| ([^|]*) \|/.exec(l)).filter((m) => m && OD_SERIALS.has(m[1])).map((m) => { const i = m[2].indexOf('(check:'); return [m[1], i < 0 ? m[2] : m[2].slice(0, i), i < 0 ? '' : m[2].slice(i + 7)]; });
  const odRows = rowsOf(ledger); const clauses = odRows.reduce((n, [, , c]) => n + clausesOf(c).length, 0); const offNow = odRows.flatMap(([s, p, c]) => offIn(s, p, c));
  // The three rows as the merge left them: each hair clause put back as round one read it.
  const MERGED = { P229: ['boy', ' hair dark brown, in short locs'], P230: ['girl', ' blond hair in one high topknot'], P231: ['boy', ' hair short and red, with bangs, and freckles'] };
  const caught = Object.entries(MERGED).filter(([serial, [who, was]]) => { const row = odRows.find(([s]) => s === serial); if (!row) return false;
    const check = row[2].split(';').map((c) => (new RegExp(`^\\s*the ${who}'s\\b`).test(c) && HAIRY.test(c) ? ` the ${who}'s${was}` : c)).join(';'); return offIn(serial, row[1], check).length > 0; }).map(([s]) => s);
  ok(`every check clause of pass OD's picture rows that says a person's hair names the hair its prompt gives that person, by color and style words (${odRows.length} rows, ${clauses} hair clauses read; ${offNow.length} not); the three rows as the merge left them (P229 in short locs, P230 in one high topknot, P231 short and red with bangs), planted, ${caught.length} of 3 caught`,
    odRows.length === 48 && clauses >= 15 && offNow.length === 0 && caught.length === 3, `off: ${offNow.join('; ')}; caught: ${caught.join(', ')}`); }
// Pass OO (round one's story and picture read, its must fix 1; fixer FS): nobody is painted standing on the furniture by accident.
// In plain terms: a picture row's prompt is one long list of phrases, and a painter reads each phrase onto the person named last.
// Four rows of How living things change said "a small girl ..., standing at one tall net house, a tube of fine white mesh with a
// clear front, standing on one low classroom shelf with her hands behind her back": the second "standing" was meant for the net
// house, but by its place and by "with her hands" it puts the child up on the shelf, which is unsafe and is not the scene. So
// every row of the picture ledger is read for a thing standing on a piece of furniture whose very next words are a person's own
// (with her hands, with his arms, with one arm out), with no word such as beside or near between, which would put the stander
// somewhere else. The fix says where the child stands ("on the classroom floor") and gives the
// thing a clause of its own. The four old phrases are planted (caught); the four new ones and three other near misses pass.
{ const ON_FURNITURE = /\bstanding on (?:one |a |an |the |his |her )?(?:(?!(?:beside|by|near|at|in|behind|under|before|next|and|of|to)\b)[a-z-]+ ){0,3}(?:shelf|table|counter|desk|windowsill|chair|stool|bench|sofa|couch|bed|dresser|cupboard|step stool) with (?:his|her|one arm|both arms|one hand|both hands)\b/;
  const rows = ledger.split('\n').map((l) => /^\| ([A-Z]+\d+) \|/.exec(l) && [/^\| ([A-Z]+\d+) \|/.exec(l)[1], l]).filter(Boolean);
  const upOn = rows.filter(([, l]) => ON_FURNITURE.test(l)).map(([serial]) => serial);
  const old = ['standing at one tall net house, a tube of fine white mesh with a clear front, standing on one low classroom shelf with her hands behind her back, her face close to the net, smiling',
    'bending low at one tall net house, a tube of fine white mesh with a clear front, standing on one low classroom shelf with her hands on her knees, looking in at a few stems',
    'standing close to one tall net house, a tube of fine white mesh with a clear front, standing on one low classroom shelf with her hands behind her back, her eyes wide',
    'standing at one tall net house, a tube of fine white mesh with a clear front, standing on one low classroom shelf with one arm out, pointing at a butterfly'];
  const near = ['standing on the classroom floor with her hands behind her back, her face close to one tall net house on one low classroom shelf, the net house a tube of fine white mesh with a clear front, smiling',
    'standing on the classroom floor and bending low with her hands on her knees beside one tall net house on one low classroom shelf',
    'standing on the classroom floor with her hands behind her back, close to one tall net house on one low classroom shelf',
    'standing on the classroom floor beside one tall net house on one low classroom shelf, the net house a tube of fine white mesh with a clear front, one arm out, pointing at a butterfly',
    'six big picture books standing on the shelf with their plain spines toward us', 'one glass vase standing on the table with three tulips in it', 'a small boy standing on the floor beside the sofa with his hands on his hips'];
  ok(`no picture row stands a thing on a piece of furniture and then gives a person's pose, which paints the person up on it (${rows.length} rows read; ${upOn.length} do); How living things change's four prompts as round one read them, planted, each caught, and seven near misses pass`,
    rows.length >= 5000 && upOn.length === 0 && old.every((t) => ON_FURNITURE.test(t)) && !near.some((t) => ON_FURNITURE.test(t)), upOn.join(', ')); }
// Pass OO (round one's story reads of all three waves, ROS's S6, ROS2's S11 and ROS3's S10; fixer FS3): a check note never asks for a
// person its prompt does not paint. In plain terms: each picture row has a prompt, which the painter is given, and a check note, which
// the person checking the painting reads. Seven rows of wave C had a check that asked for somebody the prompt left out ("the mom behind
// them, smiling" where the prompt said exactly two people at the table; "the nana's hands at the edge of the scene" where it said exactly
// one boy; "the fruit seller only a pair of hands"), so a painting that did as it was told would have been turned down. So in every S and
// P row that has a check note, each clause of the check that names a family member, a teacher, a helper or a seller (the mom, her grandpa, a teacher's) is read
// against the prompt, which must name that person too, by the same word or as a woman or a man (a nana may be the prompt's grandma). A
// clause that says somebody is not there (no, not, nobody, out of the picture, never, without) is left alone. The older rows that do it
// wait by serial, a list that only falls. It reads people only: a thing a check asks for and a prompt leaves out (a pot of soup, a paper
// bag) is still a reader's to find.
{ const PEOPLE = { mom: 'woman', grandma: 'woman', grandmother: 'woman|grandma', nana: 'woman|grandma', aunt: 'woman', sister: '', dad: 'man', grandpa: 'man', grandfather: 'man|grandpa', uncle: 'man', brother: '', cousin: '', baby: '', teacher: 'woman|man', neighbor: 'woman|man', helper: '', seller: '' };
  const UNPAINTED_WAITS = ['S1256', 'S3967', 'S4384'];
  const NOT_THERE = /\bno\b|\bnot\b|\bnobody\b|\bnever\b|\bwithout\b|out of (?:the picture|view|sight)/;
  const unpainted = (check, prompt) => check.split(';').map((c) => c.trim()).filter((c) => !NOT_THERE.test(c)).flatMap((c) => Object.keys(PEOPLE).filter((who) => new RegExp(`\\b(?:the|her|his|a|an) (?:[a-z]+ )?${who}(?:'s)?\\b`).test(c) && !new RegExp(`\\b(?:${who}${PEOPLE[who] ? '|' + PEOPLE[who] : ''})\\b`).test(prompt)).map((who) => `${who}: ${c.slice(0, 60)}`));
  const rows = ledger.split('\n').map((l) => /^\| ([SP]\d+) \| [^|]* \| .*? \(check: (.*)\) \| ([^|]*) \|/.exec(l)).filter(Boolean).map((m) => [m[1], m[2], m[3]]);
  const off = rows.filter(([, check, prompt]) => unpainted(check, prompt).length).map(([serial]) => serial); const fresh = off.filter((x) => !UNPAINTED_WAITS.includes(x)); const stale = UNPAINTED_WAITS.filter((x) => !off.includes(x));
  // The plants: wave C's three clauses, each put back in its own row's check (caught), and near misses that pass: a person said not to
  // be there, a nana whose prompt says grandma, and a person the prompt names.
  const rowOf = (serial) => rows.find(([x]) => x === serial) || ['', '', '']; const withClause = (serial, clause) => unpainted(`${rowOf(serial)[1]}; ${clause}`, rowOf(serial)[2]).length;
  const plants = [withClause('S4615', 'the mom behind them, smiling'), withClause('S4628', 'the nana\'s hands at the edge of the scene'), withClause('S4633', 'the fruit seller only a pair of hands at the edge of the stand')];
  const nears = [withClause('S4628', 'no nana in this picture'), withClause('S4615', 'the mom out of the picture'), unpainted('his nana kneeling right beside him, smiling', 'his grandma, with white hair in a feathery crop'), withClause('S4615', 'the grandpa leaning in')];
  ok(`no check note asks for a person its prompt does not paint but the ${UNPAINTED_WAITS.length} older rows that wait by serial, a list that only falls (${rows.length} story and painting rows read; wave C's three clauses planted, each caught; four near misses pass)`,
    rows.length >= 1100 && fresh.length === 0 && stale.length === 0 && UNPAINTED_WAITS.length <= 3 && plants.every((n) => n === 1) && nears.every((n) => (Array.isArray(n) ? n.length : n) === 0), JSON.stringify({ fresh: fresh.map((x) => `${x} ${unpainted(rowOf(x)[1], rowOf(x)[2]).join(' / ')}`), stale, plants, nears })); }
// Pass OO (round one's story reads, ROS2's S10 and ROS3's S9; fixer FS3): an unhappy face is never painted "cheerful and neat". In
// plain terms: every prompt ends with a few words for the whole picture's feeling, and "cheerful" there fights a face the same prompt
// asks to be sad, frowning or pink in the cheeks, so the painter smooths the feeling away. Such a beat ends "neat, colorful,
// geometric, gentle and warm" (this file's mood rows above). Two rows came through in wave C and more in wave B, each found by a
// reader, so every S and P prompt that still says "cheerful and" is read for an unhappy face's words. A puzzled or thinking face is not
// read (eyebrows pinched, puzzled), since a puzzle is no sad beat. The older row that does it waits by serial.
// Since round two's story read (its C7): a mouth turned down is an unhappy face too, and the check did not read those words, so
// The bridge that sagged's worried boy (S4604) would have passed if painted cheerful. They are read now, with that row painted
// cheerful as the plant; no row had the fault when the words were added.
{ const UNHAPPY = /\b(?:sad|frown\w*|crying|tears|sobbing)\b|\beyebrows down\b|\bcheeks pink\b|\bchin wobbl\w*|\blip shak\w*|\bmouth turned down\b/;
  const SAD_CHEERFUL_WAITS = ['S4433'];
  const sadCheerful = (prompt) => /\bcheerful and\b/.test(prompt) && UNHAPPY.test(prompt);
  const rows = ledger.split('\n').map((l) => /^\| ([SP]\d+) \| [^|]* \| .*? \(check: .*\) \| ([^|]*) \|/.exec(l)).filter(Boolean).map((m) => [m[1], m[2]]);
  const off = rows.filter(([, prompt]) => sadCheerful(prompt)).map(([serial]) => serial); const fresh = off.filter((x) => !SAD_CHEERFUL_WAITS.includes(x)); const stale = SAD_CHEERFUL_WAITS.filter((x) => !off.includes(x));
  // The plants' rows say history's words or science's since pass RC, which gave their courses those subjects, so a plant puts Math's back first.
  // The plants: wave C's two rows with the endings round one read (caught), and near misses that pass: the rows as they stand, and a
  // puzzled face that stays cheerful.
  const promptOf = (serial) => (rows.find(([x]) => x === serial) || ['', ''])[1]; const asRead = (serial, mood) => promptOf(serial).replace(/(?:neat, colorful, geometric|friendly and whimsical yet respectful, stylized historical accuracy|wonder-filled and vibrant, stylized, curious), gentle and warm\./, `cheerful and neat, colorful, geometric, ${mood}.`);
  const plants = [asRead('S4618', 'puzzled and thoughtful'), asRead('S4659', 'thoughtful and gentle'), asRead('S4604', 'worried and thoughtful')]; const nears = [promptOf('S4618'), promptOf('S4659'), promptOf('S4653'), promptOf('S4604')];
  ok(`no picture prompt asks for an unhappy face and ends "cheerful and neat" but the ${SAD_CHEERFUL_WAITS.length} older row that waits by serial, a list that only falls (${rows.length} story and painting rows read; wave C's two rows as round one read them and the sagging bridge's row painted cheerful planted, each caught; four near misses pass)`,
    rows.length >= 1100 && fresh.length === 0 && stale.length === 0 && SAD_CHEERFUL_WAITS.length <= 1 && plants.length === 3 && UNHAPPY.test('his mouth turned down') && !sadCheerful(plants[2].replace('mouth turned down', 'mouth closed')) && plants.every((p) => p.includes('cheerful and neat') && sadCheerful(p)) && nears.every((p) => p.length > 100 && !sadCheerful(p)), JSON.stringify({ fresh, stale })); }
// Everyone in the first paintings has a skin written, and a child who comes back has one look (pass QY; Mikey's answer to Q99, EARMARKS
// L23 item 2). In plain terms: a painter who is not told a person's skin guesses it, and one child would change from picture to picture.
// So every painting of build 1 (pre-K 3 to grade 1: the story, long story and lesson pictures) is read three ways.
// (1) A prompt that shows a person says skin somewhere, but for the rows SKIN_UNSEEN names, each with its reason; a listed row that is no
//     longer short leaves the list.
// (2) A person whose own look is begun ("a boy with short red hair", "her aunt with a long black braid") has skin written before the next
//     person begins, or the people share it ("both with fair skin", "all with tan skin"); LOOK_UNSKINNED names the rows where the words are of someone else's look.
// (3) One look is one skin: in one story (and in one lesson's own pictures) the same person's words (a boy, with short red hair) always carry the same skin, and wherever a
//     row writes the hair and the clothes of a child docs/CHARACTERS.md says comes back, that child's skin stands between them.
// Plants, each on a real row: S95 as it stood before the pass, P447's grandmother without her skin, and S1364's Mia given another skin.
{
  const { hasPerson: shows, gradeOfWhere } = await import('../tools/prompts-csv.mjs');
  const SKIN_UNSEEN = { S3883: 'the girl is a lump under her blanket', P481: 'the mother is a duck',
    S1451: 'a line a finger drew on a foggy window, the finger gone', S1453: 'a zigzag drawn the same way', S3876: 'a sun drawn the same way' };
  const LOOK_UNSKINNED = { S5772: 'the men are in two old photos', P583: 'three families, their skin said once for all', P641: 'four children, their skin said once for all' };
  const EARLY = ['PK3', 'PK4', 'K', '1']; const gradeAt = {}; const early = (where) => { if (!(where in gradeAt)) gradeAt[where] = String(gradeOfWhere(where)); return EARLY.includes(gradeAt[where]); };
  const paintings = (text) => text.split('\n').map((l) => /^\| ((?:S|CS|P)\d+) \| ([^|]+) \| [^|]+ \| ([^|]+) \|/.exec(l)).filter((m) => m && early(m[2])).map((m) => ({ serial: m[1], where: m[2], body: m[3].split(/\s*Style:/)[0] }));
  const bare = (rows) => rows.filter((r) => shows(r.body) && !/\bskin\b/i.test(r.body)).map((r) => r.serial);
  const ONE = /\b(?:an?|his|her|their|two|three|four|its)\s+(?:[a-z][a-z-]*\s+){0,4}?(boys?|girls?|mom|mother|dad|father|grandma|grandmother|grandpa|grandfather|wom[ae]n|m[ae]n|baby|sisters?|brothers?|child|children|grown-up|aunt|uncle|toddler|teacher|cousins?|friend)\b(?!-| bun| bottle|['’]s)/gi;
  const HAIR = /^(?: (?:teacher|farmer|doctor|nurse|vet|neighbor|friend))?,?(?: of (?:about )?[a-z-]+,?)?,? (?:with|who has) [^.]*?\b(?:hair|bob|braids?|puffs?|curls|locs|ponytail|twists|coils|pigtails|cornrows|afro|mohawk|dreadlocks|mustache|beard|pixie cut|crew cut|buzz cut)\b/i;
  const looks = (body) => { const at = [...body.matchAll(ONE)]; return at.map((m, i) => ({ who: m[1].toLowerCase(), words: body.slice(m.index + m[0].length, i + 1 < at.length ? at[i + 1].index : body.length), rest: body.slice(m.index) })).filter((x) => HAIR.test(x.words)); };
  const half = (rows) => [...new Set(rows.filter((r) => looks(r.body).some((x) => !/\bskin\b/i.test(x.words) && !/\b(?:both|all) with [a-z -]*skin\b/i.test(x.rest))).map((r) => r.serial))];
  // The words of one look up to its skin, and the skin: "with a black bob" and "light tan skin".
  const twoSkins = (rows) => { const seen = {}; for (const r of rows) for (const x of looks(r.body)) { const m = /^(.*?)(?:,| and)? ((?:(?:pale|white|fair|light|tan|olive|olive-toned|golden|golden-brown|brown|medium|warm|dark|deep|rosy|freckled|golden-tan)[ ,]+)+)skin\b/i.exec(x.words); if (!m || !HAIR.test(m[1])) continue; const key = `${r.where}${r.serial[0] === 'P' ? ', its lesson' : ''}: ${x.who}${m[1]}`; (seen[key] = seen[key] || new Set()).add(m[2].trim()); }
    return Object.entries(seen).filter(([, s]) => s.size > 1).map(([k, s]) => `${k} (${[...s].join(' / ')})`); };
  const back = [...(readFileSync('docs/CHARACTERS.md', 'utf8').split('### The children who come back')[1] || '').split('\n## ')[0].matchAll(/^\| ([A-Z][a-z]+) \| ([^|]+) \| ([^|]+) \| ([a-z -]+ skin) \|/gm)].map((m) => ({ name: m[1], hair: m[2], clothes: m[3], skin: m[4] }));
  let met = 0; const strays = (rows, count = false) => rows.flatMap((r) => back.flatMap((c) => { const out = []; let i = r.body.indexOf(c.hair);
    while (i >= 0) { const after = r.body.slice(i + c.hair.length, i + c.hair.length + 90); const j = after.search(new RegExp(`(?<![\\w-])${c.clothes}\\b`)); const own = j < 0 ? null : after.slice(0, j);
      if (own !== null && !/\b(?:boy|girl|mom|dad|grandma|grandpa|sister|brother|woman|man)\b/.test(own)) { if (count) met += 1; if (!own.includes(c.skin)) out.push(`${r.serial} ${c.name}`); }
      i = r.body.indexOf(c.hair, i + 1); } return out; }));
  const rows = paintings(ledger); const shorts = bare(rows); const halves = half(rows); const mixed = twoSkins(rows); const off = strays(rows, true);
  const unseen = Object.keys(SKIN_UNSEEN); const other = Object.keys(LOOK_UNSKINNED);
  const swapIn = (serial, from, to) => paintings(ledger.split('\n').map((l) => (l.startsWith(`| ${serial} |`) ? l.replace(from, to) : l)).join('\n'));
  const p1 = bare(swapIn('S95', / and light tan skin| and light brown skin/g, '')).includes('S95');
  const p2 = half(swapIn('P447', 'silver hair and dark brown skin', 'silver hair')).includes('P447');
  const changed = swapIn('S1364', 'light tan skin', 'deep brown skin'); const p3 = twoSkins(changed).some((k) => k.startsWith('red-and-blue: girl')) && strays(changed).includes('S1364 Mia');
  ok(`every painting of build 1 that shows a person writes skin, and so does each look begun in it (${rows.length} paintings read, ${unseen.length} with no skin in sight, ${other.length} whose words are someone else's look), and one look is one skin, in its story and for the ${back.length} children who come back (met ${met} times); three rows as they stood, planted, each caught (Q99 (a), EARMARKS L23 item 2, pass QY)`,
    rows.length >= 3000 && back.length >= 14 && met >= 60 && shorts.every((s) => unseen.includes(s)) && unseen.every((s) => shorts.includes(s)) && halves.every((s) => other.includes(s)) && other.every((s) => halves.includes(s)) && mixed.length === 0 && off.length === 0 && p1 && p2 && p3,
    `no skin: ${shorts.filter((s) => !unseen.includes(s)).join(',')}; listed and not short: ${unseen.filter((s) => !shorts.includes(s)).join(',')}; a look with no skin: ${halves.filter((s) => !other.includes(s)).join(',')}; listed and whole: ${other.filter((s) => !halves.includes(s)).join(',')}; two skins: ${mixed.slice(0, 12).join('; ')}; come back otherwise: ${off.join(', ')}; met ${met}, rows ${rows.length}; plants ${p1},${p2},${p3}`);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
