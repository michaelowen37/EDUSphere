// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// Where the standalone page keeps a classroom's records (pass OA, Mikey's answer to Q135 (a); tools/store-shim.mjs). In plain terms: the
// page now keeps each record in the browser's IndexedDB instead of localStorage, behind the same window.storage the screens call, and
// moves what an older build left in localStorage once. This test runs that in a real browser (Chromium), on pages served from this
// machine the way GitHub Pages serves them (an http address), each case in a fresh browser profile, and holds:
//   1. The contract on IndexedDB: set then get gives back the very words, in IndexedDB and not in localStorage; a missing key throws; a
//      value that is not a string is kept as its string, as localStorage keeps it; delete removes; list gives the keys of a prefix.
//   2. The move: every record key (a learner whose record holds every kind of letter, the roster, the educator, a page's colors) is in
//      IndexedDB word for word, read back through window.storage, and gone from localStorage; the device settings the screens keep in
//      localStorage on purpose (the theme, the place on the page, the story pace, a dismissed note) and another site's key stay there,
//      untouched; the move is marked done. On a localStorage too full for the mark (the case the move is for) it is still marked.
//   3. A failed copy keeps everything: a copy that fails, a read-back that differs, or a database that will not open leaves localStorage
//      exactly as it was, unmarked, the database holding none of it, and the visit goes on in localStorage, its get, set, list and
//      delete on localStorage as every build had them; the next load moves it.
//   4. After the move: a database that will not open makes every call fail and writes nothing to localStorage; a key an older copy of
//      the app wrote to localStorage since is moved when the database lacks it and left in both places when the database holds it with
//      other words; a move cut off after its mark is finished; a key changed in localStorage while the move ran stays there.
//   5. The host's own storage untouched: on a page that already has a window.storage, as the claude.ai preview does, the page's script
//      leaves it, its localStorage and its databases alone, and defines no request to keep storage.
//   6. The request to keep storage: asked once for each way the app is opened (a tab, then the Home Screen), never again, nothing shown;
//      not asked where the browser already keeps the site's storage.
//   7. Robustness: the move is made inside the browser's lock, and still made where the lock is refused; a lost connection is opened
//      again; another tab's upgrade is never held up; a database a later build left at a newer version is refused at once, and one that
//      never answers is given up after ten seconds. A watchdog closes the browser if the test runs past its time (a call that never
//      answers), so a hang ends as a failure.
//   Since round one's code read (pass OA): a missing key's answer is marked, apart from every failure (MF1, sections 1, 3 and 4); the
//   move's mark is kept in the database too and read from either (SC5, sections 2 to 4); a lost connection is opened again under each
//   name the retry reads (SC3) and the lock is asked for only with something to move, its wait limited (SC2, section 7); and section 9
//   runs a read that fails on the real page (MF1 and MF2).
// Each check's mistake is planted in the page's script (PLANTS, beside the checks) and caught, so a check that could not fail is named.
// Run: ./build.sh && node tests/e2e/storage-move.mjs (about two and a half minutes; the build only for the real page's parts, sections 8
// and 9), or node tests/e2e/storage-move.mjs --shim for sections 1 to 7 alone (about 41 seconds, most of them the waits for a database
// that never answers and for a lock that is never let go).
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
const G = execSync('npm root -g').toString().trim(); const { chromium } = createRequire(import.meta.url)(`${G}/playwright`);
const S = await import('../../tools/store-shim.mjs');
let passed = 0, failed = 0;
const ok = (name, cond, info) => { if (cond) { passed++; console.log('PASS - ' + name); } else { failed++; console.log('FAIL - ' + name + (info !== undefined ? '  ' + JSON.stringify(info).slice(0, 700) : '')); } };

// Each mistake a check names, planted in the page's script: one exact swap, which must find its words once.
const swap = (text, from, to) => { const at = text.indexOf(from); if (at < 0 || text.indexOf(from, at + 1) >= 0) throw new Error(`swap: ${from.slice(0, 50)} found ${at < 0 ? 'nowhere' : 'twice'}`); return text.slice(0, at) + to + text.slice(at + from.length); };
const PLANTS = {
  hostReplaced: ["if (window.storage && typeof window.storage.set === 'function') return;", ''],
  noReadBack: ['if (back[done[i]] !== values[done[i]]) throw', 'if (false) throw'],
  settingsMoved: [`DEVICE = ${JSON.stringify(S.DEVICE_KEYS)}`, 'DEVICE = []'],
  emptyAfterMove: ['return movedAlready() ? onNone : onLocal;', 'return onLocal;'],
  conflictOverwritten: ['if (there !== undefined && was) { kept[k] = true; return; }', ''],
  fullNotMarked: ['if (!lsMarked && !lsSet(MOVED, new Date().toISOString())) { clear(); lsSet(MOVED, new Date().toISOString()); }', 'if (!lsMarked) lsSet(MOVED, new Date().toISOString());'],
  clearUnchecked: ['if (lsGet(k) === values[k]) lsRemove(k);', 'lsRemove(k);'],
  askedEveryTime: ['if (asked.indexOf(way) >= 0) return Promise.resolve(false);', ''],
  moveNotLocked: ['var locked = Promise.resolve().then(function () { return navigator.locks.request(LOCK, go); })', 'var locked = Promise.resolve().then(go)'],
  lostNotReopened: ['conn = null; return run(mode, work);', 'return run(mode, work);'],
  upgradeHeld: ['db.onversionchange = function () { db.close(); conn = null; };', ''],
  sameWordsKept: ['if (there === values[k]) return;', ''],
  failedMoveMadeAgain: ['.catch(function (e) { if (ran || late) throw e; return go(); })', '.catch(function () { return go(); })'],
  // Since round one's code read (pass OA): the missing key's mark (MF1), the lock asked only with something to move and its wait's
  // limit (SC2), and the retry's three error names each (SC3).
  missingUnmarked: ["function missing() { var e = new Error('not found'); e.missing = true; return e; }", "function missing() { var e = new Error('not found'); return e; }"],
  lockAlways: ['var move = recordKeys().length ? oneTab(moveAll) : moveAll();', 'var move = oneTab(moveAll);'],
  lockWaitUnlimited: ['return Promise.race([locked, limit]);', 'return locked;'],
  lateMoveMade: ["function go() { if (late) throw new Error('the move waited too long for its lock'); ran = true; return fn(); }", 'function go() { ran = true; return fn(); }'],
  retryNoInvalidStateError: ["e.name !== 'InvalidStateError' && ", ''],
  retryNoUnknownError: ["e.name !== 'UnknownError' && ", ''],
  retryNoTransactionInactiveError: [" && e.name !== 'TransactionInactiveError'", ''],
  // The move's mark kept in the database as well and read from either (SC5).
  dbMarkUnwritten: ["if (dbMarked) return done;\n      return again('readwrite', function (s) { s.put(new Date().toISOString(), MOVED); }).then(function () { dbMarked = true; return done; });", 'return done;'],
  dbMarkUnread: ["m.onsuccess = function () { if (typeof m.result === 'string') { dbMarked = true; was = true; } };", 'm.onsuccess = function () {};'],
  failedMoveLsOnly: ['return movedAlready() || dbMarked ? onIdb : onLocal;', 'return movedAlready() ? onIdb : onLocal;'],
};
const script = (plant) => (plant ? swap(S.STORE_SCRIPT, ...PLANTS[plant]) : S.STORE_SCRIPT);

// Faults put in the browser before the page's script runs, named in the page's address (?fault=a,b).
const FAULTS = () => {
  const faults = (new URLSearchParams(location.search).get('fault') || '').split(',');
  const has = (f) => faults.includes(f);
  const P = IDBObjectStore.prototype; window.__realOpen = IDBFactory.prototype.open; // the test's own reads use the real open
  if (has('put-fails')) P.put = function () { throw new DOMException('planted: the copy fails', 'QuotaExceededError'); };
  if (has('put-once')) { const put = P.put; let once = true; P.put = function (...a) { if (once) { once = false; throw new DOMException('planted: the first copy fails', 'QuotaExceededError'); } return put.apply(this, a); }; }
  if (has('readback-differs')) { const get = P.get; P.get = function (k) { return get.call(this, this.transaction.mode === 'readonly' ? k + '\u0000planted' : k); }; }
  if (has('ls-race')) { const get = P.get; let once = true; P.get = function (k) { if (once && this.transaction.mode === 'readonly') { once = false; localStorage.setItem('edusphere_v1_roster', '{"students":[],"planted":"written while the move ran"}'); } return get.call(this, k); }; }
  if (has('open-throws')) IDBFactory.prototype.open = function () { throw new DOMException('planted: no database here', 'SecurityError'); };
  if (has('open-hangs')) IDBFactory.prototype.open = function () { return {}; };
  // A lost connection, under each name the retry reads (SC3): InvalidStateError, Safari's UnknownError (WebKit bug 201483) and
  // TransactionInactiveError, each its own fault.
  const LOST = { 'conn-lost': 'InvalidStateError', 'conn-lost-unknown': 'UnknownError', 'conn-lost-inactive': 'TransactionInactiveError' };
  for (const [f, name] of Object.entries(LOST)) if (has(f)) { const tx = IDBDatabase.prototype.transaction; const dead = new WeakSet(); IDBDatabase.prototype.transaction = function (...a) { if (window.__eduKill) { window.__eduKill = false; dead.add(this); } if (dead.has(this)) throw new DOMException('planted: the connection was lost', name); return tx.apply(this, a); }; }
  // The next window.__eduFailReads read transactions throw Safari's lost-connection error, writes untouched (MF1, the real page's case).
  if (has('reads-fail')) { const tx = IDBDatabase.prototype.transaction; window.__eduFailReads = 0; IDBDatabase.prototype.transaction = function (names, mode, ...rest) { if ((mode || 'readonly') === 'readonly' && window.__eduFailReads > 0) { window.__eduFailReads--; throw new DOMException('planted: Connection to Indexed Database server lost. Refresh the page to try again.', 'UnknownError'); } return tx.call(this, names, mode, ...rest); }; }
  if (has('locks-record') && navigator.locks) { const req = navigator.locks.request.bind(navigator.locks); window.__lockNames = []; navigator.locks.request = (name, ...rest) => { window.__lockNames.push(name); const fn = rest[rest.length - 1]; return req(name, (lock) => { window.__inLock = true; return Promise.resolve(fn(lock)).finally(() => { window.__inLock = false; }); }); };
    const put = P.put; window.__putsInLock = 0; window.__putsOutside = 0; P.put = function (...a) { if (window.__inLock) window.__putsInLock++; else window.__putsOutside++; return put.apply(this, a); }; }
  if (has('locks-refuse') && navigator.locks) navigator.locks.request = () => Promise.reject(new DOMException('planted: no locks here', 'SecurityError'));
  if (has('persist') || has('persist-kept')) { window.__persistCalls = 0; navigator.storage.persisted = () => Promise.resolve(has('persist-kept')); navigator.storage.persist = () => { window.__persistCalls++; return Promise.resolve(false); }; }
  if (has('home')) { const mm = window.matchMedia.bind(window); window.matchMedia = (q) => (/display-mode: standalone/.test(q) ? { matches: true, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} } : mm(q)); }
  // An app opened from a Mac's Dock, by navigator.standalone (macOS Sonoma's, WebKit bug 257776), and an iPad by its touch points (an iPad's
  // Safari reports five, where this browser's touch emulation reports one), each as that device's browser reports it (pass OB).
  if (has('standalone')) Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true, configurable: true });
  if (has('ipad-touch')) Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => 5, configurable: true });
  if (has('host')) { const kept = new Map(); window.__hostStorage = { get: async (k) => { if (!kept.has(k)) throw new Error('not found'); return { key: k, value: kept.get(k), shared: false }; }, set: async (k, v) => { kept.set(k, v); return { key: k, value: v, shared: false }; }, delete: async (k) => { kept.delete(k); return { key: k, deleted: true, shared: false }; }, list: async () => ({ keys: [...kept.keys()], shared: false }) }; window.storage = window.__hostStorage; }
};

// The page as every build before pass OA wrote its storage (tools/build-site.mjs, word for word), for the real page's upgrade below.
const OLD_STORAGE = `// Storage on the browser's own localStorage, with the contract the app expects:
// get throws when a key is missing, set and delete return what they did, list filters by prefix.
// Everything a student does lives here, on this device, and nowhere else.
window.storage = {
  get: async function (k) { var v = localStorage.getItem(k); if (v === null) throw new Error('not found'); return { key: k, value: v, shared: false }; },
  set: async function (k, v) { localStorage.setItem(k, v); return { key: k, value: v, shared: false }; },
  delete: async function (k) { localStorage.removeItem(k); return { key: k, deleted: true, shared: false }; },
  list: async function (p) { var keys = []; for (var i = 0; i < localStorage.length; i++) { var key = localStorage.key(i); if (key.indexOf(p || '') === 0) keys.push(key); } return { keys: keys, prefix: p, shared: false }; },
};`;
// --shim runs sections 1 to 7 alone, which read tools/store-shim.mjs itself and need no build (tools/undo-alone.mjs runs it for each of
// the script's lines); without it the built page is read too, and must carry the script word for word.
const SHIM_ONLY = process.argv.includes('--shim');
// --notes runs the notes' cases alone (pass OB): section 8's Home Screen note and Dock note on the page as built, about two and a half
// minutes, without sections 1 to 7, section 8's move and section 9 (tools/undo-alone.mjs runs it for each part of the notes' screen code).
const NOTES_ONLY = !SHIM_ONLY && process.argv.includes('--notes');
const built = SHIM_ONLY ? '' : readFileSync('index.html', 'utf8');
// The built page carries the storage script once, word for word, where the old block stood; without it the old page is the page as built
// and section 8's checks fail on it, by name.
const carries = !SHIM_ONLY && built.split(S.STORE_SCRIPT).length === 2 && !built.includes(OLD_STORAGE);
if (!SHIM_ONLY) ok("index.html carries the page's storage script (tools/store-shim.mjs) once, word for word, and not the old localStorage block", carries);
const PAGES = SHIM_ONLY ? {} : { '/index.html': built, '/old.html': carries ? swap(built, S.STORE_SCRIPT, OLD_STORAGE) : built };

// The pages, served from this machine: a blank page of the same address to seed storage from, the page's script alone, and the page
// as built and as the build before it. The service worker is left out (a 404, which the page already allows), since it caches pages
// and not records; the page's other files (its icons and manifest) come from the tree.
const server = createServer((req, res) => {
  const [path, query] = String(req.url).split('?'); const params = new URLSearchParams(query || '');
  if (path === '/blank.html') { res.writeHead(200, { 'content-type': 'text/html' }); res.end('<!doctype html><title>blank</title>'); return; }
  if (path === '/shim.html') { res.writeHead(200, { 'content-type': 'text/html' }); res.end(`<!doctype html><title>shim</title><script>${script(params.get('plant'))}</script>`); return; }
  if (PAGES[path]) { res.writeHead(200, { 'content-type': 'text/html' }); res.end(PAGES[path]); return; }
  if (path === '/app.js' && !SHIM_ONLY) { res.writeHead(200, { 'content-type': 'text/javascript' }); res.end(readFileSync('app.js')); return; }   // the page's code file (2026-12-09)
  if (/^\/(icons\/[\w-]+\.png|manifest\.webmanifest)$/.test(path) && existsSync('.' + path)) { res.writeHead(200); res.end(readFileSync('.' + path)); return; }
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
// A call to window.storage that never answers would hold the test for ever (a lost resolve or reject in the page's script): past this
// time the browser is closed, every waiting call fails with it, and the run ends failed, so a hang reads as a failure, never a pass.
// Since round one's code read's fixes (pass OA) the run takes about 41 seconds with --shim and, since pass OB's Mac cases, four to
// four and a half minutes whole (245 and 271 seconds on engineer S's machine, shared by several agents) and about two and a half with --notes
// (136), so the watch is 120, 480 and 300 seconds, room for a machine shared by several agents.
const WATCH_MS = SHIM_ONLY ? 120000 : NOTES_ONLY ? 300000 : 480000;
const watchdog = setTimeout(() => { failed++; console.log(`FAIL - the test did not finish within ${WATCH_MS / 1000} seconds: a call to window.storage never answered`); browser.close().catch(() => {}); server.close(); }, WATCH_MS);

// Words with every kind of letter a record can hold, so byte for byte means byte for byte: accents, an emoji outside the basic plane,
// quotes, a backslash, a new line, a tab, the line separator and a no-break space.
const TRICKY = JSON.stringify({ version: 1, name: 'S-1042', createdAt: '2026-09-10T15:00:00.000Z', events: [{ type: 'attempt_completed', prompt: 'Zoë’s café: "¿Qué?" \\ ok\n\tnext line 🦊  end' }] });
const SEED = {
  edusphere_v1_learner_s_1042: TRICKY,
  edusphere_v1_roster: JSON.stringify({ version: 1, students: [{ id: 'S-1042', label: 'Ava', active: true }] }),
  edusphere_v1_educator: JSON.stringify({ pin: '2849506', recovery: '1111-2222-3333-4444' }),
  'edusphere_v1_coloring:S-1042': JSON.stringify({ page1: [[1, 2, 3]] }),
  edusphere_v1_quickchecks: 'on',
};
const SETTINGS = { edusphere_v1_theme: 'light', edusphere_v1_where: JSON.stringify({ name: 'S-1042', screen: 'overview' }), 'edusphere-story-pace': 'slow', 'edu-remembrance-hidden-911-2026': '1', 'edusphere-home-screen-note': 'seen', 'another-app-on-this-site': 'theirs' };

// One case in a fresh profile: storage seeded from the blank page (localStorage, and the database as an earlier load left it), then the
// page's script loaded with its faults and plant, and what both stores hold once its first answer has come.
const readIdb = () => new Promise((resolve) => { const r = (window.__realOpen || IDBFactory.prototype.open).call(indexedDB, 'edusphere'); let fresh = false;
  r.onupgradeneeded = () => { fresh = true; r.transaction.abort(); };
  r.onerror = () => resolve(fresh ? null : 'error');
  r.onsuccess = () => { const db = r.result; if (!db.objectStoreNames.contains('records')) { db.close(); resolve({}); return; } const out = {}; const tx = db.transaction('records', 'readonly'); const c = tx.objectStore('records').openCursor();
    c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } }; tx.oncomplete = () => { db.close(); resolve(out); }; }; });
const writeIdb = ([values, version = 1]) => new Promise((resolve, reject) => { const r = indexedDB.open('edusphere', version); r.onupgradeneeded = () => r.result.createObjectStore('records');
  r.onsuccess = () => { const db = r.result; const tx = db.transaction('records', 'readwrite'); for (const [k, v] of Object.entries(values)) tx.objectStore('records').put(v, k); tx.oncomplete = () => { db.close(); resolve(true); }; tx.onabort = () => reject(tx.error); }; r.onerror = () => reject(r.error); });
const allLocal = () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; };
async function visit({ local = {}, idb = null, fault = [], plant = null, wait = 'ready', ctx = null, keep = false } = {}) {
  const c = ctx || await browser.newContext(); if (!ctx) await c.addInitScript(FAULTS);
  const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  if (!ctx) { await p.goto(`${ORIGIN}/blank.html`); await p.evaluate((o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); }, local); if (idb) await p.evaluate(writeIdb, [idb, fault.includes('idb-newer') ? 2 : 1]); }
  await p.goto(`${ORIGIN}/shim.html?fault=${fault.join(',')}${plant ? `&plant=${plant}` : ''}`);
  // Waiting for any answer from window.storage waits for the move, since every call waits for it.
  const first = wait === 'ready' ? await p.evaluate(async () => { try { return (await window.storage.get('edusphere_v1_learner_s_1042')).value; } catch (e) { return 'threw: ' + e.message; } }) : null;
  const state = { first, local: await p.evaluate(allLocal), idb: await p.evaluate(readIdb), errors };
  if (!keep) { await p.close(); if (!ctx) await c.close(); return state; }
  return { ...state, p, c };
}
const has = (store, values) => !!store && Object.entries(values).every(([k, v]) => store[k] === v);
const lacks = (store, keys) => !store || keys.every((k) => !(k in store));
const RECORD_KEYS = Object.keys(SEED);
// Since SC5 a move marks the database as well, under a key outside the records' prefix.
const movedRight = (r) => has(r.idb, SEED) && lacks(r.local, RECORD_KEYS) && has(r.local, SETTINGS) && typeof r.local[S.MOVED_KEY] === 'string' && typeof r.idb[S.MOVED_KEY] === 'string' && !S.MOVED_KEY.startsWith(S.RECORD_PREFIX) && r.first === TRICKY;

// Sections 1 to 7 read the page's storage script alone; --notes leaves them out (pass OB).
if (!NOTES_ONLY) {
// 1. The contract on IndexedDB.
{ const r = await visit({ keep: true });
  const out = await r.p.evaluate(async () => {
    const said = await window.storage.set('edusphere_v1_test', 'one two'); const back = await window.storage.get('edusphere_v1_test');
    let missing = null, marked = null; try { await window.storage.get('edusphere_v1_nothing'); missing = 'answered'; } catch (e) { missing = e.message; marked = e.missing === true && window.storage.marksMissing === true; }
    await window.storage.set('edusphere_v1_number', 42); const number = (await window.storage.get('edusphere_v1_number')).value;
    await window.storage.set('edusphere_v1_other', 'x'); const listed = (await window.storage.list('edusphere_v1_')).keys.sort();
    const gone = await window.storage.delete('edusphere_v1_other'); let after = null; try { await window.storage.get('edusphere_v1_other'); after = 'still there'; } catch (e) { after = e.message; }
    return { said, back, missing, marked, number, listed, gone, after, inLocal: localStorage.getItem('edusphere_v1_test') };
  });
  const idb = await r.p.evaluate(readIdb); await r.c.close();
  // The missing key's answer is marked, apart from every other failure, so the screens never take a read that failed for a new learner
  // (pass OA, round one's code read, MF1); the mark taken out, planted, is caught. Section 4 reads that a failure carries no mark.
  const unmarked = await visit({ plant: 'missingUnmarked', keep: true });
  const plantedMark = await unmarked.p.evaluate(async () => { try { await window.storage.get('edusphere_v1_nothing'); return 'answered'; } catch (e) { return e.missing === true; } }); await unmarked.c.close();
  ok('a missing key\'s answer is marked (missing), and the storage says it marks it (marksMissing), so the screens tell it from a read that failed', out.marked === true, out);
  ok('near miss: with the mark taken out, the missing key\'s answer carries none, and is caught', plantedMark === false, plantedMark);
  ok('set then get gives back the very words, with the key and shared: false, as the screens expect', out.said.value === 'one two' && out.said.key === 'edusphere_v1_test' && out.back.value === 'one two' && out.back.shared === false, out);
  ok('a saved value lives in IndexedDB and not in localStorage', idb && idb.edusphere_v1_test === 'one two' && out.inLocal === null, { idb, inLocal: out.inLocal });
  ok('a missing key throws, which the screens read as a new learner', out.missing === 'not found', out.missing);
  ok('a value that is not a string is kept as its string, as localStorage kept it', out.number === '42', out.number);
  ok('list gives exactly the keys of its prefix, and delete removes one', JSON.stringify(out.listed) === JSON.stringify(['edusphere_v1_number', 'edusphere_v1_other', 'edusphere_v1_test']) && out.gone.deleted === true && out.after === 'not found', out); }

// 2. The move.
{ const r = await visit({ local: { ...SEED, ...SETTINGS } });
  ok('the move: every record key is in IndexedDB word for word, read back through window.storage, and gone from localStorage', has(r.idb, SEED) && lacks(r.local, RECORD_KEYS) && r.first === TRICKY, r);
  ok('the device settings (theme, place on the page, story pace, dismissed notes) and another site\'s key stay in localStorage, untouched, and none is copied', has(r.local, SETTINGS) && lacks(r.idb, Object.keys(SETTINGS)), r);
  ok('the move is marked done in localStorage, and nothing went wrong on the page', typeof r.local[S.MOVED_KEY] === 'string' && !Number.isNaN(Date.parse(r.local[S.MOVED_KEY])) && r.errors.length === 0, r);
  ok('the move is marked done in the database as well, under a key outside the records\' prefix (SC5)', r.idb && typeof r.idb[S.MOVED_KEY] === 'string' && !Number.isNaN(Date.parse(r.idb[S.MOVED_KEY])) && !S.MOVED_KEY.startsWith(S.RECORD_PREFIX), r.idb && r.idb[S.MOVED_KEY]);
  const unwritten = await visit({ local: { ...SEED, ...SETTINGS }, plant: 'dbMarkUnwritten' });
  ok('near miss: with the database\'s mark never written, it is missing there, and is caught', !(unwritten.idb && S.MOVED_KEY in unwritten.idb), unwritten.idb && Object.keys(unwritten.idb));
  const planted = await visit({ local: { ...SEED, ...SETTINGS }, plant: 'settingsMoved' });
  ok('near miss: with the device settings left off the list of keys that stay, the theme and the place on the page move, and are caught', !has(planted.local, SETTINGS), planted.local); }
{ const r = await visit({ local: {} });
  ok('a device with nothing to move is marked moved, so its records start in IndexedDB', typeof r.local[S.MOVED_KEY] === 'string' && r.first === 'threw: not found', r); }
// A localStorage filled to the browser's cap with records, the case the move is for: the mark itself does not fit until the records go.
// Filled with record keys of shrinking size, each size until the browser refuses it, down to a single letter.
const fillLocal = () => { let n = 0; for (const size of [512 * 1024, 64 * 1024, 4096, 256, 16, 1]) { const v = 'x'.repeat(size); try { for (let i = 0; i < 5000; i++) localStorage.setItem('edusphere_v1_learner_f' + (n++), v); } catch (e) { /* full at this size */ } }
  let markFits = true; try { localStorage.setItem('edusphere-storage-moved', new Date().toISOString()); localStorage.removeItem('edusphere-storage-moved'); } catch (e) { markFits = false; }
  let bytes = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); bytes += k.length + localStorage.getItem(k).length; }
  return { keys: localStorage.length, markFits, chars: bytes }; };
{ const c = await browser.newContext(); await c.addInitScript(FAULTS); const p = await c.newPage(); await p.goto(`${ORIGIN}/blank.html`);
  const filled = await p.evaluate(fillLocal);
  await p.close(); const r = await visit({ ctx: c });
  const left = Object.keys(r.local).filter((k) => k.startsWith('edusphere_v1_'));
  ok(`on a localStorage full to its cap (${filled.keys} record keys, the mark itself refused), every record moves and the move is still marked done`, !filled.markFits && left.length === 0 && Object.keys(r.idb || {}).filter((k) => k !== S.MOVED_KEY).length === filled.keys && typeof r.local[S.MOVED_KEY] === 'string', { filled, left: left.length, idb: Object.keys(r.idb || {}).length, mark: r.local[S.MOVED_KEY] });
  await c.close();
  const c2 = await browser.newContext(); await c2.addInitScript(FAULTS); const p2 = await c2.newPage(); await p2.goto(`${ORIGIN}/blank.html`);
  await p2.evaluate(fillLocal); await p2.close(); const planted = await visit({ ctx: c2, plant: 'fullNotMarked' }); await c2.close();
  ok('near miss: with the mark written before the records are cleared, a full localStorage leaves the move unmarked, and is caught', typeof planted.local[S.MOVED_KEY] !== 'string', Object.keys(planted.local).length); }

// 3. A failed copy keeps everything, and the next load moves it.
for (const [why, fault, plant] of [['a copy that fails', 'put-fails'], ['a read-back that differs', 'readback-differs'], ['a database that will not open', 'open-throws']]) {
  const c = await browser.newContext(); await c.addInitScript(FAULTS); const p = await c.newPage(); await p.goto(`${ORIGIN}/blank.html`);
  await p.evaluate((o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); }, { ...SEED, ...SETTINGS }); await p.close();
  const r = await visit({ ctx: c, fault: [fault], keep: true });
  const wrote = await r.p.evaluate(async () => { await window.storage.set('edusphere_v1_quickchecks', 'off'); return localStorage.getItem('edusphere_v1_quickchecks'); });
  // The visit's delete and list on localStorage too, as every build kept them: list by prefix, then delete, gone from localStorage.
  const kept = await r.p.evaluate(async () => { await window.storage.set('edusphere_v1_extra', 'x'); const listed = (await window.storage.list('edusphere_v1_ex')).keys; const gone = await window.storage.delete('edusphere_v1_extra');
    let marked = null; try { await window.storage.get('edusphere_v1_absent'); marked = 'answered'; } catch (e) { marked = e.missing === true; }   // localStorage's missing key marked too (MF1)
    return { listed: listed.join(), gone: gone.deleted === true, left: localStorage.getItem('edusphere_v1_extra'), marked }; });
  await r.p.evaluate((o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); }, { edusphere_v1_quickchecks: 'on' }); await r.p.close();
  const next = await visit({ ctx: c }); await c.close();
  // A copy that fails lands nothing (its transaction is undone whole); a read-back comes after its copy landed, so the database may keep
  // those copies until the next load writes localStorage's words over them, which the next check reads.
  const idbRight = fault === 'readback-differs' ? true : lacks(r.idb, RECORD_KEYS);
  ok(`${why} leaves localStorage exactly as it was, both stores unmarked${fault === 'readback-differs' ? '' : ', the database holding none of it'}, and the visit goes on in localStorage, its missing key marked`, has(r.local, { ...SEED, ...SETTINGS }) && !(S.MOVED_KEY in r.local) && idbRight && r.first === TRICKY && wrote === 'off' && kept.listed === 'edusphere_v1_extra' && kept.gone && kept.left === null && kept.marked === true && !(r.idb && S.MOVED_KEY in r.idb), { local: Object.keys(r.local), idb: r.idb, first: r.first && r.first.slice(0, 40), wrote, kept });
  ok(`after ${why}, the next load makes the move`, movedRight(next), { local: Object.keys(next.local), idb: next.idb && Object.keys(next.idb) });
}
{ const planted = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['readback-differs'], plant: 'noReadBack' });
  ok('near miss: with the read-back taken out, a copy that reads back different is removed from localStorage, and is caught', !has(planted.local, SEED), Object.keys(planted.local)); }

// 4. After the move.
{ const r = await visit({ local: { ...SETTINGS, [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z' }, idb: SEED, fault: ['open-throws'], keep: true });
  // A failure is never marked as a missing key (MF1), so the screens stop on it instead of reading an empty classroom.
  const out = await r.p.evaluate(async () => { const t = []; for (const f of [() => window.storage.get('edusphere_v1_roster'), () => window.storage.set('edusphere_v1_roster', '{}')]) { try { await f(); t.push('answered'); } catch (e) { t.push(e.message + (e.missing ? ' (marked missing)' : '')); } } return t; });
  const local = await r.p.evaluate(allLocal); await r.c.close();
  ok('after the move, a database that will not open makes every call fail, and nothing is read from or written to localStorage', out.join() === 'storage unavailable,storage unavailable' && r.first === 'threw: storage unavailable' && lacks(local, RECORD_KEYS), { out, first: r.first });
  const planted = await visit({ local: { ...SETTINGS, [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z' }, idb: SEED, fault: ['open-throws'], plant: 'emptyAfterMove', keep: true });
  const wrote = await planted.p.evaluate(async () => { try { await window.storage.set('edusphere_v1_roster', '{"students":[]}'); } catch (e) { /* refused */ } return localStorage.getItem('edusphere_v1_roster'); }); await planted.c.close();
  ok('near miss: falling back to localStorage after the move writes an empty roster where the real one is not, and is caught', wrote !== null, wrote); }
{ const stray = { edusphere_v1_learner_t1: JSON.stringify({ version: 1, name: 'T1', events: [] }) };
  const newer = JSON.stringify({ version: 1, students: [{ id: 'S-1042' }, { id: 'S-2001' }] });
  const r = await visit({ local: { ...SETTINGS, ...stray, edusphere_v1_roster: newer, [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z' }, idb: SEED });
  ok('after the move, a key an older copy of the app wrote to localStorage is moved when the database lacks it', r.idb && r.idb.edusphere_v1_learner_t1 === stray.edusphere_v1_learner_t1 && !('edusphere_v1_learner_t1' in r.local), r);
  ok('after the move, a key the database holds with other words is left in both places, untouched, since only a person can tell which is right', r.idb && r.idb.edusphere_v1_roster === SEED.edusphere_v1_roster && r.local.edusphere_v1_roster === newer, r);
  const planted = await visit({ local: { ...SETTINGS, ...stray, edusphere_v1_roster: newer, [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z' }, idb: SEED, plant: 'conflictOverwritten' });
  ok('near miss: with that guard taken out, the database\'s roster is written over, and is caught', planted.idb && planted.idb.edusphere_v1_roster !== SEED.edusphere_v1_roster, planted.idb && planted.idb.edusphere_v1_roster); }
// The mark read from either store (SC5): a device whose localStorage lost the mark (or never took it) while the database keeps it still
// counts as moved, so a stray key the database holds with other words stays in both places, the stray the database lacks moves, and
// localStorage's mark is written again; and a move that fails there goes on in the database, never in an emptied localStorage.
{ const stray = { edusphere_v1_learner_t1: JSON.stringify({ version: 1, name: 'T1', events: [] }) };
  const newer = JSON.stringify({ version: 1, students: [{ id: 'S-1042' }, { id: 'S-2001' }] });
  const dbOnly = { ...SEED, [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z' };
  const r = await visit({ local: { ...SETTINGS, ...stray, edusphere_v1_roster: newer }, idb: dbOnly });
  ok("a device whose localStorage lost the move's mark while the database keeps it still counts as moved: a key the database holds with other words stays in both places, the rest move, and localStorage is marked again", r.idb && r.idb.edusphere_v1_roster === SEED.edusphere_v1_roster && r.local.edusphere_v1_roster === newer && r.idb.edusphere_v1_learner_t1 === stray.edusphere_v1_learner_t1 && !('edusphere_v1_learner_t1' in r.local) && typeof r.local[S.MOVED_KEY] === 'string', { idb: r.idb && r.idb.edusphere_v1_roster, local: Object.keys(r.local) });
  const unread = await visit({ local: { ...SETTINGS, ...stray, edusphere_v1_roster: newer }, idb: dbOnly, plant: 'dbMarkUnread' });
  ok("near miss: with the database's mark not read, the database's roster is written over, and is caught", unread.idb && unread.idb.edusphere_v1_roster === newer, unread.idb && unread.idb.edusphere_v1_roster);
  const failed = await visit({ local: { ...SETTINGS, ...stray }, idb: dbOnly, fault: ['put-fails'] });
  ok('a move that fails on such a device goes on in the database, where the records are, never in the emptied localStorage', failed.first === TRICKY, String(failed.first).slice(0, 40));
  const lsOnly = await visit({ local: { ...SETTINGS, ...stray }, idb: dbOnly, fault: ['put-fails'], plant: 'failedMoveLsOnly' });
  ok("near miss: with a failed move's answer reading localStorage's mark alone, the visit goes on in the emptied localStorage, and is caught", lsOnly.first !== TRICKY, String(lsOnly.first).slice(0, 40)); }
{ const older = { ...SEED, edusphere_v1_roster: JSON.stringify({ version: 1, students: [] }) };
  const r = await visit({ local: { ...SEED, ...SETTINGS }, idb: older });
  ok('before the move is done, localStorage holds the newest work, so its words replace what a failed try left in the database', movedRight(r), { idb: r.idb && r.idb.edusphere_v1_roster, local: Object.keys(r.local) }); }
{ const r = await visit({ local: { ...SEED, ...SETTINGS, [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z' }, idb: SEED });
  ok('a move cut off after its mark, with the copies already in the database, is finished: each key gone from localStorage', has(r.idb, SEED) && lacks(r.local, RECORD_KEYS), Object.keys(r.local));
  const planted = await visit({ local: { ...SEED, ...SETTINGS, [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z' }, idb: SEED, plant: 'sameWordsKept' });
  ok('near miss: with a key whose words match counted as a conflict, the cut-off move leaves them in localStorage, and is caught', !lacks(planted.local, RECORD_KEYS), Object.keys(planted.local)); }
{ const r = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['ls-race'] });
  ok('a key changed in localStorage while the move ran (another tab) stays there with its new words, and the rest move', r.local.edusphere_v1_roster && r.local.edusphere_v1_roster.includes('planted') && lacks(r.local, RECORD_KEYS.filter((k) => k !== 'edusphere_v1_roster')), Object.keys(r.local));
  const planted = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['ls-race'], plant: 'clearUnchecked' });
  ok('near miss: removing without reading the key again loses those new words, and is caught', !planted.local.edusphere_v1_roster, Object.keys(planted.local)); }

// 5. The host's own storage untouched.
{ const r = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['host'], keep: true });
  const out = await r.p.evaluate(async () => ({ same: window.storage === window.__hostStorage, keep: typeof window.__eduKeepStorage, dbs: indexedDB.databases ? (await indexedDB.databases()).map((d) => d.name) : null }));
  await r.c.close();
  ok("on a page whose host brings its own window.storage (the claude.ai preview), it is left as the host made it, with localStorage and the databases untouched and no request to keep storage", out.same && out.keep === 'undefined' && Array.isArray(out.dbs) && !out.dbs.includes('edusphere') && has(r.local, { ...SEED, ...SETTINGS }) && !(S.MOVED_KEY in r.local), { out, local: Object.keys(r.local) });
  const planted = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['host'], plant: 'hostReplaced', keep: true });
  const same = await planted.p.evaluate(() => window.storage === window.__hostStorage); await planted.c.close();
  ok("near miss: without the host's check the page's script replaces the host's storage and moves its records, and is caught", !same && !has(planted.local, SEED), { same }); }

// 6. The request to keep storage: once a way the app is opened, quietly.
{ const ask = async (plant) => { const c = await browser.newContext(); await c.addInitScript(FAULTS); const counts = [];
    for (const fault of [['persist'], ['persist'], ['persist', 'home'], ['persist', 'home']]) {
      const r = await visit({ ctx: c, fault, plant, keep: true });
      const out = await r.p.evaluate(async () => { const before = document.body.innerHTML; await window.__eduKeepStorage(); await window.__eduKeepStorage(); return { calls: window.__persistCalls, shown: document.body.innerHTML !== before, kept: localStorage.getItem('edusphere-storage-kept') }; });
      counts.push(out); await r.p.close(); }
    await c.close(); return counts; };
  const r = await ask(null);
  ok('the browser is asked to keep storage once in a tab and once from the Home Screen, never again, and nothing is shown', r.map((x) => x.calls).join() === '1,0,1,0' && r.every((x) => !x.shown) && r[3].kept === 'tab home', r);
  const planted = await ask('askedEveryTime');
  ok('near miss: with the note of where it was asked taken out, it asks on every visit, and is caught', planted.map((x) => x.calls).join() !== '1,0,1,0', planted.map((x) => x.calls)); }
// Where the browser already keeps the site's storage, nothing is asked, the way is noted, and the answer is yes.
{ const r = await visit({ fault: ['persist-kept'], keep: true });
  const out = await r.p.evaluate(async () => ({ said: await window.__eduKeepStorage(), calls: window.__persistCalls, kept: localStorage.getItem('edusphere-storage-kept') })); await r.c.close();
  ok('where the browser already keeps the site\'s storage, it is not asked again, and the tab is noted', out.said === true && out.calls === 0 && out.kept === 'tab', out); }

// 7. Robustness.
{ const r = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['locks-record'], keep: true });
  const out = await r.p.evaluate(() => ({ names: window.__lockNames, inLock: window.__putsInLock, outside: window.__putsOutside })); await r.c.close();
  // Every record's copy is put inside the lock, and since SC5 the database's own mark too, hence one put more than the records.
  ok('the move is made inside the browser\'s lock, so two tabs never move at once', out.names.includes(S.MOVE_LOCK) && out.inLock === RECORD_KEYS.length + 1 && out.outside === 0 && movedRight(r), out);
  const planted = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['locks-record'], plant: 'moveNotLocked', keep: true });
  const pout = await planted.p.evaluate(() => ({ inLock: window.__putsInLock, outside: window.__putsOutside })); await planted.c.close();
  ok('near miss: a move made outside the lock is caught', pout.inLock === 0, pout); }
{ const r = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['locks-refuse'] });
  ok('where the browser refuses the lock, the move is still made', movedRight(r), Object.keys(r.local)); }
{ const r = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['put-once'] });
  ok('a move that failed inside the lock is not made again on that visit (localStorage kept for it)', has(r.local, SEED) && !(S.MOVED_KEY in r.local), Object.keys(r.local));
  const planted = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['put-once'], plant: 'failedMoveMadeAgain' });
  ok('near miss: making it again outside the lock is caught', !has(planted.local, SEED), Object.keys(planted.local)); }
// A lost connection is opened again under each name the retry reads (pass OA, round one's code read, SC3: the case ran for
// InvalidStateError alone, so a retry narrowed to it passed); each name taken out of the retry is caught by its own case, and so is a
// retry made on the lost connection.
for (const [name, fault] of [['InvalidStateError', 'conn-lost'], ['UnknownError', 'conn-lost-unknown'], ['TransactionInactiveError', 'conn-lost-inactive']]) {
  for (const plant of [null, `retryNo${name}`, ...(name === 'InvalidStateError' ? ['lostNotReopened'] : [])]) {
    const r = await visit({ fault: [fault], plant, keep: true });
    const out = await r.p.evaluate(async () => { window.__eduKill = true; try { await window.storage.set('edusphere_v1_quickchecks', 'off'); return (await window.storage.get('edusphere_v1_quickchecks')).value; } catch (e) { return 'threw: ' + e.message; } }); await r.c.close();
    if (!plant) ok(`a connection the browser lost (${name}) is opened again, and the save lands`, out === 'off', out);
    else ok(`near miss: ${plant === 'lostNotReopened' ? 'tried again on the lost connection' : `with ${name} taken out of the retry`}, the save fails, and is caught`, out !== 'off', out);
  }
}
// The lock (pass OA, round one's code read, SC2): asked for only when there is something to move, and waited for at most LOCK_WAIT_MS, past
// which the visit goes on as after a failed move and the move is not made under it when the lock comes free later in the visit.
{ const r = await visit({ local: { ...SETTINGS }, fault: ['locks-record'], keep: true });
  const names = await r.p.evaluate(() => window.__lockNames); await r.c.close();
  ok('a device with nothing to move asks for no lock, and is still marked moved', Array.isArray(names) && !names.includes(S.MOVE_LOCK) && typeof r.local[S.MOVED_KEY] === 'string', { names, mark: r.local[S.MOVED_KEY] });
  const planted = await visit({ local: { ...SETTINGS }, fault: ['locks-record'], plant: 'lockAlways', keep: true });
  const pnames = await planted.p.evaluate(() => window.__lockNames); await planted.c.close();
  ok('near miss: asking for the lock on every load is caught', Array.isArray(pnames) && pnames.includes(S.MOVE_LOCK), pnames); }
{ const held = async (plant) => {
    const c = await browser.newContext(); await c.addInitScript(FAULTS);
    const holder = await c.newPage(); await holder.goto(`${ORIGIN}/blank.html`);
    await holder.evaluate((o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); }, { ...SEED, ...SETTINGS });
    await holder.evaluate((name) => { navigator.locks.request(name, () => new Promise(() => {})); }, S.MOVE_LOCK);   // held for good, as by a tab the browser froze mid-move
    const p = await c.newPage(); const t0 = Date.now(); await p.goto(`${ORIGIN}/shim.html${plant ? `?plant=${plant}` : ''}`);
    const first = await p.evaluate((ms) => Promise.race([window.storage.get('edusphere_v1_learner_s_1042').then((x) => x.value, (e) => 'threw: ' + e.message), new Promise((res) => setTimeout(() => res('waited'), ms))]), S.LOCK_WAIT_MS + 3000);
    const took = Date.now() - t0;
    await holder.close(); await p.waitForTimeout(800);   // the lock comes free later in the visit
    const local = await p.evaluate(allLocal); await c.close();
    return { first, took, local }; };
  const r = await held(null);
  ok(`a lock another tab never lets go is waited for ${S.LOCK_WAIT_MS / 1000} seconds, then the visit goes on in localStorage, nothing moved, as after a failed move (${Math.round(r.took / 100) / 10} seconds)`, r.first === TRICKY && r.took >= S.LOCK_WAIT_MS && r.took < S.LOCK_WAIT_MS + 5000, { first: String(r.first).slice(0, 40), took: r.took });
  ok('and when that lock comes free later in the visit, the move is not made under it: localStorage keeps every record, unmarked', has(r.local, { ...SEED, ...SETTINGS }) && !(S.MOVED_KEY in r.local), Object.keys(r.local));
  const unlimited = await held('lockWaitUnlimited');
  ok('near miss: with no limit on the wait, the visit waits for as long as the lock is held, and is caught', unlimited.first === 'waited', String(unlimited.first).slice(0, 40));
  const lateMove = await held('lateMoveMade');
  ok('near miss: with the move made once the lock comes free, localStorage is emptied under the visit, and is caught', !has(lateMove.local, SEED), Object.keys(lateMove.local)); }
for (const plant of [null, 'upgradeHeld']) {
  const r = await visit({ plant, keep: true });
  const out = await r.p.evaluate(() => new Promise((resolve) => { const q = indexedDB.open('edusphere', 2); q.onupgradeneeded = () => {}; q.onblocked = () => resolve('blocked'); q.onsuccess = () => { q.result.close(); resolve('opened'); }; q.onerror = () => resolve('error'); setTimeout(() => resolve('waited'), 3000); }));
  await r.c.close();
  if (!plant) ok("another tab's upgrade of the database (a later build's) is never held up: the page closes its connection for it", out === 'opened', out);
  else ok('near miss: a page that keeps its connection holds the upgrade up, and is caught', out !== 'opened', out);
}
// A database a later build left at a newer version refuses this build's open with an error, at once: the visit goes on in localStorage
// without waiting the ten seconds (the open's error read), and nothing moves.
{ const t0 = Date.now(); const r = await visit({ local: { ...SEED, ...SETTINGS }, idb: { 'edusphere_v1_newer': 'kept by a later build' }, fault: ['idb-newer'] }); const took = Date.now() - t0;
  ok(`a database at a newer version than this build's is refused at once, and the visit goes on in localStorage, nothing moved (${Math.round(took / 100) / 10} seconds)`, r.first === TRICKY && has(r.local, SEED) && !(S.MOVED_KEY in r.local) && took < 6000, { took, first: r.first && r.first.slice(0, 30) }); }
{ const t0 = Date.now(); const r = await visit({ local: { ...SEED, ...SETTINGS }, fault: ['open-hangs'] }); const took = Date.now() - t0;
  ok(`a database that never answers is given up after ${S.OPEN_WAIT_MS / 1000} seconds, and the visit goes on in localStorage (${Math.round(took / 100) / 10} seconds)`, r.first === TRICKY && has(r.local, SEED) && took >= S.OPEN_WAIT_MS && took < S.OPEN_WAIT_MS + 8000, { took, first: r.first && r.first.slice(0, 30) }); }
}

// 8. The real page (index.html as built), through the app's own screens. An educator account and a student made on the build before pass
//    OA land in localStorage; the first load of this build moves them, and the app still shows them; the request to keep storage waits
//    for an educator's My Classroom. Then the Home Screen note: on an iPhone in Safari, not opened from the Home Screen, an educator's My
//    Classroom shows HOME_SCREEN_NOTE's words, and Got it is kept on the device; the sign-in screen and a student's screens never show it,
//    nor an iPhone's Home Screen app, an iPhone's Chrome or a computer. Phone-sized, so the first week tour (wide screens) never starts.
//    Since pass OB (Mikey's answer to Q136 (a)) the Mac's Dock note too, after the iPhone's cases: a Mac in Safari shows DOCK_NOTE's words,
//    and each of its near misses shows its own note or none (the comment above those cases says which).
if (!SHIM_ONLY) {
const L = await import('../../src/logic.mjs');
const IPHONE_SAFARI = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1';
const IPHONE_CHROME = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/139.0.7258.76 Mobile/15E148 Safari/604.1';
const screenNow = (p) => p.evaluate(() => (window.__eduTest ? window.__eduTest.screen : null));
const noteOn = (p) => p.evaluate(() => { const n = document.querySelector('[data-add-app-note]'); return n ? n.textContent.replace(/ /g, ' ') : null; });
// The note part by part (its heading, each line and its button), so a part missing from both the words and the screen is still read.
const noteParts = (p) => p.evaluate(() => { const n = document.querySelector('[data-add-app-note]'); return n ? [...n.querySelectorAll('p, button')].map((e) => e.textContent.replace(/\u00a0/g, ' ')) : null; });
// The last word of each of the note's lines that stands alone on its line, read in the page, word by word (the iPhone's note and, since
// pass OB, the Mac's).
const loneLastWords = () => [...document.querySelectorAll('[data-add-app-note] p')].map((el) => { const words = []; const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t;
  while ((t = walker.nextNode())) { const re = /\S+/g; let m; while ((m = re.exec(t.textContent))) { const rg = document.createRange(); rg.setStart(t, m.index); rg.setEnd(t, m.index + m[0].length); const r = rg.getClientRects()[0]; if (r) words.push({ w: m[0], top: Math.round(r.top) }); } }
  const last = words[words.length - 1]; return last && words.filter((x) => Math.abs(x.top - last.top) < 3).length < 2 ? last.w : null; }).filter(Boolean);
// Which note the card on the page is, by its own mark (pass OB): 'home-screen', 'dock', or null for no card.
const noteKind = (p) => p.evaluate(() => { const n = document.querySelector('[data-add-app-note]'); return n ? n.getAttribute('data-add-app-note') : null; });
// The pop-ups a new account meets (the first-backup reminder, then What's new), each answered inside its own box. Since pass OB a wide
// screen's first week tour too, ended by Skip tour, the note read while the tour shows (seen.duringTour), since the note waits for it.
async function answerPopups(p, seen = {}) {
  for (let k = 0; k < 5; k++) { await p.waitForTimeout(900);
    const tour = p.getByRole('button', { name: 'Skip tour', exact: true }); if (await tour.count()) { seen.duringTour = await noteOn(p); seen.tour = true; await tour.first().click(); continue; }
    const later = p.getByText('Make your first backup soon'); if (await later.count()) { await p.getByRole('button', { name: 'Later', exact: true }).first().click(); continue; }
    const news = p.getByRole('dialog', { name: "What's new" }); if (await news.count()) { await news.getByRole('button', { name: 'Got it' }).click(); continue; }
    break; } }
// An educator account made on the sign-in screen, its pop-ups left unanswered (pass OB: a card in the page shows behind them); with no
// address, on the sign-in screen the page already shows.
async function openAccount(p, url) {
  if (url) { await p.goto(url); await p.waitForTimeout(1500); }
  await p.getByRole('button', { name: 'Create account' }).click();
  await p.fill('input[placeholder="PIN"]', '2468'); await p.fill('input[placeholder="PIN again"]', '2468');
  await p.fill('input[placeholder="This device\'s name"]', 'Front desk'); await p.selectOption('select[aria-label="Your state"]', 'TX');
  await p.getByRole('button', { name: 'Create account', exact: true }).click(); }
async function createAccount(p, url, seen) { await openAccount(p, url); await answerPopups(p, seen); }
async function addStudent(p, id) {
  await p.getByRole('button', { name: 'Add someone new' }).click(); await p.fill('input[placeholder="School-issued ID"]', id);
  await p.getByRole('button', { name: /^Elementary/ }).click(); await p.getByRole('button', { name: 'Add', exact: true }).click(); await p.waitForTimeout(700); }
async function educatorBack(p) {
  await p.getByRole('button', { name: 'Educator Login' }).click(); await p.waitForTimeout(400);
  await p.fill('input[placeholder="PIN"]', '2468'); await p.waitForTimeout(1200); await answerPopups(p); }
const phone = (more = {}) => browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, ...more });
// The move on the real page (--notes leaves it out, pass OB).
if (!NOTES_ONLY) { const c = await phone(); await c.addInitScript(FAULTS); const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  await createAccount(p, `${ORIGIN}/old.html`); await addStudent(p, 'S-777');
  const before = await p.evaluate(allLocal);
  await p.goto(`${ORIGIN}/index.html?fault=persist`); await p.waitForTimeout(2500);
  const welcome = { screen: await screenNow(p), student: ((await p.textContent('#root')) || '').includes('S-777'), asked: await p.evaluate(() => window.__persistCalls) };
  const after = await p.evaluate(allLocal); const idb = await p.evaluate(readIdb);
  await educatorBack(p); const classroom = { screen: await screenNow(p), student: ((await p.textContent('#root')) || '').includes('S-777'), asked: await p.evaluate(() => window.__persistCalls), note: await noteOn(p) };
  await p.reload(); await p.waitForTimeout(2500); const reloaded = ((await p.textContent('#root')) || '').includes('S-777');
  await c.close();
  const recordKeys = (o) => Object.keys(o).filter((k) => k.startsWith('edusphere_v1_') && !S.DEVICE_KEYS.includes(k));
  ok('on the build before pass OA, the account and the student are saved in localStorage', recordKeys(before).includes('edusphere_v1_roster') && recordKeys(before).includes('edusphere_v1_educator') && (before.edusphere_v1_roster || '').includes('S-777'), recordKeys(before));
  ok("the first load of this build moves every record key into IndexedDB word for word and out of localStorage, and keeps the theme where it was", recordKeys(after).length === 0 && recordKeys(before).every((k) => idb && idb[k] === before[k]) && after.edusphere_v1_theme === before.edusphere_v1_theme && typeof after[S.MOVED_KEY] === 'string', { after: Object.keys(after), idb: idb && Object.keys(idb) });
  ok('the app still shows the student on the sign-in screen and on My Classroom after the move, and after a reload', welcome.screen === 'welcome' && welcome.student && classroom.screen === 'educator-pick' && classroom.student && reloaded, { welcome, classroom, reloaded });
  ok("the browser is asked to keep storage when the educator opens My Classroom, once, and never on the sign-in screen a child taps", welcome.asked === 0 && classroom.asked === 1, { welcome: welcome.asked, classroom: classroom.asked });
  ok('a computer never shows the Home Screen note, and the page has no errors', classroom.note === null && errors.length === 0, { note: classroom.note, errors }); }
{ const want = [L.HOME_SCREEN_NOTE.title, ...L.HOME_SCREEN_NOTE.lines, L.HOME_SCREEN_NOTE.button].map((t) => String(t).replace(/\u00a0/g, ' '));
  const c = await phone({ userAgent: IPHONE_SAFARI }); const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto(`${ORIGIN}/index.html`); await p.waitForTimeout(1500); const onWelcome = await noteOn(p);
  await createAccount(p, `${ORIGIN}/index.html`); await addStudent(p, 'S-888');
  const shown = await noteParts(p); const where = await screenNow(p);
  // Each line of the note ends on two words or more at the widths of phones and tablets, every 2 pixels from 320 to 440 and at 768.
  const lone = [];
  for (const w of [...Array.from({ length: 61 }, (_, i) => 320 + 2 * i), 768]) { await p.setViewportSize({ width: w, height: 844 });
    const alone = await p.evaluate(loneLastWords);
    if (alone.length) lone.push({ w, alone }); }
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator('[data-add-app-note]').getByRole('button', { name: L.HOME_SCREEN_NOTE.button }).click(); await p.waitForTimeout(300);
  const afterGotIt = await noteOn(p); const kept = await p.evaluate(() => localStorage.getItem('edusphere-home-screen-note'));
  await p.getByRole('button', { name: 'Home', exact: true }).click(); await p.waitForTimeout(600);
  await p.getByRole('button', { name: /^S-888/ }).first().click(); await p.waitForTimeout(1500); const student = { screen: await screenNow(p), note: await noteOn(p) };
  await p.reload(); await p.waitForTimeout(2500); await p.goto(`${ORIGIN}/index.html`); await p.waitForTimeout(1500);
  if ((await screenNow(p)) !== 'welcome') { const exit = p.getByRole('button', { name: /^Exit/ }); if (await exit.count()) { await exit.first().click(); await p.waitForTimeout(800); } }
  await educatorBack(p); const again = { screen: await screenNow(p), note: await noteOn(p) };
  await c.close();
  ok("on an iPhone in Safari, an educator's My Classroom shows the Home Screen note's words, whole, part by part", where === 'educator-pick' && JSON.stringify(shown) === JSON.stringify(want) && want.every((t) => t && t !== 'undefined'), { where, shown });
  ok("the note never shows on the sign-in screen a child taps, nor on a student's screens", onWelcome === null && student.note === null && ['overview', 'pick-picture', 'lesson'].includes(student.screen), { onWelcome, student });
  ok('no line of the note ends on one word alone at any width from 320 to 440 pixels (every 2) or at 768', lone.length === 0, lone.slice(0, 4));
  ok("Got it hides the note and is kept on the device, so it stays hidden after a reload and a new sign-in", afterGotIt === null && kept === 'seen' && again.screen === 'educator-pick' && again.note === null, { afterGotIt, kept, again });
  ok('no errors on the iPhone page', errors.length === 0, errors); }
// The note's place on a short phone (pass OA, round one's screen read, SC4): on a new account the note, 497 pixels tall at 320 by 568, stood
// above Add someone new, an educator's first task, and pushed it to 798 there and to 704 at 375 by 667, under the fold of both. On a short
// phone it now stands under Add someone new, which ends above the fold as My Classroom opens; on a taller phone (390 by 844) it keeps its
// place above it, Add someone new still in view. With the page at its foot no word lies under the educator's countdown chip, the room
// every page keeps there (no code changed for that part). Both themes, an iPhone in Safari. Its plant: on a short phone the note moved
// back above Add someone new in the page, as it stood, which pushes Add someone new under the fold, caught.
// Its two readers, read in the page, are the Dock note's too (pass OB, below): where the note and Add someone new stand, and the words the
// countdown chip lies on.
const placeRead = () => { const add = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Add someone new'); const note = document.querySelector('[data-add-app-note]');
  if (!add || !note) return null; const a = add.getBoundingClientRect(); const n = note.getBoundingClientRect(); return { addTop: Math.round(a.top), addBottom: Math.round(a.bottom), noteTop: Math.round(n.top), noteBottom: Math.round(n.bottom), H: window.innerHeight, y: Math.round(window.scrollY) }; };
const chipWords = () => { const chip = document.querySelector('.edu-logout-chip'); if (!chip || getComputedStyle(chip).opacity === '0') return null; const c = chip.getBoundingClientRect(); const under = [];
  const w = document.createTreeWalker(document.querySelector('#root'), NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) { if (chip.contains(t) || !t.parentElement || t.parentElement.closest('[aria-hidden="true"]')) continue;
    for (const m of t.textContent.matchAll(/\S+/g)) { const rg = document.createRange(); rg.setStart(t, m.index); rg.setEnd(t, m.index + m[0].length); for (const q of rg.getClientRects()) if (q.width > 0 && q.right > c.left && q.left < c.right && q.bottom > c.top && q.top < c.bottom) under.push(m[0]); } } return under; };
{ const placeOff = []; let read = 0; let plantPlace = null;
  for (const theme of ['light', 'dark']) for (const [w, h, short] of [[320, 568, true], [375, 667, true], [390, 844, false]]) {
    const c = await phone({ userAgent: IPHONE_SAFARI, viewport: { width: w, height: h } }); await c.addInitScript((t) => { try { localStorage.setItem('edusphere_v1_theme', t); } catch (e) { /* no storage */ } }, theme);
    const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
    await createAccount(p, `${ORIGIN}/index.html`); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
    const key = `${theme} ${w} by ${h}`; const at = await p.evaluate(placeRead);
    if (!at) placeOff.push(`${key}: no note or no Add someone new`);
    else { read += 1;
      if (at.addBottom > at.H) placeOff.push(`${key}: Add someone new ends at ${at.addBottom}, under the fold at ${at.H}`);
      if (short && at.noteTop < at.addBottom) placeOff.push(`${key}: the note at ${at.noteTop} stands above Add someone new on a short phone`);
      if (!short && at.noteBottom > at.addTop) placeOff.push(`${key}: the note at ${at.noteTop} left its place above Add someone new on a taller phone`);
      if (plantPlace === null && short) { const back = await p.evaluate(() => { const note = document.querySelector('[data-add-app-note]'); const add = document.querySelector('[data-tour="add"]'); if (!note || !add) return null; window.__noteWas = [note.parentElement, note.nextSibling]; add.parentElement.insertBefore(note, add); return true; });
        const moved = back && (await p.evaluate(placeRead)); plantPlace = !!moved && moved.addBottom > moved.H;
        await p.evaluate(() => { const note = document.querySelector('[data-add-app-note]'); if (note && window.__noteWas) window.__noteWas[0].insertBefore(note, window.__noteWas[1]); delete window.__noteWas; }); } }
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(300);
    const foot = await p.evaluate(chipWords); if (foot && foot.length) placeOff.push(`${key}: at the page's foot the chip lies on "${foot.join(' ')}"`);
    if (errors.length) placeOff.push(`${key}: ${errors[0]}`);
    await c.close(); }
  ok("on a new account on a short phone (320 by 568 and 375 by 667) the Home Screen note stands under Add someone new, which ends above the fold as My Classroom opens, and on a taller phone (390 by 844) above it, with no word under the countdown chip at the page's foot, in both themes (pass OA, round one's screen read, SC4; the note moved back above Add someone new on a short phone, planted, caught)", placeOff.length === 0 && read === 6 && plantPlace === true, { placeOff: placeOff.slice(0, 6), read, plantPlace }); }
// The claude.ai preview's case: a host that keeps the records itself, where Safari's rule does not reach them, so the note is not true.
for (const [why, opts, fault] of [["an iPhone's Home Screen app", { userAgent: IPHONE_SAFARI }, 'home'], ["an iPhone's Chrome", { userAgent: IPHONE_CHROME }, ''], ['an iPhone in Safari where the host keeps the records (the claude.ai preview)', { userAgent: IPHONE_SAFARI }, 'host']]) {
  const c = await phone(opts); await c.addInitScript(FAULTS); const p = await c.newPage();
  await createAccount(p, `${ORIGIN}/index.html?fault=${fault}`); const r = { screen: await screenNow(p), note: await noteOn(p) }; await c.close();
  ok(`${why} never shows the Home Screen note`, r.screen === 'educator-pick' && r.note === null, r);
}
// The Dock note (pass OB, Mikey's answer to Q136 (a), "Q136 - A"). A Mac here is this browser with no touch screen, so it reports no touch
// points, as a Mac does, and with Safari's words for a Mac. First the near misses, each that Mac in Safari changed in one thing, the one
// rule it tests, all at 320 by 568 (a narrow window, where no tour runs) and read as My Classroom opens, behind its pop-ups, since the card
// is in the page: the same Mac in Safari shows the Dock note; Chrome, Edge, Firefox and Opera on a Mac (each by its own words), the Dock app
// by navigator.standalone and by its display mode, and a page whose host keeps the records (the claude.ai preview) show none; an iPad's
// Safari, which names itself a Macintosh, with an iPad's five touch points, shows the Home Screen note.
const MAC_SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Safari/605.1.15';
const MAC_OTHERS = {
  'Chrome on a Mac': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
  'Edge on a Mac': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 Edg/139.0.0.0',
  'Firefox on a Mac': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:142.0) Gecko/20100101 Firefox/142.0',
  'Opera on a Mac': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/122.0.0.0',
};
const plainWords = (note) => [note.title, ...note.lines, note.button].map((t) => String(t).replace(/\u00a0/g, ' '));
// A new account's My Classroom on a Mac's narrow window, its pop-ups left as they are: which note shows, its parts, the touch points read.
async function macReads(userAgent, fault) {
  const c = await browser.newContext({ viewport: { width: 320, height: 568 }, userAgent }); await c.addInitScript(FAULTS);
  const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  await openAccount(p, `${ORIGIN}/index.html?fault=${fault}`);
  await p.waitForFunction(() => window.__eduTest && window.__eduTest.screen === 'educator-pick', null, { timeout: 10000 }).catch(() => {});
  await p.waitForTimeout(700);
  const r = { screen: await screenNow(p), kind: await noteKind(p), parts: await noteParts(p), touch: await p.evaluate(() => navigator.maxTouchPoints), errors };
  await c.close(); return r; }
{ const base = await macReads(MAC_SAFARI, '');
  ok("a Mac in Safari (no touch points, a window of 320 by 568): My Classroom shows the Dock note's words, whole, part by part, as it opens", base.screen === 'educator-pick' && base.kind === 'dock' && JSON.stringify(base.parts) === JSON.stringify(plainWords(L.DOCK_NOTE)) && base.touch === 0 && base.errors.length === 0, base);
  for (const [why, userAgent] of Object.entries(MAC_OTHERS)) { const r = await macReads(userAgent, '');
    ok(`near miss: ${why}, by its own words, shows no note`, r.screen === 'educator-pick' && r.kind === null && r.parts === null && r.errors.length === 0, r); }
  for (const [why, fault] of [["a Mac's Dock app, by navigator.standalone", 'standalone'], ["a Mac's Dock app, by its display mode", 'home'], ['a Mac in Safari whose host keeps the records (the claude.ai preview)', 'host']]) {
    const r = await macReads(MAC_SAFARI, fault);
    ok(`near miss: ${why}, shows no note`, r.screen === 'educator-pick' && r.kind === null && r.parts === null && r.errors.length === 0, r); }
  const ipad = await macReads(MAC_SAFARI, 'ipad-touch');
  ok("near miss: an iPad's Safari, which names itself a Macintosh, with an iPad's five touch points, shows the Home Screen note, whole", ipad.screen === 'educator-pick' && ipad.kind === 'home-screen' && JSON.stringify(ipad.parts) === JSON.stringify(plainWords(L.HOME_SCREEN_NOTE)) && ipad.touch === 5 && ipad.errors.length === 0, ipad); }
// Then the Dock note as an educator meets it: a new account's My Classroom on a Mac in Safari at 1280 by 800 and at 320 by 568 (a narrow
// window), in both themes, each a page of its own, measured as the page opens. Never on the sign-in screen, and never while the first week
// tour shows (at 1280 by 800, where it runs); DOCK_NOTE's words part by part; Add someone new above the fold; every word inside the card's
// content box; each line at 4.5 to 1 or more on its ground; Got it inside the card, 44 pixels tall or more and in reach, the page scrolled to
// it, inside the window with nothing that takes a tap over its middle (the countdown chip takes none: taps go through it, EARMARKS L18);
// and no word under the countdown chip at the page's foot. In the light theme at 1280 by 800, no line ends on one word alone at a window's
// width from 320 to 440 pixels (every 2) and at 768, 1024 and 1280, and Got it hides the note and is kept, under the Home Screen note's key.
// Each measure is planted once in that page and caught: a line kept on one line runs past the card, a line in the card's own color, a box
// over Got it, Got it 30 pixels tall, and a copy of the card whose last line has its words parted at every space. The first check's label
// gives the lowest line's contrast, and each page's reading (its lines' contrast, Got it's height and place, Add someone new's foot) is
// printed above it.
const measureNote = () => {
  const card = document.querySelector('[data-add-app-note]'); if (!card) return null;
  const lum = (c) => { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ground = (el) => { for (let e = el; e; e = e.parentElement) { const bg = getComputedStyle(e).backgroundColor; const a = bg.match(/[\d.]+/g); if (a && (a.length < 4 || Number(a[3]) > 0)) return bg; } return 'rgb(255, 255, 255)'; };
  const ratio = (fg, bg) => { const [hi, lo] = [lum(fg), lum(bg)].sort((x, y) => y - x); return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100; };
  const cs = getComputedStyle(card); const side = (s) => parseFloat(cs[`padding${s}`]) + parseFloat(cs[`border${s}Width`]);
  const content = () => { const b = card.getBoundingClientRect(); return { left: b.left + side('Left'), right: b.right - side('Right'), top: b.top + side('Top'), bottom: b.bottom - side('Bottom') }; };
  const box = content(); const outside = [];
  const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT); let t;
  while ((t = walker.nextNode())) for (const m of t.textContent.matchAll(/\S+/g)) { const rg = document.createRange(); rg.setStart(t, m.index); rg.setEnd(t, m.index + m[0].length);
    for (const q of rg.getClientRects()) if (q.width > 0 && (q.left < box.left - 1 || q.right > box.right + 1 || q.top < box.top - 1 || q.bottom > box.bottom + 1)) outside.push(m[0]); }
  const lines = [...card.querySelectorAll('p')].map((el) => ratio(getComputedStyle(el).color, ground(el)));
  const btn = [...card.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Got it');
  if (!btn) return { outside, lines, button: null };
  const openedTop = Math.round(btn.getBoundingClientRect().top);
  btn.scrollIntoView({ block: 'center', behavior: 'instant' });
  const b = btn.getBoundingClientRect(); const cb = card.getBoundingClientRect(); const hit = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2);
  return { outside, lines, button: { inCard: b.left >= cb.left && b.right <= cb.right && b.top >= cb.top && b.bottom <= cb.bottom, height: Math.round(b.height), inWindow: b.top >= 0 && b.bottom <= window.innerHeight && b.left >= 0 && b.right <= window.innerWidth,
    onTop: !!hit && (hit === btn || btn.contains(hit)), contrast: ratio(getComputedStyle(btn).color, ground(btn)), openedTop } };
};
// A window's widths for the lone-word sweep: every 2 pixels from 320 to 440, then a tablet's and two laptops'.
const WIDTHS = [...Array.from({ length: 61 }, (_, i) => 320 + 2 * i), 768, 1024, 1280];
// What a measure finds wrong, in words (the same judge for the page as it is and for every plant).
const noteWrong = (m) => { if (!m) return ['no note']; const out = [];
  if (m.outside.length) out.push(`words outside the card: ${m.outside.slice(0, 4).join(' ')}`);
  if (m.lines.length !== 4 || m.lines.some((x) => x < 4.5)) out.push(`a line under 4.5 to 1: ${m.lines.join(', ')}`);
  if (!m.button) out.push('no Got it'); else { if (!m.button.inCard) out.push('Got it outside the card'); if (m.button.height < 44) out.push(`Got it ${m.button.height} pixels tall`);
    if (!m.button.inWindow || !m.button.onTop) out.push(`Got it out of reach (in the window: ${m.button.inWindow}, nothing that takes a tap over it: ${m.button.onTop})`); if (m.button.contrast < 4.5) out.push(`Got it at ${m.button.contrast} to 1`); }
  return out; };
// The names the note holds together with a no-break space, each on one row of its line, read in the page: Backup classroom (the link's
// name) and Add to Dock since engineer S, and since pass OB's fix round (fix engineer FX; round one's screen read, its SHOULD CONSIDER 4)
// macOS Sonoma, which a window of 320 by 568 parted as "macOS / Sonoma" in both themes. Each is found in a text node with its no-break
// space read as a space, and every rectangle its letters draw is on one row.
const HELD = ['Backup classroom', 'Add to Dock', 'macOS Sonoma'];
const heldParted = (held) => { const card = document.querySelector('[data-add-app-note]'); if (!card) return ['no note']; const out = [];
  for (const phrase of held) { let found = 0;
    for (const el of card.querySelectorAll('p')) { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) { const at = t.data.replace(/\u00a0/g, ' ').indexOf(phrase); if (at < 0) continue; found += 1;
      const rg = document.createRange(); rg.setStart(t, at); rg.setEnd(t, at + phrase.length); if (new Set([...rg.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size > 1) out.push(`"${phrase}" parted`); } }
    if (found !== 1) out.push(`"${phrase}" found ${found} times`); }
  return out; };
{ const off = []; let read = 0; const lone = []; let kept = null; let planted = null; const seenAt = []; const heldOff = []; let heldPlant = null;
  for (const theme of ['light', 'dark']) for (const [w, h] of [[1280, 800], [320, 568]]) {
    const key = `${theme} ${w} by ${h}`;
    const c = await browser.newContext({ viewport: { width: w, height: h }, userAgent: MAC_SAFARI }); await c.addInitScript(FAULTS);
    await c.addInitScript((tm) => { try { localStorage.setItem('edusphere_v1_theme', tm); } catch (e) { /* no storage */ } }, theme);
    const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
    await p.goto(`${ORIGIN}/index.html`); await p.waitForTimeout(1500); const onWelcome = await noteOn(p);
    const seen = {}; await createAccount(p, null, seen); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
    if (onWelcome !== null) off.push(`${key}: the note on the sign-in screen`);
    if (w >= 1000 && (!seen.tour || seen.duringTour !== null)) off.push(`${key}: ${seen.tour ? 'the note showed while the tour did' : 'no tour ran'}`);
    const kind = await noteKind(p); const parts = await noteParts(p); const at = await p.evaluate(placeRead);
    if (kind !== 'dock' || JSON.stringify(parts) !== JSON.stringify(plainWords(L.DOCK_NOTE))) off.push(`${key}: the card is ${kind}, ${JSON.stringify(parts)}`);
    if (!at || at.addBottom > at.H) off.push(`${key}: Add someone new ${at ? `ends at ${at.addBottom}, under the fold at ${at.H}` : 'or the note not found'}`);
    const m = await p.evaluate(measureNote); for (const x of noteWrong(m)) off.push(`${key}: ${x}`);
    for (const x of await p.evaluate(heldParted, HELD)) heldOff.push(`${key}: ${x}`);
    if (m) { read += 1; seenAt.push(`${key}: lines ${m.lines.join(', ')} to 1, Got it ${m.button ? `${m.button.height} pixels tall, at ${m.button.openedTop} as the page opens` : 'missing'}, Add someone new ending at ${at ? at.addBottom : '?'}`); }
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(300);
    const foot = await p.evaluate(chipWords); if (foot && foot.length) off.push(`${key}: at the page's foot the chip lies on "${foot.join(' ')}"`);
    if (theme === 'light' && w === 1280) {
      for (const width of WIDTHS) { await p.setViewportSize({ width, height: 800 }); const alone = await p.evaluate(loneLastWords); if (alone.length) lone.push({ width, alone });
        for (const x of await p.evaluate(heldParted, HELD)) heldOff.push(`light at ${width} pixels wide: ${x}`); }
      // The held names planted at 320 pixels wide: the plain space put back between macOS and Sonoma, read, and the no-break space put back.
      await p.setViewportSize({ width: 320, height: 800 }); await p.waitForTimeout(200);
      const swap = (from, to) => p.evaluate(([a, b]) => { const card = document.querySelector('[data-add-app-note]'); const w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT); let t; let n = 0; while ((t = w.nextNode())) if (t.data.includes(a)) { t.data = t.data.split(a).join(b); n += 1; } return n; }, [from, to]);
      const swapped = await swap('macOS\u00a0Sonoma', 'macOS Sonoma'); const plantedHeld = await p.evaluate(heldParted, HELD);
      const swappedBack = await swap('macOS Sonoma', 'macOS\u00a0Sonoma'); heldPlant = { swapped, plantedHeld, swappedBack, back: await p.evaluate(heldParted, HELD) };
      await p.setViewportSize({ width: 1280, height: 800 }); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
      // Each measure planted once, alone, in this page, and taken out again: each must trip its own condition.
      const PLANT_CSS = {
        'words outside the card': '[data-add-app-note] p:nth-of-type(2) { white-space: nowrap !important; }',
        'a line under 4.5 to 1': '[data-add-app-note] p:nth-of-type(2) { color: var(--planted-ground) !important; }',
        'Got it out of reach': '',
        'Got it 30 pixels tall': '[data-add-app-note] button { min-height: 0 !important; height: 30px !important; padding-top: 0 !important; padding-bottom: 0 !important; }',
      };
      planted = {};
      for (const [what, css] of Object.entries(PLANT_CSS)) {
        await p.evaluate(([cssText, cover]) => { const card = document.querySelector('[data-add-app-note]'); document.documentElement.style.setProperty('--planted-ground', getComputedStyle(card).backgroundColor);
          const s = document.createElement('style'); s.id = 'planted'; s.textContent = cssText; document.head.appendChild(s);
          if (cover) { const btn = [...card.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Got it'); btn.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = btn.getBoundingClientRect();
            const d = document.createElement('div'); d.id = 'planted-cover'; Object.assign(d.style, { position: 'fixed', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, zIndex: 9999, background: 'transparent' }); document.body.appendChild(d); } }, [css, what === 'Got it out of reach']);
        const pm = await p.evaluate(measureNote); planted[what] = noteWrong(pm).map((x) => x.split(':')[0].replace(/ \(.*$/, '').replace(/ \d+ pixels tall$/, ' 30 pixels tall'));
        await p.evaluate(() => { for (const id of ['planted', 'planted-cover']) { const e = document.getElementById(id); if (e) e.remove(); } }); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(200); }
      // A copy of the card beside it, its last line's words parted at every space (none kept with the next) and wrapped plainly, swept at the
      // same widths until a word stands alone, so the reader is shown to see a lone word where one is; the copy goes before Got it is tapped.
      await p.evaluate(() => { const card = document.querySelector('[data-add-app-note]'); const copy = card.cloneNode(true); copy.id = 'planted-copy'; const ps = copy.querySelectorAll('p'); const last = ps[ps.length - 1];
        last.textContent = last.textContent.replace(/\u00a0/g, ' '); last.style.setProperty('text-wrap', 'wrap', 'important'); card.after(copy); });
      let partedAt = null; for (const width of WIDTHS) { await p.setViewportSize({ width, height: 800 }); if ((await p.evaluate(loneLastWords)).length) { partedAt = width; break; } }
      planted['a word alone'] = partedAt;
      await p.evaluate(() => document.getElementById('planted-copy').remove()); await p.setViewportSize({ width: 1280, height: 800 }); await p.waitForTimeout(300);
      await p.locator('[data-add-app-note]').getByRole('button', { name: L.DOCK_NOTE.button }).click(); await p.waitForTimeout(300);
      kept = { afterGotIt: await noteOn(p), key: await p.evaluate(() => localStorage.getItem('edusphere-home-screen-note')) }; }
    if (errors.length) off.push(`${key}: ${errors[0]}`);
    await c.close(); }
  for (const x of seenAt) console.log(`  read: ${x}`);
  ok(`the Dock note as an educator meets it on a Mac in Safari, a new account's My Classroom at 1280 by 800 and at 320 by 568 in both themes: not on the sign-in screen, not while the tour shows, DOCK_NOTE's words, Add someone new above the fold, every word inside its card, each line at 4.5 to 1 or more, Got it inside the card, 44 pixels tall or more and in reach with nothing that takes a tap over it, and no word under the countdown chip at the page's foot (pass OB; lowest line ${Math.min(...seenAt.map((x) => Math.min(...x.match(/lines ([\d., ]+) to 1/)[1].split(', ').map(Number))))} to 1)`,
    off.length === 0 && read === 4, { off: off.slice(0, 8), read });
  ok(`near misses: each measure planted alone in that page trips its own condition alone (a line kept on one line, a line in the card's color, a box over Got it, Got it 30 pixels tall), and a copy of the card with its last line's words parted leaves a word alone (first at ${planted && planted['a word alone']} pixels) (pass OB)`,
    !!planted && JSON.stringify(planted['words outside the card']) === '["words outside the card"]' && JSON.stringify(planted['a line under 4.5 to 1']) === '["a line under 4.5 to 1"]'
    && JSON.stringify(planted['Got it out of reach']) === '["Got it out of reach"]' && JSON.stringify(planted['Got it 30 pixels tall']) === '["Got it 30 pixels tall"]' && Number.isInteger(planted['a word alone']), planted);
  ok('no line of the Dock note ends on one word alone at a window\'s width from 320 to 440 pixels (every 2) or at 768, 1024 and 1280 (pass OB)', lone.length === 0, lone.slice(0, 4));
  ok(`the Dock note keeps each name it holds with a no-break space on one row (${HELD.join(', ')}), in the four pages and at every width of the sweep, light, 320 to 440 pixels and 768, 1024 and 1280 (pass OB's fix round, fix engineer FX; round one's screen read, its SHOULD CONSIDER 4: "macOS / Sonoma" at 320 by 568); planted at 320 pixels, the plain space put back between macOS and Sonoma parts it, caught, and the no-break space put back reads clean`,
    heldOff.length === 0 && !!heldPlant && heldPlant.swapped === 1 && JSON.stringify(heldPlant.plantedHeld) === '["\\"macOS Sonoma\\" parted"]' && heldPlant.swappedBack === 1 && heldPlant.back.length === 0, { heldOff: heldOff.slice(0, 6), heldPlant });
  ok('Got it hides the Dock note and is kept on the device, under the Home Screen note\'s own key (pass OB)', !!kept && kept.afterGotIt === null && kept.key === 'seen', kept); }

// 9. A read that fails on the real page (pass OA, round one's code read, MF1 and MF2). A student with weeks of history (seedHistory, an
//    Action Item among them); then the next two read transactions throw Safari's lost-connection error (WebKit bug 201483), which the
//    page's script tries once more on a fresh connection, so the read fails, and one tap on the student's name must save nothing: the
//    welcome screen keeps the student's name, says SAVED_WORK_WORDS.opened, and the record is whole after a reload (it had become one
//    courses_enabled event, 17 events to 1, in the code read's run). The same for an educator's Move Forward, the pop-up saying
//    SAVED_WORK_WORDS.unchanged. Then, after the move, a database that will not open and one that never answers: the welcome screen says
//    SAVED_WORK_WORDS.opened, after the ten seconds' wait for the second, and offers no Create account and no Educator Login (it had
//    offered both on what looked like an empty classroom). The swallow put back in storageGet (src/ui.jsx) is this section's near miss,
//    undone alone by tools/undo-alone.mjs, since a planted page would have to be built again.
// The test's own reads of the database clear any planted failure the page left unused first (each case reads what is left before),
// so a fault that stops the page early fails by name and never leaves the test's own read waiting on a failure meant for the page.
const idbOf = async (p) => { await p.evaluate(() => { window.__eduFailReads = 0; }); return p.evaluate(readIdb); };
const eventsOf = async (p, key) => { const all = await idbOf(p); const rec = all && all[key] ? JSON.parse(all[key]) : null; return rec && Array.isArray(rec.events) ? rec.events.length : null; };
const rootHas = (p, words) => p.evaluate((w) => ((document.getElementById('root') || {}).textContent || '').includes(w), words);
// --notes leaves section 9 out (pass OB).
if (!NOTES_ONLY) {
{ const c = await phone(); await c.addInitScript(FAULTS); const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  await createAccount(p, `${ORIGIN}/index.html?fault=reads-fail`); await addStudent(p, 'S-777');
  await p.evaluate(() => window.__eduTest.seedHistory('S-777', { due: 2, stuck: true })); await p.waitForTimeout(600);
  await p.reload(); await p.waitForTimeout(2500);
  const KEY = 'edusphere_v1_learner_s_777'; const before = await eventsOf(p, KEY);
  const tapped = await p.evaluate(() => { const b = document.querySelector('button[aria-label="S-777"]'); if (!b) return false; window.__eduFailReads = 2; b.click(); return true; });
  await p.waitForTimeout(1500);
  const tap = { tapped, screen: await screenNow(p), said: await rootHas(p, L.SAVED_WORK_WORDS.opened), left: await p.evaluate(() => window.__eduFailReads), events: await eventsOf(p, KEY) };
  await p.reload(); await p.waitForTimeout(2500); const reloaded = await eventsOf(p, KEY);
  // Each verdict is said as soon as its facts are in, so a fault that leaves the page elsewhere fails by name before a later step stops.
  ok(`two failed reads and one tap on a student's name save nothing: the welcome screen stays, says the device could not open its saved work, and the record is whole after a reload (${before} events)`, tapped && before > 5 && tap.screen === 'welcome' && tap.said && tap.left === 0 && tap.events === before && reloaded === before, { before, tap, reloaded });
  // A student the reload brought back (where the tap opened one) leaves by Exit, so the educator's part still runs.
  if ((await screenNow(p)) !== 'welcome') { const exit = p.getByRole('button', { name: /^Exit/ }); if (await exit.count()) { await exit.first().click(); await p.waitForTimeout(800); } }
  // The educator's Move Forward, on the student's Action Item.
  await educatorBack(p); const items = p.getByRole('button', { name: /Action Item/ }); if (await items.count()) { await items.first().click(); await p.waitForTimeout(600); }
  const pushed = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Move Forward'); if (!b) return false; window.__eduFailReads = 2; b.click(); return true; });
  await p.waitForTimeout(1500);
  const push = { pushed, screen: await screenNow(p), note: await p.evaluate(() => { const n = document.querySelector('[data-saved-work-note] p'); return n ? n.textContent : null; }), events: await eventsOf(p, KEY) };
  const gotIt = p.locator('[data-saved-work-note]').getByRole('button', { name: 'Got it' }); if (await gotIt.count()) { await gotIt.click(); await p.waitForTimeout(300); }
  const closed = await p.evaluate(() => !document.querySelector('[data-saved-work-note]'));
  ok("two failed reads and an educator's Move Forward save nothing: a pop-up says so, Got it closes it, and the record is whole", pushed && push.screen === 'educator-pick' && push.note === L.SAVED_WORK_WORDS.unchanged && push.events === before && closed, { push, closed });
  // Backup classroom: Manual backup and Restore from backup each read every student's saved work first (gatherEverything), so two failed
  // reads make no file (it had been saved without the student and the backup marked done) and restore nothing (it had said "That file
  // could not be read."), each saying so under its button, and the record and the roster are as they were.
  const rosterBefore = (await idbOf(p) || {}).edusphere_v1_roster;
  const link = p.getByRole('button', { name: 'Backup classroom' }); if (await link.count()) { await link.first().click(); await p.waitForTimeout(1200); }
  const backedUp = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Manual backup'); if (!b) return false; window.__eduFailReads = 2; b.click(); return true; });
  await p.waitForTimeout(1500);
  const backup = { backedUp, screen: await screenNow(p), said: await rootHas(p, L.SAVED_WORK_WORDS.noBackup), left: await p.evaluate(() => window.__eduFailReads) };
  await p.evaluate(() => { window.__eduFailReads = 2; });
  const file = p.locator('input[type="file"][accept*="json"]'); if (await file.count()) await file.first().setInputFiles('tests/fixtures/backup-v1-2026-11-30-compact.json');
  await p.waitForTimeout(1500);
  const restore = { said: await rootHas(p, L.SAVED_WORK_WORDS.unchanged), left: await p.evaluate(() => window.__eduFailReads), events: await eventsOf(p, KEY), roster: (await idbOf(p) || {}).edusphere_v1_roster === rosterBefore };
  ok("two failed reads and Manual backup make no file: the note under it says so (SAVED_WORK_WORDS.noBackup)", backedUp && backup.screen === 'backup' && backup.said && backup.left === 0, backup);
  ok('two failed reads and Restore from backup restore nothing: its note says so (SAVED_WORK_WORDS.unchanged), and the record and the roster are as they were', restore.said && restore.left === 0 && restore.events === before && restore.roster && !!rosterBefore, restore);
  // With the reads working again, the student opens on a tap, the whole record theirs.
  await p.reload(); await p.waitForTimeout(2500); const name = p.getByRole('button', { name: 'S-777' }); if (await name.count()) { await name.first().click(); await p.waitForTimeout(1500); }
  const opened = { screen: await screenNow(p), events: await eventsOf(p, KEY) };
  await c.close();
  ok('once the reads work again, the student opens on a tap with the whole record, and the page had no errors', opened.screen !== 'welcome' && opened.events === before && errors.length === 0, { opened, errors }); }
for (const [why, fault, wait] of [['a database that will not open', 'open-throws', 2500], ['a database that never answers', 'open-hangs', S.OPEN_WAIT_MS + 4000]]) {
  const c = await phone(); await c.addInitScript(FAULTS); const p = await c.newPage();
  await p.goto(`${ORIGIN}/blank.html`); await p.evaluate((o) => { for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); }, { [S.MOVED_KEY]: '2026-11-30T12:00:00.000Z', edusphere_v1_theme: 'dark' });
  const t0 = Date.now(); await p.goto(`${ORIGIN}/index.html?fault=${fault}`);
  const shown = await p.waitForSelector('[data-saved-work-trouble]', { timeout: wait + 6000 }).then(() => true, () => false); const took = Date.now() - t0;
  const out = await p.evaluate(() => ({ line: (document.querySelector('[data-saved-work-trouble]') || {}).textContent || null, buttons: [...document.querySelectorAll('button')].filter((b) => b.offsetParent !== null).map((b) => b.textContent.trim()) }));
  const local = await p.evaluate(allLocal); await c.close();
  ok(`after the move, ${why} brings the welcome screen's line${fault === 'open-hangs' ? ` after its ${S.OPEN_WAIT_MS / 1000} seconds' wait` : ''}, with no Create account and no Educator Login, and nothing written (${Math.round(took / 100) / 10} seconds)`,
    shown && out.line === L.SAVED_WORK_WORDS.opened && !out.buttons.includes('Create account') && !out.buttons.includes('Educator Login') && (fault !== 'open-hangs' || took >= S.OPEN_WAIT_MS) && Object.keys(local).every((k) => !k.startsWith('edusphere_v1_') || S.DEVICE_KEYS.includes(k)), { shown, took, out, local: Object.keys(local) });
}
}
}

clearTimeout(watchdog); await browser.close(); server.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
