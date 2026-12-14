# check.sh's step times

check.sh writes this file at the end of every run a pass makes, after its verdict line, and nobody edits it by hand (pass NQ, EARMARKS L20): a pass's own runs name it in CHECK_TIMES_FILE (CHECK_TIMES_FILE=<the project>/docs/CHECK-TIMES.md ./check.sh), and a run without it, as a run in Mikey's folder is, records nothing here, so his folder stays as the zip left it and another machine's times never mix with the pass machine's in the medians. Each run is a short dated table, newest first: when the run began and ended, its verdict and its minutes in all, then one row for each step, with the step's name as check.sh echoes it, its seconds, its time limit where it runs under one (check.sh's run), the share of that limit it used, its status (passed, failed, or stopped at its limit, with its command's exit code where that was not 0) and its summary line, the line its verdict reads. The twelve newest runs are kept whole; older runs are folded into one table at the end, each step's median seconds over the runs folded, with every folded run's seconds kept beside it so the median stays exact as more runs fold in, and the file stays small.

tools/check-times.mjs reads it and prints, step by step, its seconds over the runs recorded, its median, and a flag where the newest run is more than a quarter over the median of the runs before it or past two thirds of its limit (check.sh's slow rule), so a step's growth is seen and a raised limit carries its cause. tests/floor-guard.test.mjs reads the newest run's limits and each step's count of checks from its newest passing run. Nothing is written here while the steps run, since a step reads the tree (pass MT's third run failed when a doc changed mid-run); a run on a frozen copy of the project writes into the file CHECK_TIMES_FILE names, the project's when the lead sets it so.

A step whose seconds say not recorded was not measured: the oldest run, pass NP's final run, was written here in pass NQ from its DECISIONS entry, with the counts that entry lists and the limits check.sh had then.

## Run of 2026-12-14 14:18 UTC

Began 2026-12-14 14:18 UTC and ended 2026-12-14 18:41 UTC, 263 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1763 |  |  | passed | 3751 passed, 0 failed |
| 2/13 curriculum coverage | 1 |  |  | passed | 385 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 40 |  |  | passed | 155 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 6 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 7 | 60 | 12% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 197 | 300 | 66% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 26 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7341 passed, 0 failed |
| 5b/11 art ledger | 11 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 19 |  |  | passed | no summary line |
| 8/13 render smoke | 5 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 14 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 558 | 1500 | 37% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 8 | 120 | 7% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 32 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 201 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 31 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 54 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 108 | 240 | 45% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 171 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 78 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 286 | 600 | 48% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2866 | 5400 | 53% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 795 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 201 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 438 | 900 | 49% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3193 | 5000 | 64% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 393 | 660 | 60% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 736 | 1600 | 46% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 617 | 1570 | 39% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1739 | 3650 | 48% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 186 | 420 | 44% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 90 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 38 | 90 | 42% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 208 | 420 | 50% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 144 | 300 | 48% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 215 | 480 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 192 | 430 | 45% | passed | 11 passed, 0 failed |

## Run of 2026-12-14 09:51 UTC

Began 2026-12-14 09:51 UTC and ended 2026-12-14 14:12 UTC, 261 minutes in all. Verdict: CHECKS FAILED - read the lines above.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1708 |  |  | passed | 3750 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 385 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 42 |  |  | passed | 155 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 5 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 7 | 60 | 12% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 10 | 60 | 17% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 199 | 300 | 66% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 29 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7341 passed, 0 failed |
| 5b/11 art ledger | 12 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 17 |  |  | passed | no summary line |
| 8/13 render smoke | 7 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 15 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 551 | 1500 | 37% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 31 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 200 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 54 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 107 | 240 | 45% | failed, exit code 1 | 35 passed, 1 failed |
| 13b/13 the scroll cue on a phone lesson | 172 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 78 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 286 | 600 | 48% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2860 | 5400 | 53% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 792 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 200 | 600 | 33% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 422 | 900 | 47% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3183 | 5000 | 64% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 392 | 660 | 59% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 725 | 1600 | 45% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 612 | 1570 | 39% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1746 | 3650 | 48% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 191 | 420 | 45% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 92 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 38 | 90 | 42% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 213 | 420 | 51% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 145 | 300 | 48% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 216 | 480 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 194 | 430 | 45% | passed | 11 passed, 0 failed |

## Run of 2026-12-09 17:20 UTC

Began 2026-12-09 17:20 UTC and ended 2026-12-09 21:34 UTC, 254 minutes in all. Verdict: CHECKS FAILED - read the lines above.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 2055 |  |  | passed | 3732 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 392 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 43 |  |  | passed | 153 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 5 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 8 | 60 | 13% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 12 | 60 | 20% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 167 | 300 | 56% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 6 | 60 | 10% | passed | 67 passed, 0 failed (5 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 33 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7314 passed, 0 failed |
| 5b/11 art ledger | 12 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 18 |  |  | passed | no summary line |
| 8/13 render smoke | 8 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 15 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 96 | 1500 | 6% | failed, exit code 1 | Node.js v22.23.5 |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 31 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 204 | 420 | 49% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 0 | 200 | 0% | failed, exit code 1 | Node.js v22.23.5 |
| 12/13 dark theme: every word readable, paper screens light | 0 | 200 | 0% | failed, exit code 1 | Node.js v22.23.5 |
| 13/13 standalone page keeps its data | 109 | 240 | 45% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 173 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 79 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 149 | 600 | 25% | failed, exit code 1 | Node.js v22.23.5 |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2860 | 5400 | 53% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 793 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 202 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 459 | 900 | 51% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 36 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3121 | 5000 | 62% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 366 | 660 | 55% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 683 | 1600 | 43% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 613 | 1570 | 39% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1754 | 3650 | 48% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 191 | 420 | 45% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 91 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 0 | 90 | 0% | failed, exit code 1 | Node.js v22.23.5 |
| 13r/13 a question's printed words keep a hyphenated word whole | 212 | 420 | 50% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 145 | 300 | 48% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 217 | 480 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 194 | 430 | 45% | passed | 11 passed, 0 failed |

## Run of 2026-12-08 22:10 CST

Began 2026-12-08 22:10 CST and ended 2026-12-09 02:15 CST, 245 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1247 |  |  | passed | 3732 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 392 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 33 |  |  | passed | 152 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 1 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 4 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 6 | 60 | 10% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 7 | 60 | 12% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 148 | 300 | 49% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 23 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7314 passed, 0 failed |
| 5b/11 art ledger | 9 |  |  | passed | 56 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 5 |  |  | passed | no summary line |
| 8/13 render smoke | 4 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 4 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 536 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 31 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 201 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 53 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 105 | 240 | 44% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 171 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 77 | 240 | 32% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 284 | 600 | 47% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2851 | 5400 | 53% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 790 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 198 | 600 | 33% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 312 | 900 | 35% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 34 | 240 | 14% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3090 | 5000 | 62% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 359 | 660 | 54% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 634 | 1600 | 40% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 570 | 1570 | 36% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1724 | 3650 | 47% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 188 | 420 | 45% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 91 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 38 | 90 | 42% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 205 | 420 | 49% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 142 | 300 | 47% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 224 | 480 | 47% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 193 | 430 | 45% | passed | 11 passed, 0 failed |

## Run of 2026-12-08 04:25 CST

Began 2026-12-08 04:25 CST and ended 2026-12-08 09:14 CST, 265 minutes in all. Verdict: ALL CHECKS PASSED. Resumed by check.sh --from after the run was killed, at 2026-12-08 05:16 CST from 3c/13 the pass packet copies its rows word for word (4 steps kept from before it): each kept step is the killed run's, as it ended, and the minutes are the seconds each part measured.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1624 |  |  | passed | 3720 passed, 0 failed |
| 2/13 curriculum coverage | 1 |  |  | passed | 392 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 39 |  |  | passed | 151 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 6 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 8 | 60 | 13% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 9 | 60 | 15% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 191 | 300 | 64% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 3 | 60 | 5% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 29 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7296 passed, 0 failed |
| 5b/11 art ledger | 11 |  |  | passed | 56 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 6 |  |  | passed | no summary line |
| 8/13 render smoke | 4 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 4 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 541 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 31 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 18 | 120 | 15% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 202 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 54 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 109 | 240 | 45% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 173 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 79 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 288 | 600 | 48% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2887 | 5400 | 53% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 795 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 201 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 390 | 900 | 43% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 36 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3131 | 5000 | 63% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 388 | 660 | 59% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 799 | 1030 | 78% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 783 | 1020 | 77% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1824 | 2620 | 70% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 204 | 420 | 49% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 95 | 240 | 40% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 42 | 90 | 47% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 222 | 420 | 53% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 161 | 300 | 54% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 252 | 480 | 53% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 216 | 300 | 72% | passed | 11 passed, 0 failed |

## Run of 2026-12-07 07:47 CST

Began 2026-12-07 07:47 CST and ended 2026-12-07 12:05 CST, 258 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 2151 |  |  | passed | 3645 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 392 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 41 |  |  | passed | 149 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 6 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 8 | 60 | 13% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 11 | 60 | 18% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 167 | 300 | 56% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 11 | 60 | 18% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (6 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 33 |  |  | passed | 105 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7224 passed, 0 failed |
| 5b/11 art ledger | 12 |  |  | passed | 56 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 7 |  |  | passed | no summary line |
| 8/13 render smoke | 5 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 5 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 548 | 1500 | 37% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 10 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 32 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 208 | 420 | 50% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 33 | 200 | 17% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 55 | 200 | 28% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 111 | 240 | 46% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 174 | 350 | 50% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 79 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 289 | 600 | 48% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2862 | 5400 | 53% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 796 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 202 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 442 | 900 | 49% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 36 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 2921 | 5000 | 58% | passed | 33 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 338 | 660 | 51% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 638 | 1030 | 62% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 606 | 1020 | 59% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1738 | 2620 | 66% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 191 | 420 | 45% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 92 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 38 | 90 | 42% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 204 | 300 | 68% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 144 | 300 | 48% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 226 | 480 | 47% | passed | 100 passed, 0 failed |

## Run of 2026-12-02 10:39 CST

Began 2026-12-02 10:39 CST and ended 2026-12-02 14:43 CST, 244 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1754 |  |  | passed | 3571 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 388 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 39 |  |  | passed | 148 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 6 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 6 | 60 | 10% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 11 | 60 | 18% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 156 | 300 | 52% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (5 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 28 |  |  | passed | 105 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7152 passed, 0 failed |
| 5b/11 art ledger | 10 |  |  | passed | 55 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 6 |  |  | passed | no summary line |
| 8/13 render smoke | 5 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 4 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 546 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 32 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 20 | 120 | 17% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 202 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 54 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 109 | 240 | 45% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 172 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 79 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 284 | 600 | 47% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2810 | 5400 | 52% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 794 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 201 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 351 | 900 | 39% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 36 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 2745 | 5000 | 55% | passed | 33 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 324 | 660 | 49% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 611 | 1030 | 59% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 570 | 1020 | 56% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1706 | 2620 | 65% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 192 | 420 | 46% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 91 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 39 | 90 | 43% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 188 | 300 | 63% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 148 | 300 | 49% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 229 | 480 | 48% | passed | 100 passed, 0 failed |

## Run of 2026-12-01 16:51 CST

Began 2026-12-01 16:51 CST and ended 2026-12-01 20:59 CST, 237 minutes in all. Verdict: ALL CHECKS PASSED. Resumed by check.sh --from after the run was killed, at 2026-12-01 20:17 CST from 13n/13 the grown-up's card on a device with no voice, in both themes (43 steps kept from before it, the build and the test page made again first in 14 seconds): each kept step is the killed run's, as it ended, and the minutes are the seconds each part measured.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1581 |  |  | passed | 3552 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 388 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 36 |  |  | passed | 147 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 5 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 6 | 60 | 10% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 9 | 60 | 15% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 149 | 300 | 50% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (5 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 26 |  |  | passed | 105 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7134 passed, 0 failed |
| 5b/11 art ledger | 9 |  |  | passed | 55 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 5 |  |  | passed | no summary line |
| 8/13 render smoke | 4 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 4 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 542 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 31 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 201 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 54 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 107 | 240 | 45% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 172 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 77 | 240 | 32% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 283 | 600 | 47% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2798 | 5400 | 52% | passed | 160 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 794 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 201 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 330 | 900 | 37% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 2690 | 5000 | 54% | passed | 33 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 322 | 660 | 49% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 587 | 1030 | 57% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 532 | 1020 | 52% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1707 | 2620 | 65% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 189 | 420 | 45% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 91 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 37 | 90 | 41% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 168 | 300 | 56% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 140 | 300 | 47% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 221 | 480 | 46% | passed | 100 passed, 0 failed |

## Run of 2026-11-30 16:46 CST

Began 2026-11-30 16:46 CST and ended 2026-11-30 20:42 CST, 219 minutes in all. Verdict: ALL CHECKS PASSED. Resumed by check.sh --from after the run was killed, at 2026-11-30 19:41 CST from 13l/13 every drawing on the dark theme's lesson paper, at its edge (41 steps kept from before it, the build and the test page made again first in 13 seconds): each kept step is the killed run's, as it ended, and the minutes are the seconds each part measured.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1004 |  |  | passed | 3462 passed, 0 failed |
| 2/13 curriculum coverage | 1 |  |  | passed | 386 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 26 |  |  | passed | 146 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 1 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 4 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 4 | 60 | 7% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 6 | 60 | 10% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 133 | 300 | 44% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 8 | 60 | 13% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 3 | 60 | 5% | passed | 67 passed, 0 failed (3 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 18 |  |  | passed | 104 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7051 passed, 0 failed |
| 5b/11 art ledger | 8 |  |  | passed | 54 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 5 |  |  | passed | no summary line |
| 8/13 render smoke | 3 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 3 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 533 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 8 | 120 | 7% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 30 | 150 | 20% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 18 | 120 | 15% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 197 | 420 | 47% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 53 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 104 | 240 | 43% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 170 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 77 | 240 | 32% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 276 | 600 | 46% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2674 | 5400 | 50% | passed | 150 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 788 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 199 | 600 | 33% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 254 | 900 | 28% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 2473 | 3100 | 80% | passed | 33 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 318 | 660 | 48% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 608 | 1030 | 59% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 535 | 1020 | 52% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1719 | 2620 | 66% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 193 | 420 | 46% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 92 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 31 | 60 | 52% | passed | 11 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 162 | 300 | 54% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 141 | 300 | 47% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 169 | 300 | 56% | passed | 86 passed, 0 failed |

## Run of 2026-11-29 17:44 CST

Began 2026-11-29 17:44 CST and ended 2026-11-29 21:07 CST, 203 minutes in all. Verdict: CHECKS FAILED - read the lines above.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1001 |  |  | passed | 3401 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 386 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 28 |  |  | passed | 145 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 1 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 4 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 5 | 60 | 8% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 7 | 60 | 12% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 127 | 300 | 42% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 4/13 lesson lines and pictures | 17 |  |  | passed | 95 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 6978 passed, 0 failed |
| 5b/11 art ledger | 8 |  |  | passed | 54 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 21 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 4 |  |  | passed | no summary line |
| 8/13 render smoke | 3 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 3 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 534 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 29 | 150 | 19% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 18 | 120 | 15% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 198 | 420 | 47% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 53 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 105 | 240 | 44% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 158 | 240 | 66% | failed, exit code 1 | 20 passed, 1 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 77 | 240 | 32% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 274 | 600 | 46% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2651 | 5400 | 49% | passed | 150 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 790 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 199 | 600 | 33% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 254 | 900 | 28% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 1868 | 3100 | 60% | passed | 23 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 317 | 660 | 48% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 580 | 1030 | 56% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 475 | 1020 | 47% | failed, exit code 1 | 45 passed, 4 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1682 | 2620 | 64% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 185 | 420 | 44% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 90 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 30 | 60 | 50% | passed | 11 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 151 | 300 | 50% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 134 | 300 | 45% | passed | 3 passed, 0 failed |

## Run of 2026-11-24 00:47 CST

Began 2026-11-24 00:47 CST and ended 2026-11-24 04:14 CST, 207 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1027 |  |  | passed | 3359 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 386 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 30 |  |  | passed | 144 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 1 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 4 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 5 | 60 | 8% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 136 | 300 | 45% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 4/13 lesson lines and pictures | 19 |  |  | passed | 95 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 6975 passed, 0 failed |
| 5b/11 art ledger | 8 |  |  | passed | 51 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 21 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 5 |  |  | passed | no summary line |
| 8/13 render smoke | 3 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 4 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 536 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 8 | 120 | 7% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 31 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 18 | 120 | 15% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 200 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 53 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 105 | 240 | 44% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 128 | 240 | 53% | passed | 20 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 78 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 277 | 600 | 46% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2664 | 5400 | 49% | passed | 150 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 793 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 201 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 315 | 900 | 35% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 36 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 1872 | 3100 | 60% | passed | 23 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 325 | 660 | 49% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 622 | 1030 | 60% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 528 | 1020 | 52% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1721 | 2620 | 66% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 191 | 420 | 45% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 91 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 30 | 60 | 50% | passed | 11 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 158 | 300 | 53% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 137 | 300 | 46% | passed | 3 passed, 0 failed |

## Run of 2026-11-23 19:38 CST

Began 2026-11-23 19:38 CST and ended 2026-11-24 00:46 CST, 204 minutes in all. Verdict: CHECKS FAILED - read the lines above. Resumed by check.sh --from after the run was killed, at 2026-11-23 22:06 CST from 13e/13 question pictures, More Info, the Wonder pictures and the read-along (32 steps kept from before it, the build and the test page made again first in 9 seconds): each kept step is the killed run's, as it ended, and the minutes are the seconds each part measured.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 961 |  |  | passed | 3359 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 386 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 28 |  |  | passed | 144 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 4 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 4 | 60 | 7% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 128 | 300 | 43% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 4/13 lesson lines and pictures | 18 |  |  | passed | 95 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 6975 passed, 0 failed |
| 5b/11 art ledger | 8 |  |  | passed | 51 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 21 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 4 |  |  | passed | no summary line |
| 8/13 render smoke | 4 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 3 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 535 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 8 | 120 | 7% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 32 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 199 | 420 | 47% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 31 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 54 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 105 | 240 | 44% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 129 | 240 | 54% | passed | 20 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 78 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 276 | 600 | 46% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2651 | 5400 | 49% | passed | 150 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 792 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 200 | 600 | 33% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 290 | 900 | 32% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 1858 | 3100 | 60% | passed | 23 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 319 | 660 | 48% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 588 | 1030 | 57% | failed, exit code 1 | 7 passed, 1 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 500 | 1020 | 49% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1728 | 2620 | 66% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 188 | 420 | 45% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 90 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 30 | 60 | 50% | passed | 11 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 157 | 300 | 52% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 134 | 300 | 45% | passed | 3 passed, 0 failed |

## Run of 2026-11-23 01:53 CST

Began 2026-11-23 01:53 CST and ended 2026-11-23 05:16 CST, 203 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 998 |  |  | passed | 3320 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 386 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 30 |  |  | passed | 143 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 4 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 5 | 60 | 8% | passed | 12 passed, 0 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 130 | 300 | 43% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 4/13 lesson lines and pictures | 19 |  |  | passed | 95 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 6975 passed, 0 failed |
| 5b/11 art ledger | 3 |  |  | passed | 48 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 21 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 5 |  |  | passed | no summary line |
| 8/13 render smoke | 4 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 4 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 535 | 1500 | 36% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 33 | 150 | 22% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 201 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 54 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 108 | 240 | 45% | passed | 30 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 40 | 120 | 33% | passed | 16 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 78 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 250 | 600 | 42% | passed | 93 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2656 | 5400 | 49% | passed | 150 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 795 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 200 | 600 | 33% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 334 | 900 | 37% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 1861 | 3100 | 60% | passed | 23 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 320 | 660 | 48% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 584 | 1030 | 57% | passed | 8 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 501 | 1020 | 49% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1694 | 2620 | 65% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 191 | 420 | 45% | passed | 36 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 92 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 31 | 60 | 52% | passed | 11 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 157 | 300 | 52% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 137 | 300 | 46% | passed | 3 passed, 0 failed |

## Older runs, folded

7 runs folded, which began from 2026-11-16 02:14 CST to 2026-11-19 09:04 CST; each step's median seconds over the folded runs that timed it, and those seconds, oldest first, so the median stays exact as more runs fold in (the 12 newest runs are above, whole).

| Step | Runs | Median seconds | Seconds, oldest first |
|---|---|---|---|
| 1/13 rules tests | 6 | 961 | 853, 1022, 900, 892, 1125, 1260 |
| 2/13 curriculum coverage | 6 | 1 | 0, 1, 0, 1, 1, 1 |
| 3/13 spelling and style | 6 | 1 | 1, 1, 1, 1, 1, 1 |
| 3b/13 the rules audit and algorithms match the code | 6 | 26 | 22, 25, 26, 25, 29, 34 |
| 3c/13 the pass packet copies its rows word for word | 6 | 1 | 1, 1, 1, 1, 2, 1 |
| 4/13 lesson lines and pictures | 6 | 20 | 17, 21, 20, 18, 20, 24 |
| 5/13 stories | 6 | 1 | 1, 1, 1, 1, 1, 2 |
| 5b/11 art ledger | 6 | 2 | 3, 2, 2, 2, 2, 3 |
| 5c/11 pictures | 6 | 1 | 0, 1, 0, 1, 1, 0 |
| 6/13 old backups still restore | 6 | 0 | 1, 0, 0, 0, 0, 0 |
| 6b/13 updating a folder from a delivered zip | 6 | 1 | 0, 0, 1, 0, 1, 1 |
| 7/13 build | 6 | 5 | 5, 6, 5, 5, 5, 6 |
| 8/13 render smoke | 6 | 4 | 4, 4, 3, 4, 3, 5 |
| 9/13 syntax | 6 | 4 | 3, 4, 4, 3, 4, 4 |
| 10/13 browser click-through (about twelve minutes) | 6 | 535 | 526, 539, 533, 533, 537, 541 |
| 10/13 license codes in the browser | 6 | 9 | 9, 9, 9, 8, 9, 9 |
| 10/13 dragging with a desktop mouse | 6 | 31 | 31, 31, 31, 30, 31, 31 |
| 10/13 changing the educator PIN | 6 | 19 | 8, 19, 18, 19, 18, 20 |
| 10/13 the first week tour, card by card, and pages that open at the top | 6 | 201 | 200, 203, 200, 197, 201, 203 |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 6 | 32 | 33, 32, 32, 32, 32, 32 |
| 12/13 dark theme: every word readable, paper screens light | 6 | 53 | 52, 52, 51, 53, 54, 55 |
| 13/13 standalone page keeps its data | 6 | 80 | 79, 78, 79, 80, 82, 84 |
| 13b/13 the scroll cue on a phone lesson | 6 | 41 | 40, 41, 41, 40, 40, 41 |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 6 | 24 | 24, 24, 24, 23, 24, 24 |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 6 | 251 | 249, 252, 247, 249, 254, 256 |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 6 | 2626 | 2647, 2628, 2611, 2591, 2629, 2624 |
| 13f/13 a game's welcome and its demonstration | 6 | 796 | 797, 794, 791, 796, 796, 796 |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 6 | 202 | 203, 202, 201, 201, 202, 201 |
| 13h/13 every word in every drawn picture, in both themes | 6 | 339 | 361, 343, 259, 334, 356, 331 |
| 13i/13 the reading lists' Details, in both themes | 6 | 36 | 35, 36, 35, 36, 36, 35 |
| 13j/13 every pre-K line and question on a short phone, in both themes | 6 | 1859 | 1848, 1866, 1858, 1872, 1860, 1857 |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 6 | 321 | 276, 319, 322, 323, 324, 317 |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 6 | 617 | 661, 623, 608, 611, 631, 595 |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 6 | 517 | 545, 519, 496, 514, 531, 504 |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 6 | 1599 | 1489, 1480, 1491, 1709, 1721, 1706 |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 6 | 192 | 190, 192, 189, 192, 194, 191 |
| 13p/13 a student signed out after fifteen quiet minutes | 6 | 92 | 91, 92, 91, 91, 92, 92 |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 6 | 4 | 7, 2, 4, 4, 4, 5 |
| 3e/13 the rules test's block runner proves itself | 6 | 4 | 2, 4, 4, 3, 5, 5 |
| 3f/13 the blind read proves itself | 6 | 2 | 2, 2, 2, 2, 2, 3 |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 6 | 100 | 85, 110, 102, 87, 98, 108 |
| 13q/13 a lesson's look proves itself, screen by screen | 6 | 30 | 30, 29, 29, 30, 31, 30 |
| 13r/13 a question's printed words keep a hyphenated word whole | 2 | 157 | 158, 156 |
