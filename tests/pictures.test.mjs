// Every picture a lesson, a way or a question asks for is a kind the app can draw: the kinds are read
// from the source of the picture component (its `visual.kind === '...'` branches and the DIAGRAMS map),
// and every visual in the curriculum must name one of them. Silent when all is well.
import { readFileSync } from 'node:fs';
import * as L from '../src/logic.mjs';
let pass = 0; let fail = 0;
const ok = (label, cond, detail = '') => { console.log((cond ? 'PASS' : 'FAIL') + ' - ' + label + (cond ? '' : '  ' + detail)); cond ? pass++ : fail++; };
const ui = readFileSync('src/ui.jsx', 'utf8');
const kinds = new Set([...ui.matchAll(/visual\.kind === '([a-z0-9]+)'/g)].map((m) => m[1]));
const diagrams = ui.match(/^const DIAGRAMS = \{([^\n]*)\};/m);
for (const m of (diagrams ? diagrams[1] : '').matchAll(/([a-z0-9]+): [A-Za-z]+Pic/g)) kinds.add(m[1]);
kinds.add('bar');   // the picture component's last line draws any visual with parts and shaded as a fraction bar
const bad = [];
const check = (visual, where) => {
  if (!visual || typeof visual !== 'object') return;
  if (visual.kind && !kinds.has(visual.kind)) bad.push(`${where}: ${visual.kind}`);
  if (visual.kind === 'pair') { check(visual.a, where); check(visual.b, where); }
};
for (const m of L.MODULES) {
  const ex = m.lesson && m.lesson.example; if (ex) { check(ex, `${m.id} example`); for (const w of [].concat(ex.another || [])) if (w && typeof w === 'object') check(w.visual, `${m.id} way`); }
  for (const line of (m.lesson && m.lesson.script) || []) check(line.show, `${m.id} script`);
}
for (const g of Object.keys(L.GENERATORS)) { const q = L.generateQuestion(g, 7); check(q.visual, `${g} visual`); check(q.explainVisual, `${g} explanation`); }
ok('every lesson, way, script and question picture is a kind the app can draw', bad.length === 0, bad.slice(0, 8).join('; '));
// A stack drawing holds at most eight levels; more would run off the card.
ok('no stack drawing has more than eight levels', L.MODULES.every((m) => { const vis = []; const walk = (v) => { if (v && typeof v === 'object') { if (v.kind === 'stack') vis.push(v); for (const k of Object.keys(v)) if (typeof v[k] === 'object') walk(v[k]); } }; walk(m.lesson); return vis.every((v) => (v.levels || []).length <= 8); }));
// The picture trial (pass QY, engineer QYA). Five pictures were drawn again for Mikey to judge beside today's, and until he answers no child
// may meet one. Every name of theirs starts with Trial or trial (or is TRIAL_INK or TRIAL_DRAWINGS) and lives between two marked lines of src/ui.jsx; the check reads the
// app's code outside those lines and fails if one is named there: a screen, a lesson or a question that shows one, or a second name for it.
// Its plants are a screen that draws one, a lesson that asks for one and a lost end mark; the war crimes trials of a history standard and a
// word in a comment are its near misses, which pass.
{
  const START = '// ---- The picture trial (pass QY'; const END = '// ---- The picture trial ends ----';
  const names = /\b(?:Trial[A-Z]\w*|trial(?:Line|Fade|Limb|Face|Braid|Hand|Duck)|TRIAL_(?:INK|DRAWINGS))|kind: 'trial|data-trial/g;
  const leaks = (screens, words) => { const a = screens.indexOf(START); const b = screens.indexOf(END); if (a < 0 || b < a || screens.indexOf(START, a + 1) >= 0) return ['the marks of the block'];
    return [...(screens.slice(0, a) + screens.slice(b)).matchAll(names), ...words.matchAll(names)].map((m) => m[0]); };
  const words = ['logic', 'stories', 'curriculum'].map((f) => readFileSync(`src/${f}.mjs`, 'utf8')).join('\n');
  const found = leaks(ui, words); const block = ui.slice(ui.indexOf(START), ui.indexOf(END));
  ok('the picture trial\'s drawings are shown by no lesson, no question and no screen', found.length === 0, found.slice(0, 5).join(', '));
  ok('the trial check sees a screen that draws one, a lesson that asks for one and a lost end mark, and passes a word that only looks like one',
    leaks(`${ui}\n<TrialDrawing name="bird" />`, words).length === 1 && leaks(ui, `${words}\n{ kind: 'trial', name: 'bird' }`).length === 1 && leaks(ui.replace(END, ''), words).length === 1
    && leaks(`${ui}\n// the trial is Mikey's to judge`, `${words}\nthe war crime trials, and a trial of five`).length === 0);
  // The six pictures are all there, and the ducks are counted from the lesson's own token: two in the pond and one that comes.
  const six = ['swing', 'whale', 'ducks', "'plant.wet'", "'plant.dry'", 'bird']; const n = L.om3Parse('duck2.in1');
  ok('the trial has its six drawings, and its ducks count two and one more from the lesson\'s token', six.every((k) => block.includes(`\n  ${k}: { w: `)) && n.there === 2 && n.k === 1
    && block.includes('show="duck2.in1"') && block.includes('length: n.there }') && block.includes('length: n.k }')
    && L.getModule('adding-to-5').lesson.script[2].show.show === 'duck2.in1');
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)

