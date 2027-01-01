// Every story belongs to a real module, fits its band's word limit, has a unique serial, names only
// the core cast, and reads like a story: at least three paragraphs, no em dashes.
import * as L from '../src/logic.mjs';
import { COURSE_STORIES, MASTERY_STORIES, STORIES, STORY_WORD_LIMIT, COLOR_PAGES } from '../src/stories.mjs';
// Every long story, the first of each course and since pass MH the next one its mastery opens (MASTERY_STORIES), as
// [course id, story, label] so a check names which one failed.
const LONG_ENTRIES = [...Object.entries(COURSE_STORIES).map(([id, s]) => [id, s, id]), ...Object.entries(MASTERY_STORIES).map(([id, s]) => [id, s, `mastery:${id}`])];
let pass = 0; let fail = 0;
const ok = (label, cond, detail = '') => { console.log((cond ? 'PASS' : 'FAIL') + ' - ' + label + (cond ? '' : '  ' + detail)); cond ? pass++ : fail++; };
// Every pre-K course, by name: all four are reviewed, and pass RC cut them into nineteen (Mikey's answer to Q172). A course joins by being written here.
const PREK_COURSES = ['very-first-steps-pk3', 'counting-pk3', 'feelings-pk3', 'science-pk3', 'my-world-pk3', 'arts-pk3', 'listen-and-point-pk3', 'sounds-pk3', 'stories-pk3',
  'first-steps-pk', 'counting-pk4', 'feelings-pk4', 'science-pk4', 'my-world-pk4', 'arts-pk4', 'first-sounds-pk', 'talking-pk4', 'letters-pk4', 'stories-pk4'];
const CORE = ['Mike', 'Chloe', 'Frederick', 'Georgette', 'Savanah', 'Jaxon', 'Harlow'];
const early = new Set(['PK3', 'PK4', 'K', '1', '2']);
const serials = Object.values(STORIES).flatMap((s) => [s.art, ...(s.more || []).map((m) => m.serial)]);
ok('every serial is unique and an S number', new Set(serials).size === serials.length && serials.every((s) => /^S\d+$/.test(s)));
for (const [id, s] of Object.entries(STORIES)) {
  const mod = L.getModule(id); const course = mod && L.getCourse(mod.courseId);
  ok(`${id}: the module exists`, !!course);
  if (!course) continue;
  const words = s.words.join(' ').split(/\s+/).length; const limit = early.has(course.grade) ? STORY_WORD_LIMIT.early : STORY_WORD_LIMIT.older;
  ok(`${id}: ${words} words is under ${limit}`, words <= limit);
  ok(`${id}: three or more paragraphs, a title, an alt line`, s.words.length >= 3 && !!s.title && !!s.alt);
  // The about line feeds the weekly note: "read “Title”, a story about {about}." It must read as a phrase there:
  // lowercase start (a name is fine), no closing punctuation, no "a story" of its own, no double spaces.
  if (s.about !== undefined) ok(`${id}: the about line reads inside the weekly note sentence`, typeof s.about === 'string' && s.about.length > 4 && !/[.!?]$/.test(s.about) && !/^(A|An|The) story/i.test(s.about) && !/  /.test(s.about) && (s.about[0] === s.about[0].toLowerCase() || /^[A-Z][a-z]*[, ]/.test(s.about)), JSON.stringify(s.about));
  ok(`${id}: no em dashes and no sentence over 45 words (a run-on guard; Eleven v4 sets no limit, pass JG)`, !s.words.some((p) => p.includes('\u2014')) && s.words.every((p) => p.split(/[.!?]\s/).every((sent) => sent.split(/\s+/).length <= 45)));
  ok(`${id}: cast names are core characters`, s.cast.every((n) => CORE.includes(n)));
  ok(`${id}: a where line only when the core cast is here, one short line`, !s.where || (s.cast.length > 0 && s.where.length <= 90 && !/\b(was|is|turned) (four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|\d+)\b/.test(s.where)));
  ok(`${id}: extra pictures point at a paragraph, never two back to back`, (s.more || []).every((m) => /^S\d+$/.test(m.serial) && m.alt && m.after >= 0 && m.after < s.words.length) && new Set((s.more || []).map((m) => m.after)).size === (s.more || []).length);
  ok(`${id}: at most two core characters in one story`, s.cast.length <= 2);
}
// Core-cast ages in story text (pass MB, Mikey: "I think the ages and relatives are okay to mention in stories but keep the age
// part at a minimum.  It's actually good to state the age periodically just not consistently.  Relatives, no restriction
// anymore."). Pass MC, when 33 of 105 long stories stated one (Mikey: "I think we should have half of that number for the 105
// stories and keep a similar ratio throughout all of the grades/long stories"): at most one long story in six states a core
// character's age, never two in a row in grade order; every chapter of the clock with six or more long stories has at least
// one and at most one in five, so the ages come periodically through all the grades; and at most one in six module stories
// with the core cast. tools/cast-ages.mjs > docs/CAST-AGES.md lists them for the story brief, beside the clock in
// docs/CHARACTERS.md.
{ const { castAges, agePhrases } = await import('../tools/cast-ages.mjs');
  const r = castAges(L, { STORIES, COURSE_STORIES, MASTERY_STORIES });
  ok(`core-cast ages stay occasional: ${r.longStating} of ${r.longTotal} long stories state one, at most one in six`, r.longStating * 6 <= r.longTotal, r.longPattern);
  ok(`no habit: no two long stories in a row state a core character's age (longest run ${r.longestRun})`, r.longestRun <= 1, r.longPattern);
  const chapters = Object.entries(r.byChapter).filter(([, b]) => b.total >= 6);
  ok(`a similar ratio in every chapter: each with six or more long stories states an age in at least one and at most one in five (${Object.entries(r.byChapter).map(([k, b]) => `${k} ${b.stating} of ${b.total}`).join(', ')})`, chapters.length >= 4 && chapters.every(([, b]) => b.stating >= 1 && b.stating * 5 <= b.total));
  const withCast = Object.values(STORIES).filter((x) => (x.cast || []).length);
  const stating = withCast.filter((x) => agePhrases(x.words).length);
  ok(`core-cast ages stay occasional in module stories: ${stating.length} of ${withCast.length} with the core cast state one, at most one in six`, stating.length * 6 <= withCast.length);
  // An about line states no age (pass MC, the story check): the weekly note and the Story Log print it as a list, where a
  // habit shows most ("a story about eighteen-year-old Georgette"). The finder reads it with the story's first cast name in
  // front, so "a junior counselor at seventeen" counts as Savanah's, and a camper's age or "twenty weeks" does not.
  const aboutAge = (x) => agePhrases([`${(x.cast || [])[0] || ''} ${x.about || ''}`]);
  const aboutAges = [...LONG_ENTRIES.map(([, x, label]) => [label, x]), ...Object.entries(STORIES)].filter(([, x]) => aboutAge(x).length).map(([id, x]) => `${id}: ${x.about}`);
  ok('no story\'s about line states a core character\'s age', aboutAges.length === 0 && aboutAge({ cast: ['Savanah'], about: 'a junior counselor at seventeen, a camper' }).length === 1 && aboutAge({ cast: ['Frederick'], about: 'eight-year-old Frederick, an ant farm' }).length === 1 && aboutAge({ cast: ['Chloe'], about: 'a week minding an eight-year-old, a jar' }).length === 0, aboutAges.slice(0, 4).join(' | '));
  ok('the age finder reads the usual ways an age is said, and not a count or a time', agePhrases(['Frederick was eight and loved ants.']).length === 1 && agePhrases(['Eight-year-old Chloe painted.']).length === 1 && agePhrases(['When Mike was nine, he built a ramp.']).length === 1 && agePhrases(['Mike was ten minutes late.']).length === 0 && agePhrases(['Chloe was two steps behind.']).length === 0 && agePhrases(['Frederick had eight jars.']).length === 0 && agePhrases(['The summer she turned seventeen, Savanah left the farm.']).length === 1 && agePhrases(['Savanah, then seventeen, left.']).length === 1 && agePhrases(['Mike was 100 percent sure.']).length === 0 && (agePhrases(['Frederick was twenty-three and a student.'])[0] || '').endsWith('twenty-three'));
  // The forms the finder learned in pass MC (the story check's first and second reads), each in a sentence the stories use, and
  // the counts, times, sizes and prices it must leave alone.
  const ages = ['Georgette read the letter twice. She was eighteen.', 'Savanah came to the city at eighteen with a print shop job.', 'The first thing Savanah ever sold was an egg, and by fifteen she was selling twelve dozen a week.', 'The director gave Savanah, eighteen and a junior counselor, the hour.', 'At twenty, Frederick knew not to trust a fast number.', 'Chloe, at seventeen, had a job.', 'Chloe, a girl of nine, painted the wall.', 'Mike, aged nine, built a ramp.'];
  const notAges = ['Psychology came from her cousin Nico. He was eight and loved trains.', 'Frederick set jars at four spots along the creek.', 'Mike was the youngest by eight years.', 'Georgette opened the shop at nine in the morning.', 'Mike was twenty-five minutes late.', 'Chloe cut a card three by four.', 'Savanah sold apples at two dollars a pound.'];
  // One overcount pass MC accepted: a clock hour after a cast name reads as an age (no story says one, and an overcount errs
  // toward fewer ages), so a writer who meets it here rewords the sentence.
  ok('the finder counts a clock hour after a cast name as an age, an overcount pass MC accepted', agePhrases(['Savanah woke at six.']).length === 1);
  ok('the finder reads every form of a stated age the stories use, and none of the counts, times, sizes or prices', ages.every((t) => agePhrases([t]).length === 1) && notAges.every((t) => agePhrases([t]).length === 0), [...ages.filter((t) => agePhrases([t]).length !== 1), ...notAges.filter((t) => agePhrases([t]).length)].join(' | ')); }
// Careers (pass MF, Mikey: Q13 "No, she is a CTO for a medical equipment company."; Q15 "a history teacher only"): no story
// with Savanah in its cast gives her a sonographer's work, and none with Georgette makes her a nurse, in its words, its about
// line or its picture lines. The alignment read: a career is a fact a machine can read, so a later edit cannot quietly undo it.
// The second read: a story names its person in its words as often as in its cast, and a nurse sentence may say she, so the check
// reads every story that names Savanah or Georgette anywhere and fails any sentence that makes someone in it a nurse.
{ const told = (x) => [x.about || '', x.alt || '', ...(x.words || []), ...(x.more || []).map((m) => m.alt || '')].join(' ');
  const sonographer = (t) => /sonograph/i.test(t);
  const nurse = (t) => /\b(?:was|had been|worked as|became|retired as)\s+(?:a|an|the)\s+(?:\w+\s+)?nurse\b|\bnursing\b/i.test(t);
  const names = (x, n) => (x.cast || []).includes(n) || new RegExp(`\\b${n}\\b`).test(told(x));
  const bad = [...LONG_ENTRIES.map(([id, x]) => [id, x]), ...Object.entries(STORIES)].filter(([, x]) => (names(x, 'Savanah') && sonographer(told(x))) || (names(x, 'Georgette') && nurse(told(x)))).map(([id]) => id);
  ok('no story makes Savanah a sonographer or Georgette a nurse (pass MF, Q13 and Q15)', bad.length === 0 && sonographer('Savanah was a cardiac sonographer.') && nurse('Georgette had been a nurse for forty years.') && nurse('She had been a nurse for forty years.') && !nurse('Georgette volunteered beside Nurse Okafor.'), bad.join(', '));
  // The path (pass MG, Mikey: "Savanah isn't always CTO.  She gets there through hard work and starts in customer service."):
  // she is the chief technology officer only from the adult chapter on (grades 9 to 12, and college), never in a story of an
  // earlier chapter, whose clock has her a child, a teen on the farm or a young woman starting out (docs/CHARACTERS.md).
  const chief = (t) => /chief tech\w* officer|chief of technology|technology chief|head of technology|\bC\.?T\.?O\b/i.test(t);
  const gradeOf = (id) => { const c = L.getCourse(id) || L.getCourse((L.getModule(id) || {}).courseId); return c ? c.grade : null; };
  const early = (id) => !['9', '10', '11', '12', 'C'].includes(gradeOf(id));
  const tooSoon = [...LONG_ENTRIES.map(([id, x]) => [id, x]), ...Object.entries(STORIES)].filter(([id, x]) => names(x, 'Savanah') && chief(told(x)) && early(id)).map(([id]) => id);
  ok('Savanah is a chief technology officer only from the adult chapter on, since she works her way up from customer service (pass MG)', tooSoon.length === 0 && chief('Savanah was the chief technology officer of a company.') && chief('the technology chief of a company') && chief('the chief technical officer') && chief('head of technology') && chief('the C.T.O.') && !chief('a first job in customer service') && early('sexual-health-6') && !early('psychology-9') && !early('psychology-college'), tooSoon.join(', '));
}
// Course stories: one longer story per course, still under the Gladwell ceiling for older readers, with three paragraphs and a scene.
// The next long stories (pass MH) are always doubled, belong to a course that has its first long story, and carry serials of
// their own: no CS serial is used twice across both kinds.
ok('every next long story belongs to a real course that has its first long story', Object.keys(MASTERY_STORIES).every((id) => L.getCourse(id) && COURSE_STORIES[id]), Object.keys(MASTERY_STORIES).filter((id) => !L.getCourse(id) || !COURSE_STORIES[id]).join(','));
{ const longSerials = LONG_ENTRIES.flatMap(([, s]) => [s.art, ...(s.more || []).map((m) => m.serial)]);
  ok('every long-story picture serial is a CS number used once, across both kinds of long story', new Set(longSerials).size === longSerials.length && longSerials.every((x) => /^CS\d+$/.test(x)), longSerials.filter((x, i) => longSerials.indexOf(x) !== i).join(',')); }
for (const [, cs, id] of LONG_ENTRIES) {
  const words = cs.words.join(' ').split(/\s+/).length;
  // A long story is either the original (three paragraphs, under 350 words) or doubled (2026-09-24, Mikey): six or more
  // paragraphs of 400 to 460 words, with five more pictures after five different paragraphs, spread over both halves. The floor
  // is held since pass MC, when an edit that took two ages out left reading-college at 398 and only docs/STORY-LENGTH.md saw it.
  const doubled = words > 350 || id.startsWith('mastery:'); const af = (cs.more || []).map((m) => m.after); const half = cs.words.length / 2;
  ok(`${id}: course story has a title, a scene and its length (three paragraphs under 350 words, or doubled to six or more, 400 to 460)`, (doubled ? words >= 400 && words <= 460 && cs.words.length >= 6 : words <= 350 && cs.words.length === 3) && !!cs.title && !!cs.alt && /^CS\d+$/.test(cs.art), `${words} words`);
  if (doubled) ok(`${id}: a doubled long story has five more pictures after five different paragraphs in both halves`, af.length === 5 && new Set(af).size === 5 && af.some((a) => a < half) && af.some((a) => a >= half) && af.every((a) => a >= 0 && a < cs.words.length) && cs.more.every((m) => /^CS\d+$/.test(m.serial) && m.alt), af.join(','));
}
// Read-aloud rule for the early years (2026-09-23, Mikey): pre-K to grade 2 stories are spoken to five-year-olds, so no
// sentence runs past eighteen words (twelve until 2026-09-28, when Mikey asked for flowing, varied sentences over clipped
// ones; eighteen still fits one breath) and no word past three syllables (vowel groups, a silent e dropped).
{
  const L = await import('../src/logic.mjs');
  const early = new Set(['PK3', 'PK4', 'K', '1', '2']);
  const bad = [];
  for (const m of L.MODULES) { const st = STORIES[m.id]; const c = L.getCourse(m.courseId); if (!st || !c || !early.has(c.grade)) continue;
    for (const par of st.words) for (const sent of par.split(L.SENTENCE_BREAK)) { const ws = sent.split(/\s+/).filter(Boolean); if (ws.length > 18) bad.push(`${m.id}: ${ws.length} words`); } }
  // Since pass LE (Mikey) the eighteen-word sentence and the three-syllable word are guidelines, kept when a longer sentence or
  // word carries educational value or another rule needs it, so this reports rather than fails; the writer judges each one.
  // Since pass LY (Mikey: "The three syllables rule is really not a big deal") syllables are no longer counted; words are
  // chosen for meaning, and a lesson's own word is always right.
  console.log(`NOTE - early-years stories over the read-aloud guideline (sentences past eighteen words): ${bad.length}${bad.length ? ' (' + bad.slice(0, 6).join(' | ') + ')' : ''}`);
}
// Course stories spread the cast (2026-09-23, Mikey): in a grade's Let's Read list, two stories side by side never lead
// with the same core character, so nobody meets Georgette three times in a row.
{
  const L = await import('../src/logic.mjs');
  const lead = (title) => (/^(Mike|Chloe|Frederick|Georgette|Savanah)\b/.exec(title) || [])[1] || null;
  const bad = [];
  for (const g of L.GRADES) { const titles = L.spreadLeads(L.COURSES.filter((c) => c.grade === g && COURSE_STORIES[c.id]), (c) => COURSE_STORIES[c.id].title).map((c) => COURSE_STORIES[c.id].title); titles.forEach((t, i) => { if (i && lead(t) && lead(t) === lead(titles[i - 1])) bad.push(`${g}: ${titles[i - 1]} / ${t}`); }); }
  ok('course stories side by side never lead with the same core character, in the order Let\'s Read shows them', bad.length === 0, bad.join(' | '));
  const heavy = []; for (const g of L.GRADES) { const leads = L.COURSES.filter((c) => c.grade === g && COURSE_STORIES[c.id]).map((c) => lead(COURSE_STORIES[c.id].title)).filter(Boolean); const counts = {}; leads.forEach((n) => { counts[n] = (counts[n] || 0) + 1; }); for (const [n, k] of Object.entries(counts)) if (leads.length >= 3 && k > Math.ceil(leads.length / 2)) heavy.push(`${g}: ${n} ${k} of ${leads.length}`); }
  ok('no grade gives one core character more than half of its named course stories', heavy.length === 0, heavy.join(' | '));
}
// The story arc is a hard rule now (2026-09-23, Mikey): every module story has at least four beats, and a story from
// grade 3 up runs eighty words or more (the four-step arc), an early-years story twenty-five or more (the small arc).
{
  const L = await import('../src/logic.mjs');
  const bad = [];
  for (const m of L.MODULES) { const st = STORIES[m.id]; const c = L.getCourse(m.courseId); if (!st || !c) continue;
    const early = ['PK3', 'PK4', 'K', '1', '2'].includes(c.grade); const words = st.words.join(' ').split(/\s+/).filter(Boolean).length;
    if (st.words.length < 4 || words < (early ? 25 : 80)) bad.push(`${m.id}: ${st.words.length} paragraphs, ${words} words`); }
  ok('every module story keeps the arc: four beats, eighty words from grade 3 up, twenty-five in the early years', bad.length === 0, bad.slice(0, 5).join(' | '));
}
// Pictures spread through the story (2026-09-24, Mikey): a story done under the doubling program (three or more extra
// pictures: pre-K four in all, K to 2 five, grade 3 up six) keeps them on different paragraphs with one in each half.
{
  const bad = [];
  for (const [id, st] of Object.entries(STORIES)) { const more = st.more || []; if (more.length < 3) continue;
    const spots = new Set(more.map((m) => m.after)); const half = st.words.length / 2;
    if (spots.size < more.length || !more.some((m) => m.after < half) || !more.some((m) => m.after >= half)) bad.push(`${id}: after ${more.map((m) => m.after).join(',')}`); }
  ok('a story with six pictures spreads them through its paragraphs', bad.length === 0, bad.slice(0, 5).join(' | '));
}
// A picture stands after the paragraph it shows (pass NZ, EARMARKS A189). In plain terms: a child hears a paragraph and then sees its
// picture, so a picture two paragraphs late shows something the story has already left. S1504, a sister biting a cookie with four
// left on the plate, stood after the paragraph where the boy eats one and three are left. A machine cannot read every scene against
// its paragraph (a reader does, by the picture brief), so this holds each picture a read has moved, by a word only the paragraph
// it shows says. Near miss: S1504 where it stood, after paragraph 5, which fails.
// Since round one's code read of pass NZ (its item 5) the table holds the other two pictures this pass moved: S1563, the teacher saying
// a name slowly, after the paragraph where the teacher speaks (it stood one later, after the clapping), and S1699, the girl singing to
// her doll, after the paragraph with the doll (it stood one earlier, after dynamics). Near misses: each where it stood, which fails.
{
  const MOVED = { S1504: ['one-more-one-less', 'sister'], S1563: ['syllables', 'teacher'], S1699: ['loud-and-soft', 'doll'] };
  const placed = (id, serial, word, at) => { const st = STORIES[id]; const m = st && (st.more || []).find((x) => x.serial === serial); const after = at === undefined ? m && m.after : at;
    return !!m && new RegExp('\\b' + word + '\\b').test(st.words[after] || '') && st.words.filter((w) => new RegExp('\\b' + word + '\\b').test(w)).length === 1; };
  const bad = Object.entries(MOVED).filter(([serial, [id, word]]) => !placed(id, serial, word)).map(([serial]) => serial);
  const WAS = [['one-more-one-less', 'S1504', 'sister', 5], ['syllables', 'S1563', 'teacher', 3], ['loud-and-soft', 'S1699', 'doll', 4]];
  ok(`a picture a read has moved stays after the paragraph it shows (${Object.keys(MOVED).length} held; S1504 after paragraph 5, S1563 after 3 and S1699 after 4, as they stood, each caught)`, Object.keys(MOVED).length === 3 && bad.length === 0 && WAS.every(([id, serial, word, at]) => !placed(id, serial, word, at)), bad.join(', '));
}
// A paragraph that opens with he or she never follows one that ends on another person's sentence (round one's lesson read of pass NZ, its
// item 1). In plain terms: count-to-10's first paragraph now ends "His dad stood at the bottom to watch.", and its second opened "He climbed
// and counted.", so a listener heard the dad climb; it opens "Sam climbed and counted." now, in its words and in its recording's line (the
// tagged stories' check above holds the two alike). Since the lead's fix of pass NZ (fix engineer FA's report) every pre-K and kindergarten
// story is read, where a child hears the story and cannot read back: draw-the-shapes had the same shape ("Her teacher made a little dot
// ..." before "She put her crayon on the dot", now "Ada put her crayon"). A pronoun is read as unclear where it is the one the child's own
// his or her gives (He after His, She after Her) and the other person could be called it too (a dad is he, a mom she, a teacher or a
// cousin either); He after "Her dad ..." is the dad, and She after "Her brother ..." the child, each clear. Read only where a child
// listens: three high school stories open She or He after a teacher's sentence, which their readers place by what follows. Plants: the
// two paragraphs as they stood, each caught; near misses, He after a girl's dad and She after a girl's brother, each passed.
{
  const MALE = /^(?:dad|grandpa|brother|uncle)$/; const FEMALE = /^(?:mom|grandma|sister|aunt)$/;
  const afterOther = (words) => words.slice(1).filter((w, i) => { const last = words[i].split(/(?<=[.!?])\s+/).pop();
    const m = /^(His|Her|Their) (dad|mom|grandma|grandpa|teacher|sister|brother|aunt|uncle|cousin)\b/.exec(last);
    if (!m || /\b(?:and|but|so) [A-Z][a-z]+\b/.test(last)) return false;
    const pro = (/^(He|She)\b/.exec(w) || [])[1]; if (!pro) return false;
    const own = m[1] === 'His' ? 'He' : m[1] === 'Her' ? 'She' : null; const may = MALE.test(m[2]) ? 'He' : FEMALE.test(m[2]) ? 'She' : pro;
    return pro === own && pro === may; }).length;
  const gradeOf = new Map([...L.COURSES.flatMap((c) => c.modules.map((m) => [m.id, c.grade])), ...L.COURSES.map((c) => [c.id, c.grade])]);
  const EARLY = ['PK3', 'PK4', 'K'];
  const early = [...Object.entries(STORIES), ...Object.entries(COURSE_STORIES), ...Object.entries(MASTERY_STORIES)].filter(([id, s]) => EARLY.includes(gradeOf.get(id)) && Array.isArray(s.words));
  const unclear = early.filter(([, s]) => afterOther(s.words) > 0).map(([id]) => id);
  const ten = STORIES['count-to-10'].words; const tenStood = ten.map((w, i) => (i === 1 ? w.replace(/^Sam climbed/, 'He climbed') : w));
  const dot = STORIES['draw-the-shapes'].words; const dotStood = dot.map((w, i) => (i === 1 ? w.replace(/^Ada put her crayon/, 'She put her crayon') : w));
  const nearMisses = [['Mia ran home. Her dad waited at the door.', 'He waved to her.'], ['Mia ran home. Her brother waited at the door.', 'She waved to him.']].map(afterOther);
  ok(`no paragraph of a pre-K or kindergarten story opens with he or she where the child's own his or her and another person's sentence before it both fit, after a sentence that opens His, Her or Their and a family word or teacher (${early.length} stories read); planted, count-to-10's and draw-the-shapes' second paragraphs as they stood, each caught, and He after a girl's dad and She after a girl's brother, each passed`,
    early.length >= 250 && unclear.length === 0 && /^Sam climbed and counted\./.test(ten[1]) && /^Ada put her crayon/.test(dot[1]) && afterOther(tenStood) === 1 && afterOther(dotStood) === 1 && nearMisses.every((n) => n === 0), JSON.stringify({ unclear, early: early.length }));
}
// A story's pictures are listed in the order of the paragraphs they follow (round one's code read of pass NZ, its item 6). In plain
// terms: on paper the screen sets each picture's side by its place in the list (StoryArt's edu-pic-left and edu-pic-right, src/ui.jsx),
// alternating, so a picture listed out of order lands on the wrong side, and comparing-fractions listed S1753 (after paragraph 4) before
// S1754 (after paragraph 3). Every story, long story and mastery story is read: its more list's after values never fall. Near miss:
// comparing-fractions' list as it stood, which fails.
{
  const falls = (more) => (more || []).some((m, i, all) => i > 0 && m.after < all[i - 1].after);
  const sets = [STORIES, COURSE_STORIES, MASTERY_STORIES].flatMap((set) => Object.entries(set));
  const fallen = sets.filter(([, st]) => falls(st.more)).map(([id]) => id);
  const listed = sets.filter(([, st]) => (st.more || []).length > 1).length;
  const cf = STORIES['comparing-fractions'].more; const asStood = cf.map((m) => (m.serial === 'S1753' ? cf.find((x) => x.serial === 'S1754') : m.serial === 'S1754' ? cf.find((x) => x.serial === 'S1753') : m));
  ok(`every story lists its pictures in the order of the paragraphs they follow (${listed} lists of two or more read; comparing-fractions' S1753 before S1754, as it stood, caught)`, fallen.length === 0 && listed >= 854 && falls(asStood) && !falls(cf), fallen.join(', '));
}
// Coloring pages from lessons (2026-09-24, Mikey): exactly one page for every pre-K to grade 2 lesson and none for older
// ones, serials D28 upward with no gaps or repeats, a plain scene with no numbers in it, and the listing rule: a page shows
// only when its lesson is passed and its art exists.
{
  const earlyIds = L.MODULES.filter((m) => ['PK3', 'PK4', 'K', '1', '2'].includes((L.getCourse(m.courseId) || {}).grade)).map((m) => m.id);
  const pageIds = Object.keys(COLOR_PAGES); const serials = Object.values(COLOR_PAGES).map(([s]) => s);
  ok('every early-years lesson has one coloring page and no older lesson has one', pageIds.length === earlyIds.length && earlyIds.every((id) => COLOR_PAGES[id]), `${pageIds.length} pages, ${earlyIds.length} lessons`);
  ok('lesson coloring pages run D28 upward with no gaps or repeats', serials.every((s, i) => s === `D${28 + i}`), serials.slice(0, 3).join(','));
  ok('every lesson coloring page has a plain scene with no numbers in it', Object.values(COLOR_PAGES).every(([, scene]) => scene && !/\d/.test(scene) && scene.split(/\s+/).length >= 4));
  const first = earlyIds[0]; const has = (s) => s === COLOR_PAGES[first][0];
  ok('a lesson page shows only once its lesson is passed and its art exists', L.lessonColorPages([], has, COLOR_PAGES).length === 0 && L.lessonColorPages([first], has, COLOR_PAGES).join() === `lesson-${first}` && L.lessonColorPages([earlyIds[1]], has, COLOR_PAGES).length === 0);
  ok('a lesson page is titled by its lesson', L.pictureTitle(`lesson-${first}`) === L.MODULES.find((m) => m.id === first).title);
}

// Early-years stories flow (2026-09-28, Mikey): every story from pre-K 3 to grade 2 reads the way a picture book reads
// aloud, connected and varied, never a run of clipped lines. The rules are the flow audit's; this holds them at zero.
{
  const L = await import('../src/logic.mjs');
  const { flowFlags } = await import('../tools/story-flow.mjs');
  const early = new Set(['PK3', 'PK4', 'K', '1', '2']);
  const bad = [];
  for (const m of L.MODULES) { const st = STORIES[m.id]; const c = L.getCourse(m.courseId); if (!st || !c || !early.has(c.grade)) continue;
    st.words.forEach((p, i) => { const f = flowFlags(p, { moral: i === st.words.length - 1 }); if (f.flags.length) bad.push(`${m.id} paragraph ${i + 1}: ${f.flags.join(', ')}`); }); }
  ok('early-years stories flow: no paragraph reads robotic (choppy, monotone, then then)', bad.length === 0, bad.slice(0, 6).join(' | '));
}

// Every story lists on the Story Log and pages into the book with its pictures (2026-09-28, Mikey, pass FR). The Story Log
// asks logic (storyLogAvailable, recentReads) what a student has, and the book asks logic (bookPages) for its pages, so
// this test walks every course the way the screens do: a fresh student sees every module story unread and every long
// story locked; reading one moves it to Read and to Most recent, newest first; and the book, paged twice (nothing painted,
// everything painted), holds every paragraph exactly once, in order, with each picture on the same sheet as its
// paragraph, and no sheet fuller than the paper.
{
  const L = await import('../src/logic.mjs');
  const S = await import('../src/stories.mjs');
  const fresh = L.storyLogAvailable([], S.storyFor, S.courseStoryFor, S.masteryStoryFor);
  const shortIds = new Set(fresh.shorts.map((s) => s.moduleId)); const longIds = new Set(fresh.longs.map((l) => l.courseId));
  const missingShort = Object.keys(STORIES).filter((id) => !shortIds.has(id));
  ok('a fresh student\'s Story Log lists every module story, each unread', missingShort.length === 0 && fresh.shorts.every((s) => s.at === null) && fresh.shorts.length === Object.keys(STORIES).length, missingShort.slice(0, 5).join(','));
  const missingLong = Object.keys(COURSE_STORIES).filter((id) => !longIds.has(id));
  // Since pass MH a first long story counts the lessons still to pass and a next one the lessons still to master.
  const longReadIds = new Set(fresh.longs.map((l) => l.moduleId)); const missingNext = Object.keys(MASTERY_STORIES).filter((id) => !longReadIds.has(`mastery:${id}`));
  ok('a fresh student\'s Story Log lists every long story, the first and the next, each locked with every lesson still to pass or to master', missingLong.length === 0 && missingNext.length === 0 && fresh.longs.every((l) => !l.unlocked && l.at === null && l.left === L.getCourse(l.courseId).modules.length && l.left > 0 && l.unit === (l.kind === 'mastery' ? 'master' : 'pass')), [...missingLong, ...missingNext].slice(0, 5).join(','));
  ok('every long story belongs to a real course with modules', Object.keys(COURSE_STORIES).every((id) => L.getCourse(id) && L.getCourse(id).modules.length > 0), Object.keys(COURSE_STORIES).filter((id) => !L.getCourse(id)).join(','));
  ok('every story shows a title on the Story Log', Object.values(STORIES).every((st) => L.titleCase(st.title).trim().length > 0) && LONG_ENTRIES.every(([, st]) => String(st.title).trim().length > 0));
  // Reading moves a story: first opening counts, Most recent is today's reading or the last three, newest first.
  const ids = Object.keys(STORIES).slice(0, 5); const cid = Object.keys(COURSE_STORIES)[0];
  const evs = ids.map((id, i) => L.makeStoryReadEvent(id, `2026-09-0${i + 1}T10:00:00.000Z`)).concat([L.makeStoryReadEvent(ids[0], '2026-09-09T10:00:00.000Z'), L.makeStoryReadEvent(`course:${cid}`, '2026-09-10T10:00:00.000Z')]);
  const after = L.storyLogAvailable(evs, S.storyFor, S.courseStoryFor);
  ok('a story read moves to Read at its first opening, and a long story read is marked read', ids.every((id) => (after.shorts.find((s) => s.moduleId === id) || {}).at) && (after.shorts.find((s) => s.moduleId === ids[0]) || {}).at === '2026-09-01T10:00:00.000Z' && after.shorts.filter((s) => s.at).length === 5 && !!(after.longs.find((l) => l.courseId === cid) || {}).at);
  const recent = L.recentReads(evs, new Date('2026-09-20T12:00:00.000Z'));
  ok('Most recent with nothing read today is the last three stories opened, newest first', recent.length === 3 && recent[0].moduleId === `course:${cid}` && recent[1].moduleId === ids[4] && recent[2].moduleId === ids[3], recent.map((r) => r.moduleId).join(','));
  const today = new Date(); const stamp = new Date(today.getTime() - 60000).toISOString();
  const todays = L.recentReads(evs.concat([L.makeStoryReadEvent(Object.keys(STORIES)[6], stamp)]), today);
  ok('Most recent shows today\'s reading when there is any', todays.length === 1 && todays[0].at === stamp, todays.map((r) => r.moduleId).join(','));
  // The book, twice over: nothing painted (pairs of short stories share a sheet) and everything painted (every story on
  // sheets of its own). A page is a part of one story: its paragraphs run in order with no gap, every picture's paragraph
  // is on that page, the first page carries the title and main picture, and the sheet is never fuller than the paper.
  const P = L.PRINT_PAGE; const bad = []; let pages = 0; let courses = 0;
  const checkStory = (label, st, parts, painted) => {
    if (!parts.length) { bad.push(`${label}: no pages`); return; }
    let next = 0;
    parts.forEach((part, k) => {
      if (part.head !== (k === 0)) bad.push(`${label}: page ${k + 1} ${part.head ? 'repeats the title' : 'has no title'}`);
      if (part.from !== next || part.to < part.from) bad.push(`${label}: page ${k + 1} runs ${part.from} to ${part.to}, expected to start at ${next}`);
      if (part.used > P.room + 0.001) bad.push(`${label}: page ${k + 1} needs ${part.used} inches of ${P.room}`);
      next = part.to + 1;
    });
    if (next !== st.words.length) bad.push(`${label}: pages end at paragraph ${next} of ${st.words.length}`);
    // Every picture lands on the page of its own paragraph: no paragraph is parted from its picture.
    for (const m of st.more || []) { const page = parts.findIndex((p) => m.after >= p.from && m.after <= p.to); if (page < 0) bad.push(`${label}: picture ${m.serial} after paragraph ${m.after} is on no page`); }
  };
  for (const c of L.COURSES) {
    const chapters = c.modules.map((m) => ({ m, st: STORIES[m.id] })).filter((x) => x.st); const cs = COURSE_STORIES[c.id] || null; const ms = MASTERY_STORIES[c.id] || null;
    if (!chapters.length && !cs) continue;
    courses += 1;
    for (const painted of [false, true]) {
      const { groups, csParts, msParts } = L.bookPages(chapters, cs, () => painted, ms);
      // Each chapter appears once, in course order, its parts on consecutive pages; two stories share a page only unpainted.
      const seen = groups.flatMap((g) => g.items.map((it) => it.i));
      const order = chapters.map((_, i) => i); const heads = groups.flatMap((g) => g.items.filter((it) => !it.part || it.part.head).map((it) => it.i));
      if (heads.join(',') !== order.join(',')) bad.push(`${c.id}${painted ? ' painted' : ''}: chapters ${heads.join(',')} for ${order.join(',')}`);
      if (painted && groups.some((g) => g.items.length > 1)) bad.push(`${c.id} painted: two stories on one sheet`);
      if (groups.some((g) => g.items.length > g.per || g.items.length === 0)) bad.push(`${c.id}${painted ? ' painted' : ''}: a sheet holds more than its share`);
      chapters.forEach((ch, i) => { const parts = groups.flatMap((g) => g.items.filter((it) => it.i === i).map((it) => it.part || { head: true, from: 0, to: ch.st.words.length - 1, used: 0 })); checkStory(`${c.id}/${ch.m.id}${painted ? ' painted' : ''}`, ch.st, parts, painted); });
      if (cs) checkStory(`${c.id}/long${painted ? ' painted' : ''}`, cs, csParts, painted);
      if (ms) checkStory(`${c.id}/next long${painted ? ' painted' : ''}`, ms, msParts, painted);
      if (!ms && msParts.length) bad.push(`${c.id}: pages for a next long story it does not have`);
      if (seen.length < chapters.length) bad.push(`${c.id}: ${seen.length} placements for ${chapters.length} chapters`);
      if (painted) pages += groups.length + csParts.length + msParts.length;
    }
  }
  ok(`every course's book pages every story with its pictures, painted or not (${courses} courses, ${pages} painted sheets)`, bad.length === 0 && courses === L.COURSES.filter((c) => c.modules.some((m) => STORIES[m.id]) || COURSE_STORIES[c.id]).length, bad.slice(0, 6).join(' | '));
  // A paragraph with its picture always fits a sheet of its own, so the book never has to part them.
  const tall = [];
  for (const [id, st] of [...Object.entries(STORIES), ...LONG_ENTRIES.map(([, v, label]) => [`long:${label}`, v])]) {
    st.words.forEach((par, i) => { const parts = L.printParts([par], [0], true); if (parts.length !== 1 || parts[0].used > P.room) tall.push(`${id} paragraph ${i + 1}: ${parts[0] ? parts[0].used : '?'} inches`); });
  }
  ok('every paragraph fits one sheet beside its picture, under the title and main painting', tall.length === 0, tall.slice(0, 5).join(' | '));
  // The book's last pages (pass MA): the state's standards each story serves fill as many sheets as they need, a story's
  // standards never split from its title, and no sheet is fuller than the room above its footer. Checked for every course in
  // both frameworks, since an educator's state picks which list prints. Before pass MA the list was one sheet, and pre-K 4
  // First Steps' list ran past its bottom.
  // The first sheet's note on codes ahead of the classroom (pass ON, newerEditionNote) is counted in as the book draws it.
  const { CURRICULUM, newerEditionNote } = await import('../src/curriculum.mjs');
  const overfull = []; let sheetsCounted = 0;
  for (const c of L.COURSES) for (const fw of ['TEKS', 'CCSS']) {
    const rows = c.modules.filter((m) => STORIES[m.id]).map((m, i) => ({ i, m, list: CURRICULUM.flatMap((e) => e.standards).filter((st) => st.framework === fw && (st.moduleIds || []).includes(m.id)) })).filter((r) => r.list.length);
    if (!rows.length) continue;
    const sheets = L.standardsSheets(rows, newerEditionNote(fw, rows.map((r) => r.m.id))); sheetsCounted += sheets.length;
    const placed = sheets.flatMap((sh) => sh.rows.map((r) => r.m.id));
    if (placed.join(',') !== rows.map((r) => r.m.id).join(',')) overfull.push(`${c.id} ${fw}: stories out of place`);
    sheets.forEach((sh, k) => { if (sh.used > L.STANDARDS_PAGE.room + 0.001) overfull.push(`${c.id} ${fw} sheet ${k + 1}: ${sh.used} inches of ${L.STANDARDS_PAGE.room}`); });
  }
  ok(`every course's standards pages fit their sheets (${sheetsCounted} sheets)`, overfull.length === 0, overfull.slice(0, 5).join(' | '));
}

// Audio tags (pass JH): a story's `audio` is its `words` with Eleven v4 tags added and nothing else changed, the words never
// carry a tag, and every story fits one Eleven v4 request (10,000 characters).
{
  const stripTags = (p) => String(p).replace(/\[[^\]]*\]\s*/g, '').replace(/\s+/g, ' ').trim();
  const all = Object.entries(STORIES);
  const tagged = all.filter(([, s]) => s.audio);
  ok(`tagged stories keep their words exactly (${tagged.length} tagged)`, tagged.every(([, s]) => s.audio.length === s.words.length && s.audio.every((p, i) => stripTags(p) === s.words[i].replace(/\s+/g, ' ').trim())));
  ok('no story shows a tag to readers', all.every(([, s]) => s.words.every((p) => !/[\[\]]/.test(p))));
  ok('every tag is a short phrase in one pair of brackets', tagged.every(([, s]) => s.audio.every((p) => (p.match(/\[[^\[\]]{1,60}\]/g) || []).length === (p.match(/\[/g) || []).length)));
  ok('every story fits one Eleven v4 request of 10,000 characters', all.every(([, s]) => (s.audio || s.words).join(' ').length + s.title.length < 9000));
  // Long stories carry tags too (pass LT): where a long story has audio, it is its words with tags and nothing else, its tags
  // are short phrases in one pair of brackets, no long story shows a tag to readers, and an early-years one closes [slowly, warmly].
  const longTagged = LONG_ENTRIES.filter(([, s]) => s.audio).map(([id, s]) => [id, s]);
  ok(`tagged long stories keep their words exactly (${longTagged.length} tagged)`, longTagged.length >= 2 && longTagged.every(([, s]) => s.audio.length === s.words.length && s.audio.every((p, i) => stripTags(p) === s.words[i].replace(/\s+/g, ' ').trim())));
  ok('every long-story tag is a short phrase in one pair of brackets, and no long story shows a tag to readers', longTagged.every(([, s]) => s.audio.every((p) => (p.match(/\[[^\[\]]{1,60}\]/g) || []).length === (p.match(/\[/g) || []).length)) && LONG_ENTRIES.every(([, s]) => s.words.every((p) => !/[\[\]]/.test(p))));
  ok('a tagged early-years long story closes [slowly, warmly]', longTagged.every(([id, s]) => { const c = L.getCourse(id); return !c || !early.has(c.grade) || /^\[slowly, warmly\]/.test(s.audio[s.audio.length - 1]); }));
}

// The tag floor (pass MJ, the alignment read): no paragraph carries more than four tags; Very First Steps' stories, read at the
// refined standard, leave no paragraph untagged and close on [slowly, warmly] alone; elsewhere the untagged paragraphs (55) and the
// early-years morals that are not [slowly, warmly] alone (14) may only fall, as each course is read. Since pass MK both pre-K 3
// courses are held (Listen and Point's next long story closed on [slowly, warmly] and then [gently]), and the morals are 13.
// Since pass ML First Steps is held the same way (the alignment read).
{ const UNTAGGED_LIMIT = 52; const MORALS_LIMIT = 13; const EARLY = new Set(['PK3', 'PK4', 'K', '1', '2']);
  const gradeOf = (id) => { const c = L.COURSES.find((x) => x.id === id || x.modules.some((m) => m.id === id)); return c ? c.grade : null; };
  const vfs = new Set(PREK_COURSES.flatMap((cid) => [`course:${cid}`, `mastery:${cid}`, ...((L.COURSES.find((c) => c.id === cid) || { modules: [] }).modules.map((m) => m.id))]));
  const all = [...Object.entries(STORIES).map(([id, s]) => [id, s, gradeOf(id)]), ...Object.entries(COURSE_STORIES).map(([id, s]) => [`course:${id}`, s, gradeOf(id)]), ...Object.entries(MASTERY_STORIES).map(([id, s]) => [`mastery:${id}`, s, gradeOf(id)])];
  const over = []; const untagged = []; const morals = []; const vfsBad = [];
  for (const [id, s, g] of all) {
    if (!s.audio) continue; const a = [].concat(s.audio);
    a.forEach((p, i) => { const n = (p.match(/\[[^\]]+\]/g) || []).length; if (n > 4) over.push(`${id} ${i}`); if (n === 0) { untagged.push(`${id} ${i}`); if (vfs.has(id)) vfsBad.push(`${id} ${i} untagged`); } });
    if (EARLY.has(g)) { const last = a[a.length - 1]; const tags = last.match(/\[[^\]]+\]/g) || []; if (!(tags.length === 1 && last.startsWith('[slowly, warmly]'))) { morals.push(id); if (vfs.has(id)) vfsBad.push(`${id} moral`); } }
  }
  ok('no story paragraph carries more than four tags, and the reviewed pre-K courses (pre-K 3\'s two, since pass ML First Steps and since pass MM First Sounds and Letters) leave none untagged and close on [slowly, warmly] alone', over.length === 0 && vfsBad.length === 0, [...over, ...vfsBad].slice(0, 6).join('; '));
  ok(`untagged paragraphs (${untagged.length}) and early-years morals not [slowly, warmly] alone (${morals.length}) stay at ${UNTAGGED_LIMIT} and ${MORALS_LIMIT} or fewer, falling as each course is read`, untagged.length <= UNTAGGED_LIMIT && morals.length <= MORALS_LIMIT, morals.slice(0, 6).join('; ')); }

// Voices and a turn's breath (pass MQ, round one's story flow check: the pass's five new stories were tagged with no voice for any
// speaker and no [pause], though docs/ELEVEN-V4-AUDIO-TAGS.md has asked for both in every early-years story tagged since pass MP):
// an early-years story first painted from S3931 on has a [pause] and gives a speaker a voice ("in a ... voice"). Proven failing on
// round one's frozen copy, where all five had neither. Where the [pause] falls (at the turn) and that every speaker keeps a voice of
// their own on every turn are the story brief's (round two's code read: this check reads neither; round two's story read found four
// turns whose mood tag dropped the speaker's voice).
{ const EARLY = new Set(['PK3', 'PK4', 'K', '1', '2']);
  const gradeOf = (id) => { const c = L.COURSES.find((x) => x.modules.some((m) => m.id === id)); return c ? c.grade : null; };
  const serial = (s) => Number(String(s.art || '').replace(/^S/, '')) || 0; const bad = []; let read = 0;
  for (const [id, s] of Object.entries(STORIES)) {
    if (!s.audio || serial(s) < 3931 || !EARLY.has(gradeOf(id))) continue; read += 1; const a = [].concat(s.audio).join(' ');
    if (!/\[pause\]/.test(a)) bad.push(`${id} has no [pause]`); if (!/\[in an? [^\]]*voice/.test(a)) bad.push(`${id} gives no speaker a voice`);
  }
  ok(`an early-years story from S3931 on has a [pause] and gives a speaker a voice (${read} read)`, read >= 5 && bad.length === 0, bad.join(' | ')); }

// The tag floor's one beat (pass ML, the alignment read): "a paragraph of one beat, one sentence or one action and the line it
// leads to, takes one" (RULES-AUDIT section 4), and round two had read a sentence that turns at its and as two beats, so ten
// paragraphs of the reviewed pre-K courses carried two tags. In those courses a paragraph of one sentence, the moral aside,
// carries one tag at most; an action and the line it leads to is the story brief's to read.
{ const { sentencesOf } = await import('../tools/story-flow.mjs');
  const held = new Set(PREK_COURSES.flatMap((cid) => [`course:${cid}`, `mastery:${cid}`, ...((L.COURSES.find((c) => c.id === cid) || { modules: [] }).modules.map((m) => m.id))]));
  const all = [...Object.entries(STORIES), ...Object.entries(COURSE_STORIES).map(([id, s]) => [`course:${id}`, s]), ...Object.entries(MASTERY_STORIES).map(([id, s]) => [`mastery:${id}`, s])];
  const twoTags = []; let read = 0;
  for (const [id, s] of all) { if (!held.has(id) || !s.audio) continue; const a = [].concat(s.audio);
    s.words.forEach((w, i) => { if (i === s.words.length - 1 || sentencesOf(w).length !== 1) return; read += 1; if (((a[i] || '').match(/\[[^\]]+\]/g) || []).length > 1) twoTags.push(`${id} ${i + 1}`); }); }
  ok(`in the reviewed pre-K courses a paragraph of one sentence takes one tag, the tag floor's one beat (${read} read)`, read >= 10 && twoTags.length === 0, twoTags.join('; ')); }
// A one-off name a voice says like a letter's name (pass ML, the story check: Bea, heard as bee, the course's tiny animal, and as
// B, became Lucy in First Steps' Patterns). No early-years story names a child Bea, Dee, Jay, Kay, Elle, Vee or Zee.
{ const EARLY = new Set(['PK3', 'PK4', 'K', '1', '2']); const LETTERISH = /\b(Bea|Dee|Jay|Kay|Elle|Vee|Zee)\b/;
  const gradeOf = (id) => { const c = L.COURSES.find((x) => x.id === id || x.modules.some((m) => m.id === id)); return c ? c.grade : null; };
  const all = [...Object.entries(STORIES), ...Object.entries(COURSE_STORIES), ...Object.entries(MASTERY_STORIES)];
  const early = all.filter(([id]) => EARLY.has(gradeOf(id)));
  const named = early.filter(([, s]) => LETTERISH.test([s.title, s.about, ...(s.words || [])].join(' '))).map(([id]) => id);
  ok(`no early-years story names a child with a letter's name (Bea, Dee, Jay, Kay, Elle, Vee, Zee; ${early.length} read)`, early.length >= 200 && named.length === 0, named.join(', ')); }
// Short runs across a paragraph break (pass MK, the story check): the flow rules read inside a paragraph, so three short sentences
// could still run across a break. crossBreakRuns (tools/story-flow.mjs) finds them with the flow tool's own rules; pre-K 3 has
// none, and the early years' 15 may only fall (node tools/story-flow-audit.mjs lists them). 14 since pass ML (First Steps' read), 10 since pass QV's join.
{ const { crossBreakRuns } = await import('../tools/story-flow.mjs'); const RUNS_LIMIT = 10; const EARLY = new Set(['PK3', 'PK4', 'K', '1', '2']);
  const gradeOf = (id) => { const c = L.COURSES.find((x) => x.id === id || x.modules.some((m) => m.id === id)); return c ? c.grade : null; };
  const all = [...Object.entries(STORIES).map(([id, s]) => [id, s]), ...Object.entries(COURSE_STORIES).map(([id, s]) => [id, s, `course:${id}`]), ...Object.entries(MASTERY_STORIES).map(([id, s]) => [id, s, `mastery:${id}`])];
  const runs = []; for (const [id, s, label] of all) { const g = gradeOf(id); if (EARLY.has(g)) for (const r of crossBreakRuns(s.words)) runs.push([g, `${label || id} ${r.map((i) => i + 1).join('-')}`]); }
  const pk3 = runs.filter(([g]) => g === 'PK3');
  ok(`short runs across a paragraph break: pre-K 3 has none, and the early years' ${runs.length} stay at ${RUNS_LIMIT} or fewer`, pk3.length === 0 && runs.length <= RUNS_LIMIT, [...pk3, ...runs].slice(0, 6).map(([g, x]) => `${g} ${x}`).join('; ')); }
// Even stretches and Then after Then across a paragraph break (pass ML, the story check's second read): the brief reads all three
// flow rules across a break, and crossBreakEven (tools/story-flow.mjs) is the tool for the other two. A course reviewed at the
// refined standard joins REVIEWED_FLOW and holds none; the rest of the early years stay under EVEN_LIMIT, which only falls (53 since pass QV's join, from 65).
{ const { crossBreakEven, sentencesOf } = await import('../tools/story-flow.mjs'); const EVEN_LIMIT = 53; const EARLY = new Set(['PK3', 'PK4', 'K', '1', '2']);
  const REVIEWED_FLOW = new Set(PREK_COURSES);
  const courseOf = (id) => L.COURSES.find((x) => x.id === id || x.modules.some((m) => m.id === id));
  const all = [...Object.entries(STORIES).map(([id, s]) => [id, s]), ...Object.entries(COURSE_STORIES).map(([id, s]) => [id, s, `course:${id}`]), ...Object.entries(MASTERY_STORIES).map(([id, s]) => [id, s, `mastery:${id}`])];
  const even = []; const held = [];
  for (const [id, s, label] of all) { const c = courseOf(id); if (!c || !EARLY.has(c.grade)) continue; for (const e of crossBreakEven(s.words)) { const row = `${label || id} ${e.rule} ${e.paras.map((i) => i + 1).join('-')}`; even.push(row); if (REVIEWED_FLOW.has(c.id)) held.push(row); } }
  ok(`even stretches and Then after Then across a paragraph break: the reviewed pre-K courses have none, and the early years' ${even.length} stay at ${EVEN_LIMIT} or fewer`, held.length === 0 && even.length <= EVEN_LIMIT, [...held, ...even].slice(0, 6).join('; '));
  // The tool's own near misses: the stretch round two found, and the same paragraphs once a sentence of the four is lengthened.
  const near = ['One.', 'The last number you say tells how many, said his teacher. You said three, so there are three stones in your row!', 'Mike put the rest back on the path where he found them. Back in class, he dropped his three in the counting jar.', 'Moral.'];
  const fixed = ['One.', near[1], 'Mike put all the rest back on the path, right where he had found them. Back in class, he dropped his three in the counting jar.', 'Moral.'];
  ok('crossBreakEven finds a stretch that crosses a break, and none once one sentence of it is lengthened', crossBreakEven(near).length === 1 && crossBreakEven(fixed).length === 0 && crossBreakEven(['Then we ran.', 'Then we sat down.', 'Moral.']).length === 1);
  // A title before a name never ends a sentence (pass MN, round one's story flow check): "Mr. Beto" was read as a break, so Can I play
  // too?'s twelve-word sentence counted as four and eight and hid an even stretch across its paragraph break.
  ok('the flow rules read "his teacher, Mr. Beto, sat down" as one sentence, and "I saw Mr. Beto. He waved." as two', sentencesOf('But his teacher, Mr. Beto, sat down beside him on the rug.').length === 1 && sentencesOf('I saw Mr. Beto. He waved.').length === 2 && sentencesOf('Ms. Reyes said the rule. Dr. King spoke.').length === 2); }

// No two stories share a title (pass MJ, the story check: pre-K 3's Two buckets shared kindergarten's, so the Story Log and the book
// listed two stories one name). Four shared titles remain (EARMARKS A24; seven until pass PP renamed kindergarten's three, The slow night,
// The boat on the library wall and A fish or a rabbit?); the number may only fall, and a renamed story comes off.
{ const SHARED_LIMIT = 4;
  const seen = new Map();
  const add = (title, id) => { const t = String(title).toLowerCase(); if (!seen.has(t)) seen.set(t, []); seen.get(t).push(id); };
  for (const [id, s] of Object.entries(STORIES)) add(s.title, id);
  for (const [id, s] of Object.entries(COURSE_STORIES)) add(s.title, `course:${id}`);
  for (const [id, s] of Object.entries(MASTERY_STORIES)) add(s.title, `mastery:${id}`);
  const shared = [...seen].filter(([, ids]) => ids.length > 1);
  ok(`no more than ${SHARED_LIMIT} story titles are shared by two stories, and none of pre-K 3's (EARMARKS A24)`, shared.length <= SHARED_LIMIT && !shared.some(([, ids]) => ids.some((id) => ['red-and-blue', 'course:very-first-steps-pk3', 'mastery:very-first-steps-pk3'].includes(id) || (L.MODULES.find((m) => m.id === id) || {}).id && L.COURSES.some((c) => c.grade === 'PK3' && c.modules.some((m) => m.id === id)))), shared.map(([t, ids]) => `${t}: ${ids.join(', ')}`).join('; ')); }

// A story picture shows the paragraph it sits beside (Mikey, 2026-09-24; held by a test since pass MV). tools/story-art-audit.mjs lists
// every picture whose words share no word that matters with its paragraph, and nothing read the list: pass MS's new S3986 was read by
// hand and kept, and pass MV's first build added S4001 and S4005, each showing its own paragraph's moment in words the audit could not
// match (tiptoeing beside tiptoed; asking beside tried again), and every check passed. A listed picture now fails unless it was read and
// kept with its reason (ART_KEPT) or waits by name for its course's re-read (ART_WAITING, kindergarten's eight, EARMARKS' story re-read);
// both lists only fall. Near miss: S4001's first words planted back.
{ const { storyArtRows } = await import('../tools/story-art-audit.mjs');
  const ART_KEPT = { S3986: 'the blanket folded in the big box with Zane and his mom smiling, set after his proud line, the moment it shows (read in pass MS)' };
  const ART_WAITING = ['S3723', 'S3751', 'S3773', 'S3778', 'S3781', 'S3782', 'S3788', 'S3790'];
  const listed = (rows) => rows.map((r) => r[3]).filter((x) => !ART_KEPT[x] && !ART_WAITING.includes(x));
  const { rows } = storyArtRows();
  const stale = [...Object.keys(ART_KEPT), ...ART_WAITING].filter((x) => !rows.some((r) => r[3] === x));
  const first = "The girl tiptoeing toward the couch with one finger to her lips, the baby asleep in his mama's arms";
  const st = STORIES['voice-to-fit']; const planted = st ? { ...STORIES, 'voice-to-fit': { ...st, more: st.more.map((m) => (m.serial === 'S4001' ? { ...m, alt: first } : m)) } } : STORIES;
  const caught = listed(storyArtRows(planted).rows).includes('S4001');
  ok(`every story picture shares a word that matters with the paragraph it sits beside, or is read and kept (${Object.keys(ART_KEPT).length}) or waits for its course's re-read (${ART_WAITING.length}); both lists only fall (pass MV; the near miss caught)`, listed(rows).length === 0 && stale.length === 0 && caught, `unread ${listed(rows).join(', ')}; stale ${stale.join(', ')}; near miss ${caught}`);
}

// A pre-reader's moral echoes the spoken lines (pass MM; the story brief, item 1: "A pre-reader hears the script, never the lesson's
// paragraphs, so a pre-reader's moral echoes the spoken lines"). Every read-aloud module story's moral says at least one sentence of
// its lesson's script word for word, or four in five of its content words (the small words left out, a plural read as its
// singular) are words the script says. Seven morals of the reviewed pre-K courses paraphrase, and each was read and kept, with its
// reason (MORAL_KEPT); the morals of courses not yet reviewed at the refined standard wait by name (MORAL_WAITING), to be read
// with their course. Both lists only fall: a moral that comes to echo its script leaves its list, and no other may miss.
{ const { sentencesOf } = await import('../tools/story-flow.mjs');
  const STOP = new Set('a an the and or but so to of in on at for with is are was were be it its this that these those you your we our i he she they them his her my me us do does did not no yes can will just one two three four five six seven eight nine ten each every then than as if when what which who how there here up out by from all some more'.split(' '));
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const content = (s) => norm(s).split(' ').filter((w) => w && !STOP.has(w)).map((w) => w.replace(/'s$/, '').replace(/(?<=..)s$/, ''));
  const MORAL_KEPT = {
    'first-marks': 'the lesson\'s own "Start at the dot", with "follow the line", what the tracing pad asks of the hand',
    'big-and-little': 'the lesson\'s first two lines nearly word for word, then the story\'s own ending, how Lena knew her shoes',
    'one-more-one-fewer': 'the lesson\'s "Adding one makes more" and "Taking one away makes fewer", said as "one more" and "taken away"',
    'match-the-water-animals': 'the lesson\'s two whales and the whale and the fish, after "Look closely", the matching lessons\' own words',
    'match-the-shapes': 'the lesson\'s corners and sides, then the story\'s shape sorter, "Same shape, same hole"',
    'first-strokes': 'the lesson\'s "smooth" wave and "sharp points" zigzag, after "follow the line", what the tracing pad asks of the hand',
    'yellow-and-green': 'the lesson\'s banana and grass and "easy to see ... because the colors are different", said as "like" and "tell apart"',
  };
  // tell-and-show (kindergarten technology) joined in round two, when a sentence of two words stopped counting as an echo.
  const MORAL_WAITING = ['then-and-now', 'producers-and-consumers', 'maps-of-our-town', 'saving-for-a-goal', 'first-then-do', 'hard-or-soft', 'magnets', 'habitats'];
  const REVIEWED = new Set([...PREK_COURSES, 'counting-k', 'shapes-k']);
  const missed = []; let read = 0;
  for (const c of L.COURSES) { if (!c.readAloud) continue;
    for (const m0 of c.modules) { const m = L.MODULES.find((x) => x.id === m0.id); const s = STORIES[m.id]; if (!s) continue; read += 1;
      // The lesson's own words, not its say-along game's (round one's code check, pass MV: Yellow and green's moral reached four in five
      // only through the game's "like a tiny mouse" and "like play dough").
      const script = L.readAloudScript(m).map((x) => L.sayAlongParts(x.say || '').filter((p) => p.role === 'say').map((p) => p.sentence).join(' ')).join(' '); const heard = norm(script); const said = new Set(content(script));
      const moral = s.words[s.words.length - 1]; const cw = content(moral);
      // A sentence counts as the script's word for word only with four words or more, matched at word boundaries (round two's code
      // check: a substring test let a one-word moral, or a fragment of a script sentence, pass).
      const echoes = (x) => { const n = norm(x); return n.split(' ').length >= 4 && ` ${heard} `.includes(` ${n} `); };
      if (!sentencesOf(moral).some(echoes) && cw.filter((w) => said.has(w)).length < 0.8 * cw.length) missed.push([c.id, m.id]); } }
  const unlisted = missed.filter(([, id]) => !MORAL_KEPT[id] && !MORAL_WAITING.includes(id)).map(([c, id]) => `${c}/${id}`);
  const keptInReviewed = missed.filter(([c, id]) => MORAL_KEPT[id] && REVIEWED.has(c)).length;
  const stale = [...Object.keys(MORAL_KEPT), ...MORAL_WAITING].filter((id) => !missed.some(([, x]) => x === id));
  const waitingInReviewed = missed.filter(([c, id]) => MORAL_WAITING.includes(id) && REVIEWED.has(c)).map(([, id]) => id);
  ok(`every read-aloud moral echoes its lesson's spoken lines, or is kept with its reason (${keptInReviewed} in the reviewed pre-K courses) or waits for its course's review (${MORAL_WAITING.length}); both lists only fall`, read >= 190 && unlisted.length === 0 && stale.length === 0 && waitingInReviewed.length === 0 && keptInReviewed === Object.keys(MORAL_KEPT).length,
    `${read} read; missing a reason: ${unlisted.join(', ')}; echoing now, so off the list: ${stale.join(', ')}; waiting in a reviewed course: ${waitingInReviewed.join(', ')}`); }
// No pre-K story or picture puts something a young child can choke on within reach (pass MM, the workflow review: an unsafe scene
// for a young child came back in ten of the twelve passes from MA to ML, and only the pre-K 3 experiments were tested). The
// experiments' choking list (the AAP's, and the CPSC small-parts cylinder), with acorns, seeds, hard candy, cherry tomatoes, hot dogs,
// gum, magnets and batteries added, is read in every pre-K module story and long story and in every picture row of a pre-K lesson,
// story or coloring page; a button-up shirt is clothing, not a button (a coat's buttons are read as buttons, and a story that names one
// lists its scene; pass OD's records read: the old words said a coat's buttons passed, and the read passes only a button-up shirt). A hit passes only when SAFETY_READ lists it with the
// reason it is safe in that scene, and an entry nothing hits any more leaves the list. Since pass NI's round two (the final read: a
// marker's cap, on healthychildren.org's choking list, was held by the story brief alone) a pen's or a marker's cap is read too ("a
// marker cap", "a plain marker with its cap on"), one item, 'pen or marker cap'.
// Since pass OD (engineer C, EARMARKS A223; round one's story read of pass OB found the list held none of the AAP's foods), every food the
// American Academy of Pediatrics lists as a choking hazard for young children is read too, from healthychildren.org's Choking Prevention
// page (read December 6, 2026; last updated 2/27/2026), which says "Keep high-risk foods from children until 4 years of age or older,
// depending on each child's development and maturity level." Its list, word for word: "Hot dogs", "Hard, gooey, or sticky candy",
// "Chewing gum", "Nuts and seeds (especially sunflower seeds)", "Whole grapes", "Raw vegetables, such as carrot sticks", "Raw fruit chunks,
// such as apple pieces", "Popcorn", "Thick chunks of peanut butter or other nut butters (be sure to spread thinly instead)",
// "Marshmallows", "Meat sticks or sausages", "Chunks of meat" and "Chunks of cheese or string cheese". The CPSC's small parts pages name no
// food. Each is read by its plain word, wider than the page's phrase, so a scene is read whatever form the food takes: any candy, a carrot
// and raw vegetables, an apple (never apple-green, a color) and fruit chunks, peanut and nut butter, marshmallows, meat, meatballs, meat
// sticks and sausages, and cheese and string cheese (hot dogs, gum, nuts, seeds, grapes and popcorn were read already). Near misses, each
// through the same reading: a sentence naming each new food caught, each read as its own item; an apple-green sweatshirt, birthday
// candles and a button-up shirt passed.
{ const { readFileSync } = await import('node:fs');
  const CHOKE = /\b(coins?|pennies|penny|buttons?(?![-\w])|corks?|pebbles?|marbles?|beads?|raisins?|grapes?|popcorn|(?:peanut|nut) butters?|peanuts?|nuts?|balloons?|small toys?|acorns?|seeds?|cand(?:y|ies)|cherry tomato(?:es)?|hot dogs?|chewing gum|gum|magnets?|batter(?:y|ies)|(?:pen|marker)s? (?:with (?:its|the|a) )?caps?|carrots?|raw vegetables?|apples?(?![-\w])|(?:raw )?fruit chunks?|marshmallows?|meat sticks?|meatballs?|meat|sausages?|string cheese|cheese)\b/gi;
  const item = (w) => { const x = w.toLowerCase(); return /\bcaps?$/.test(x) ? 'pen or marker cap' : x.startsWith('batter') ? 'battery' : x === 'pennies' ? 'penny' : /ies$/.test(x) ? x.replace(/ies$/, 'y') : x.replace(/s$/, ''); };
  const SAFETY_READ = {
    'patterns bead': 'big beads for stringing a necklace, said big in the words and asked big in the pictures, a pre-K classroom material; Mom is there at the end',
    'a-and-b acorn': 'pointed at on the ground under the oak, never picked up; its picture asks for the acorn on the ground, not in his hand, his grandma beside him',
    'match-the-things balloon': 'a whole balloon, blown up, on a string, that Mom ties to a chair',
    'match-the-things small toy': 'a toy robot standing in the grass beside a butterfly, painted, never handled',
    'first-steps-pk battery': 'a battery lantern hanging on a hook at the tent door, never a loose battery',
    'circle-and-square small toy': 'a small toy ramp on the floor, far too big to swallow',
    'draw-the-shapes button': 'a button on a table, painted from above as a round shape found at home, never handled',
    'first-marks balloon': 'a balloon drawn on paper, the page a child colors',
    // Pass OB (engineer A): the two lessons on taking care of our things teach putting a marker's cap back on when you are done, and
    // their coloring pages draw a marker whole with its cap on, never a loose cap.
    'clean-up-time pen or marker cap': 'a plain marker lying whole beside the paper with its cap on (coloring page D332), never a loose cap; the lesson teaches putting the cap back on when you are done, with a grown-up near; marker caps are on healthychildren.org\'s choking list (pass OB, engineer A)',
    'take-care-of-things pen or marker cap': 'a plain marker lying whole on the art table with its cap on (coloring page D335), never a loose cap; the lesson teaches putting the cap back on so it does not dry out; marker caps are on healthychildren.org\'s choking list (pass OB, engineer A)',
    'write-your-name pen or marker cap': 'a plain marker lying whole on the table with its cap on, beside the lunch bag a grown-up wrote on (S4141 and coloring page D302), never a loose cap; marker caps are on healthychildren.org\'s choking list (pass NI, the story check)',
    // Pass OD (engineer E4): Make our writing better's steps to plant a seed, a classroom activity with the teacher, the seed going into a pot
    // of soil and never into a mouth or a hand alone; its painting shows a seed only as a small picture drawn on the class's big paper, and
    // its coloring page draws none.
    'fix-our-writing seed': 'a seed drawn as a small picture on the class\'s big paper (P231), beside the pot of soil and the watering can of the class\'s steps to plant a seed, never a loose seed in a child\'s reach; seeds are on the choking list (pass OD, engineer E4)',
    // A pre-K lesson's own lines, read since round two's code check (pass MM).
    'lesson:four-feelings balloon': 'a whole balloon floating away into the sky, out of reach, the reason a child feels sad',
    'lesson:a-and-b acorn': 'a word that starts with A, said and shown as a word, never an acorn in a child\'s hand',
    'lesson:match-the-things balloon': 'a whole balloon on its string, drawn beside a ball to be told apart',
    'lesson:fix-our-writing seed': 'the class\'s steps to plant a seed with its teacher (lines 2, 3 and 5 and the paragraph, which say with our teacher), the seed put in a pot of soil and watered, never eaten or held alone, and the seed drawn alone only as the step\'s picture; seeds are on the choking list (pass OD, engineer E4)',
    // Pass OO (engineer EA4): a seed as the first step of a plant's life, drawn by the app beside the plant it grows into; no line, picture
    // row or coloring page puts one in a hand or a mouth, and neither turn asks for one.
    'lesson:babies-grow-up seed': 'a seed said to be in the soil, where water makes it grow (lines 5 and 13 and the paragraph), and drawn alone by the app beside its sunflower; nobody holds one, no painting or coloring page shows one, and the turn with a grown-up asks for something that grows, a plant, a pet or you; seeds are on the choking list (pass OO, engineer EA4)',
    // Pass OO (engineer EB1): What the Earth gives us grows carrots in soil, whole and underground, never pulled up, cut or eaten.
    'lesson:what-the-earth-gives-us carrot': 'carrots growing whole in a garden\'s soil, as what soil is good for (lines 5 and 17 and the paragraph), drawn by the app under the ground; nobody holds, cuts or eats one; raw carrots are on the choking list (pass OO, engineer EB1)',
    'what-the-earth-gives-us carrot': 'one whole carrot growing in a garden bed (coloring page D396), its leafy top above the soil, nobody near it and none pulled up; raw carrots are on the choking list (pass OO, engineer EB1)',
    'lesson:how-living-things-change seed': 'a seed as the first step of a sunflower\'s life, with a sprout coming up from it (line 6 and the paragraph), drawn alone by the app; nobody holds one, no painting or coloring page shows one, and the turn with a grown-up asks for a living thing, a plant, a pet or you; seeds are on the choking list (pass OO, engineer EA4)',
    'lesson:use-it-again apple': 'an apple core, what is left when an apple is eaten, named and drawn alone by the app as a thing that goes in the trash can and never in the recycling bin (line 14); nobody eats or holds one, and no painting or coloring page shows one (pass OO, engineer EB2)',
    'lesson:patterns bead': 'big beads on a string, said big since pass MM wherever the lesson shows beads or asks a child to string them (the paragraph, line 9 and its painting P117; line 7 names beads among the patterns around us and shows shapes), a pre-K classroom material',
    'lesson:draw-the-shapes button': 'a button named for its round shape, a thing to find and look at, never handled',
    // Pass OD (engineer C, EARMARKS A223): the AAP's foods, each scene read whole. No pre-K child eats one: an apple is held, counted,
    // sorted, colored or named for its first sound, a carrot is held out to a goat, the cheese is melted on a slice of pizza, and the only
    // apples eaten are a story's fox's and a story's frog's, and a pretend one. A pre-K 4 scene is one for children of four and five, the
    // AAP's own line being 4 years of age or older, depending on the child; each pre-K 3 scene keeps every listed food out of a child's mouth.
    'a-and-b apple': 'a whole apple from the fruit bowl, held up high by a three-year-old to say its name, never bitten, Grandma with him (the story, S1405) and drawn whole on the grass beside a ball and a teddy bear (D41); the AAP lists raw fruit chunks, such as apple pieces (pass OD)',
    // Pass RA's grown pre-K lessons: each food or small thing is named for its shape, its manners or its count.
    'lesson:please-and-thank-you apple': 'a whole apple asked for and given, for the words please and thank you; nobody eats it on the line',
    'lesson:match-the-things button': 'a button drawn beside a ball and a plate for its round shape, never handled',
    'lesson:match-the-shapes coin': 'a coin drawn beside a plate for its round shape, never handled',
    'lesson:match-the-shapes button': 'a button drawn beside a plate and a coin for its round shape, never handled',
    'lesson:more-and-fewer-5 apple': 'whole apples on plates, drawn to be counted; nobody eats one',
    'lesson:a-and-b apple': 'the word apple, said for its first letter, A; no apple is eaten (pass OD)',
    'a-e-and-i apple': 'a whole red apple a four-year-old carries in both hands into a pillow igloo for its first sound, never bitten, Grandpa beside her (the story, S4146, S4147, D303); three rows say no apple is in view (pass OD)',
    'lesson:zero-and-five apple': 'whole apples on a plate, drawn to be counted; nobody eats one (pass QX)',
    'lesson:same-number-to-ten apple': 'whole apples matched one to one with other things, drawn; nobody eats one (pass QX)',
    'lesson:a-e-and-i apple': 'the word apple, said for its first sound; no apple is eaten (pass OD)',
    'tell-it-again apple': 'a fox in the story Mom reads eats an apple, no child, and the coloring page shows only its core on the grass beside the fox (D317) (pass OD)',
    'lesson:tell-it-again apple': 'a fox in a told story eats an apple, the first thing it does; no child eats one (pass OD)',
    'listen-and-point-pk3 apple': 'apple trees in a walled apple garden and apples fallen in the grass, never picked up or eaten, Mike lifting only his ball with Georgette kneeling beside him (the mastery story, CS640, CS641) (pass OD)',
    'red-and-blue apple': 'a ripe red apple painted whole beside a red toy fire truck for its color (P88), no child (pass OD)',
    'lesson:red-and-blue apple': 'many apples are red, a color fact; no apple is eaten (pass OD)',
    'lesson:guess-then-try apple': 'a whole apple put in a tub of water to see if it floats, never bitten, cut or eaten, and the child\'s own turn uses a spoon, not an apple; the AAP lists raw fruit chunks (pass OO)',
    'guess-then-try apple': 'one whole apple on the table beside the tub on a coloring page (D390), no child (pass OO)',
    'like-and-can-do apple': 'a whole apple on a plate beside a banana and a block tower, no child (D325); the AAP lists raw fruit chunks, and how a grown-up serves an apple is theirs (pass OD)',
    'lesson:like-and-can-do apple': 'Wesley\'s favorite fruit, named and never shown eaten, beside Gemma\'s banana (pass OD)',
    'act-it-out apple': 'a frog sitting beside a whole apple on a coloring page (D315), no child (pass OD)',
    'lesson:act-it-out apple': 'a frog in a story eats an apple, and the child acts it out with a pretend apple, no real one, a grown-up there (line 10) (pass OD)',
    'lesson:play-with-a-plan apple': 'apples sold and bought in pretend store play, never eaten (pass OD)',
    'big-letters apple': 'one whole apple on the porch steps beside a plate of cookies, no child (D67) (pass OD)',
    'lesson:big-letters apple': 'the word apple, said for its first letter, A; no apple is eaten (pass OD)',
    'more-or-fewer apple': 'whole apples in two baskets on a kitchen table, five and two, to count, no child (D33) (pass OD)',
    'more-learning-words apple': 'a few whole apples beside a picnic basket, a child of pre-K 4 holding up a cup (D262), none bitten or cut into chunks; the AAP\'s line is 4 years of age or older, depending on the child (pass OD)',
    'not-the-same apple': 'whole apples in a row and in bowls on a kitchen counter, looked at and sorted by color and size with Dad, never eaten (the story, S149, S150, S1406, S1408, S3861, D42, P99) (pass OD)',
    'lesson:not-the-same apple': 'one red apple in a bowl of green apples, told apart by color, never eaten (pass OD)',
    // Pass OJ (engineer E1): Full and empty's basket of apples, drawn full to the top or empty, a container to look at; no child holds or eats one.
    'lesson:full-and-empty apple': 'whole apples in a basket, the basket full to the top or empty (lines 5 and 9, its questions and paragraph 3), a thing a basket holds, looked at and never eaten or handled by a child; the AAP lists raw fruit chunks, and the grown-up activity uses water, sand or big blocks (pass OJ)',
    'two-ideas-more carrot': 'a whole carrot a child holds out to a goat at a petting farm, the goat eating it and no child, the farmer beside her (the story, S3959 to S3962, D257) (pass OD)',
    'triangles-too cheese': 'cheese melted on a slice of pizza, a topping, not the chunks of cheese or string cheese the AAP lists (S1393, P15) (pass OD)',
    // Pass OF's fix round (round one's Fable read, its should consider 7), beside these reasons though no entry: yarn is no small part and
    // on no choking list, so CHOKE never reads it, but a long loop of it is a cord that can go round a neck (Head Start's Caring for Our
    // Children keeps such cords out of young children's reach, and the CPSC counts most of its cases of strings and straps among children
    // under three), so Make a shape and Build a shape give a short piece of yarn, with a grown-up near, in their lines and paragraphs and
    // in their paintings' and coloring pages' check notes (P240, P241, D359, D360); engineer E1's block in the rules test holds the lines.
  };
  const PREK = new Set(['PK3', 'PK4']); const courseOf = (id) => L.COURSES.find((c) => c.id === id || c.modules.some((m) => m.id === id));
  const hits = new Map(); let stories = 0; let rows = 0;
  const note = (subject, text, where) => { for (const m of text.matchAll(CHOKE)) { const k = `${subject} ${item(m[0])}`; if (!hits.has(k)) hits.set(k, where); } };
  for (const [id, s] of [...Object.entries(STORIES), ...Object.entries(COURSE_STORIES), ...Object.entries(MASTERY_STORIES)]) { const c = courseOf(id); if (!c || !PREK.has(c.grade)) continue; stories += 1; s.words.forEach((p, i) => note(id, p, `${id} paragraph ${i + 1}`)); }
  // Every pre-K lesson's own words too: paragraphs, key idea, example caption and spoken lines (round two's code check, pass MM).
  let lessons = 0;
  for (const c of L.COURSES.filter((x) => PREK.has(x.grade))) for (const m0 of c.modules) { const m = L.MODULES.find((x) => x.id === m0.id); const l = (m && m.lesson) || {}; lessons += 1;
    [...(l.paragraphs || []), l.keyIdea || '', (l.example && l.example.caption) || '', ...(l.script || []).map((x) => x.say || '')].forEach((t) => note(`lesson:${m.id}`, String(t), `${m.id}'s lesson`)); }
  for (const line of readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').split('\n')) {
    const m = /^\| ([A-Z]+\d+) \| ([\w-]+) \| ([^|]*) \| ([^|]*) \|/.exec(line); if (!m) continue; const subject = m[2].replace(/^lesson-/, ''); const c = courseOf(subject);
    if (!c || !PREK.has(c.grade)) continue; rows += 1; note(subject, `${m[3]} ${m[4]}`, `${m[1]}`); }
  const unread = [...hits.entries()].filter(([k]) => !SAFETY_READ[k]).map(([k, where]) => `${k} (${where})`);
  const stale = Object.keys(SAFETY_READ).filter((k) => !hits.has(k));
  // Pass OD's near misses (engineer C): a sentence for each food the AAP's page lists that the list did not read before, each read as its
  // own item (so a story with one would be unread until its scene is read), and three that must pass: a color, candles and a button-up shirt.
  // Since pass OD's round one (R1-C SC6) a plural in -ies, two candies, read as its item, candy (the item change from -ies to y had no
  // sentence of its own, so undone alone it survived).
  const readItems = (t) => [...String(t).matchAll(CHOKE)].map((m) => item(m[0]));
  const OD_FOODS = [['Pip ate a piece of gooey candy.', 'candy'], ['Mom cut carrot sticks for snack.', 'carrot'], ['Raw vegetables sat on a plate.', 'raw vegetable'], ['He ate apple pieces.', 'apple'],
    ['She ate raw fruit chunks.', 'raw fruit chunk'], ['a thick spoon of peanut butter', 'peanut butter'], ['a jar of nut butter', 'nut butter'], ['They toasted marshmallows.', 'marshmallow'], ['a meat stick in his bag', 'meat stick'],
    ['two meatballs on a plate', 'meatball'], ['chunks of meat', 'meat'], ['a sausage on a bun', 'sausage'], ['chunks of cheese', 'cheese'], ['a stick of string cheese', 'string cheese'], ['two candies in a bowl', 'candy']];
  const foodsCaught = OD_FOODS.filter(([t, want]) => readItems(t).join() === want).length;
  const passedMisses = ['an apple-green sweatshirt', 'five birthday candles', 'a blue button-up shirt'].every((t) => readItems(t).length === 0);
  ok(`no pre-K story, lesson or picture puts a choking hazard within reach unless its scene was read and its reason listed (${stories} stories, ${lessons} lessons, ${rows} picture rows, ${hits.size} hits read; since pass OD the AAP's foods too, ${Object.keys(SAFETY_READ).length} reasons); near misses, ${foodsCaught} of ${OD_FOODS.length} sentences naming one of the foods pass OD added each read as its own item, and an apple-green sweatshirt, birthday candles and a button-up shirt passed`, stories >= 50 && lessons >= 45 && rows >= 300 && unread.length === 0 && stale.length === 0 && foodsCaught === OD_FOODS.length && passedMisses,
    `unread: ${unread.join(', ')}; listed but no longer there: ${stale.join(', ')}; foods read as their items ${foodsCaught} of ${OD_FOODS.length}; near misses passed ${passedMisses}`); }

// A young child near a height, water or a road has a grown-up nearby, in pictures as in stories (FABLE-REVIEW; the picture brief's
// rule 7). Pass MN, round one: S3908 and S3910 put a four-year-old at and on a tall slide with no grown-up, and D244 two children at
// a slide's foot, the unsafe-scene class's twelfth pass in fourteen (docs/MISTAKE-CLASSES.md, rank 1; round two's story check found D60's
// child swinging high with no grown-up, whose reason covered only the slide behind, so D60 has a teacher on the bench since). Every early-years picture
// row, a story's, a lesson painting's, a long story's or a coloring page's, that names a child and a height, water or a road, and
// no grown-up in its prompt (what is painted: a check note's grown-up paints nobody), passes only when HEIGHT_READ gives the reason
// it is safe in that scene; kindergarten's to grade 2's wait by name for
// their courses' reviews, and both lists only fall. Since pass MS (round three's alignment read) the row's background is read too,
// the Style part's "minimalist ... background", which the check had cut off ("a boy trying to lift the rock" on a creek background,
// S1520, and 20 more rows of kindergarten to grade 2, all 21 now waiting by name), and a police officer is a grown-up (P124 waves to children
// on a neighborhood sidewalk).
{ const { readFileSync } = await import('node:fs');
  // Since pass MV a swing too (round one's story and picture check: P120's child swinging with nobody near, D60's class).
  const RISK = /\b(slides?|swings?|swinging|ladders?|climb\w*|jungle gym|monkey bars|tree ?house|branch|pool|lake|river|pond|ocean|beach|creek|stream|waves?|road|street|crosswalk|parking lot|curb|cliff|rooftop|stairs)\b/i;
  const CHILD = /\b(child|children|boy|girl|kids?|baby|toddler)\b/i;
  const ADULT = /\b(grown-ups?|woman|man|teacher|mom|mother|dad|father|grandpa|grandma|grandmother|grandfather|parent|lifeguard|adult|aunt|uncle|coach|librarian|crossing guard|police officer)\b/i;
  const HEIGHT_READ = {
    D647: 'four small pictures of what the lesson\'s words mean, the duck alone on the pond, the truck parked on its own and the child by a tree, away from both (pass QX)',
    P663: 'a child ducking under a low branch on flat ground, both feet down; the duck walks behind on the grass, with no water near (pass QX)',
    P683: 'two children on a flat grassy field, a wheelchair rolling slowly, no road and no water (pass QX)',
    S161: 'a road printed on a play mat, a toy on the playroom floor',
    S3859: 'a beach ball, a toy, on the playroom floor',
    S1462: 'climbing onto a swing seat a friend holds still, at no height',
    CS652: 'a river seen far below through a train window, the girl inside the train',
    P145: 'sitting on a bench well away from the swing, at no height (pass MV)',
    D459: 'the boy on the grass between two trees, the branch a bird\'s, above him (pass QR)',
    P359: 'on a rug indoors, the stream a painting in his book (pass QR)',
    P364: 'on a rug indoors, the branch in the trunk of the elephant in his book (pass QR)',
  };
  const WAITING_K2 = ['S401', 'S407', 'S434', 'S1718', 'S2891', 'S3765', 'D78', 'D99', 'D176', 'D212', 'D235', 'P69',
    // Since round three's alignment read, the rows whose background holds the street, the creek or the beach. Since pass NZ without
    // S1256, the girl at the parade, whose mom stands behind her on the sidewalk in its prompt (EARMARKS A189), and since round one's
    // picture read without S239, whose dad watches from the foot of the ladder, and S1699, singing to her doll at home, 55 in all.
    // Since pass QW without S1686, the yellow sign of The sign that stopped everyone, which shows a deer and no child (writer WQ2's
    // mend: the lesson's yellow sign says watch for deer, and its school sign is another sign).
    // Since pass QW without ten more of grade 1's (S338, S374, S375, S380, S1644, S1680, S1681, S1687 and D114; D129 below too), each given a grown-up close by in its prompt.
    'S408', 'S1719', 'CS392', 'CS395', 'CS563',
    // Since pass PP without the eighteen rows that story fixer KFS gave a grown-up or took away from the water (S222, S263, S275, S314,
    // S1520, S1522, S1576, S1593, S2784, S3245, S3659, S3699, S3701, S3702, S3774, CS391, CS394 and CS396; the story read KRS, its G7).
    // Since pass QQ without S1534, whose mom kneels beside him (writer WQ's Two buckets, told anew).
    // Since pass MV, the rows with a swing (round one's story and picture check).
    'S3071', 'S3694', 'D182', 'D205', 'D224'];
  const courseOf = (id) => L.COURSES.find((c) => c.id === id || c.modules.some((m) => m.id === id));
  const hits = []; let rows = 0;
  for (const line of readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').split('\n')) {
    const m = /^\| ([A-Z]+\d+) \| ([\w:-]+) \| ([^|]*) \| ([^|]*) \|/.exec(line); if (!m) continue; const c = courseOf(m[2].replace(/^lesson-/, ''));
    // The drawing pages D1 to D27 name no course and are colored by the youngest too, so they are read with the early years (round three's story check).
    const drawingPage = /^D(?:[1-9]|1\d|2[0-7])$/.test(m[1]);
    if (!drawingPage && (!c || !['PK3', 'PK4', 'K', '1', '2'].includes(c.grade))) continue; rows += 1; const [prompt, style = ''] = m[4].split('Style:');
    const background = (/minimalist ([^,.]+?) background/.exec(style) || [])[1] || ''; const text = `${m[3]} ${prompt}`;
    if (RISK.test(`${text} ${background}`) && CHILD.test(text) && !ADULT.test(prompt)) hits.push(m[1]); }
  const unread = hits.filter((s) => !HEIGHT_READ[s] && !WAITING_K2.includes(s)); const stale = [...Object.keys(HEIGHT_READ), ...WAITING_K2].filter((s) => !hits.includes(s));
  // Its near misses: S3910 as round one found it, and as it is now, with his mom on the bench.
  const nearMiss = (t) => RISK.test(t) && CHILD.test(t) && !ADULT.test(t);
  const proven = nearMiss('A small girl cheering on the grass, well to one side of the slide, while a small boy zooms down a tall playground slide, cheerful and neat.') && !nearMiss('A small girl cheering on the grass while a small boy zooms down a tall playground slide, a woman watching from a park bench nearby.')
    && hits.includes('S408') && !hits.includes('P124');   // the beach only in its background (S1520, the creek, until pass PP gave it a grandpa, S1534, the beach, until pass QQ gave it a mom, and S1680, the town street, until pass QW did), and the police officer a grown-up
  ok(`a young child near a height, water or a road has a grown-up nearby in every early-years picture row, or its reason is read (${rows} rows read; ${Object.keys(HEIGHT_READ).length} reasons; ${WAITING_K2.length} of kindergarten to grade 2 waiting)`, rows >= 1400 && proven && unread.length === 0 && stale.length === 0, `unread: ${unread.join(', ')}; listed but no longer hit: ${stale.join(', ')}`); }

// A baby or a toddler has a grown-up near in every early-years picture (pass MS, round three's alignment read, the lesson brief's
// item 14 made a test: the pass found it twice, round one in S3987 and D264 and round two in S3988 to S3990, after round one's own fix
// dropped D264's grown-up). Every early-years picture row, read as the height check reads them, that names a baby, a toddler or an
// infant (a baby doll, a baby animal or baby teeth are not one) and no grown-up in its prompt passes only with its reason in BABY_READ;
// kindergarten's to grade 2's wait by name for their courses' reviews, and both lists only fall. S3865, the baby with only her
// brother in pre-K 4's The tiny sock, has their mom on the bed since. Near misses: S3865 as it was, caught; a baby duck, passed.
{ const { readFileSync } = await import('node:fs');
  const YOUNG = /\b(toddlers?|bab(y|ies)|infants?|newborns?)\b/i;
  const NOT_ONE = /\bbaby (doll|bottle|chick|duck|goat|animal|bird|turtle|elephant|bear|deer|seal|owl|fox|teeth|tooth|carrots?|spinach|shower)s?\b/gi;
  const ADULT = /\b(grown-ups?|woman|man|teacher|mom|mother|dad|father|grandpa|grandma|grandmother|grandfather|parent|lifeguard|adult|aunt|uncle|coach|librarian|crossing guard|police officer)\b/i;
  const BABY_READ = {};
  // Since pass NZ only S3158 waits: S1256 painted a baby asleep in a stroller that its story never had, and shows none (EARMARKS A189).
  const WAITING_K2 = ['S3158'];
  const courseOf = (id) => L.COURSES.find((c) => c.id === id || c.modules.some((m) => m.id === id));
  const flagged = (scene, prompt) => YOUNG.test(`${scene} ${prompt}`.replace(NOT_ONE, '')) && !ADULT.test(prompt);
  const hits = []; let rows = 0;
  for (const line of readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').split('\n')) {
    const m = /^\| ([A-Z]+\d+) \| ([\w:-]+) \| ([^|]*) \| ([^|]*) \|/.exec(line); if (!m) continue; const c = courseOf(m[2].replace(/^lesson-/, ''));
    const drawingPage = /^D(?:[1-9]|1\d|2[0-7])$/.test(m[1]);
    if (!drawingPage && (!c || !['PK3', 'PK4', 'K', '1', '2'].includes(c.grade))) continue; rows += 1;
    if (flagged(m[3], m[4].split('Style:')[0])) hits.push(m[1]); }
  const unread = hits.filter((s) => !BABY_READ[s] && !WAITING_K2.includes(s)); const stale = [...Object.keys(BABY_READ), ...WAITING_K2].filter((s) => !hits.includes(s));
  const old3865 = 'A baby girl with a tuft of brown hair in a pink onesie waving a tiny blue sock with white stripes, her big brother, a small boy with straight brown hair in orange pajamas, smiling beside her in two matching blue socks with white stripes, cheerful and neat.';
  const proven = flagged('A baby waving a tiny blue striped sock, her brother smiling in two matching socks', old3865) && !flagged('A baby duck paddling after its mother', 'A fluffy yellow baby duck paddling on a pond, cheerful and neat.');
  ok(`a baby or a toddler has a grown-up near in every early-years picture row, or its reason is read (${rows} rows read; ${Object.keys(BABY_READ).length} pre-K reasons; ${WAITING_K2.length} of kindergarten to grade 2 waiting; both near misses read)`, rows >= 1400 && proven && unread.length === 0 && stale.length === 0, `unread: ${unread.join(', ')}; listed but no longer hit: ${stale.join(', ')}`); }
// "Almost" before a past-tense verb in an early-years story is heard as the act done (docs/MISTAKE-CLASSES.md, C14: pass MD's
// "almost grabbed the ball and ran off" was heard as running off, and pass MN's "Gabe almost giggled too" as giggling at an
// embarrassed friend, the act the lesson calls unkind; the story check, round one). A wish says it ("Gabe wanted to giggle too").
// Since round two's story check nearly is read with almost, and the past verbs that do not end in -ed a story tells (hid, sat, saw;
// since round three did, found, won, held, knew and felt), while a word that only ends in -ed (red, bed, seed) is not a verb.
// Kindergarten's Safe and kind online waits for its review ("Omar almost said it"), and the list only falls.
{ const ALMOST = /\b(?:almost|nearly) (?!(?:red|bed|shed|sled|seed|need|weed|speed|feed)\b)(?:[a-z]+ed|said|ran|took|fell|hit|went|threw|ate|broke|bit|got|gave|made|let|caught|slid|forgot|left|lost|tore|told|hid|sat|saw|had|came|stood|swung|did|found|won|held|knew|felt)\b/i;
  const ALMOST_WAITING = [];
  const EARLY = new Set(['PK3', 'PK4', 'K', '1', '2']); const courseOf = (id) => L.COURSES.find((c) => c.id === id || c.modules.some((m) => m.id === id));
  const hits = []; let read = 0;
  for (const [label, table] of [['', STORIES], ['course:', COURSE_STORIES], ['mastery:', MASTERY_STORIES]]) for (const [id, s] of Object.entries(table)) {
    const c = courseOf(id); if (!c || !EARLY.has(c.grade)) continue; read += 1; if (s.words.some((p) => ALMOST.test(p))) hits.push(label + id); }
  const unlisted = hits.filter((h) => !ALMOST_WAITING.includes(h)); const stale = ALMOST_WAITING.filter((h) => !hits.includes(h));
  const proven = ALMOST.test('Leo almost grabbed the ball and ran off.') && ALMOST.test('Gabe almost giggled too.') && ALMOST.test('Gabe nearly giggled too.') && ALMOST.test('Omar almost hid it.') && ALMOST.test('Kim almost found it.') && ['almost alike', 'nearly done', 'nearly time to go', 'almost red', 'almost bedtime', 'almost done', 'almost a triangle', 'almost all of them', 'almost the same', 'almost four', 'almost agreeing'].every((t) => !ALMOST.test(t));
  ok(`no early-years story says almost before a past-tense verb, which a young child hears as done (${read} stories read; ${ALMOST_WAITING.length} waiting for its course's review)`, read >= 220 && proven && unlisted.length === 0 && stale.length === 0, `says it: ${unlisted.join(', ')}; listed but clean: ${stale.join(', ')}`); }

// One to three sound effects a story (ELEVEN-V4-AUDIO-TAGS and RULES-AUDIT section 4; pass MM, round two's story check found four
// in Growl, then quack and five in The Rhyme Train). A sound effect is counted as a tag that names a thing making its sound, an
// article, the thing and an -ing word ([a bear growling], [a train whistle tooting, then a bell ringing twice]); one named with no
// article, as [wind whooshing], is the story brief's to count.
{ const FX = /^(?:a|an|the|two|three|some)\s[^,\]]*\b\w+ing\b/i; const over = []; let read = 0;
  for (const [kind, table] of [['', STORIES], ['course:', COURSE_STORIES], ['mastery:', MASTERY_STORIES]]) for (const [id, s] of Object.entries(table)) { if (!Array.isArray(s.audio)) continue; read += 1;
    let n = 0; for (const a of s.audio) for (const t of String(a).matchAll(/\[([^\]]+)\]/g)) if (FX.test(t[1]) && !/^a (?:little|bit)\b/i.test(t[1])) n += 1;
    if (n > 3) over.push(`${kind}${id} (${n})`); }
  ok(`no story has more than three sound effects (${read} stories with audio read)`, read >= 190 && over.length === 0, over.join(', ')); }

// A find named before it is found (MISTAKE-CLASSES C1, owed a machine check since it came back in two passes; pass NF, round one's story
// flow read, its sixteenth: Where is Bear?'s narrator said "there sat his red wagon" one sentence before Emmett's "Wagon starts with wuh!").
// In plain terms: in every early-years story, a sentence where the child names what they found by its sound ("Salt starts with sss!",
// "Box ends with cuh-sss!") marks a find, and the found word is said nowhere before it in the story's words, a plural too, except by the
// child calling it out alone ("Moon!", "The fan!"), and is named in no picture shown before that paragraph (the main picture, the pictures
// after earlier paragraphs, their alt text and their ledger prompts, read before a row's check note, whose "no wagon in view" names what
// must not show) nor in the title. Its plants: the wagon's old narration put back, S4127's prompt given a little red wagon and the title
// Where is the wagon?, each caught; its near miss: "Wagon! he said." put before the find, passed.
{ const { readFileSync } = await import('node:fs'); const ledgerRows = new Map(); for (const line of readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').split('\n')) { const c = line.split('|').map((x) => x.trim()); if (/^S\d+$/.test(c[1] || '')) ledgerRows.set(c[1], (c[3] || '').split('(check:')[0] + ' ' + (c[4] || '')); }
  const gradeOfStory = (id) => { const c = L.COURSES.find((x) => x.modules.some((m) => m.id === id)); return c ? c.grade : null; };
  const FIND = /(?:^|[.!?]\s+)([A-Z][a-z]+)\s+(?:starts|ends)\s+with\s+[a-z-]+!/g;
  // Since pass NI (the story check): a find said after its sound, "Vvv, van!", "Yuh, yuh, yarn!" or after a word and its sound, "House, huh,
  // hat!", is a find too: the word right after a written sound and before the exclamation mark. The check read 8 finds by the first form
  // alone and missed 19 in nine stories (15 said after their sound and 4 after a word's last part; the story check's own count was 16 in
  // seven), all clean by hand; a toy van put in S4135's prompt, planted, is caught. Since round two's code read 29, the two "Sock, sss!" and
  // "Ball, buh!" said before their sound with them.
  const SOUNDED = (w) => !!w && (/^(?:[bcdfghjklmnpqrstvwxyz]{1,2}uh|([a-z])\1{2,}|shh|ks)$/i.test(w) || !!L.soundOfNotation(w.toLowerCase()));
  // Since the second story read (pass NI): a word's last part said after its first sound is a sound too, an ending the app plays (ig, og,
  // at) or a long vowel said as a word (oh, eye, ooh), so "Duh, og, dog!" and "Puh, eye, pie!" are finds, where the reading had missed four.
  const PART = (w) => ['ig', 'og', 'at'].includes(String(w).toLowerCase()) || Object.hasOwn(L.VOWEL_WORDS, String(w).toLowerCase());
  const findsIn = (p) => { const out = [...p.matchAll(FIND)].map((m) => ({ w: m[1].toLowerCase(), at: m.index + (m[0].length - m[0].trimStart().length) }));
    for (const m of p.matchAll(/((?:[A-Za-z]+,\s+)+)([A-Za-z]+)!/g)) { const toks = m[1].split(/,\s+/).filter(Boolean); const last = toks[toks.length - 1];
      if ((SOUNDED(last) || (PART(last) && toks.slice(0, -1).some(SOUNDED))) && !SOUNDED(m[2])) out.push({ w: m[2].toLowerCase(), at: m.index });
      // Since round two's code read: a find said before its one sound ("Sock, sss!", "Ball, buh!") is a find of its word too, where the
      // two open their sentence (in "she said, Sss!" the said is no find); after said, as in Very first sound's "said, Fish, fff!", it is
      // not read, since the narrator has named the toy the child sorts (the third read's code read).
      else if (SOUNDED(m[2]) && toks.length === 1 && !SOUNDED(toks[0]) && !PART(toks[0]) && /(?:^|[.!?]["\u201D]?\s+)$/.test(p.slice(0, m.index))) out.push({ w: toks[0].toLowerCase(), at: m.index }); }
    return out; };
  const offOf = (id, st, rows) => { const out = []; const ws = [].concat(st.words || []);
    ws.forEach((p, fi) => { for (const { w, at } of findsIn(p)) { const re = new RegExp('\\b' + w + '(?:s|es)?\\b', 'i');
      // The child calling it out first is the find itself: alone ("Moon!"), or ending the sentence right before the find, in the find's own
      // paragraph ("He handed it to Mom and said, Spoon!", since pass NI's wider reading, which reads "Sss-puh, spoon!" after it as the find).
      // Since the second story read (pass NI) only there: a "said, Spoon!" a paragraph earlier, or earlier in the find's own paragraph, is
      // anyone's, a grown-up's too, so it names the find before it is found.
      const alone = (s) => new RegExp('^(?:the |a |an )?' + w + '!$', 'i').test(s.trim());
      // Since pass NI's round two (the whole read of INDEPENDENT-CHECKS): a call alone is the child's only where the words after it give
      // it to no grown-up ("Moon! she said." and "Net! said Ollie." pass; "Spoon! said Mom." a paragraph early named the find and passed).
      // Since the third read's code read: a grown-up named after a child's name (Rahul's mom, as the early stories say Ava's mom and Mia's
      // mom), an aunt or an uncle unnamed (his aunt), a nurse, a doctor, a coach, an abuela or an abuelo, and told, answered, replied and cheered.
      const GROWN = '(?:(?:his|her|their|the|[A-Z][a-z]+\'s) )?(?:mom|dad|mama|papa|mommy|daddy|grandma|grandpa|gran|granny|nana|aunt(?: \\w+)?|uncle(?: \\w+)?|mr\\. \\w+|ms\\. \\w+|mrs\\. \\w+|miss \\w+|teacher|nurse|doctor|coach|abuela|abuelo)';
      const SAYS = '(?:said|asked|called|shouted|cried|whispered|added|laughed|sang|told|answered|replied|cheered)';
      const byGrownUp = (next) => new RegExp('^' + SAYS + '\\s+' + GROWN + '\\b|^' + GROWN + '\\s+' + SAYS + '\\b', 'i').test(String(next || '').trim());
      const childCall = (list, i, after) => alone(list[i]) && !byGrownUp(i + 1 < list.length ? list[i + 1] : after);
      const own = p.slice(0, at).split(L.SENTENCE_BREAK).map((s) => s.trim()).filter(Boolean); const rightBefore = [...own].reverse().find((s) => /[.!?]$/.test(s));
      // Since round two's code read: a "said, Spoon!" right before the find is the child's only where no grown-up says it ("Mom pointed and
      // said, Spoon!" passed, the label calling it Rahul's).
      // Since the third read's code read a grown-up who says it after then, and, so or but is read too ("Then Mom said, Spoon!").
      const calledRightBefore = (s) => s.trim() === rightBefore && new RegExp('\\bsaid,\\s+(?:the |a |an )?' + w + '!$', 'i').test(s.trim()) && !new RegExp('(?:^|\\b(?:then|and|so|but) )' + GROWN + '\\b[^,.!?]*\\bsaid,', 'i').test(s.trim());
      const before = ws.slice(0, fi).join(' ').split(L.SENTENCE_BREAK);
      const earlier = [...before.filter((s, i) => re.test(s) && !childCall(before, i, p)), ...own.filter((s, i) => re.test(s) && !childCall(own, i, p.slice(at)) && !calledRightBefore(s))];
      if (earlier.length) out.push(id + ': ' + w + ' said before it is found ("' + earlier[0].trim().slice(0, 60) + '")');
      const shown = [[st.art, st.alt], ...(st.more || []).filter((x) => x.after < fi).map((x) => [x.serial, x.alt])];
      for (const [serial, alt] of shown) if (re.test(alt || '') || re.test(rows.get(serial) || '')) out.push(id + ': ' + w + ' shown in ' + serial + ' before it is found');
      if (re.test(st.title || '')) out.push(id + ': ' + w + ' in the title'); } });
    return out; };
  const stories = Object.entries(STORIES).filter(([id]) => early.has(gradeOfStory(id)));
  const finds = stories.reduce((n, [, st]) => n + [].concat(st.words || []).reduce((k, p) => k + findsIn(p).length, 0), 0);
  const now = stories.flatMap(([id, st]) => offOf(id, st, ledgerRows));
  const bear = STORIES['hear-it-in-a-word']; const W4 = bear.words[4];
  const plantWords = { ...bear, words: bear.words.map((p, i) => (i === 4 ? p.replace('there sat something red on wheels', 'there sat his red wagon') : p)) };
  const plantRow = new Map(ledgerRows); plantRow.set('S4127', ledgerRows.get('S4127') + ' a little red wagon');
  const plantTitle = { ...bear, title: 'Where is the wagon?' };
  const nearMiss = { ...bear, words: bear.words.map((p, i) => (i === 4 ? p.replace('Wagon starts with wuh!', 'Wagon! he said. Wagon starts with wuh!') : p)) };
  const plantSpy = new Map(ledgerRows); plantSpy.set('S4135', ledgerRows.get('S4135') + ' a toy van on the rug');
  // The second story read's near miss (pass NI): Mom's "said, Spoon!" in the paragraph before Rahul's find, and in his own paragraph two
  // sentences before it, each caught; his own, right before "Sss-puh, spoon!", passed.
  const picnic = STORIES['star-and-spoon'];
  const momFirst = { ...picnic, words: picnic.words.map((p, i) => (i === 4 ? p.replace('Mom nodded.', 'Mom nodded. She pointed and said, Spoon!') : p)) };
  const momInOwn = { ...picnic, words: picnic.words.map((p, i) => (i === 5 ? p.replace('Rahul said it slowly.', 'Mom said, Spoon! Rahul said it slowly.') : p)) };
  // Round two's near miss (pass NI): Mom's call alone, "Spoon! said Mom.", in the paragraph before his find, caught; Rahul's own there, passed.
  const momAlone = { ...picnic, words: picnic.words.map((p, i) => (i === 4 ? p.replace('Mom nodded.', 'Mom nodded. Spoon! said Mom.') : p)) };
  const rahulAlone = { ...picnic, words: picnic.words.map((p, i) => (i === 4 ? p.replace('Mom nodded.', 'Mom nodded. Spoon! said Rahul.') : p)) };
  const momRightBefore = { ...picnic, words: picnic.words.map((p, i) => (i === 5 ? p.replace('He handed it to Mom and said, Spoon!', 'He handed it to Mom. Mom pointed and said, Spoon!') : p)) };
  // The third read's near misses: "Then Mom said, Spoon!" right before his find, and "Spoon! said Rahul's mom." a paragraph early, each caught.
  const thenMom = { ...picnic, words: picnic.words.map((p, i) => (i === 5 ? p.replace('He handed it to Mom and said, Spoon!', 'He handed it to Mom. Then Mom said, Spoon!') : p)) };
  const rahulsMom = { ...picnic, words: picnic.words.map((p, i) => (i === 4 ? p.replace('Mom nodded.', "Mom nodded. Spoon! said Rahul's mom.") : p)) };
  // And a find read only by its parts (Two parts at the pond's "Duh, og, dog!"): the narrator's dog where the story says puppy, caught.
  const pond = STORIES['dog-and-frog']; const pondDog = { ...pond, words: pond.words.map((p, i) => (i === 0 ? p.replace('their puppy splashed', 'their dog splashed') : p)) };
  const plants = [W4.includes('there sat something red on wheels') && offOf('bear', plantWords, ledgerRows).length > 0, offOf('bear', bear, plantRow).length > 0, offOf('bear', plantTitle, ledgerRows).length > 0, W4.includes('Wagon starts with wuh!') && offOf('bear', nearMiss, ledgerRows).length === 0,
    offOf('spy', STORIES['q-v-and-y'], ledgerRows).length === 0 && offOf('spy', STORIES['q-v-and-y'], plantSpy).some((x) => /van shown in S4135/.test(x)),
    picnic.words[5].includes('He handed it to Mom and said, Spoon! Sss-puh, spoon!') && offOf('picnic', picnic, ledgerRows).length === 0 && offOf('picnic', momFirst, ledgerRows).some((x) => /spoon said before/.test(x)) && offOf('picnic', momInOwn, ledgerRows).some((x) => /spoon said before/.test(x)),
    picnic.words[4].includes('Mom nodded.') && offOf('picnic', momAlone, ledgerRows).some((x) => /spoon said before/.test(x)) && offOf('picnic', rahulAlone, ledgerRows).length === 0 && offOf('picnic', momRightBefore, ledgerRows).some((x) => /spoon said before/.test(x))
      && offOf('picnic', thenMom, ledgerRows).some((x) => /spoon said before/.test(x)) && offOf('picnic', rahulsMom, ledgerRows).some((x) => /spoon said before/.test(x)),
    pond.words[0].includes('their puppy splashed') && offOf('pond', pond, ledgerRows).length === 0 && offOf('pond', pondDog, ledgerRows).some((x) => /dog said before/.test(x))];
  ok(`no early-years story names a find before the child finds it, in its words, its earlier pictures or its title (MISTAKE-CLASSES C1, pass NF; ${stories.length} stories, ${finds} finds read, since pass NI those said after their sound too, and since round two those said before their one sound; the wagon's old narration, a wagon in S4127, a title naming it, a toy van in S4135's prompt, Mom's "said, Spoon!" before Rahul's find, in his paragraph and the one before, Mom's "Spoon! said Mom." alone the paragraph before and her "said, Spoon!" right before it, and the pond's dog named before "Duh, og, dog!", planted, caught, and the child's own "Wagon!" first, Rahul's "said, Spoon!" right before his find and his "Spoon! said Rahul." the paragraph before passed)`,
    stories.length >= 275 && finds >= 29 && now.length === 0 && plants.every(Boolean), `${now.slice(0, 6).join(' | ')}; plants ${plants}; finds ${finds}`); }
// Each story and each coloring page is written once (pass NP, round one's code read): a second STORIES['id'] = { ... }, or a key written
// twice in the STORIES or COLOR_PAGES literal, replaces the first without a word (the pre-K 4 Which way we read was first given
// kindergarten's id, and its story would have replaced kindergarten's). A source with one story and one coloring page written twice,
// planted, fails it.
{ const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../src/stories.mjs', import.meta.url), 'utf8');
  const onceEach = (text) => { const lines = text.split('\n'); const storyEnd = lines.indexOf('};'); const pageAt = lines.indexOf('export const COLOR_PAGES = {');
    const literal = lines.slice(1, storyEnd).map((l) => /^  '([a-z0-9-]+)': \{$/.exec(l)).filter(Boolean).map((m) => m[1]);
    const assigned = [...text.matchAll(/^STORIES\[(['"])([a-z0-9-]+)\1\] = \{/gm)].map((m) => m[2]);
    const pages = []; for (let i = pageAt + 1; i < lines.length && lines[i] !== '};'; i++) { const m = /^  '([a-z0-9-]+)': \['D/.exec(lines[i]); if (m) pages.push(m[1]); }
    const ids = [...literal, ...assigned];
    return { ids: ids.length, pages: pages.length, ok: new Set(ids).size === ids.length && new Set(pages).size === pages.length && pages.length > 0 }; };
  const now = onceEach(src); const firstPage = src.split('\n').find((l) => /^  '[a-z0-9-]+': \['D/.test(l));
  const planted = onceEach(src + "\nSTORIES['count-to-3'] = {\n").ok || onceEach(src.replace(firstPage, firstPage + '\n' + firstPage)).ok;
  ok(`each story is written once (${now.ids} story ids, ${Object.keys(STORIES).length} stories) and each coloring page once (${now.pages}), a story and a coloring page written twice, planted, each caught`, now.ok && now.ids === Object.keys(STORIES).length && now.pages === Object.keys(COLOR_PAGES).length && !planted, JSON.stringify(now)); }
// Pass OA's fix round (round one's read of the eight pre-K stories of Domain I, and the lead's two additions). In plain terms: each
// fault a reader found in what a child hears or sees is held here by the order of the story's own words, so it cannot come back.
// A child who spins holding a friend's hands asks first and stands still before letting go (letting go mid-spin drops both
// children); a thing a child holds is in the words before it is held (Jonah's ball, in both his stories); a phrase sits beside
// the word it belongs to (the turtle is the picture, not Grandma); a grown-up asked for help says yes before the hint; a door is
// opened before a child runs out of it; a whistle is tried with the lips in a tiny hole, in the words and in the picture row; and
// no narration of these calm stories is tagged excited or faster. The plants are the lines as round one read them, each caught,
// and the near miss is the story as it stands with one more sentence between its ask and its spin, which passes.
{ const { readFileSync } = await import('node:fs'); const rowOf = new Map();
  for (const line of readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').split('\n')) { const c = line.split('|').map((x) => x.trim()); if (/^S\d+$/.test(c[1] || '')) rowOf.set(c[1], c.slice(3, 5).join(' | ')); }
  const before = (text, first, then) => { const a = text.search(first); const b = text.search(then); return a >= 0 && b >= 0 && a < b; };
  const fixOff = (stories, rows) => { const off = []; const all = (id) => stories[id].words.join(' ');
    const spin = all('my-space-your-space'); const laces = all('i-can-not-yet'); const coat = all('try-again'); const turtle = all('one-thing-at-a-time'); const plunk = all('when-it-is-hard'); const crayon = all('stay-with-it');
    if (!before(spin, /can we hold hands and spin\?/i, /\bspun\b/) || !before(spin, /Yes! said Anjali/, /\bspun\b/)) off.push('spin: no ask and yes before the spin');
    if (!before(spin, /stood still/, /let go/)) off.push('spin: let go before standing still');
    if (!before(spin, /beside his ball/, /for my ball/)) off.push('spin: the ball held before it is given');
    if (!before(laces, /got his ball/, /bounce/)) off.push('laces: the ball bounced before it is got');
    if (/puffed out her cheeks/.test(laces) || !/tiny hole with her lips/.test(laces)) off.push('laces: the whistle');
    if (/Grandma, a big green turtle/.test(turtle) || !/turtle for Grandma/.test(turtle)) off.push('turtle: a phrase with two homes');
    if (!/Can you help me, please\? she asked\. Yes, said Dad/.test(coat)) off.push('coat: no yes before the hint');
    if (!before(coat, /opened the door/, /out they went\. Heidi jumped/)) off.push('coat: out before the door opens, or Dad left inside');
    if (!/The cross stayed tight!/.test(laces) || /laces stayed tight/.test(laces)) off.push('laces: the bank\'s I can moment beside Not yet');
    if (/leaning back/.test(rows.get('S4245') || '') || !/standing upright/.test(rows.get('S4245') || '') || !/out of their path/.test(rows.get('S4245') || '')) off.push('S4245');
    if (/smell a flower/.test(coat)) off.push('coat: the breath in the words p3-try-who keeps as Bear\'s');
    if (!/a little too far away/.test(plunk)) off.push('plunk: one step cannot close far away');
    if (!/go one step at a time/.test(crayon) || /^It was cleanup time/.test(crayon)) off.push('crayon: the key idea\'s words, and an opening of its own');
    for (const id of ['my-body-my-space', 'like-and-can-do', 'try-again', 'one-thing-at-a-time', 'my-space-your-space', 'i-can-not-yet', 'when-it-is-hard', 'stay-with-it']) if (stories[id].audio.some((a) => /\[(excited|rushed|a little faster)\]/.test(a))) off.push(id + ': a tag that hurries');
    if (!/after they stopped spinning/.test(rows.get('S4246') || '') || !/standing still and upright/.test(rows.get('S4246') || '')) off.push('S4246');
    if (/cheeks puffed|lips pushed together/.test(rows.get('S4251') || '') || !/tiny round hole/.test(rows.get('S4251') || '')) off.push('S4251');
    for (const sn of ['S4243', 'S4244']) if (/cardboard/.test(rows.get(sn) || '') || !/toy box/.test(rows.get(sn) || '')) off.push(sn);
    if (/well back/.test(rows.get('S4254') || '')) off.push('S4254');
    // The last crayon's grown-up is an uncle, in the words, both rows and both alts (the course's other cleanup stories have a dad, a
    // dad, a mom and a grandpa), and each of the eight stories' alts is its row's own scene, so a row and its alt change together.
    if (!/said his uncle/.test(crayon) || /\bDad\b/.test(crayon)) off.push('crayon: the grown-up');
    for (const sn of ['S4257', 'S4260']) if (/\bdad\b/.test(rows.get(sn) || '') || !/his uncle, a man with/.test(rows.get(sn) || '')) off.push(sn);
    for (const id of ['my-body-my-space', 'like-and-can-do', 'try-again', 'one-thing-at-a-time', 'my-space-your-space', 'i-can-not-yet', 'when-it-is-hard', 'stay-with-it']) for (const pic of [{ serial: stories[id].art, alt: stories[id].alt }, ...stories[id].more]) if (!(rows.get(pic.serial) || '').startsWith(pic.alt + ' (check:')) off.push(pic.serial + ': its alt is not its row\'s scene');
    return off; };
  const swap = (id, at, from, to) => ({ ...STORIES, [id]: { ...STORIES[id], words: STORIES[id].words.map((p, i) => (i === at ? p.replace(from, to) : p)) } });
  const has = (id, at, text) => STORIES[id].words[at].includes(text);
  const plants = [
    has('my-space-your-space', 0, 'Can we hold hands and spin? Jonah asked at playtime. Yes! said Anjali, and they spun') && fixOff(swap('my-space-your-space', 0, 'Can we hold hands and spin? Jonah asked at playtime. Yes! said Anjali, and they spun', 'At playtime, Anjali and Jonah held hands on the grass and spun'), rowOf).some((x) => /no ask/.test(x)),
    has('my-space-your-space', 2, 'So Anjali slowed down until they stood still. Then she let go of his hands.') && fixOff(swap('my-space-your-space', 2, 'So Anjali slowed down until they stood still. Then she let go of his hands.', 'So Anjali let go of his hands.'), rowOf).some((x) => /let go before/.test(x)),
    has('my-space-your-space', 3, 'beside his ball ') && fixOff(swap('my-space-your-space', 3, 'beside his ball ', ''), rowOf).some((x) => /ball held/.test(x)),
    has('i-can-not-yet', 8, 'He got his ball and ran outside to bounce it') && fixOff(swap('i-can-not-yet', 8, 'He got his ball and ran outside to bounce it', 'He ran outside to bounce his ball'), rowOf).some((x) => /ball bounced/.test(x)),
    fixOff(swap('i-can-not-yet', 5, 'She made a tiny hole with her lips', 'She puffed out her cheeks'), rowOf).some((x) => /whistle/.test(x)),
    fixOff(swap('one-thing-at-a-time', 0, 'a picture of a big green turtle for Grandma', 'a picture for Grandma, a big green turtle'), rowOf).some((x) => /two homes/.test(x)),
    fixOff(swap('try-again', 5, 'Yes, said Dad, and he kept', 'Dad kept'), rowOf).some((x) => /no yes/.test(x)),
    fixOff(swap('try-again', 7, 'He opened the door, and out they went. Heidi jumped', 'He opened the door, and Heidi ran out and jumped'), rowOf).some((x) => /door opens/.test(x)),
    fixOff(swap('when-it-is-hard', 5, 'a little too far away', 'far away across the grass'), rowOf).some((x) => /plunk/.test(x)),
    fixOff(swap('stay-with-it', 1, 'go one step at a time', 'go one at a time'), rowOf).some((x) => /crayon/.test(x)),
    fixOff(STORIES, new Map([...rowOf, ['S4251', 'her cheeks puffed out and her lips pushed together']])).includes('S4251'),
    fixOff(STORIES, new Map([...rowOf, ['S4243', 'one open plain cardboard box']])).includes('S4243'),
    fixOff(swap('i-can-not-yet', 7, 'The cross stayed tight!', 'The laces stayed tight!'), rowOf).some((x) => /I can moment/.test(x)),
    fixOff(STORIES, new Map([...rowOf, ['S4245', 'leaning back a little as they spin']])).includes('S4245'),
    fixOff(STORIES, new Map([...rowOf, ['S4246', 'The girl letting go of the boy\'s hands']])).includes('S4246'),
    fixOff(STORIES, new Map([...rowOf, ['S4257', (rowOf.get('S4257') || '').replace(/uncle/g, 'dad')]])).includes('S4257'),
    fixOff({ ...STORIES, 'stay-with-it': { ...STORIES['stay-with-it'], alt: STORIES['stay-with-it'].alt.replace('his uncle', 'his dad') } }, rowOf).some((x) => /S4257: its alt/.test(x)),
    fixOff(swap('my-space-your-space', 0, 'Yes! said Anjali, and they spun', 'Yes! said Anjali. She took his hands, and they spun'), rowOf).length === 0];
  const now = fixOff(STORIES, rowOf);
  ok(`pass OA's eight pre-K stories keep round one's fixes: an ask and a yes before the spin, standing still before letting go, Jonah's ball given before it is held in both his stories, the turtle beside the picture, a yes before Dad's hint, the door opened before the run, a whistle tried with the lips in a tiny hole in the words and in S4251, a toy box in S4243 and S4244, and no hurried tag (${plants.length - 1} of round one's lines planted, each caught; one more sentence between the ask and the spin passes)`,
    now.length === 0 && plants.every(Boolean), `${now.join(' | ')}; plants ${plants}`); }
// Pass OB's fix round (round one's stories and picture read, MUST FIX 5 to 12 but 7, which is a lesson painting's, and its notes). In
// plain terms: each of the nine stories that finish Domain I is heard right after its lesson, so it says the lesson's own words (the
// blocks go in the box in pre-K 3 and in their bin in pre-K 4; a friend answers a sorry with thank you for saying sorry; a turn is
// asked for with please; the snack helper's picture on the helper chart is a plate), and a painter is sent only the row, so each row
// paints what the words say (the green crayon stays in Henrik's hand, the full watering can stands on the floor, his friends are
// more than one friend, a cup added to a friend's tower is asked for and comes from a pile the pictures paint). A beat of worry,
// sadness or conflict says in its check note who is not smiling ("nobody smiling a big smile" leaves room for a small one, so it
// does not count) and asks for no smile its prompt never paints. A look round one found
// beside someone a lesson or a course away stays re-picked, each named with the look it had. The plants are round one's own words,
// put back one at a time, each caught; the near miss is pre-K 4's story of the glue, whose bin is its own lesson's word, and passes.
{ const { readFileSync } = await import('node:fs'); const rowOf = new Map();
  for (const line of readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').split('\n')) { const c = line.split('|').map((x) => x.trim()); if (/^S\d+$/.test(c[1] || '')) rowOf.set(c[1], c.slice(3, 5).join(' | ')); }
  const NINE = ['clean-up-time', 'classroom-helpers', 'our-classroom-jobs', 'take-care-of-things', 'play-beside-play-with', 'my-friends', 'keep-a-friend', 'rules-at-school', 'remember-the-rules'];
  const scriptOf = (id) => { const m = L.MODULES.find((x) => x.id === id); return ((m && m.lesson && m.lesson.script) || []).map((x) => x.say || '').join(' '); };
  const before = (text, first, then) => { const a = text.search(first); const b = text.search(then); return a >= 0 && b >= 0 && a < b; };
  // What each re-picked row may no longer say: the look round one found beside another person, by its own words.
  const LOOKS_LEFT = [['S4261', /round glasses/, 'Frederick\'s dad'], ['S4262', /round glasses/, 'Frederick\'s dad'], ['S4268', /black hair in a small topknot/, 'Marcus, a lesson before'], ['S4269', /pine-green|fair skin/, 'Sam and Frederick at four'], ['S4270', /pine-green|dark-brown hair and fair skin/, 'Sam and Frederick at four'], ['S4271', /pine-green|dark-brown hair and fair skin/, 'Sam and Frederick at four'], ['S4272', /pine-green|dark-brown hair and fair skin/, 'Sam and Frederick at four'],
    ['S4275', /ponytail|flannel/, 'S3947\'s man'], ['S4276', /ponytail|flannel/, 'S3947\'s man'], ['S4277', /emerald|green sweater/, 'S3923\'s woman'], ['S4278', /emerald|green sweater/, 'S3923\'s woman'],
    ['S4275', /red beard/, 'S4221\'s dad, the course before (round two)'], ['S4276', /red beard/, 'S4221\'s dad, the course before (round two)'], ['S4261', /brown beard/, 'S4083\'s dad, the next course (round two)'], ['S4262', /brown beard/, 'S4083\'s dad, the next course (round two)'],
    ['S4283', /ginger|red hair|lavender|purple/, 'Elodie and P206\'s girl'], ['S4284', /ginger|red hair|lavender|purple/, 'Elodie and P206\'s girl'], ['S4289', /blond topknot/, 'a sixth child with hair up on top'], ['S4292', /blond topknot/, 'a sixth child with hair up on top']];
  const fixOffOB = (stories, rows) => { const off = []; const all = (id) => stories[id].words.join(' '); const row = (sn) => rows.get(sn) || '';
    const pics = (id) => [{ serial: stories[id].art, alt: stories[id].alt }, ...stories[id].more];
    const noteOf = (sn) => (/\(check: (.*?)\) \| /.exec(row(sn)) || [])[1] || ''; const promptOf = (sn) => row(sn).split(') | ').slice(1).join(') | ');
    // The lesson's own words.
    for (const id of NINE) { const told = [all(id), ...stories[id].audio, ...pics(id).map((p) => p.alt), ...pics(id).map((p) => row(p.serial))].join(' ');
      if (/\bbins?\b/.test(told) && !/\bbins?\b/.test(scriptOf(id))) off.push(id + ': a bin its lesson never says'); }
    if (!/box of blocks/.test(all('clean-up-time'))) off.push('digger: the box of blocks');
    if (/napkin/.test(row('S4265')) || !/watering can and a plate\b/.test(promptOf('S4265')) || !/one plate\b/.test(noteOf('S4265'))) off.push('S4265: the snack helper\'s plate');
    if (!/thank you for saying sorry/i.test(scriptOf('keep-a-friend')) || !/Thank you for saying sorry, he said/.test(all('keep-a-friend')) || /Okay, he said/.test(all('keep-a-friend'))) off.push('tiger: the lesson\'s answer to a sorry');
    if (!/can I have a turn, please\?/i.test(scriptOf('play-beside-play-with')) || !/Can I have a turn with your cup, please\?/.test(all('play-beside-play-with'))) off.push('hole: the lesson\'s please');
    if (/showed his picture/.test(all('our-classroom-jobs')) || !/clothespin/.test(all('our-classroom-jobs'))) off.push('paper: the chart as the lesson paints it');
    if (!/does not mean you are bad/.test(all('remember-the-rules'))) off.push('hands: the lesson\'s words for a reminder');
    // What the rows paint.
    for (const sn of ['S4270', 'S4271', 'S4272']) if (!/green crayon/.test(promptOf(sn)) || !/green crayon/.test(noteOf(sn))) off.push(sn + ': the green crayon held');
    if (/low table/.test(row('S4266')) || !/stands on the floor/.test(promptOf('S4266'))) off.push('S4266: the full can on a table');
    if ((promptOf('S4292').match(/\ba small (?:boy|girl) with\b/gi) || []).length < 3) off.push('S4292: one friend for his friends');
    if (/their teacher/.test(promptOf('S4294'))) off.push('S4294: their teacher beside one child');
    if (stories['keep-a-friend'].more.some((p) => /broken puzzle/.test(p.alt))) off.push('S4286: the alt says broken, which is Clement\'s word');
    if (!before(all('remember-the-rules'), /stacked three paper cups/, /high five/) || /he gave his friend Ophelia a high five/.test(all('remember-the-rules'))) off.push('hands: a morning hello, the hug story\'s occasion');
    if (!before(all('remember-the-rules'), /Can I put one on\? he asked\. Yes! said Ophelia/, /took a cup from her pile/)) off.push('hands: a cup added without asking, from nowhere');
    for (const sn of ['S4295', 'S4296']) if (!/pile of loose plain white paper cups/.test(promptOf(sn))) off.push(sn + ': no pile for the cup');
    // Round two: a picture paints nothing the words have not yet said, so the story names Ophelia's pile of cups in a paragraph at or
    // before the one S4295 comes after (it painted the pile one paragraph before the words named it).
    { const st = stories['remember-the-rules']; const shown = (st.more.find((p) => p.serial === 'S4295') || { after: -1 }).after; const named = st.words.findIndex((p) => /\bpile\b/.test(p));
      if (named < 0 || named > shown) off.push('S4295: the pile painted before the words name it'); }
    // Beats: who is not smiling, and no smile asked that the prompt never paints; a headband names its color.
    // A beat is known by its mood in every subject (pass RC gave some of these lessons subjects other than math, whose words end another way).
    for (const id of NINE) for (const p of pics(id)) { const note = noteOf(p.serial); const prompt = promptOf(p.serial);
      if (/, gentle and warm\. Style:/.test(prompt) && !/\bnot (?:yet )?smiling\b(?! a big smile)|\bnobody smiling\b(?! a big smile)/i.test(note)) off.push(p.serial + ': a beat whose note names nobody as not smiling (nobody smiling a big smile leaves a small one)');
      if (/\bsoft smile\b/.test(note) && !/\bsoft smile\b/.test(prompt)) off.push(p.serial + ': a smile only the note asks for');
      if ((row(p.serial).match(/\bheadband\b/g) || []).length !== (row(p.serial).match(/\b(?:yellow|blue|red|green|white|pink|purple|orange) headband\b/g) || []).length) off.push(p.serial + ': a headband of no color');
      if (!row(p.serial).startsWith(p.alt + ' (check:')) off.push(p.serial + ': its alt is not its row\'s scene'); }
    for (const [sn, left, who] of LOOKS_LEFT) if (left.test(promptOf(sn))) off.push(`${sn}: the look beside ${who}`);
    return off; };
  const swap = (id, at, from, to) => ({ ...STORIES, [id]: { ...STORIES[id], words: STORIES[id].words.map((p, i) => (i === at ? p.replace(from, to) : p)) } });
  const has = (id, at, text) => STORIES[id].words[at].includes(text);
  const reRow = (sn, from, to) => new Map([...rowOf, [sn, (rowOf.get(sn) || '').split(from).join(to)]]);
  const rowHas = (sn, text) => (rowOf.get(sn) || '').includes(text);
  const caught = (stories, rows, re) => fixOffOB(stories, rows).some((x) => re.test(x));
  const plants = [
    has('clean-up-time', 4, 'by the box of blocks') && caught(swap('clean-up-time', 4, 'by the box of blocks', 'by the block bin'), rowOf, /a bin its lesson never says/),
    has('clean-up-time', 6, 'blocks in the box.') && caught(swap('clean-up-time', 6, 'blocks in the box.', 'blocks in the block bin.'), rowOf, /a bin its lesson never says/),
    rowHas('S4263', 'an open box of big wooden blocks') && caught(STORIES, reRow('S4263', 'an open box of big wooden blocks', 'an open bin of big wooden blocks'), /clean-up-time: a bin/),
    rowHas('S4265', 'a green watering can and a plate') && caught(STORIES, reRow('S4265', 'a green watering can and a plate', 'a green watering can and a folded napkin'), /S4265/),
    has('keep-a-friend', 6, 'Thank you for saying sorry, he said.') && caught(swap('keep-a-friend', 6, 'Thank you for saying sorry, he said.', 'Okay, he said.'), rowOf, /tiger/),
    has('play-beside-play-with', 6, 'your cup, please?') && caught(swap('play-beside-play-with', 6, 'your cup, please?', 'your cup?'), rowOf, /hole/),
    has('our-classroom-jobs', 0, 'had his clothespin right') && caught(swap('our-classroom-jobs', 0, 'had his clothespin right', 'showed his picture right'), rowOf, /paper: the chart/),
    rowHas('S4271', ', his green crayon still in that hand') && caught(STORIES, reRow('S4271', ', his green crayon still in that hand', ''), /S4271: the green crayon/),
    rowHas('S4266', 'that stands on the floor in front of her') && caught(STORIES, reRow('S4266', 'that stands on the floor in front of her', 'that stands on a low table'), /S4266/),
    rowHas('S4292', ', and a small boy with tousled black hair') && caught(STORIES, reRow('S4292', 'and a small boy with tousled black hair and light tan skin', 'and one more child'), /S4292/),
    rowHas('S4294', 'and his teacher, a woman') && caught(STORIES, reRow('S4294', 'and his teacher, a woman', 'and their teacher, a woman'), /S4294: their teacher/),
    rowHas('S4294', 'a kind, patient face, one open hand held out toward him, not touching him') && caught(STORIES, reRow('S4294', 'a kind, patient face, one open hand held out toward him, not touching him', 'a kind, patient face and a soft smile, one open hand held out toward him, not touching him'), /S4294: a smile only the note/),
    ...['S4262', 'S4266', 'S4274', 'S4278', 'S4282', 'S4294'].map((sn) => rowHas(sn, 'not smiling and not crying') && caught(STORIES, reRow(sn, 'not smiling and not crying', 'not crying'), new RegExp(sn + ': a beat'))),
    rowHas('S4289', 'not smiling, not frightened') && caught(STORIES, reRow('S4289', 'not smiling, not frightened', 'not frightened'), /S4289: a beat/),
    rowHas('S4285', 'long straight dark-brown hair and fair skin') && caught(STORIES, reRow('S4285', 'long straight dark-brown hair and fair skin', 'long straight dark-brown hair with a headband and fair skin'), /S4285: a headband/),
    has('remember-the-rules', 1, 'This morning Ophelia stacked three paper cups. Yay! said Dmitri, and he gave her a high five') && caught(swap('remember-the-rules', 1, 'This morning Ophelia stacked three paper cups. Yay! said Dmitri, and he gave her a high five', 'This morning he gave his friend Ophelia a high five'), rowOf, /hug story/),
    has('remember-the-rules', 6, 'Can I put one on? he asked. Yes! said Ophelia. He took a cup from her pile') && caught(swap('remember-the-rules', 6, 'Can I put one on? he asked. Yes! said Ophelia. He took a cup from her pile', 'He picked up one more cup'), rowOf, /without asking/),
    rowHas('S4295', 'a small pile of loose plain white paper cups on the rug beside her, ') && caught(STORIES, reRow('S4295', 'a small pile of loose plain white paper cups on the rug beside her, ', ''), /S4295: no pile/),
    rowHas('S4283', 'blond hair in two braids and fair skin, in a mint-green dress') && caught(STORIES, reRow('S4283', 'blond hair in two braids and fair skin, in a mint-green dress', 'a ginger bob and fair skin with freckles, in a lavender dress'), /S4283: the look/),
    rowHas('S4275', 'red hair in a short crew cut, a clean-shaven face and fair skin, in a charcoal-gray sweater') && caught(STORIES, reRow('S4275', 'red hair in a short crew cut, a clean-shaven face and fair skin, in a charcoal-gray sweater', 'long black hair in a low ponytail, a clean-shaven face and tan skin, in a brick-red flannel shirt'), /S4275: the look beside S3947/),
    // Round two's plants: each teacher's beard put back, and the pile taken out of the paragraph before its picture; each caught.
    ...['S4275', 'S4276'].map((sn) => rowHas(sn, 'red hair in a short crew cut, a clean-shaven face and fair skin') && caught(STORIES, reRow(sn, 'a clean-shaven face and fair skin', 'a short red beard and fair skin'), new RegExp(sn + ': the look beside S4221'))),
    ...['S4261', 'S4262'].map((sn) => rowHas(sn, 'close-cropped brown hair, a clean-shaven face and tan skin') && caught(STORIES, reRow(sn, 'a clean-shaven face and tan skin', 'a short brown beard and tan skin'), new RegExp(sn + ': the look beside S4083'))),
    has('remember-the-rules', 4, 'as tall as her chin, by her pile of cups.') && caught(swap('remember-the-rules', 4, ', by her pile of cups', ''), rowOf, /S4295: the pile painted before/),
    rowHas('S4268', 'short curly blond hair and medium brown skin') && caught(STORIES, reRow('S4268', 'short curly blond hair and medium brown skin', 'black hair in a small topknot and medium brown skin'), /S4268: the look/),
    has('remember-the-rules', 3, 'A reminder does not mean you are bad, said his teacher. It just helps.') && caught(swap('remember-the-rules', 3, 'A reminder does not mean you are bad, said his teacher. It just helps.', 'You do not need to feel bad, said his teacher. A reminder just helps.'), rowOf, /hands: the lesson's words for a reminder/),
    caught({ ...STORIES, 'keep-a-friend': { ...STORIES['keep-a-friend'], more: STORIES['keep-a-friend'].more.map((p) => ({ ...p, alt: p.alt.replace('the loose puzzle pieces', 'the broken puzzle') })) } }, rowOf, /S4286: the alt says broken/),
    caught(swap('clean-up-time', 4, 'by the box of blocks', 'by the blocks'), rowOf, /digger: the box of blocks/),
    ...['S4270', 'S4272'].map((sn) => rowHas(sn, 'dark-brown hair and tan skin, in a sky-blue sweater') && caught(STORIES, reRow(sn, 'dark-brown hair and tan skin, in a sky-blue sweater', 'dark-brown hair and fair skin, in a pine-green sweater'), new RegExp(sn + ': the look'))),
    // The near miss: pre-K 4's lesson says bin, so its story's bin with the glue picture is its lesson's own word.
    /\bbin\b/.test(STORIES['take-care-of-things'].words.join(' ')) && /\bbin\b/.test(scriptOf('take-care-of-things')) && !/\bbins?\b/.test(scriptOf('clean-up-time')),
  ];
  const now = fixOffOB(STORIES, rowOf);
  ok(`pass OB's nine pre-K stories keep round one's fixes: the lesson's own words (box, plate, please, thank you for saying sorry, a reminder does not mean you are bad, the chart's clothespin), the green crayon held from picture to picture, the full can on the floor, friends that are two, a cup asked for and taken from a painted pile, a beat's note naming who is not smiling and asking no unpainted smile, a headband with its color, each alt its row's scene, and each re-picked look away from the one it sat beside (${plants.length - 1} of round one's lines planted, each caught; pre-K 4's bin, its lesson's word, passes)`,
    now.length === 0 && plants.every(Boolean), `${now.join(' | ')}; plants ${plants}`); }
// Pass OB's second fix round (round two's picture read, note 9). In plain terms: a coloring page is line art sent to a painter as
// one row, and a toy with nothing said about its sides comes back with a name, a number or a face painted on. So the page for
// Keeping a friend says what its toy sailboat's only marks are, in the form the toy train it replaced had, in the row's scene, its
// check note and its prompt and in the page's own description (COLOR_PAGES). The plant is round one's wording, "with a smooth round
// hull and one sail", which named no only marks and invited a sail number; it is caught in each of the four places.
{ const { readFileSync } = await import('node:fs'); const S = await import('../src/stories.mjs');
  const line = readFileSync(new URL('../docs/ART-REQUESTS.md', import.meta.url), 'utf8').split('\n').find((l) => l.startsWith('| D338 |')) || '';
  const ONLY = 'toy sailboat, its only marks its smooth round hull and its one plain sail';
  const boatOff = (row, alt) => { const c = row.split('|').map((x) => x.trim()); const scene = (c[3] || '').split(' (check:')[0]; const note = (/\(check: (.*)\)$/.exec(c[3] || '') || [])[1] || ''; const prompt = c[4] || '';
    return [[scene, 'scene'], [note, 'check note'], [prompt, 'prompt'], [alt, 'page']].filter(([t]) => !t.includes(ONLY) || /sailboat with a smooth round hull|no marks on its hull/.test(t)).map((x) => x[1]).concat(scene === alt ? [] : ['the page is not the scene']); };
  const alt = (S.COLOR_PAGES['keep-a-friend'] || [])[1] || '';
  const roundOne = (t) => t.split(ONLY).join('toy sailboat with a smooth round hull and one sail');
  const now = boatOff(line, alt); const planted = boatOff(roundOne(line), roundOne(alt));
  ok('the coloring page for Keeping a friend says its toy sailboat\'s only marks, a smooth round hull and one plain sail, in its scene, check note, prompt and page description, and the page description is the row\'s scene (round one\'s wording planted, caught in all four)',
    now.length === 0 && ['scene', 'check note', 'prompt', 'page'].every((x) => planted.includes(x)) && boatOff(roundOne(line), alt).includes('scene'), `${now.join(', ')}; planted ${planted.join(', ')}`); }
// What the story read of pass QZ mended in the twelve next long stories, held (writer NC; each rule tried on the words it replaced).
// In plain terms, three things a machine can see. One: no long story leaves the lone letter a before a comma or a full stop ("It
// was a, it was a, and there he stopped"), where a voice says the letter's name. Two: a next long story's title is not its own find,
// read as no run of three words shared between the title and the story's second half, the closing line left out ("The dog who liked
// the slow parts", where Chloe says at the turn that she likes the slow parts). Three: the title and about line of Counting's next
// long story never say that a count came out one too many, which is Mike's to find.
{ const S = await import('../src/stories.mjs');
  const loneA = (t) => /(^|[\s(])a[,.](\s|$)/.test(t);
  const long = [...Object.entries(S.COURSE_STORIES), ...Object.entries(S.MASTERY_STORIES)].filter(([, st]) => st && Array.isArray(st.words));
  const withLoneA = long.filter(([, st]) => st.words.some(loneA)).map(([id]) => id);
  const toks = (t) => t.toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
  const runs = (t) => { const w = toks(t); const o = new Set(); for (let i = 0; i + 3 <= w.length; i += 1) o.add(w.slice(i, i + 3).join(' ')); return o; };
  const titleTells = (st, title) => { const r = runs(title); return st.words.slice(Math.floor(st.words.length / 2), -1).some((para) => [...runs(para)].some((x) => r.has(x))); };
  const next = Object.entries(S.MASTERY_STORIES); const telling = next.filter(([, st]) => titleTells(st, st.title)).map(([id]) => id);
  const dog = S.MASTERY_STORIES['reading-1']; const stairs = S.MASTERY_STORIES['counting-k'];
  const givesCount = (st) => /too many|fourteen|fifteen/i.test(`${st.title} ${st.about}`);
  ok(`no long story leaves a lone letter a before a comma or a stop (${long.length} read), no next long story's title shares three words in a row with its second half (${next.length} read), and Counting's never says its count came out one too many (pass QZ's story read; the first draft's lines planted and caught, and the letters a and t pass)`,
    withLoneA.length === 0 && loneA('It was a, it was a, and there he stopped.') && loneA('and he called it a, he called it a.') && !loneA('The nearest label still had the letters a and t.')
    && telling.length === 0 && !!dog && titleTells(dog, 'The dog who liked the slow parts') && !titleTells(dog, 'One brown ear')
    && !!stairs && !givesCount(stairs) && givesCount({ title: 'One stair too many', about: 'a count that came out one too many' }) && !givesCount({ title: 'Dark as a pocket', about: 'two numbers that would not match' }),
    `lone a: ${withLoneA.join(', ')}; titles: ${telling.join(', ')}`); }
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
