// Copyright (c) 2026 iECHO, LLC. All rights reserved.
// -----------------------------------------------------------------------------------------------------------------
// The records a child's device held before the long courses were cut, and what the app said of each (pass RC, engineer RC2, for Q172).
//
// In plain terms: pass RC cuts eight long courses into twenty-seven. No star, half-done lesson, open game or assignment may be lost by it, so this
// tool made up the records of pretend students before the cut, asked the app as it stood what each of them sees, and wrote both into
// tests/fixtures/records-before-split.json. The rules test then hands the same records to the app of today and compares lesson by lesson, never by
// a course's name, since the names are what changed. The fixture is the proof, so it is never made again from a tree that has the cut: the tool
// stops if the tree it is pointed at knows counting-pk3.
//
// Run (only to see how it was made):   node tools/records-before-split.mjs --from <a folder holding the tree at dbe448c> > <a file>
//
// How a record is written down. Most of a record is rounds, and a round written whole takes 300 letters, so a round is kept short, as
// [lesson, minutes since the first day, right, asked], and fullRecord() below writes it out as the event the app keeps. Every other event is
// kept whole, as the app's own makers made it.
// What is kept of the app's answers, for each record:
//   on       the courses that were on, by their names of that day          stars, passed   lessons
//   open     lessons of those courses that are not locked                  next            the lesson Next up named
//   games    games on the child's list and open                            stories         long stories open on the shelf
//   round    one more round, and then: opens, the courses it switched on; party, the celebration it earned
// lessons holds every course's lessons as they were that day, so "assigned" is read as lessons too. paths holds, for every course of every grade,
// what finishing it alone switched on, and grades, for each grade from kindergarten up, what passing every lesson of every course in it did.
// -----------------------------------------------------------------------------------------------------------------
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';

// Noon and after on a school day in January 2027, so a day is the same day in every time zone the test runs in.
const FIRST = Date.parse('2027-01-04T17:00:00.000Z');
export const minuteOf = (day, minute = 0) => day * 1440 + minute;
export const timeOf = (minutes) => new Date(FIRST + minutes * 60000).toISOString();

// One round as the app keeps it: what was right the first time, never whether the lesson is mastered.
export function fullRound([moduleId, minutes, right, asked]) {
  const core = Array.from({ length: asked }, (_, i) => ({ correct: i < right, timeMs: 5000 }));
  return { type: 'attempt_completed', at: timeOf(minutes), startedAt: timeOf(minutes), moduleId, seed: 1, core, review: null, review2: null, coreCorrect: right, coreTotal: asked, dose: 1 };
}
export function fullRecord(events) { return events.map((e) => (Array.isArray(e) ? fullRound(e) : e)); }

// What one tree of the app says of a record. L is its src/logic.mjs and S its src/stories.mjs. young: pre-K 3 to grade 2, as the screen reads it.
export function answersFor(L, S, events) {
  const progress = L.deriveProgress(events); const on = L.enabledCourseIds(events); const courses = on.map((id) => L.getCourse(id)); const mine = new Set(on);
  const open = L.moduleStatuses(progress, on).filter((s) => s.status !== 'locked' && mine.has(L.getModule(s.id).courseId)).map((s) => s.id);
  const list = L.playList({ courses, young: courses.every((c) => ['PK3', 'PK4', 'K', '1', '2'].includes(c.grade)), events }); const free = L.unlockedGameIds(events, list);
  const next = L.nextUpModule(L.buildReport('Student', events), events);
  return { on, stars: progress.masteredIds, passed: progress.passedIds, open, next: next ? next.id : null, games: list.map((g) => g.id).filter((id) => free.has(id)),
    stories: L.longStoryRows(courses, progress, (id) => S.COURSE_STORIES[id], (id) => S.MASTERY_STORIES[id], false, true).map((r) => r.id) };
}
// One more round, played as the page plays it: the celebration is worked out first, then the courses the round switches on.
export function playRound(L, events, round) {
  const e = Array.isArray(round) ? fullRound(round) : round; const after = [...events, e]; const progress = L.deriveProgress(after);
  const course = L.getCourse(L.getModule(e.moduleId).courseId); const opens = L.coursesToUnlock(after);
  return { party: L.courseCelebrationStage(progress, course, e), course: course.id, opens, events: opens.length ? [...after, L.makeCoursesEnabledEvent([...L.enabledCourseIds(after), ...opens], e.at)] : after };
}

// The pretend students. cut: a grade's courses that are to be cut. on: what its teacher gave her.
const GRADES = {
  PK3: { cut: ['very-first-steps-pk3', 'listen-and-point-pk3'], on: ['very-first-steps-pk3', 'listen-and-point-pk3'] },
  PK4: { cut: ['first-steps-pk', 'first-sounds-pk'], on: ['first-steps-pk', 'first-sounds-pk'] },
  K: { cut: ['counting-k', 'letters-k'], on: ['counting-k', 'letters-k', 'science-k', 'civics-k'] },
  1: { cut: ['reading-1', 'history-1'], on: ['numbers-1', 'reading-1', 'science-1', 'civics-1', 'history-1'] },
};
export function makeRecords(L) {
  const order = (id) => [...L.getCourse(id).modules].sort((a, b) => a.order - b.order).map((m) => m.id); const asks = (id) => L.moduleRules(id).questions;
  const good = (id, day, minute) => [id, minuteOf(day, minute), asks(id), asks(id)]; const poor = (id, day, minute) => [id, minuteOf(day, minute), 1, asks(id)];
  const pass = (ids, day) => ids.map((id, i) => good(id, day, i)); const on = (ids, day = 0) => L.makeCoursesEnabledEvent(ids, timeOf(minuteOf(day)));
  const early = (ids) => ({ type: 'courses_enabled', at: timeOf(0), courseIds: ids });   // a setting from before a setting said without
  const upTo = (id, share) => order(id).slice(0, Math.round(order(id).length * share)); const rows = [];
  const add = (name, events, round) => rows.push({ name, events, round });
  for (const [grade, { cut, on: all }] of Object.entries(GRADES)) {
    const [a, b] = cut; const g = `${grade}: `; const every = all.flatMap(order);
    add(`${g}new, no round yet`, [on(all)], good(order(a)[0], 1, 0));
    add(`${g}a few lessons`, [on(all), ...cut.flatMap((id, k) => pass(order(id).slice(0, 3), k + 1)), ...pass(order(a).slice(0, 2), 4)], good(order(a)[3], 5, 0));
    add(`${g}halfway, a third of it starred`, [on(all), ...all.flatMap((id, k) => pass(upTo(id, 0.5), k + 1)), ...all.flatMap((id, k) => pass(upTo(id, 0.34), k + 10))], good(upTo(a, 0.5)[0], 20, 0));
    add(`${g}every other lesson`, [on(all), ...cut.flatMap((id, k) => pass(order(id).filter((x, i) => i % 2), k + 1))], good(order(a)[1], 5, 0));
    add(`${g}all passed, no stars`, [on(all), ...all.flatMap((id, k) => pass(order(id), k + 1))], good(order(b)[0], 1 + all.length, 900));
    add(`${g}all starred`, [on(all), ...pass(every, 1), ...pass(every, 3), L.makeStoryReadEvent(`course:${a}`, timeOf(minuteOf(3, 1000)))], good(every[0], 5, 0));
    // Played as the page plays it, so the courses each finish switched on are in the record too.
    { let full = [on(all)]; const kept = [...full]; for (const r of pass(every.filter((id) => id !== order(a)[order(a).length - 1]), 1)) { const next = playRound(L, full, r).events; kept.push(r, ...next.slice(full.length + 1)); full = next; }
      add(`${g}one lesson short of all`, kept, good(order(a)[order(a).length - 1], 2, 0)); }
    for (const id of cut) {
      add(`${g}${id} alone, halfway`, [on([id]), ...pass(upTo(id, 0.5), 1)], good(upTo(id, 0.5)[1], 2, 0));
      add(`${g}${id} alone, all passed`, [on([id]), ...pass(order(id), 1)], good(order(id)[2], 2, 0));
      add(`${g}${id} alone, all starred`, [on([id]), ...pass(order(id), 1), ...pass(order(id), 2)], good(order(id)[2], 3, 0));
    }
    add(`${g}${b} turned off halfway`, [on(all), ...pass(upTo(b, 0.5), 1), on(all.filter((id) => id !== b), 2), ...pass(upTo(a, 0.3), 3)], good(upTo(a, 0.3)[0], 4, 0));
    add(`${g}everything in ${a} done, then turned off`, [on(all), ...pass(order(a), 1), ...pass(order(a), 2), on(all.filter((id) => id !== a), 3)], good(order(b)[0], 4, 0));
    add(`${g}no setting at all`, [...pass(order(a).slice(0, 4), 1), ...pass(order(b).slice(0, 2), 2)], good(order(a)[4], 3, 0));
    add(`${g}in the middle of a lesson`, [on(all), ...pass(upTo(a, 0.4), 1), L.makeLessonViewedEvent(order(b)[0], timeOf(minuteOf(2))), poor(order(b)[0], 2, 5), L.makeLessonViewedEvent(order(b)[0], timeOf(minuteOf(2, 9))),
      L.makeMovedForwardEvent(order(a)[upTo(a, 0.4).length], timeOf(minuteOf(2, 12))), L.makeUnlockEvent(order(a)[order(a).length - 1], timeOf(minuteOf(2, 15))), L.makeModuleResetEvent(order(a)[0], timeOf(minuteOf(2, 20)))], good(order(b)[0], 3, 0));
    add(`${g}cleared and begun again`, [on(all), ...pass(upTo(a, 0.6), 1), L.makeResetEvent(timeOf(minuteOf(2))), ...pass(order(a).slice(0, 2), 3)], good(order(a)[2], 4, 0));
    add(`${g}games played`, [on(all), ...L.playList({ courses: all.map((id) => L.getCourse(id)), young: true }).map((x, i) => L.makePlayedEvent(x.id, timeOf(minuteOf(1, i))))], good(order(a)[0], 2, 0));
  }
  // A child who has gone up a grade: her pre-K finished before the cut, kindergarten or grade 1 begun.
  const preK = [...GRADES.PK3.on, ...GRADES.PK4.on]; const done = preK.flatMap(order); const kinder = ['counting-k', 'letters-k'];
  const three = GRADES.PK3.on; const four = GRADES.PK4.on; const threes = three.flatMap(order);
  add('PK4: all of pre-K 3 starred, pre-K 4 begun', [on(three), ...pass(threes, 1), ...pass(threes, 3), on([...three, ...four], 4), good('colours', 5, 0)], good('listen-for-rhymes', 6, 0));
  for (const [k, id] of three.entries()) add(`PK4: ${id} alone starred, pre-K 4 begun`, [on([id]), ...pass(order(id), 1), ...pass(order(id), 3), on([id, four[k]], 4)], good(order(four[k])[0], 5, 0));
  add('K: all of pre-K starred, kindergarten begun', [on(preK), ...pass(done, 1), ...pass(done, 3), on([...preK, ...kinder], 4), good('count-to-5', 5, 0)], good('letter-names', 6, 0));
  add('K: pre-K 4 alone starred, kindergarten begun', [on(GRADES.PK4.on), ...pass(GRADES.PK4.on.flatMap(order), 1), ...pass(GRADES.PK4.on.flatMap(order), 3), on([...GRADES.PK4.on, ...kinder], 4)], good('count-to-5', 5, 0));
  for (const id of GRADES.PK4.cut) add(`K: ${id} alone starred, kindergarten begun`, [on([id]), ...pass(order(id), 1), ...pass(order(id), 3), on([id, ...kinder], 4)], good('count-to-5', 5, 0));
  add('1: kindergarten math and reading starred, grade 1 begun', [on(kinder), ...pass(kinder.flatMap(order), 1), ...pass(kinder.flatMap(order), 3), on([...kinder, 'numbers-1', 'reading-1'], 4)], good(order('numbers-1')[0], 5, 0));
  // Settings older than the courses they stand for: civics-1 gave a lesson to history-1 in pass QW, and history-1 gives its Texas to texas-1 now.
  add('1: civics-1 alone, a setting from before pass QW', [early(['civics-1'])], good(order('civics-1')[0], 1, 0));
  add('1: civics-1 alone, all of it and its history passed, a setting from before pass QW', [early(['civics-1']), ...pass([...order('civics-1'), ...order('history-1')], 1)], good(order('civics-1')[0], 2, 0));
  add('1: history-1 turned off beside civics-1', [on(['civics-1', 'history-1']), ...pass(upTo('history-1', 0.2), 1), on(['civics-1'], 2)], good(order('civics-1')[0], 3, 0));
  // Grades the cut does not touch.
  add('3: all of grade 3 reading and math starred', [on(['reading-3', 'multiplication-3']), ...pass([...order('reading-3'), ...order('multiplication-3')], 1), ...pass([...order('reading-3'), ...order('multiplication-3')], 3)], good(order('reading-3')[0], 5, 0));
  return rows;
}
// What finishing each course alone switched on: every lesson passed in order, a round at a time, the last round being the one that finishes it.
export function pathOf(L, courseId, lessons) {
  const at = (i) => minuteOf(1, i); const rounds = lessons.map((id, i) => [id, at(i), L.moduleRules(id).questions, L.moduleRules(id).questions]);
  const before = [L.makeCoursesEnabledEvent([courseId], timeOf(0)), ...fullRecord(rounds.slice(0, -1))];
  return playRound(L, before, rounds[rounds.length - 1]).opens;
}
// What a whole grade switched on, from kindergarten up: every course of it assigned, and every lesson passed, course by course.
export function gradeOf(L, setting, lessons) {
  let events = [setting]; const opened = [];
  lessons.forEach((id, i) => { const asked = L.moduleRules(id).questions; const r = playRound(L, events, [id, minuteOf(1, i), asked, asked]); events = r.events; opened.push(...r.opens); }); return opened;
}

if (process.argv[1] && process.argv[1].endsWith('records-before-split.mjs')) {
  const from = process.argv[process.argv.indexOf('--from') + 1]; if (!process.argv.includes('--from') || !from) { console.error('say which tree: --from <a folder holding the tree before the cut>'); process.exit(2); }
  const load = (f) => import(pathToFileURL(path.resolve(from, f)).href); const L = await load('src/logic.mjs'); const S = await load('src/stories.mjs');
  if (L.getCourse('counting-pk3')) { console.error('that tree has the cut already; the fixture can only be made from one before it'); process.exit(2); }
  const lessons = Object.fromEntries(L.COURSES.map((c) => [c.id, [...c.modules].sort((a, b) => a.order - b.order).map((m) => m.id)]));
  const records = makeRecords(L).map(({ name, events, round }) => { const full = fullRecord(events); const { opens, party } = playRound(L, full, round); return { name, events, said: answersFor(L, S, full), round, then: { opens, party } }; });
  // An old backup merged into a newer device, as a teacher's restore does it: the older file holds more work, the device the newer setting.
  const roster = { version: 1, students: [{ id: 's_1', label: 'Student 1', active: true }] }; const wonder = L.emptyWonderReview(); const covered = { version: 1, covered: [] };
  const pick = (name) => records.find((r) => r.name === name); const halfway = pick('PK4: halfway, a third of it starred'); const few = pick('PK4: a few lessons');
  const file = { app: 'The Wise Human', version: 1, savedAt: timeOf(minuteOf(30)), roster, records: [{ name: 's_1', events: halfway.events }], wonderReview: wonder, covered };
  const device = { roster, records: [{ name: 's_1', events: few.events }], wonderReview: wonder, covered };
  const whole = (b) => ({ ...b, records: b.records.map((r) => ({ name: r.name, events: fullRecord(r.events) })) }); const merged = L.mergeBackup(whole(device), whole(file)).records[0].events;
  const restore = { device, file, said: answersFor(L, S, merged) };
  // The backup files the tests have kept since September, each student read.
  const files = ['backup-v1-2026-09-10.json', 'backup-v1-2026-11-12.json', 'backup-v1-2026-11-30-compact.json'].map((f) => ({ file: f, said: Object.fromEntries(JSON.parse(readFileSync(new URL(`../tests/fixtures/${f}`, import.meta.url), 'utf8')).records.map((r) => [r.name, answersFor(L, S, r.events)])) }));
  const paths = Object.fromEntries(L.COURSES.map((c) => [c.id, pathOf(L, c.id, lessons[c.id])]));
  const older = ['K', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'C']; const grades = Object.fromEntries(older.map((g) => { const ids = L.COURSES.filter((c) => c.grade === g).map((c) => c.id); return [`grade ${g}`, { on: ids, opens: gradeOf(L, L.makeCoursesEnabledEvent(ids, timeOf(0)), ids.flatMap((id) => lessons[id])) }]; }));
  const line = (x) => JSON.stringify(x); const rows = (list) => `[\n${list.map((x) => `  ${line(x)}`).join(',\n')}\n ]`;
  console.log(`{"about":${line('Records made up before pass RC cut eight long courses into twenty-seven, and what the app said of each, read from the code at dbe448c by tools/records-before-split.mjs, whose opening words say how to read it. Never made again: it is the proof that no child lost anything.')},\n "lessons":${line(lessons)},\n "paths":${line(paths)},\n "grades":${line(grades)},\n "records":${rows(records)},\n "restore":${line(restore)},\n "files":${rows(files)}}`);
}
