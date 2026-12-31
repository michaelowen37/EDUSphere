// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// -----------------------------------------------------------------------------------------------------------------
// Joins the branches of a pass, and stops where a person must choose (pass QW, engineer TLA, the flow review of December 29, 2026, its seventh item;
// Claude's design).
//
// In plain terms: a pass is written by many hands at once, each on a branch of its own, and most of what they change in the same place is a list
// (which lessons cover a standard, which cases a check allows) or a block of their own at the same spot (a lesson, a check). Until pass QW a
// joiner settled those with six scratch scripts that joined any two changed lines word by word. That cut two alternatives of a pattern in half, ran
// the words of two EARMARKS rows together and listed one name twice, and every one of the three still parsed. So this tool joins only what cannot be
// joined wrongly, and stops at everything else.
//   What it joins by itself, where git cannot:
//     - two new blocks at one spot, one after the other, ours first. Where both end on the same closing lines, which git keeps once, the first is given
//       them back, and only if the file does not parse without. Two blocks that name the same thing stop it.
//     - a line that holds a list, [ ... ] or the alternatives of a pattern, ( ... | ... ): what either side took out goes, what either side put in comes
//       in, each once and whole. An entry both sides changed in two ways stops it, and so does anything outside the list.
//     - lines that carry a key (a ledger row's number, a story's audio line, a standard's code): each line by its key, a line one side alone changed
//       taken, a line both changed joined if it is a list.
//   What stops it: every other line both sides changed. It names the file and the line, prints both sides, leaves those places marked in the tree and
//   settles the rest. Settle them by hand, then run it again with --continue.
//   After each join, before it is committed: no mark left, every changed script parses, no name is declared twice at the top of a file, and no list on
//   one line holds a name twice unless it did on a side. Before the last line it runs the app's own checks once: checkPrerequisiteGraph finds
//   nothing, every course's modules are numbered 1 to its last with none twice, and every bank answers from its choices over 60 seeds.
//
// Run (from the project folder, on the branch that takes the others, nothing uncommitted):
//   node tools/join-branches.mjs <branch> [<branch> ...] [--trailer "<a line for each commit's end>"]
//   node tools/join-branches.mjs --continue [<the branches left> ...]
//   node tools/join-branches.mjs --selftest        made repositories in a temporary folder, the three faults planted
// It never pushes, never touches a branch but the one it stands on, and leaves app.js, index.html and sw.js as our side has them (they are built, not
// joined: run ./build.sh after). Exit 0 when all is joined, 1 where it stopped, 2 for a bad request.
// -----------------------------------------------------------------------------------------------------------------
import { createRequire } from 'node:module';
import { execSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { pathToFileURL } from 'node:url';

const ts = createRequire(import.meta.url)(execSync('npm root -g').toString().trim() + '/typescript');
const BUILT = ['app.js', 'index.html', 'sw.js'];

// Whether a script parses: a module by node's own check, which holds little memory (src/logic.mjs is 28 MB, and a syntax tree of it over a gigabyte),
// the screens' JSX by the TypeScript compiler.
const oneOff = mkdtempSync(join(tmpdir(), 'join-parse-')); process.on('exit', () => rmSync(oneOff, { recursive: true, force: true }));
export function parses(file, text) {
  if (file.endsWith('.json')) { try { JSON.parse(text); return true; } catch (e) { return false; } }
  if (file.endsWith('.jsx')) return ts.createSourceFile(file, text, ts.ScriptTarget.Latest, false, ts.ScriptKind.JSX).parseDiagnostics.length === 0;
  if (!/\.m?js$/.test(file)) return true; const at = join(oneOff, 'part.mjs'); writeFileSync(at, text); return spawnSync(process.execPath, ['--check', at], { stdio: 'ignore' }).status === 0;
}

// -------- A line's lists --------
// Splits a line into its fixed words and its lists. A list is [ ... ] in code, or ( ... | ... ) in a pattern, the outermost of each; a string is stepped
// over whole, so a bracket inside one is a word. Returns null for a line whose brackets do not close on it.
export function listsOf(line) {
  const out = []; let words = ''; let i = 0; const BEFORE = /(?:^|[=(,:[!&|?{;]|=>|return)\s*$/;
  const string = (at) => { const q = line[at]; let j = at + 1; while (j < line.length && line[j] !== q) j += line[j] === '\\' ? 2 : 1; return j < line.length ? j + 1 : -1; };
  const pattern = (at) => { let j = at + 1; let set = false; while (j < line.length) { if (line[j] === '\\') { j += 2; continue; } if (line[j] === '[') set = true; else if (line[j] === ']') set = false; else if (line[j] === '/' && !set) return j + 1; j += 1; } return -1; };
  // The entries of a list between two places, split at its commas or bars, those inside a string, a pattern or a deeper bracket left alone.
  const entries = (from, to, bar) => { const parts = []; let depth = 0; let start = from; let set = false; for (let j = from; j < to; j++) { const c = line[j];
      if (bar) { if (c === '\\') { j += 1; continue; } if (c === '[') set = true; else if (c === ']') set = false; if (set) continue; if (c === '(') depth += 1; else if (c === ')') depth -= 1; else if (c === '|' && depth === 0) { parts.push(line.slice(start, j)); start = j + 1; } continue; }
      if (/['"`]/.test(c)) { const e = string(j); if (e < 0) return null; j = e - 1; continue; } if (c === '/' && BEFORE.test(line.slice(from - 1, j))) { const e = pattern(j); if (e < 0) return null; j = e - 1; continue; }
      if (/[[({]/.test(c)) depth += 1; else if (/[\])}]/.test(c)) depth -= 1; else if (c === ',' && depth === 0) { parts.push(line.slice(start, j)); start = j + 1; } }
    parts.push(line.slice(start, to)); return parts; };
  while (i < line.length) { const c = line[i];
    if (/['"`]/.test(c)) { const e = string(i); if (e < 0) { words += line.slice(i); break; } words += line.slice(i, e); i = e; continue; }
    if (line.startsWith('//', i)) { words += line.slice(i); break; }
    if (c === '/' && BEFORE.test(line.slice(0, i))) { const e = pattern(i); if (e < 0) { words += c; i += 1; continue; }
      // Inside a pattern: its first group that holds a bar at its own level.
      let done = i; for (let j = i; j < e; j++) { if (line[j] === '\\') { j += 1; continue; } if (line[j] !== '(') continue; let depth = 0; let k = j; let set = false; for (; k < e; k++) { if (line[k] === '\\') { k += 1; continue; } if (line[k] === '[') set = true; else if (line[k] === ']') set = false; if (set) continue; if (line[k] === '(') depth += 1; else if (line[k] === ')') { depth -= 1; if (!depth) break; } }
        const open = /^\((?:\?(?::|=|!|<=|<!|<\w+>))?/.exec(line.slice(j))[0].length; const parts = entries(j + open, k, true); if (parts.length < 2) continue; words += line.slice(done, j + open); out.push({ words, bar: true, parts }); words = ''; done = k; j = k; }
      words += line.slice(done, e); i = e; continue; }
    if (c === '[') { let depth = 0; let j = i; for (; j < line.length; j++) { if (/['"`]/.test(line[j])) { const e = string(j); if (e < 0) return null; j = e - 1; continue; } if (line[j] === '/' && BEFORE.test(line.slice(i, j))) { const e = pattern(j); if (e < 0) return null; j = e - 1; continue; } if (line[j] === '[') depth += 1; else if (line[j] === ']') { depth -= 1; if (!depth) break; } }
      if (j >= line.length) return null; const parts = entries(i + 1, j, false); if (!parts) return null; words += '['; out.push({ words, bar: false, parts: parts.length === 1 && !parts[0].trim() ? [] : parts }); words = ''; i = j; continue; }
    words += c; i += 1; }
  return { lists: out, end: words };
}
const put = (l) => l.lists.map((x) => x.words + (x.bar ? x.parts.join('|') : x.parts.map((p) => p.trim()).join(', '))).join('') + l.end;

// One list joined: the base's entries less what either side took out, each side's new ones after the entry they followed. An entry's name is its first
// quoted word, so an entry both sides changed (or both put in, differently) is seen, and stops the join.
export function joinList(z, a, b) {
  const t = (l) => l.map((x) => x.trim()); const [Z, A, B] = [t(z), t(a), t(b)]; if ([Z, A, B].some((l) => new Set(l).size !== l.length)) return { stop: 'a side lists one entry twice' };
  const order = (l) => l.filter((x) => Z.includes(x)); const same = (l) => order(l).join('\n') === Z.filter((x) => l.includes(x)).join('\n'); if (!same(A) || !same(B)) return { stop: 'a side put the list in another order' };
  const name = (x) => (/^[[{(]*\s*(?:id: )?(['"`])(.*?)\1/.exec(x) || [null, null, x])[2]; const fresh = (l) => l.filter((x) => !Z.includes(x)); const names = new Map();
  for (const x of [...Z.filter((y) => A.includes(y) && B.includes(y)), ...new Set([...fresh(A), ...fresh(B)])]) { if (names.has(name(x))) return { stop: `the entry ${name(x).slice(0, 60)} is there in two forms` }; names.set(name(x), x); }
  const cutBoth = Z.filter((x) => !A.includes(x) && !B.includes(x)); if (cutBoth.length && fresh(A).length && fresh(B).length && fresh(A).join() !== fresh(B).join()) return { stop: `both sides took out ${cutBoth[0].slice(0, 60)} and put different entries in` };
  const out = Z.filter((x) => A.includes(x) && B.includes(x)); const add = (l) => { let after = -1; for (const x of l) { const at = out.indexOf(x); if (at >= 0) { after = at; continue; } if (Z.includes(x)) continue; out.splice(after + 1, 0, x); after += 1; } };
  add(B); const beside = out.slice(); out.length = 0; out.push(...Z.filter((x) => A.includes(x) && B.includes(x))); add(A);
  // The other side's new entries, after the entry they followed there, past ours.
  for (const x of fresh(B)) { if (out.includes(x)) continue; let k = beside.indexOf(x) - 1; while (k >= 0 && !out.includes(beside[k])) k -= 1; let at = k < 0 ? 0 : out.indexOf(beside[k]) + 1; while (at < out.length && fresh(A).includes(out[at])) at += 1; out.splice(at, 0, x); }
  return { list: out };
}
// One line both sides changed: joined only where the two differ from the base in its lists alone, or one side alone changed the words around them.
export function joinLine(z, a, b) {
  if (a === b || b === z) return { line: a }; if (a === z) return { line: b };
  const [Z, A, B] = [z, a, b].map(listsOf); if (!Z || !A || !B || !Z.lists.length) return { stop: 'both sides changed the words of this line' };
  if (Z.lists.length !== A.lists.length || Z.lists.length !== B.lists.length) return { stop: 'both sides changed this line, and its lists are not the same ones' };
  const one = (x, y, w) => (x === y || y === w ? x : x === w ? y : null); const end = one(A.end, B.end, Z.end); if (end === null) return { stop: 'both sides changed the words after its list' };
  const lists = []; for (let k = 0; k < Z.lists.length; k++) { const [p, q, r] = [Z.lists[k], A.lists[k], B.lists[k]]; const words = one(q.words, r.words, p.words); if (words === null) return { stop: 'both sides changed the words around its list' };
    if (q.parts.join('\n') === p.parts.join('\n')) { lists.push({ ...r, words }); continue; } if (r.parts.join('\n') === p.parts.join('\n')) { lists.push({ ...q, words }); continue; }
    const j = joinList(p.parts, q.parts, r.parts); if (j.stop) return j; lists.push({ words, bar: p.bar, parts: j.list }); }
  const line = put({ lists, end }); return { line };
}

// -------- A place both sides changed --------
const KEYS = [/^STORIES\[["'][\w-]+["']\]\.\w+ = /, /^\s*\{ framework: '[^']*', code: '[^']*'/, /^\| [A-Z]+\d+[a-z]? \|/, /^"?[A-Z]+\d+"?,/, /^\s*['"]?[\w-]+['"]?: [[{'"\d]/];
const keyOf = (l) => { for (const k of KEYS) { const m = k.exec(l); if (m) return m[0]; } return null; };
const namesIn = (l) => [...l.matchAll(/^(?:export )?(?:const|let|function|class|async function) (\w+)|^\s*['"]?([\w-]+)['"]?: \{|^\s*(?:\{ )?id: '([\w-]+)'|^(#+ .+)$|^\| ([A-Z]+\d+) \|/gm)].map((m) => m[0].trim());
// A place's three texts (ours, the base's, theirs) and the file's text around it: the joined text, or why it stops.
export function joinPlace(file, a, z, b, before, after) {
  if (a === b) return { text: a }; if (a === z) return { text: b }; if (b === z) return { text: a }; const L = (t) => (t ? t.replace(/\n$/, '').split('\n') : []); const [A, Z, B] = [L(a), L(z), L(b)];
  if (!Z.length) { const twice = namesIn(a).filter((n) => namesIn(b).includes(n)); if (twice.length) return { stop: `both sides put in ${twice[0].slice(0, 80)}` };
    if (A[0] === B[0] && A[0].trim().length > 6) return { stop: `both sides put in a block that opens the same way, ${A[0].trim().slice(0, 80)}` };
    const shared = A.filter((l) => l.trim().length > 60 && B.includes(l)); if (shared.length) return { stop: `both sides put in the same line, ${shared[0].trim().slice(0, 80)}` };
    if (parses(file, before + a + b + after)) return { text: a + b }; const tail = after.split('\n');
    for (let k = 1; k <= 4; k++) { const give = tail.slice(0, k).join('\n') + '\n'; if (!/^[\s\])}(;,]*$/.test(give)) break; if (parses(file, before + a + give + b + after)) return { text: a + give + b }; }
    return { stop: 'two new blocks that do not parse one after the other' }; }
  const keyed = [A, Z, B].map((l) => l.map(keyOf)); const allKeyed = keyed.every((k) => k.every(Boolean) && new Set(k).size === k.length);
  if (allKeyed) { const [ka, kz, kb] = keyed; const get = (keys, lines, k) => lines[keys.indexOf(k)]; const out = [];
    for (const k of [...ka, ...kb.filter((x) => !ka.includes(x))]) { const [x, y, w] = [get(ka, A, k), get(kb, B, k), get(kz, Z, k)];
      if (x === undefined || y === undefined) { const have = x ?? y; if (w === undefined) out.push(have); else if (have !== w) return { stop: `one side took out ${k.trim()} and the other changed it` }; continue; }
      if (w === undefined && x !== y) return { stop: `both sides put in ${k.trim()}, each with its own words` }; const j = joinLine(w ?? x, x, y); if (j.stop) return { stop: `${k.trim()}: ${j.stop}` }; out.push(j.line); }
    return { text: out.length ? out.join('\n') + '\n' : '' }; }
  if (A.length === Z.length && B.length === Z.length) { const out = []; for (let k = 0; k < Z.length; k++) { const j = joinLine(Z[k], A[k], B[k]); if (j.stop) return { stop: `${j.stop}: ${Z[k].trim().slice(0, 80)}` }; out.push(j.line); } return { text: out.join('\n') + '\n' }; }
  return { stop: 'both sides changed these lines' };
}

// A file git left with places marked, in its diff3 form: every place joined or left marked with its reason.
const PLACE = /<<<<<<< [^\n]*\n([\s\S]*?)\|\|\|\|\|\|\| [^\n]*\n([\s\S]*?)=======\n([\s\S]*?)>>>>>>> [^\n]*\n/;
export function joinFile(file, text) {
  let done = ''; let rest = text; const stops = []; let joined = 0; const ours = (t) => t.replace(new RegExp(PLACE, 'g'), '$1');
  for (;;) { const m = PLACE.exec(rest); if (!m) break; const before = done + rest.slice(0, m.index); const after = rest.slice(m.index + m[0].length); const r = joinPlace(file, m[1], m[2], m[3], ours(before), ours(after));
    if (r.stop) { stops.push({ line: before.split('\n').length, why: r.stop, a: m[1], b: m[3] }); done = before + m[0]; } else { joined += 1; done = before + r.text; } rest = after; }
  return { text: done + rest, stops, joined };
}

// -------- What must hold after a join --------
// A list on one line with a name twice, and a name declared twice at a file's top, each only where no side had it.
const twiceIn = (text) => { const out = new Set(); for (const l of text.split('\n')) { if (l.length > 20000 || !/\[/.test(l)) continue; for (const m of l.matchAll(/\[((?:\s*'[^'\\]+'\s*,)+\s*'[^'\\]+'\s*,?\s*)\]/g)) { const x = m[1].split(',').map((y) => y.trim()).filter(Boolean); const d = x.find((y, k) => x.indexOf(y) !== k); if (d && x.every((y) => /^'[\w-]+'$/.test(y))) out.add(`${(keyOf(l) || l.trim().slice(0, 50)).trim()} lists ${d} twice`); } } return out; };
const declaredTwice = (file, text) => { if (!/\.(mjs|jsx)$/.test(file)) return new Set(); const seen = new Set(); const out = new Set(); for (const m of text.matchAll(/^(?:export )?(?:async )?(?:const|let|function|class) (\w+)/gm)) { if (seen.has(m[1])) out.add(`${m[1]} is declared twice`); seen.add(m[1]); } return out; };
export function faultsAfter(file, text, sides) {
  const out = []; if (/^(?:<<<<<<<|>>>>>>>|\|\|\|\|\|\|\|) /m.test(text)) out.push('a mark is left'); else if (!parses(file, text)) out.push('it does not parse');
  for (const read of [twiceIn, (t) => declaredTwice(file, t)]) { const was = sides.map(read); for (const f of read(text)) if (!was.some((w) => w.has(f))) out.push(f); }
  return out;
}
// The app's own checks, on the joined tree: the graph, the orders, and every bank answering from its choices (seconds, since dealing is quick).
async function appFaults(root) {
  const file = join(root, 'src/logic.mjs'); if (!existsSync(file)) return []; const L = await import(pathToFileURL(file).href + '?' + Date.now()); if (!L.COURSES || !L.checkPrerequisiteGraph) return []; const out = [...L.checkPrerequisiteGraph()].map(String);
  for (const c of L.COURSES) { const orders = c.modules.map((m) => m.order).sort((x, y) => x - y); orders.forEach((o, i) => { if (o !== undefined && o !== i + 1 && (i === 0 || orders[i - 1] === i)) out.push(`${c.id}: no module, or two, in place ${i + 1} (${c.modules.filter((m) => m.order === o).map((m) => m.id).join(' and ')} in place ${o})`); }); }
  const banks = [...new Set(L.COURSES.flatMap((c) => c.modules.flatMap((m) => m.generators || [])))];
  for (const g of banks) for (let s = 1; s <= 60; s++) { let q; try { q = L.generateQuestion(g, s); } catch (e) { out.push(`${g} seed ${s}: ${e.message}`); break; } if (q.type === 'choice' && Array.isArray(q.choices) && !q.choices.includes(q.answer)) { out.push(`${g} seed ${s}: its answer is not among its choices`); break; } }
  console.log(`the app's checks: the graph, ${L.COURSES.length} courses' orders and ${banks.length} banks read`); return out;
}

// -------- The joining --------
async function main(argv, root = process.cwd()) {
  const git = (...a) => spawnSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28 }); const trailer = []; const branches = []; let go = false;
  for (let i = 0; i < argv.length; i++) { if (argv[i] === '--trailer') trailer.push(argv[++i] || ''); else if (argv[i] === '--continue') go = true; else if (argv[i].startsWith('--')) { console.log(`unknown flag ${argv[i]}`); return 2; } else branches.push(argv[i]); }
  const merging = git('rev-parse', '-q', '--verify', 'MERGE_HEAD').status === 0; 
  if (!go && !branches.length) { console.log('usage: node tools/join-branches.mjs <branch> [<branch> ...] [--trailer "<line>"] | --continue [<branches left>] | --selftest'); return 2; }
  if (go !== merging) { console.log(go ? 'no join is under way, so there is nothing to continue' : 'a join is under way: settle it and run with --continue, or git merge --abort'); return 2; }
  if (!go && git('status', '--porcelain', '--untracked-files=no').stdout.trim()) { console.log('there are uncommitted changes: commit them first'); return 2; }
  for (const b of branches) if (git('rev-parse', '-q', '--verify', `${b}^{commit}`).status !== 0) { console.log(`no branch is named ${b}`); return 2; }
  // Checks the joined files and commits, or says why not.
  const finish = () => { const theirs = git('rev-parse', 'MERGE_HEAD').stdout.trim(); const files = git('diff', '--name-only', 'HEAD').stdout.split('\n').filter((f) => f && !BUILT.includes(f) && existsSync(join(root, f)) && /\.(mjs|jsx|js|json|md|csv|sh|txt)$/.test(f)); const bad = [];
    for (const f of files) for (const w of faultsAfter(f, readFileSync(join(root, f), 'utf8'), [`HEAD:${f}`, `${theirs}:${f}`].map((x) => git('show', x).stdout || ''))) bad.push(`${f}: ${w}`);
    if (bad.length) { console.log(`STOPPED, nothing committed:\n  ${bad.join('\n  ')}\nmend them, then: node tools/join-branches.mjs --continue`); return false; }
    git('add', '-u'); const name = (git('name-rev', '--name-only', '--refs=refs/heads/*', theirs).stdout.trim() || theirs.slice(0, 9)); const c = git('commit', '-q', '-m', `Merge ${name}`, ...(trailer.length ? ['-m', trailer.join('\n')] : [])); if (c.status !== 0) { console.log(c.stdout + c.stderr); return false; }
    console.log(`${name} joined, ${files.length} files read: ${git('log', '-1', '--format=%h').stdout.trim()}`); return true; };
  if (go && !finish()) return 1;
  for (const b of branches) { const r = git('merge', '--no-commit', '--no-ff', b); if (/Already up to date/.test(r.stdout)) { console.log(`${b}: already in`); continue; }
    if (git('rev-parse', '-q', '--verify', 'MERGE_HEAD').status !== 0) { console.log(`${b}: git could not begin the merge: ${r.stderr.trim()}`); return 1; }
    const stops = []; for (const f of git('diff', '--name-only', '--diff-filter=U').stdout.split('\n').filter(Boolean)) {
      if (BUILT.includes(f)) { git('checkout', '--ours', '--', f); git('add', f); continue; }
      const stages = new Set(git('ls-files', '-u', '--', f).stdout.split('\n').filter(Boolean).map((l) => l.split(/\s+/)[2])); if (!(stages.has('2') && stages.has('3'))) { stops.push(`${f}: one side took the file out and the other changed it`); continue; }
      git('checkout', '--conflict=diff3', '--', f); const j = joinFile(f, readFileSync(join(root, f), 'utf8')); writeFileSync(join(root, f), j.text); if (j.joined) console.log(`${f}: ${j.joined} place${j.joined === 1 ? '' : 's'} joined`);
      const show = (t) => t.split('\n').slice(0, 3).join('\n      ').slice(0, 400); for (const s of j.stops) stops.push(`${f} line ${s.line}: ${s.why}\n    ours:   ${show(s.a)}\n    theirs: ${show(s.b)}`); if (!j.stops.length) git('add', f); }
    if (stops.length) { console.log(`STOPPED at ${b}, ${stops.length} place${stops.length === 1 ? '' : 's'} for a person:\n  ${stops.join('\n  ')}\nsettle them, then: node tools/join-branches.mjs --continue${branches.slice(branches.indexOf(b) + 1).map((x) => ` ${x}`).join('')}`); return 1; }
    if (!finish()) return 1; }
  const app = await appFaults(root); if (app.length) { console.log(`JOINED, and the app's checks found ${app.length}:\n  ${app.slice(0, 20).join('\n  ')}`); return 1; }
  console.log('all joined; build the page again, and run the whole rules test (node tools/rules-block.mjs --groups 3) before anybody reads'); return 0;
}

// -----------------------------------------------------------------------------------------------------------------
// The self-test: made repositories in a temporary folder, each with a base and two branches, joined by this tool run as a person runs it.
// -----------------------------------------------------------------------------------------------------------------
async function selfTest() {
  let passed = 0; let failed = 0; const ok = (name, cond, info) => { if (cond) { passed += 1; console.log('PASS - ' + name); } else { failed += 1; console.log('FAIL - ' + name + (info === undefined ? '' : '  ' + JSON.stringify(info).slice(0, 900))); } };
  const dir = mkdtempSync(join(tmpdir(), 'join-branches-')); const me = process.argv[1]; let n = 0;
  // One join: base, ours and theirs are each a file's text by its name; hand settles what stopped it, and the tool goes on.
  const run = (base, ours, theirs, hand = null) => { const at = join(dir, `r${n += 1}`); mkdirSync(at); const git = (...a) => spawnSync('git', ['-c', 'user.name=Made', '-c', 'user.email=made@example.invalid', '-c', 'commit.gpgsign=false', ...a], { cwd: at, encoding: 'utf8' });
    const write = (files) => { for (const [f, t] of Object.entries(files)) { mkdirSync(join(at, f, '..'), { recursive: true }); writeFileSync(join(at, f), t); } git('add', '-A'); };
    git('init', '-q', '-b', 'main'); for (const [k, v] of [['user.name', 'Made'], ['user.email', 'made@example.invalid'], ['commit.gpgsign', 'false']]) git('config', k, v); write(base); git('commit', '-qm', 'base'); git('checkout', '-qb', 'theirs'); write(theirs); git('commit', '-qm', 'theirs'); git('checkout', '-q', 'main'); write(ours); git('commit', '-qm', 'ours');
    const go = (...a) => spawnSync(process.execPath, [me, ...a], { cwd: at, encoding: 'utf8' }); const r = go('theirs'); const read = () => Object.fromEntries(Object.keys(base).map((f) => [f, readFileSync(join(at, f), 'utf8')])); const got = { status: r.status, out: r.stdout + r.stderr, files: read() };
    if (hand) { write(hand); const c = go('--continue'); got.then = { status: c.status, out: c.stdout + c.stderr, files: read() }; } got.commits = Number(git('rev-list', '--count', '--merges', 'HEAD').stdout); return got; };
  const one = (f, z, a, b, hand) => { const r = run({ [f]: z }, { [f]: a }, { [f]: b }, hand && { [f]: hand }); return { ...r, text: r.files[f] }; };
  // 1. A standard's list and a check's cases: each side's names, each once, commas kept (sep.py put back the ones uni.py dropped).
  const row = (ids) => `const PLAN = [\n  { framework: 'TEKS', code: '1.2.A', moduleIds: [${ids}] },\n];\n`;
  const lists = one('src/plan.mjs', row("'one', 'two', 'three'"), row("'one', 'four', 'two', 'three', 'five'"), row("'one', 'three', 'six', 'five'"));
  ok('a standard both sides added lessons to, one taking a lesson out, is joined name by name, a name both put in listed once', lists.status === 0 && lists.commits === 1 && lists.text === row("'one', 'four', 'three', 'five', 'six'"), lists);
  // 2. The first fault: a pattern's alternatives, cut in half by a join word by word.
  const pat = (x) => `const ROOMY = /^(?:${x})$/;\n`; const alts = one('t.mjs', pat('icon:cat|icon:dog'), pat('icon:cat|icon:dog|icon:pig~pen'), pat('icon:cat|icon:dog|icon:pig~mud|icon:hen'));
  ok("a pattern both sides added alternatives to keeps every alternative whole (QRS3_ROOMY's two, cut and joined wrongly in pass QW)", alts.status === 0 && alts.text === pat('icon:cat|icon:dog|icon:pig~pen|icon:pig~mud|icon:hen'), alts);
  const altsBoth = one('t.mjs', pat('icon:cat|icon:dog'), pat('icon:cat|icon:dog~sit'), pat('icon:cat|icon:dog~run')); ok('an alternative both sides changed stops it', altsBoth.status === 1 && altsBoth.commits === 0 && /put different entries in/.test(altsBoth.out), altsBoth);
  // 3. The second fault: a row of words both sides changed, whose words ran together.
  const mark = (x) => `| Row | Words |\n|---|---|\n| A300 | ${x} |\n| A301 | Another row. |\n`; const words = one('docs/EARMARKS.md', mark('The lamp waits.'), mark('The lamp waits, and the hoop.'), mark('The lamp is drawn.'), mark('The lamp is drawn, and the hoop waits.'));
  ok('a row of words both sides changed stops it, both sides shown, nothing committed, and settled by hand it goes on', words.status === 1 && /docs\/EARMARKS\.md line 3: \| A300 \|: both sides changed the words/.test(words.out) && /ours: +\| A300 \| The lamp waits, and the hoop/.test(words.out) && /<<<<<<< /.test(words.text) && words.then.status === 0 && words.commits === 1 && words.then.files['docs/EARMARKS.md'] === mark('The lamp is drawn, and the hoop waits.'), words);
  const early = one('docs/EARMARKS.md', mark('The lamp waits.'), mark('The lamp waits, and the hoop.'), mark('The lamp is drawn.'), '<<<<<<< HEAD\nx\n'); ok('--continue with a mark left in the file commits nothing', early.then.status === 1 && /a mark is left/.test(early.then.out) && early.commits === 0, early.then);
  // 4. The third fault: a name listed twice, put there by a hand that settled a stop.
  const twice = one('src/plan.mjs', row("'one', 'two'"), row("'two', 'one'"), row("'one', 'two', 'three'"), row("'two', 'one', 'three', 'one'")); ok('a list one side put in another order stops it, and a hand that then lists a name twice is refused', twice.status === 1 && /another order/.test(twice.out) && twice.then.status === 1 && /lists 'one' twice/.test(twice.then.out) && twice.commits === 0, twice);
  // 5. Two new blocks at one spot, with the closing line git keeps once; the same name in both; a new line between two keyed rows.
  const block = (k) => `{ // ${k}\n  const ${k} = 1;\n  ok('${k}', ${k});\n}\n`; const file = (...k) => `const ok = () => {};\n${k.map(block).join('')}// the end\n`; const blocks = one('b.mjs', file(), file('ours'), file('theirs'));
  ok('two new blocks at one spot are kept whole, ours first', blocks.status === 0 && blocks.text === file('ours', 'theirs'), blocks);
  const inside = (...k) => `const T = {\n  a: {\n    v: 1,\n  },\n${k.map((x) => `  ${x}: {\n    v: 1,\n  },\n`).join('')}};\n`; const shut = one('c.mjs', inside(), inside('bee'), inside('cow')); ok('two new entries that share their closing lines are each closed', shut.status === 0 && shut.text === inside('bee', 'cow'), shut);
  const both = one('b.mjs', file(), file('same'), file('same').replace('= 1', '= 2')); ok('one name put in by both sides, each in its own words, stops it', both.status === 1 && both.commits === 0, both);
  const line = one('d.mjs', 'const LIMIT = 100;\n', 'const LIMIT = 120;\n', 'const LIMIT = 150;\n'); ok('a number both sides changed stops it', line.status === 1 && /LIMIT = 120/.test(line.out) && /LIMIT = 150/.test(line.out), line);
  const led = (...k) => `| Serial | Prompt |\n|---|---|\n${k.map(([s, t]) => `| ${s} | ${t} |`).join('\n')}\n`; const rows = one('docs/L.md', led(['S1', 'a'], ['S2', 'b']), led(['S1', 'A'], ['S2', 'b'], ['S3', 'c']), led(['S1', 'a'], ['S2', 'B'], ['S4', 'd'])); ok('ledger rows are joined by their serials: each side\'s changed row and each side\'s new one', rows.status === 0 && rows.text === led(['S1', 'A'], ['S2', 'B'], ['S3', 'c'], ['S4', 'd']), rows);
  // 6. The app's own checks after the join: a module whose order is not its place, and a bank that answers from outside its choices.
  const app = (mods, bank = "['x', 'y']") => `export const COURSES = [{ id: 'c-1', modules: [\n${mods.map((m, i) => `  { id: '${m}', order: ${m === 'late' ? 9 : i + 1}, generators: ['g-${m}'] },\n`).join('')}] }];\nexport const checkPrerequisiteGraph = () => [];\nexport const generateQuestion = (g) => ({ type: 'choice', choices: ${bank}, answer: 'x' });\n`;
  const good = run({ 'src/logic.mjs': app(['a']) }, { 'src/logic.mjs': '// ours\n' + app(['a']) }, { 'src/logic.mjs': app(['a', 'b']) }); const late = run({ 'src/logic.mjs': app(['a']) }, { 'src/logic.mjs': '// ours\n' + app(['a']) }, { 'src/logic.mjs': app(['a', 'late'], "['y', 'z']") });
  ok("the app's own checks are run on the joined tree: a right one passes, and a module numbered past its place and a bank whose answer is not among its choices are named", good.status === 0 && /2 banks read/.test(good.out) && late.status === 1 && /no module, or two, in place 2 \(late in place 9\)/.test(late.out) && /g-late seed 1: its answer is not among its choices/.test(late.out), { good, late });
  // 7. Refused: nothing named, a branch that is not there, --continue with no join under way, an unknown flag.
  const bad = [[], ['nobody'], ['--continue'], ['--force']].map((a) => spawnSync(process.execPath, [me, ...a], { cwd: join(dir, 'r1'), encoding: 'utf8' }).status); ok('a bad request is refused before anything is touched', bad.every((s) => s === 2), bad);
  rmSync(dir, { recursive: true, force: true }); console.log(`${passed} passed, ${failed} failed`); return failed ? 1 : 0;
}

if (process.argv[1] && process.argv[1].endsWith('join-branches.mjs')) process.exitCode = process.argv.includes('--selftest') ? await selfTest() : await main(process.argv.slice(2));
