// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// Picture candidates (pass JV, Mikey: the lesson that says a slice of pizza is almost a triangle would teach better with the
// slice beside the triangle). In plain terms: lists every early-years lesson line, pre-K to grade 2, that compares an idea
// to a real thing (like a, almost a, looks like, shaped like) and has no lesson picture of its own yet. Each row is a place
// where seeing the real thing beside the idea may teach more than the words. The full standard reads these rows for every
// module it reviews (docs/FABLE-REVIEW.md): draw the pair now when the app can, and log a P painting for Leonardo.
// Run: node tools/picture-candidates.mjs > docs/PICTURE-CANDIDATES.md
import * as L from '../src/logic.mjs';

const EARLY = ['PK3', 'PK4', 'K', '1', '2'];
// "like a strawberry", "almost a triangle", "looks like the moon"; "like this" and "I like it" are not comparisons.
const COMPARE = /\b(?:just like|looks like|shaped like|like|almost)\s+(?:a|an|the|two|some)\s+[a-z]+(?:\s+[a-z]+)?/gi;
// Lines whose real thing is drawn on their own line (pass OM, the full records read's finding that the count grew in passes OJ and OK
// unrecorded, and twelve lines more in pass OM). In plain terms: each of these lines compares an idea to a real thing that the
// app already draws on that very line (the ball beside the sphere, the full cup beside the empty one, the tree's long shadow), which
// is what the rule asks (show the real thing beside the idea, as a drawn pair when the app can draw it). They are listed in a table
// of their own, so none is hidden, and the tool stops if a listed line has no drawing of its own, or no longer says the comparison its
// entry names (since the final read, pass OM, its B-C4: a line put in above one would move its number onto a neighbor). Shadow play's lines 6 and 9 stay
// candidates: they draw the shadows alone, not the toys the words compare them to.
const DRAWN_HERE = new Map([
  ['full-and-empty:13', { words: 'like the first cup', drawn: 'the two cups' }],
  ['heavy-and-light:12', { words: 'like the big rock', drawn: 'the big rock and the feather' }],
  ['balls-blocks-cans-cones:1', { words: 'shaped like a sphere', drawn: 'the ball beside the sphere' }],
  ['balls-blocks-cans-cones:2', { words: 'just like the ball', drawn: 'the beach ball beside the ball' }],
  ['balls-blocks-cans-cones:3', { words: 'shaped like a cube', drawn: 'the block beside the cube' }],
  ['balls-blocks-cans-cones:5', { words: 'just like the block', drawn: 'the present beside the block' }],
  ['balls-blocks-cans-cones:6', { words: 'shaped like a cylinder', drawn: 'the drum beside the cylinder' }],
  ['balls-blocks-cans-cones:8', { words: 'shaped like a cone', drawn: 'the party hat beside the cone' }],
  ['balls-blocks-cans-cones:9', { words: 'like the party hat', drawn: 'the play cone beside the party hat' }],
  ['lets-pretend:9', { words: 'just like the baker', drawn: 'the baker beside Zofia' }],
  ['shadow-play:8', { words: 'just like the teddy bear', drawn: 'the teddy bear beside its shadow' }],
  ['look-up-at-the-sky:6', { words: 'looks like a thin curve', drawn: 'the round moon and the thin moon' }],
  ['where-shadows-fall:14', { words: 'like the tree', drawn: 'the tree\'s long shadow' }],
  ['where-shadows-fall:15', { words: 'like the tree', drawn: 'the tree\'s short shadow' }],
  ['where-shadows-fall:22', { words: 'like the teddy bear', drawn: 'the teddy bear\'s shadow by the lamp' }],
]);
const rows = [];
for (const c of L.COURSES.filter((x) => EARLY.includes(x.grade))) {
  for (const m of c.modules) {
    const lines = c.readAloud ? L.readAloudScript(m).map((s) => s.say) : (m.lesson.paragraphs || []);
    const steps = new Set((m.lesson.pictures || []).map((p) => p.step));
    lines.forEach((text, i) => {
      // "Almost the same" says two groups are close in number, not that an idea is like a real thing (pass ML), and a say-along's
      // calls ("Now, let's squeak it twice, like a tiny mouse!", "Now let's cheer it like we're at a big game!", since pass MT) ask the
      // child to say a word along (Q67, pass MS), so only a line's own sentences are read (pass MR's cue, "like a happy cheer", was
      // skipped by its words). Since pass NM an example of what a question word asks about, "like the place the rabbit went", names
      // no real thing to see beside an idea (Questions about a story's line 11, a false hit round three's whole read of RULES-AUDIT found).
      // Since pass PP's fix round (fixer FB) "like the music" and "like the same music" are passed over too: they say how somebody moves
      // (How the music moves), and there is no thing to see beside them.
      const own = L.sayAlongParts(text).filter((x) => x.role === 'say').map((x) => x.sentence).join(' ');
      // Since pass OA's fix round (fix engineer FA, round one's LO SC12): like after the one who likes is the verb, never a comparison
      // ("Why does Anjali like the kite best?", "friends can like the same things"), as "I like it" is not: a bare like whose word
      // before it is a person or a word that leads a verb (does, can, to, you, friends) is passed over, and so is one after a name in
      // a sentence's middle. The comparisons keep their own words (just like, looks like, shaped like) and are read as before.
      const VERB_BEFORE = /^(?:do|does|did|can|could|would|will|to|you|i|we|they|he|she|friends|people|children)$/i;
      const liked = (m) => { if (!/^like\s/i.test(m[0])) return false; const before = own.slice(0, m.index).trimEnd(); const w = (/([A-Za-z']+)$/.exec(before) || [])[1] || '';
        return VERB_BEFORE.test(w) || (/^[A-Z][a-z]+$/.test(w) && /[A-Za-z,]\s+[A-Za-z']+$/.test(before)); };
      const hits = [...own.matchAll(COMPARE)].filter((m) => !liked(m)).map((x) => x[0]).filter((h) => !/^almost the same\b/i.test(h) && !/^like the (?:place|thing|time|animal) the\b/i.test(h) && !/^like the (?:same )?music\b/i.test(h));
      if (!hits.length) return;
      const pictured = c.readAloud ? steps.has(i) : steps.size > 0;
      const drawn = DRAWN_HERE.get(m.id + ':' + i);
      if (drawn && !((m.lesson.script || [])[i] || {}).show) throw new Error(`DRAWN_HERE names ${m.id} line ${i}, which draws nothing of its own`);
      if (drawn && !hits.some((h) => h.toLowerCase() === drawn.words)) throw new Error(`DRAWN_HERE names ${m.id} line ${i} for "${drawn.words}", which that line no longer says`);
      rows.push({ grade: c.grade, course: c.title, module: m.title, id: m.id, line: i, hits, text, pictured, drawn });
    });
  }
}
const open = rows.filter((r) => !r.pictured && !r.drawn);
const drawnRows = rows.filter((r) => !r.pictured && r.drawn);
for (const k of DRAWN_HERE.keys()) if (!drawnRows.some((r) => r.id + ':' + r.line === k)) throw new Error(`DRAWN_HERE names ${k}, which is no longer a comparison`);
const cell = (s) => String(s).replace(/\|/g, '/');
console.log('# Picture candidates');
console.log('');
console.log(`Generated by tools/picture-candidates.mjs. ${open.length} early-years lesson lines compare an idea to a real thing and have no lesson picture yet; ${rows.length - open.length} already have one. A row is a question, not a verdict: show the real thing beside the idea where seeing it teaches more than the words (a drawn pair now when the app can draw it, and a P painting logged in docs/ART-REQUESTS.md). Mikey's example is the pizza slice beside the triangle in pre-K 3 Triangles (pass JV).`);
console.log('');
console.log('| Grade | Course | Module | Line | Comparison | Words |');
console.log('|---|---|---|---|---|---|');
for (const r of open) console.log(`| ${r.grade} | ${cell(r.course)} | ${cell(r.module)} (\`${r.id}\`) | ${r.line} | ${cell(r.hits.join('; '))} | ${cell(r.text)} |`);
console.log('');
console.log(`## Drawn on their own line (${drawnRows.length}, DRAWN_HERE)`);
console.log('');
console.log('These lines compare an idea to a real thing that the app draws on the same line, so the pair is already shown.');
console.log('');
console.log('| Grade | Module | Line | Comparison | Drawn |');
console.log('|---|---|---|---|---|');
for (const r of drawnRows) console.log(`| ${r.grade} | ${cell(r.module)}, ${r.id} | ${r.line} | ${cell(r.hits.join('; '))} | ${cell(r.drawn.drawn)} |`);
