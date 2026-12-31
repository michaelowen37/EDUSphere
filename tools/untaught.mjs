// Lists modules whose questions can ask for a worded answer that the lesson never says. Run it after
// changing lessons or generators: node tools/untaught.mjs > docs/UNTAUGHT.md
import * as L from '../src/logic.mjs';
const text = (m) => { const ex = m.lesson.example || {}; return [...m.lesson.paragraphs, m.lesson.keyIdea, ex.caption || '', ex.formula || '', ex.text || '', ...(m.lesson.script || []).map((s) => s.say)].join(' ').toLowerCase(); };
// Only recall answers count: a few words, no digits, not a yes or a no, and never a picture (since pass OF, engineer E1, the pieces of a shape,
// sticks:made-square-long, a drawing the lesson's lines show, as a dots: or a shape: choice is, and since pass OH, engineer E1, a picture of
// where a thing is, where:cat-under-table, and since pass OI, engineer E1, a row of pieces in a pattern, row:red.blue.red.blue, and since pass OJ, engineer E1, a container drawn full,
// empty or part full, fill:cup-full and hold:glass-spill, and since pass OK, engineer E1, a thing to weigh or a balance with two
// things on it, weigh:rock and scale:box.rock.right, and since pass OM, engineer E1, a thing of a day or a sky, day:lunch and day:morning1, and since pass OM, engineer E2, a picture graph, graph:dog3.pig2, and since pass OM, engineer E3, a story picture, sum:duck2.in1, and since pass OM, engineer E4, a real thing shaped like a solid, real:drum, and since pass OM, engineer E5, a toy, a shadow or a scene of light, shade:onwall.cat, and since pass OO, engineer EA2, a thing seen closely, seen:leaf-holes, and since pass OM, engineer E6, the sky, sky:day, and since pass ON, engineer E2, the weather, weather:rainy, and since pass OO, engineer EB1, a rock, soil, sand or water and what each is good for, earth:soil, and since pass OO, engineer EB3, a tool, a material or a thing built, craft:tape, and since pass OO, engineer EB2, a place outdoors, a thing, a bin or a thing used again, care:tap.on, and since pass OO, engineer EA1, a science tool or what it shows, tool:ruler, and since pass OO, engineer EA4, a living thing at a step of its life, life:kitten, and since pass OO, engineer EA5, a pet, a plant, a need or a shelter, needs:den, and since pass OO, engineer EB4, a problem, a thing to try or a bridge, fix:tube, and since pass OO, engineer EC4, a flag, a pledge or a thing to vote on, civic:us). Computed answers (7 tens and 3 ones) are the rule at work, not a fact to have been told.
// Since pass OO (engineer EC3) a place, a landmark or a map (place:land.lake) is a picture too.
// Since pass PP (engineer PA1) an art material or what it made (making:clay) is a picture too.
// Since pass PP (engineer PB1) a thing that makes music or a row of claps, taps, shakes and a wait (music:drum, music:row.ccwc) is one too. Since pass PP (engineer PB2) a music, or
// somebody moving to it (dance:fast.drum), is one too.
// Since pass PP (engineer PC2) a person in a move, a move of a job, what happened or a row of moves (doit:mom.up, doit:row.throw.123) is one too.
const STOP = new Set(['yes', 'no', 'true', 'false', 'same', 'different', 'more', 'fewer', 'less', 'bigger', 'smaller', 'both', 'neither', 'none', 'all', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']);   // since pass QW a number written as a word (six more votes) is a number, as 6 is
// Since pass PP (engineer PC3) a food, a body or a lunch (fuel:rice) is a picture too.
// Since pass PP (engineer PC4) a hand and what it does, a step that keeps us clean or a moment of the day (handy:pinch) is a picture too.
// Since pass PP (engineer PC5) a slide, a swing, a place in a school or what a child does there (safely:busy) is a picture too.
// Since pass QV (engineer E4) a thing measured, on a ruler or in order (measure:) is a picture too, and (engineer E10) a clock or a chart (chart:).
// Since pass QQ (engineer KC8) two ribbons, two towers (lay:) and shapes sorted into trays (sorted:) are pictures too.
// Since pass QR (engineer S1) a thing and its light, a wall, a time of day, the turning Earth, a weather chart or the wind (skylab:) is one too.
const wordy = (a) => typeof a === 'string' && !/\d/.test(a) && a.trim().split(/\s+/).length <= 3 && !STOP.has(a.toLowerCase().replace(/[.!]$/, '')) && !/^(few|sized|memo|serve|hearth|page|lined|finder|jot|howto|atlas|money|stall|mind|yarn|saga|twin|folio|tale|verse|geo|blox|room|draft|studio|world|bio|guard|clean|well|coder|desk|farm|lay|measure|chart|cents|sorted|skylab|friendart|learntool|dots|shape|item|pic|art|icon|swatch|letters|solid|face|sticks|where|row|fill|hold|weigh|scale|day|graph|sum|real|shade|sky|move|weather|tool|seen|tryit|life|needs|nature|earth|care|civic|music|dance|active|doit|fuel|craft|making|handy|safely|fix|folk|shop|stage|place|made|compare|openline):/.test(a) && a.length > 1;
// Reading's decoding tasks (read this word, which has the sh sound) and vocabulary-from-context tasks teach in the question itself; they are not recall.
const DECODING = new Set(['read-the-word', 'sh-ch-th', 'silent-e', 'read-the-sentence', 'what-happened', 'vowel-teams', 'two-syllable-words', 'word-meaning-from-context']);
const rows = [];
for (const m of L.MODULES) {
  if (L.getCourse(m.courseId).subject === 'Reading') continue;
  const taught = text(m); const missing = new Map();
  for (const g of new Set(m.generators)) for (let seed = 1; seed <= 40; seed++) {
    const q = L.generateQuestion(g, seed); if (q.type !== 'choice' || !wordy(q.answer)) continue;
    const said = `${q.story || ''} ${q.prompt || ''}`.toLowerCase(); const a = String(q.answer).toLowerCase().replace(/[.!]$/, '');
    if (!taught.includes(a) && !said.includes(a)) missing.set(a, (missing.get(a) || 0) + 1);
  }
  if (missing.size) { const c = L.getCourse(m.courseId); rows.push({ grade: c.grade, subject: c.subject, id: m.id, missing: [...missing.keys()].slice(0, 6) }); }
}
console.log('# Untaught answers\n\nModules where a question can ask for a worded answer the lesson never says. Numbers, pictures and computed answers are not counted. Fix by teaching the fact in the lesson (or a story), or by narrowing the generator.\n');
console.log(`Modules: ${rows.length} of ${L.MODULES.length}.\n\n| Grade | Subject | Module | Answers never said in the lesson |\n|---|---|---|---|`);
for (const r of rows) console.log(`| ${r.grade} | ${r.subject} | ${r.id} | ${r.missing.join(', ')} |`);
// Pictures and letters (pass JR): names a question asks for by name (Tap the moon, Tap the letter B) that its lesson
// never says, in every subject, Reading included. tests/scripts.test.mjs holds modules at the full standard to none.
const named = [];
for (const m of L.MODULES) { const raw = [...m.lesson.paragraphs, m.lesson.keyIdea, (m.lesson.example || {}).caption || '', ...L.readAloudScript(m).map((s) => s.say)].join(' '); const low = raw.toLowerCase(); const miss = new Set();
  for (const g of new Set(m.generators)) for (let seed = 1; seed <= 60; seed++) for (const w of L.askedNames(L.generateQuestion(g, seed))) if (!(/^[A-Z]$/.test(w) ? new RegExp(`\\b${w}\\b`).test(raw) : new RegExp(`\\b${w}`).test(low))) miss.add(w);
  if (miss.size) { const c = L.getCourse(m.courseId); named.push(`| ${c.grade} | ${c.subject} | ${m.id} | ${[...miss].slice(0, 8).join(', ')} |`); } }
console.log(`\n## Pictures and letters asked for by name and never said\n\nModules: ${named.length}. A question like Tap the moon asks for a name its lesson must have said; the full standard fixes each as it reaches it.\n\n| Grade | Subject | Module | Names never said in the lesson |\n|---|---|---|---|`);
for (const r of named) console.log(r);
