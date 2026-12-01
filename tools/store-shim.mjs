// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// Where the standalone page keeps what a classroom saves (pass OA, Mikey's answer to Q135, "(a)", before young testers start).
//
// In plain terms: until pass OA the page (index.html) kept every student's record in the browser's localStorage, which every browser
// caps at 5 MiB a site (MDN, Storage quotas and eviction criteria), shared by every student on the device. A student's record grows
// with every round, so three students on one device would pass that cap in grade 6 with today's lessons, and past it every save
// fails. Since pass OA the page keeps them in IndexedDB, the browser's own database, whose room is a large share of the disk (about 60
// percent in Chrome, Edge and Safari 17; the smaller of 10 percent and 10 GiB in Firefox, 50 percent once kept). The screens do not
// change: they still call window.storage's get, set, delete and list, each answering later (async), exactly as before, and this script
// is what answers them on the page.
//
// What it does, in order:
// 1. Where the page already has a window.storage (the claude.ai preview brings its own), it does nothing at all, so the preview works
//    exactly as before.
// 2. It opens the database. On the first load after the update it moves every record key from localStorage into it, once: all the
//    keys are copied in one step (one transaction, which lands whole or not at all), read back and compared word for word, and only
//    then is the move marked done and each key removed from localStorage. A copy that fails, or reads back different, leaves
//    localStorage exactly as it was, the page goes on using localStorage for that visit, and the next load tries again. Values are
//    copied as they are, byte for byte, so no event is ever changed or dropped (CLAUDE.md rule 2).
// 3. The device settings the screens keep in localStorage on purpose stay there: the theme and the place on the page (the two that
//    share the records' prefix, DEVICE_KEYS), the story pace and a dismissed note (named outside it). Keys of any other site on the same
//    address (GitHub Pages gives every project of one account one address) are never touched, since only the records' prefix moves.
// 4. Once the move is done, IndexedDB is where the records are. If it ever refuses to open after that, every call fails, as on a page
//    with no storage at all, rather than reading or writing an empty localStorage that would hide the real records and could later be
//    copied over them. Before the move is done, a browser whose IndexedDB cannot open keeps using localStorage, as every build did.
//    Since round one's code read of pass OA: the move is marked in the database as well as in localStorage, and read from either where
//    the database opens (SC5); the move's lock is asked for only when there is something to move, and waited for at most LOCK_WAIT_MS
//    (SC2); and get marks its missing-key answer (missing), so the screens tell "nothing saved yet" from a read that failed, which they
//    must never take for a new learner (MF1; src/ui.jsx, storageGet, which says so on the welcome screen and in every educator step).
// 5. A key that turns up in localStorage after the move (an older copy of the app left open in another tab, say) is moved too, the
//    same way, when the database does not hold it yet; one the database holds with other words is left in both places, untouched,
//    since only a person can tell which is right (the report says so; nothing is lost).
// 6. window.__eduKeepStorage asks the browser to keep this site's storage (navigator.storage.persist(), where it exists), once on a
//    device for each way the app is opened (a browser tab, or the Home Screen or an installed app, which browsers trust more), quietly:
//    nothing is shown whatever the browser says. The screens call it when an educator opens My Classroom, never on a child's screen,
//    since Firefox answers with a pop-up of its own (MDN), and only this page defines it, so the preview never asks.
//
// This module only defines the script and its names, with nothing to run: tools/build-site.mjs puts STORE_SCRIPT in the page, and
// tests/e2e/storage-move.mjs runs it in a real browser (the move, the contract on IndexedDB, the host's own storage untouched, the
// request to keep storage), each check with its mistake planted and caught. The script is plain JavaScript of 2017 (no newer built-in),
// so every browser the page supports reads it (tests/e2e/too-old.mjs reads the whole page for that).

// The prefix every key the screens save through window.storage starts with (src/ui.jsx, STORE_PREFIX, ROSTER_KEY and the rest).
export const RECORD_PREFIX = 'edusphere_v1_';
// Device settings the screens keep in localStorage on purpose whose names share that prefix (src/ui.jsx: THEME_KEY, WHERE_KEY). The
// story pace (edusphere-story-pace), the remembrance card's dismissal (edu-remembrance-hidden-...) and the Home Screen note's
// (edusphere-home-screen-note) are named outside it. tests/scripts.test.mjs holds this list to the screens' own keys.
export const DEVICE_KEYS = ['edusphere_v1_theme', 'edusphere_v1_where'];
// Set in localStorage once the move is done (the moment it was done): from then on IndexedDB is where the records are.
export const MOVED_KEY = 'edusphere-storage-moved';
// The ways of opening the app (tab, home) in which the browser has been asked to keep this site's storage.
export const KEPT_KEY = 'edusphere-storage-kept';
// The database and its one table of saved values, each under the very key it had in localStorage.
export const DB_NAME = 'edusphere';
export const DB_STORE = 'records';
// How long the database may take to open before the page goes on without it (a browser that never answers would hold the Loading
// word for ever): ten seconds, far past the few milliseconds it takes on a working device.
export const OPEN_WAIT_MS = 10000;
// The browser's lock that lets one tab at a time make the move (navigator.locks, where it exists).
export const MOVE_LOCK = 'edusphere-storage-move';
// How long a load waits for that lock (pass OA, round one's code read, SC2): a tab holding it and never letting go (one the browser froze
// mid-move) had held every other load on the Loading word for as long as it held it. Five seconds, far past the moment a move takes (a
// full localStorage of 5 MiB is copied and read back in well under a second), after which the load goes on as after a failed move.
export const LOCK_WAIT_MS = 5000;

export const STORE_SCRIPT = `
// Storage for the standalone page (tools/store-shim.mjs explains each step): IndexedDB behind the contract the screens expect, get
// throwing when a key is missing, set and delete saying what they did, list filtering by prefix. Everything a student does lives here,
// on this device, and nowhere else.
(function () {
  if (window.storage && typeof window.storage.set === 'function') return; // a host's own storage is used as it is
  var PREFIX = ${JSON.stringify(RECORD_PREFIX)}, DEVICE = ${JSON.stringify(DEVICE_KEYS)}, MOVED = ${JSON.stringify(MOVED_KEY)}, KEPT = ${JSON.stringify(KEPT_KEY)};
  var DB = ${JSON.stringify(DB_NAME)}, STORE = ${JSON.stringify(DB_STORE)}, WAIT = ${OPEN_WAIT_MS}, LOCK = ${JSON.stringify(MOVE_LOCK)}, LOCK_WAIT = ${LOCK_WAIT_MS};
  // localStorage, read with care: a browser can refuse it, and then it holds nothing this page can see.
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsRemove(k) { try { window.localStorage.removeItem(k); } catch (e) { /* storage off */ } }
  function movedAlready() { return lsGet(MOVED) !== null; }
  // The one answer that means "nothing is saved under this key": marked (missing), so the screens tell it from every other failure, a
  // read that did not happen (a lost connection, a database that will not open), which they must never take for a new learner, since
  // the next save would write a fresh record over the real one (pass OA, round one's code read, MF1; src/ui.jsx, storageGet).
  function missing() { var e = new Error('not found'); e.missing = true; return e; }
  function recordKeys() {
    var keys = [];
    try { for (var i = 0; i < window.localStorage.length; i++) { var k = window.localStorage.key(i); if (k && k.indexOf(PREFIX) === 0 && DEVICE.indexOf(k) < 0) keys.push(k); } } catch (e) { return []; }
    return keys;
  }
  // The way every build until pass OA kept records, used only where IndexedDB cannot open and the move was never made.
  var onLocal = {
    read: function (k) { var v = window.localStorage.getItem(k); if (v === null) throw missing(); return { key: k, value: v, shared: false }; },
    write: function (k, v) { window.localStorage.setItem(k, v); return { key: k, value: v, shared: false }; },
    remove: function (k) { window.localStorage.removeItem(k); return { key: k, deleted: true, shared: false }; },
    keys: function (p) { var keys = []; for (var i = 0; i < window.localStorage.length; i++) { var key = window.localStorage.key(i); if (key.indexOf(p || '') === 0) keys.push(key); } return { keys: keys, prefix: p, shared: false }; },
  };
  // After the move, with IndexedDB refusing to open: every call fails, as on a page with no storage, so nothing is read or written
  // where the records are not.
  function refused() { throw new Error('storage unavailable'); }
  var onNone = { read: refused, write: refused, remove: refused, keys: refused };
  // One connection to the database, opened when the page starts. It is given up after WAIT with no answer, and closed when another
  // tab needs the database changed (a later build's upgrade), so it never holds that tab up.
  var conn = null;
  function open() {
    if (conn) return conn;
    conn = new Promise(function (resolve, reject) {
      var timer = setTimeout(function () { conn = null; reject(new Error('IndexedDB did not open')); }, WAIT);
      var req = window.indexedDB.open(DB, 1);
      req.onupgradeneeded = function () { req.result.createObjectStore(STORE); };
      req.onsuccess = function () { var db = req.result; clearTimeout(timer); db.onversionchange = function () { db.close(); conn = null; }; resolve(db); };
      req.onerror = function () { clearTimeout(timer); conn = null; reject(req.error || new Error('IndexedDB did not open')); };
    });
    return conn;
  }
  // One transaction on the saved values, done only when the browser says it is complete, so a write has really landed; work fills
  // out.value from its requests. A request that fails stops the whole transaction (the browser aborts it), so nothing of it is kept.
  function run(mode, work) {
    return open().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, mode), out = { value: undefined };
        tx.oncomplete = function () { resolve(out.value); };
        tx.onabort = function () { reject(tx.error || new Error('IndexedDB stopped')); };
        work(tx.objectStore(STORE), out);
      });
    });
  }
  // A transaction tried once more on a fresh connection when the first one was lost, as a sleeping Safari page can lose it.
  function again(mode, work) {
    return run(mode, work).catch(function (e) {
      if (!e || (e.name !== 'InvalidStateError' && e.name !== 'UnknownError' && e.name !== 'TransactionInactiveError')) throw e;
      conn = null; return run(mode, work);
    });
  }
  var onIdb = {
    read: function (k) { return again('readonly', function (s, out) { var r = s.get(k); r.onsuccess = function () { out.value = r.result; }; }).then(function (v) { if (typeof v !== 'string') throw missing(); return { key: k, value: v, shared: false }; }); },
    write: function (k, v) { v = String(v); return again('readwrite', function (s) { s.put(v, k); }).then(function () { return { key: k, value: v, shared: false }; }); },
    remove: function (k) { return again('readwrite', function (s) { s['delete'](k); }).then(function () { return { key: k, deleted: true, shared: false }; }); },
    keys: function (p) { return again('readonly', function (s, out) { var r = s.getAllKeys(); r.onsuccess = function () { out.value = r.result; }; }).then(function (all) { var keys = []; for (var i = 0; i < all.length; i++) if (typeof all[i] === 'string' && all[i].indexOf(p || '') === 0) keys.push(all[i]); return { keys: keys, prefix: p, shared: false }; }); },
  };
  // The move (Q135 (a)): every record key in localStorage copied into the database in one transaction, read back and compared, then
  // the move marked done and each key removed, and only where localStorage still holds the very words copied. Before the move is
  // done localStorage holds the newest work, so its words replace any the database kept from a try that failed; after it, a key the
  // database already holds with other words stays in both places, untouched.
  // The move's mark is kept in the database as well (pass OA, round one's code read, SC5), under MOVED, outside the records' prefix:
  // written once a move's copies have read back the same, before localStorage's mark and the removals, and read in the move's first
  // step, so a device whose localStorage lost its mark, or never took it (full to its cap even once its records were cleared), still
  // counts as moved wherever the database opens: a stray key the database holds with other words stays in both places, and a move
  // that fails goes on in the database, never in an emptied localStorage. Where the database will not open, only localStorage's mark
  // can be read.
  var dbMarked = false;
  function moveAll() {
    var lsMarked = movedAlready(), was = lsMarked, values = {}, keys = recordKeys().filter(function (k) { values[k] = lsGet(k); return typeof values[k] === 'string'; }), kept = {};
    return again('readwrite', function (s) {
      var m = s.get(MOVED);   // asked first, so it answers before any key's request below (a transaction answers in order)
      m.onsuccess = function () { if (typeof m.result === 'string') { dbMarked = true; was = true; } };
      keys.forEach(function (k) {
        var r = s.get(k);
        r.onsuccess = function () { var there = r.result; if (there === values[k]) return; if (there !== undefined && was) { kept[k] = true; return; } s.put(values[k], k); };
      });
    }).then(function () {
      return again('readonly', function (s, out) { out.value = {}; keys.forEach(function (k) { var r = s.get(k); r.onsuccess = function () { out.value[k] = r.result; }; }); });
    }).then(function (back) {
      var done = keys.filter(function (k) { return !kept[k]; });
      for (var i = 0; i < done.length; i++) if (back[done[i]] !== values[done[i]]) throw new Error('a copied value did not read back the same');
      if (dbMarked) return done;
      return again('readwrite', function (s) { s.put(new Date().toISOString(), MOVED); }).then(function () { dbMarked = true; return done; });
    }).then(function (done) {
      var clear = function () { done.forEach(function (k) { if (lsGet(k) === values[k]) lsRemove(k); }); };
      // A localStorage too full for the mark itself (the very case the move is for) is cleared first, then marked.
      if (!lsMarked && !lsSet(MOVED, new Date().toISOString())) { clear(); lsSet(MOVED, new Date().toISOString()); }
      clear();
    });
  }
  // One tab at a time makes the move, where the browser has locks; elsewhere (no navigator.locks, so its call throws) or where the
  // lock is refused, it goes ahead. A move that failed inside the lock is not made again on this visit: the next load tries again.
  // The wait for the lock has a limit (LOCK_WAIT, SC2): past it the visit goes on as after a failed move, and the move is never made
  // later in this visit if the lock comes free (late), since the visit has already chosen where it reads and writes.
  function oneTab(fn) {
    var ran = false, late = false;
    function go() { if (late) throw new Error('the move waited too long for its lock'); ran = true; return fn(); }
    var locked = Promise.resolve().then(function () { return navigator.locks.request(LOCK, go); }).catch(function (e) { if (ran || late) throw e; return go(); });
    var limit = new Promise(function (resolve, reject) { setTimeout(function () { if (!ran) { late = true; reject(new Error('the move waited too long for its lock')); } }, LOCK_WAIT); });
    return Promise.race([locked, limit]);
  }
  // The lock is asked for only when there is something to move (SC2); with nothing to move the same steps run on no keys, outside it:
  // the copy and the read-back, which show the database works, and the marks (the database's in a step of its own where it lacks one).
  var ready = open().then(function () {
    var move = recordKeys().length ? oneTab(moveAll) : moveAll();
    return move.then(function () { return onIdb; }, function () { return movedAlready() || dbMarked ? onIdb : onLocal; });
  }, function () { return movedAlready() ? onNone : onLocal; });
  // marksMissing says this storage marks its missing key (missing() above), so the screens read every other failure as one (storageGet).
  window.storage = {
    marksMissing: true,
    get: async function (k) { return (await ready).read(k); },
    set: async function (k, v) { return (await ready).write(k, v); },
    delete: async function (k) { return (await ready).remove(k); },
    list: async function (p) { return (await ready).keys(p); },
  };
  // Asks the browser to keep this site's storage, once for each way the app is opened, quietly (step 6 above).
  function fromHomeScreen() { try { return window.navigator.standalone === true || !!(window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches)); } catch (e) { return false; } }
  window.__eduKeepStorage = function () {
    try {
      var st = navigator.storage; // missing on a page that is not secure, which the catch below answers
      var way = fromHomeScreen() ? 'home' : 'tab', asked = (lsGet(KEPT) || '').split(' ').filter(Boolean);
      if (asked.indexOf(way) >= 0) return Promise.resolve(false);
      var noted = function () { lsSet(KEPT, asked.concat([way]).join(' ')); };
      return Promise.resolve(typeof st.persisted === 'function' ? st.persisted() : false).then(function (already) {
        if (already) { noted(); return true; }
        return Promise.resolve(st.persist()).then(function (yes) { noted(); return !!yes; });
      }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  };
})();
`;
