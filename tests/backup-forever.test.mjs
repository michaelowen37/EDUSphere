// A promise kept as a test: a backup file made today must restore on every future
// version of EduSphere. Never edit or delete a fixture. When the format changes, add a
// new fixture alongside the old ones and make the code read both.
import { readFileSync, readdirSync } from 'node:fs';
import * as L from '../src/logic.mjs';

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) { pass++; console.log('PASS -', name); } else { fail++; console.log('FAIL -', name); } };

const files = readdirSync('tests/fixtures').filter((f) => /^backup-v\d+-.*\.json$/.test(f)).sort();
ok('at least one backup fixture exists', files.length >= 1);
for (const f of files) {
  const data = JSON.parse(readFileSync(`tests/fixtures/${f}`, 'utf8'));
  ok(`${f}: still passes the safety check`, L.checkBackup(data) === null);
  const empty = { roster: L.emptyRoster(), records: [], wonderReview: L.emptyWonderReview(), covered: L.emptyCoveredSkills() };
  const merged = L.mergeBackup(empty, data);
  ok(`${f}: every student comes back`, merged.roster.students.length === data.roster.students.length);
  ok(`${f}: every record comes back with all its events`, merged.records.every((r) => data.records.find((x) => x.name === r.name).events.length === r.events.length));
  ok(`${f}: the report can still be built from a restored record`, merged.records.every((r) => L.buildReport(r.name, r.events).modules.length > 0));
  ok(`${f}: mastery is preserved after restore`, L.deriveProgress(merged.records.find((r) => r.name === 's_1042').events).masteredIds.includes('count-to-5'));
  // Since pass NJ every Wonder question starts on and the state is version 2 (Mikey: "I think I want the wonder questions pre-approved by
  // default too"): an older file's removals come back, its approvals decide nothing, and the November file's question turned off stays off.
  { const was = L.wonderReviewState(data.wonderReview);
    ok(`${f}: educator settings come back`, merged.covered.covered.length > 0 && merged.wonderReview.version === 2 && was.hidden.every((id) => !L.isWonderOn(merged.wonderReview, id)) && L.wonderOnCount(merged.wonderReview) === L.WONDER.length - was.hidden.filter((id) => L.WONDER.some((w) => w.id === id)).length); }
  ok(`${f}: pictures and levels survive`, merged.roster.students.some((st) => st.picture === 'fox' && st.level === 'early'));
  // Everything the screens derive from a restored record still runs, and restoring into a classroom
  // that already uses newer fields keeps those fields.
  const derive = () => merged.records.every((r) => { L.coloringUnlocked(r.events); L.gamesUnlocked(r.events); L.completedGrades(r.events); L.studentSummary(r.events, merged.roster.students.map((s) => s.id)); for (const m of L.MODULES.slice(0, 40)) L.moduleStory(r.name, r.events, m.id); return true; });
  ok(`${f}: every derivation the screens use runs on the restored record`, (() => { try { return derive(); } catch (e) { console.log('   ', e.message); return false; } })());
  const today = { roster: L.setStudentPin(L.setClassroomOrder(L.addStudent(L.emptyRoster(), 'S-new', 't', { level: 'elementary', pin: '1234', wonder: false }).roster, ['S-new']), 'S-new', '1234'), records: [], wonderReview: L.emptyWonderReview(), covered: L.emptyCoveredSkills() };
  const both = L.mergeBackup(today, data);
  const kept = L.findStudent(both.roster, 'S-new');
  ok(`${f}: restoring into today's classroom keeps the newer student fields`, !!kept && kept.pin === '1234' && kept.wonder === false && kept.order === 0 && both.roster.students.length === data.roster.students.length + 1);
  ok(`${f}: the certificate helpers accept a restored student with no certificate field`, Array.isArray(L.certificatesPending(both.roster.students.find((s) => s.id !== 'S-new'), ['K'])));
}
// Compact backups (pass OA, Mikey's answer to Q135 (a)): the screens write every backup with backupText, each top-level part compact on a
// line of its own with no indent, where it was written with two-space indents. The fixture of November 30, 2026 is a file as the app
// writes it now (buildBackup and backupText, from the November 12 fixture's classroom, with a recovery code), and it restores above with
// every other fixture. Here: it is in that form, the app's name, then the code, then the code's note, each first in the file, so the
// note's "type the code above" stays true (near misses: the same data indented, or all on one line, are caught); each fixture written
// either way reads back as the very same data through safeJson, the reader the screens restore with; and the compact file and the
// indented file of one classroom restore to the same students, records and settings.
{ const compactFile = files.find((f) => /compact/.test(f)); const text = compactFile ? readFileSync(`tests/fixtures/${compactFile}`, 'utf8') : '';
  const data = L.safeJson(text) || {};
  const compactForm = (t) => { const ls = t.split('\n').filter(Boolean); const d = L.safeJson(t) || {};
    return ls.length === Object.keys(d).length && ls.every((l) => !/^\s/.test(l)) && /^\{"app":/.test(ls[0]) && /^"recovery":"[\d-]+",$/.test(ls[1] || '') && /^"recoveryNote":"RECOVERY CODE\./.test(ls[2] || ''); };
  ok(`${compactFile}: written as the app writes a backup now, no indent and one part a line, the app's name, then the recovery code, then its note`, !!compactFile && compactForm(text) && text === L.backupText(data));
  ok('near misses: the same file indented, or written all on one line where the code no longer sits above its note, is caught', !compactForm(JSON.stringify(data, null, 2)) && !compactForm(JSON.stringify(data)));
  for (const f of files) { const d = JSON.parse(readFileSync(`tests/fixtures/${f}`, 'utf8'));
    ok(`${f}: written compact or indented, it reads back as the very same data through the screens' reader (safeJson)`, JSON.stringify(L.safeJson(L.backupText(d))) === JSON.stringify(L.safeJson(JSON.stringify(d, null, 2))) && JSON.stringify(L.safeJson(L.backupText(d))) === JSON.stringify(d)); }
  const fresh = () => ({ roster: L.emptyRoster(), records: [], wonderReview: L.emptyWonderReview(), covered: L.emptyCoveredSkills() });
  const indented = L.safeJson(readFileSync('tests/fixtures/backup-v1-2026-11-12.json', 'utf8'));
  ok('the compact file and the indented file of one classroom restore to the same students, records and settings', JSON.stringify(L.mergeBackup(fresh(), indented)) === JSON.stringify(L.mergeBackup(fresh(), data)));
  const sizes = files.map((f) => { const d = JSON.parse(readFileSync(`tests/fixtures/${f}`, 'utf8')); return [JSON.stringify(d, null, 2).length, L.backupText(d).length]; });
  ok(`every fixture written compact is smaller than written indented (${sizes.map(([a, b]) => `${a} to ${b} bytes`).join(', ')})`, sizes.every(([a, b]) => b < a)); }
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
