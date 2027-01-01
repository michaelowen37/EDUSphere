# check.sh's step times

check.sh writes this file at the end of every run a pass makes, after its verdict line, and nobody edits it by hand (pass NQ, EARMARKS L20): a pass's own runs name it in CHECK_TIMES_FILE (CHECK_TIMES_FILE=<the project>/docs/CHECK-TIMES.md ./check.sh), and a run without it, as a run in Mikey's folder is, records nothing here, so his folder stays as the zip left it and another machine's times never mix with the pass machine's in the medians. Each run is a short dated table, newest first: when the run began and ended, its verdict and its minutes in all, then one row for each step, with the step's name as check.sh echoes it, its seconds, its time limit where it runs under one (check.sh's run), the share of that limit it used, its status (passed, failed, or stopped at its limit, with its command's exit code where that was not 0) and its summary line, the line its verdict reads. The twelve newest runs are kept whole; older runs are folded into one table at the end, each step's median seconds over the runs folded, with every folded run's seconds kept beside it so the median stays exact as more runs fold in, and the file stays small.

tools/check-times.mjs reads it and prints, step by step, its seconds over the runs recorded, its median, and a flag where the newest run is more than a quarter over the median of the runs before it or past two thirds of its limit (check.sh's slow rule), so a step's growth is seen and a raised limit carries its cause. tests/floor-guard.test.mjs reads the newest run's limits and each step's count of checks from its newest passing run. Nothing is written here while the steps run, since a step reads the tree (pass MT's third run failed when a doc changed mid-run); a run on a frozen copy of the project writes into the file CHECK_TIMES_FILE names, the project's when the lead sets it so.

A step whose seconds say not recorded was not measured: the oldest run, pass NP's final run, was written here in pass NQ from its DECISIONS entry, with the counts that entry lists and the limits check.sh had then.

## Run of 2027-01-01 17:27 UTC

Began 2027-01-01 17:27 UTC and ended 2027-01-01 22:14 UTC, 287 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 8449 |  |  | failed | 7247 passed, 2 failed |
| 2/13 curriculum coverage | 10 |  |  | passed | 466 passed, 0 failed |
| 3/13 spelling and style | 10 |  |  | passed | 83 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 168 |  |  | passed | 170 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 3 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 12 |  |  | passed | 26 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 20 | 60 | 33% | passed | 15 passed, 0 failed |
| 3f/13 the blind read proves itself | 34 | 60 | 57% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 484 | 850 | 57% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 14 | 60 | 23% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 7 | 60 | 12% | passed | 67 passed, 0 failed (7 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 2 | 60 | 3% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 40 | 150 | 27% | passed | 12 passed, 0 failed |
| 3n/13 the join tool proves itself | 19 | 150 | 13% | passed | 13 passed, 0 failed |
| 4/13 lesson lines and pictures | 232 |  |  | failed | 108 passed, 3 failed |
| 5/13 stories | 4 |  |  | passed | 10472 passed, 0 failed |
| 5b/11 art ledger | 38 |  |  | passed | 64 passed, 0 failed |
| 5c/11 pictures | 2 |  |  | passed | 5 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 2 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 71 |  |  | passed | no summary line |
| 8/13 render smoke | 14 |  |  | passed | PASS - artifact loads and renders its first screen (70008 chars of HTML) |
| 9/13 syntax | 55 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 51 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 580 | 1500 | 39% | failed, exit code 1 | 389 passed, 2 failed |
| 10/13 license codes in the browser | 12 | 120 | 10% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 68 | 150 | 45% | passed | 16 passed, 0 failed |
| 10/13 changing the educator PIN | 27 | 120 | 23% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 240 | 420 | 57% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 37 | 200 | 19% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 66 | 200 | 33% | passed | 87 passed, 0 failed |
| 13/13 standalone page keeps its data | 149 | 330 | 45% | passed | 37 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 199 | 350 | 57% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 99 | 240 | 41% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 364 | 900 | 40% | failed, exit code 1 | 102 passed, 2 failed |
| 13e/13 question pictures, More Info and the Wonder pictures, on one page | 1474 | 3000 | 49% | passed | 135 passed, 0 failed |
| 13v/13 a lesson's letters, print and hyphens at every size, and the read-along, on pages of their own | 2768 | 6000 | 46% | passed | 22 passed, 0 failed |
| 13w/13 a say-along's pauses, and a page closed between two sentences | 159 | 600 | 27% | passed | 11 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 880 | 1800 | 49% | passed | 80 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 279 | 600 | 47% | passed | 197 games at 1 sizes (197 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in the light theme | 549 | 1200 | 46% | passed | 6 passed, 0 failed |
| 13x/13 every word in every drawn picture, in the dark theme | 496 | 1200 | 41% | passed | 5 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 47 | 240 | 20% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 6599 | 13000 | 51% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in the light theme | 2390 | 3600 | 66% | passed | 8 passed, 0 failed |
| 13y/13 every drawing on an answer tile, at its edge, in the dark theme | 2402 | 3600 | 67% | passed | 8 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 10738 | 19000 | 57% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 2252 | 4000 | 56% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 3285 | 5900 | 56% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 241 | 560 | 43% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 115 | 240 | 48% | passed | 16 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 51 | 150 | 34% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 339 | 560 | 61% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 202 | 420 | 48% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 271 | 600 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 231 | 430 | 54% | passed | 11 passed, 0 failed |
| 13z/13 the guide of things to do together, printed | 65 | 200 | 33% | passed | 15 passed, 0 failed |

## Run of 2027-01-01 00:52 UTC

Began 2027-01-01 00:52 UTC and ended 2027-01-01 04:17 UTC, 205 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 3740 |  |  | failed | 7190 passed, 1 failed |
| 2/13 curriculum coverage | 5 |  |  | passed | 428 passed, 0 failed |
| 3/13 spelling and style | 4 |  |  | passed | 83 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 91 |  |  | passed | 170 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 8 |  |  | passed | 26 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 10 | 60 | 17% | passed | 15 passed, 0 failed |
| 3f/13 the blind read proves itself | 17 | 60 | 28% | failed, exit code 1 | 27 passed, 1 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 388 | 850 | 46% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 8 | 60 | 13% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 3 | 60 | 5% | passed | 67 passed, 0 failed (3 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 35 | 150 | 23% | passed | 12 passed, 0 failed |
| 3n/13 the join tool proves itself | 10 | 150 | 7% | passed | 13 passed, 0 failed |
| 4/13 lesson lines and pictures | 122 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 10434 passed, 0 failed |
| 5b/11 art ledger | 20 |  |  | passed | 64 passed, 0 failed |
| 5c/11 pictures | 2 |  |  | passed | 5 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 33 |  |  | passed | no summary line |
| 8/13 render smoke | 9 |  |  | passed | PASS - artifact loads and renders its first screen (69810 chars of HTML) |
| 9/13 syntax | 26 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 29 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 547 | 1500 | 36% | passed | 391 passed, 0 failed |
| 10/13 license codes in the browser | 10 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 49 | 150 | 33% | passed | 16 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 203 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | failed, exit code 1 | 24 passed, 1 failed |
| 12/13 dark theme: every word readable, paper screens light | 55 | 200 | 28% | passed | 87 passed, 0 failed |
| 13/13 standalone page keeps its data | 112 | 330 | 34% | passed | 37 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 184 | 350 | 53% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 87 | 240 | 36% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 495 | 900 | 55% | passed | 104 passed, 0 failed |
| 13e/13 question pictures, More Info and the Wonder pictures, on one page | 1363 | 3000 | 45% | passed | 135 passed, 0 failed |
| 13v/13 a lesson's letters, print and hyphens at every size, and the read-along, on pages of their own | 2306 | 6000 | 38% | passed | 22 passed, 0 failed |
| 13w/13 a say-along's pauses, and a page closed between two sentences | 155 | 600 | 26% | passed | 11 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 796 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 229 | 600 | 38% | passed | 182 games at 1 sizes (182 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in the light theme | 267 | 1200 | 22% | passed | 6 passed, 0 failed |
| 13x/13 every word in every drawn picture, in the dark theme | 230 | 1200 | 19% | passed | 5 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 36 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5725 | 13000 | 44% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in the light theme | 1689 | 3600 | 47% | passed | 8 passed, 0 failed |
| 13y/13 every drawing on an answer tile, at its edge, in the dark theme | 1676 | 3600 | 47% | passed | 8 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 6907 | 19000 | 36% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1219 | 4000 | 30% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 2906 | 5900 | 49% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 196 | 560 | 35% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 99 | 240 | 41% | passed | 16 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 38 | 150 | 25% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 300 | 560 | 54% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 166 | 420 | 40% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 221 | 600 | 37% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 196 | 430 | 46% | passed | 11 passed, 0 failed |
| 13z/13 the guide of things to do together, printed | 39 | 200 | 20% | passed | 15 passed, 0 failed |

## Run of 2026-12-31 11:57 UTC

Began 2026-12-31 11:57 UTC and ended 2026-12-31 15:23 UTC, 206 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 3955 |  |  | passed | 7173 passed, 0 failed |
| 2/13 curriculum coverage | 5 |  |  | passed | 428 passed, 0 failed |
| 3/13 spelling and style | 5 |  |  | passed | 83 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 109 |  |  | passed | 170 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 9 |  |  | passed | 26 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 13 | 60 | 22% | failed, exit code 1 | 14 passed, 1 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 356 | 850 | 42% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 3 | 60 | 5% | passed | 67 passed, 0 failed (3 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 3 | 60 | 5% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 37 | 150 | 25% | passed | 12 passed, 0 failed |
| 3n/13 the join tool proves itself | 11 | 150 | 7% | passed | 13 passed, 0 failed |
| 4/13 lesson lines and pictures | 145 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 10398 passed, 0 failed |
| 5b/11 art ledger | 24 |  |  | passed | 64 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 5 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 39 |  |  | passed | no summary line |
| 8/13 render smoke | 9 |  |  | passed | PASS - artifact loads and renders its first screen (69828 chars of HTML) |
| 9/13 syntax | 26 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 25 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 87 | 1500 | 6% | failed, exit code 1 | Node.js v22.23.5 |
| 10/13 license codes in the browser | 10 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 51 | 150 | 34% | passed | 16 passed, 0 failed |
| 10/13 changing the educator PIN | 20 | 120 | 17% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 211 | 420 | 50% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 33 | 200 | 17% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 73 | 200 | 37% | failed, exit code 1 | Node.js v22.23.5 |
| 13/13 standalone page keeps its data | 129 | 330 | 39% | passed | 37 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 191 | 350 | 55% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 90 | 240 | 38% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 402 | 900 | 45% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info and the Wonder pictures, on one page | 1385 | 3000 | 46% | failed, exit code 1 | 134 passed, 1 failed |
| 13v/13 a lesson's letters, print and hyphens at every size, and the read-along, on pages of their own | 2411 | 6000 | 40% | failed, exit code 1 | 19 passed, 3 failed |
| 13w/13 a say-along's pauses, and a page closed between two sentences | 155 | 600 | 26% | passed | 11 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 805 | 1800 | 45% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 233 | 600 | 39% | passed | 182 games at 1 sizes (182 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in the light theme | 290 | 1200 | 24% | failed, exit code 1 | 4 passed, 2 failed |
| 13x/13 every word in every drawn picture, in the dark theme | 245 | 1200 | 20% | failed, exit code 1 | 3 passed, 2 failed |
| 13i/13 the reading lists' Details, in both themes | 39 | 240 | 16% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5852 | 13000 | 45% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in the light theme | 1779 | 3600 | 49% | passed | 7 passed, 0 failed |
| 13y/13 every drawing on an answer tile, at its edge, in the dark theme | 1864 | 3600 | 52% | failed, exit code 1 | 6 passed, 1 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 7406 | 19000 | 39% | failed, exit code 1 | 7 passed, 2 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1459 | 4000 | 36% | failed, exit code 1 | 47 passed, 2 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 2967 | 5900 | 50% | failed, exit code 1 | 76 passed, 4 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 205 | 560 | 37% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 96 | 240 | 40% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 40 | 150 | 27% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 323 | 560 | 58% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 178 | 420 | 42% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 234 | 600 | 39% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 198 | 430 | 46% | passed | 11 passed, 0 failed |
| 13z/13 the guide of things to do together, printed | 45 | 200 | 23% | passed | 15 passed, 0 failed |

## Run of 2026-12-30 22:35 UTC

Began 2026-12-30 22:35 UTC and ended 2026-12-31 02:55 UTC, 260 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 7324 |  |  | failed | 6963 passed, 1 failed |
| 2/13 curriculum coverage | 8 |  |  | passed | 427 passed, 0 failed |
| 3/13 spelling and style | 9 |  |  | passed | 83 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 155 |  |  | passed | 170 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 4 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 12 |  |  | passed | 26 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 17 | 60 | 28% | passed | 15 passed, 0 failed |
| 3f/13 the blind read proves itself | 18 | 60 | 30% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 434 | 850 | 51% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 11 | 60 | 18% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 6 | 60 | 10% | passed | 67 passed, 0 failed (6 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 2 | 60 | 3% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 38 | 150 | 25% | passed | 12 passed, 0 failed |
| 3n/13 the join tool proves itself | 21 | 150 | 14% | passed | 13 passed, 0 failed |
| 4/13 lesson lines and pictures | 192 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 4 |  |  | passed | 10344 passed, 0 failed |
| 5b/11 art ledger | 28 |  |  | passed | 64 passed, 0 failed |
| 5c/11 pictures | 2 |  |  | passed | 5 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 2 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 53 |  |  | passed | no summary line |
| 8/13 render smoke | 12 |  |  | passed | PASS - artifact loads and renders its first screen (68878 chars of HTML) |
| 9/13 syntax | 38 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 48 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 600 | 1500 | 40% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 13 | 120 | 11% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 51 | 150 | 34% | passed | 15 passed, 0 failed |
| 10/13 changing the educator PIN | 27 | 120 | 23% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 254 | 420 | 60% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 37 | 200 | 19% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 65 | 200 | 33% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 194 | 330 | 59% | passed | 37 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 215 | 350 | 61% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 110 | 240 | 46% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 431 | 900 | 48% | failed, exit code 1 | Node.js v22.23.5 |
| 13e/13 question pictures, More Info and the Wonder pictures, on one page | 1437 | 3000 | 48% | passed | 135 passed, 0 failed |
| 13v/13 a lesson's letters, print and hyphens at every size, and the read-along, on pages of their own | 2329 | 6000 | 39% | passed | 22 passed, 0 failed |
| 13w/13 a say-along's pauses, and a page closed between two sentences | 157 | 600 | 26% | passed | 11 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 833 | 1800 | 46% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 245 | 600 | 41% | passed | 178 games at 1 sizes (178 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in the light theme | 441 | 1200 | 37% | passed | 6 passed, 0 failed |
| 13x/13 every word in every drawn picture, in the dark theme | 458 | 1200 | 38% | passed | 5 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 45 | 240 | 19% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 6352 | 9500 | 67% | failed, exit code 1 | 32 passed, 2 failed |
| 13k/13 every drawing on an answer tile, at its edge, in the light theme | 2052 | 3600 | 57% | passed | 7 passed, 0 failed |
| 13y/13 every drawing on an answer tile, at its edge, in the dark theme | 2027 | 3600 | 56% | passed | 7 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 9412 | 14000 | 67% | failed, exit code 1 | 8 passed, 1 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1894 | 4000 | 47% | failed, exit code 1 | 48 passed, 1 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 2988 | 5900 | 51% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 247 | 560 | 44% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 112 | 240 | 47% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 48 | 150 | 32% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 284 | 560 | 51% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 217 | 420 | 52% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 281 | 600 | 47% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 217 | 430 | 50% | passed | 11 passed, 0 failed |
| 13z/13 the guide of things to do together, printed | 77 | 200 | 39% | passed | 15 passed, 0 failed |

## Run of 2026-12-30 12:04 UTC

Began 2026-12-30 12:04 UTC and ended 2026-12-30 16:09 UTC, 245 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 5896 |  |  | passed | 6857 passed, 0 failed |
| 2/13 curriculum coverage | 6 |  |  | passed | 427 passed, 0 failed |
| 3/13 spelling and style | 5 |  |  | passed | 83 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 119 |  |  | passed | 170 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 3 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 9 |  |  | passed | 26 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 15 | 60 | 25% | passed | 15 passed, 0 failed |
| 3f/13 the blind read proves itself | 12 | 60 | 20% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 378 | 850 | 44% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 13 | 60 | 22% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 7 | 60 | 12% | passed | 67 passed, 0 failed (7 seconds) |
| 3j/13 the usage count by model proves itself | 2 | 60 | 3% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 2 | 60 | 3% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 38 | 150 | 25% | passed | 12 passed, 0 failed |
| 3n/13 the join tool proves itself | 14 | 150 | 9% | passed | 13 passed, 0 failed |
| 4/13 lesson lines and pictures | 195 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 3 |  |  | passed | 10319 passed, 0 failed |
| 5b/11 art ledger | 26 |  |  | passed | 64 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 5 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 58 |  |  | passed | no summary line |
| 8/13 render smoke | 13 |  |  | passed | PASS - artifact loads and renders its first screen (68598 chars of HTML) |
| 9/13 syntax | 45 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 71 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 580 | 1500 | 39% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 11 | 120 | 9% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 37 | 150 | 25% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 23 | 120 | 19% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 223 | 420 | 53% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 35 | 200 | 18% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 63 | 200 | 32% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 134 | 330 | 41% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 208 | 350 | 59% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 99 | 240 | 41% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 458 | 900 | 51% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info and the Wonder pictures, on one page | 1413 | 3000 | 47% | failed, exit code 1 | 134 passed, 1 failed |
| 13v/13 a lesson's letters, print and hyphens at every size, and the read-along, on pages of their own | 2323 | 6000 | 39% | passed | 22 passed, 0 failed |
| 13w/13 a say-along's pauses, and a page closed between two sentences | 157 | 600 | 26% | passed | 11 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 825 | 1800 | 46% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 225 | 600 | 38% | passed | 170 games at 1 sizes (170 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in the light theme | 432 | 1200 | 36% | passed | 6 passed, 0 failed |
| 13x/13 every word in every drawn picture, in the dark theme | 420 | 1200 | 35% | passed | 5 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 41 | 240 | 17% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5877 | 9500 | 62% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in the light theme | 1987 | 3600 | 55% | passed | 7 passed, 0 failed |
| 13y/13 every drawing on an answer tile, at its edge, in the dark theme | 2085 | 3600 | 58% | passed | 7 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 8805 | 14000 | 63% | failed, exit code 1 | 8 passed, 1 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1888 | 4000 | 47% | failed, exit code 1 | 48 passed, 1 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 2944 | 5900 | 50% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 213 | 560 | 38% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 103 | 240 | 43% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 43 | 150 | 29% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 298 | 560 | 53% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 187 | 420 | 45% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 270 | 600 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 216 | 430 | 50% | passed | 11 passed, 0 failed |
| 13z/13 the guide of things to do together, printed | 71 | 200 | 36% | passed | 15 passed, 0 failed |

## Run of 2026-12-30 07:33 UTC

Began 2026-12-30 07:33 UTC and ended 2026-12-30 11:07 UTC, 214 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 5256 |  |  | failed | 6856 passed, 1 failed |
| 2/13 curriculum coverage | 7 |  |  | passed | 402 passed, 0 failed |
| 3/13 spelling and style | 11 |  |  | passed | 82 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 170 |  |  | passed | 170 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 5 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 16 |  |  | passed | 26 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 18 | 60 | 30% | passed | 15 passed, 0 failed |
| 3f/13 the blind read proves itself | 13 | 60 | 22% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 433 | 850 | 51% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (5 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 37 | 150 | 25% | passed | 12 passed, 0 failed |
| 3n/13 the join tool proves itself | 15 | 150 | 10% | passed | 13 passed, 0 failed |
| 4/13 lesson lines and pictures | 171 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 3 |  |  | passed | 10319 passed, 0 failed |
| 5b/11 art ledger | 24 |  |  | passed | 61 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 40 |  |  | passed | no summary line |
| 8/13 render smoke | 9 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 31 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 34 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 660 | 1500 | 44% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 19 | 120 | 16% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 61 | 150 | 41% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 34 | 120 | 28% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 277 | 420 | 66% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 44 | 200 | 22% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 79 | 200 | 40% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 249 | 330 | 75% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 225 | 350 | 64% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 116 | 240 | 48% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 435 | 900 | 48% | failed, exit code 1 | Node.js v22.23.5 |
| 13e/13 question pictures, More Info and the Wonder pictures, on one page | 1007 | 3000 | 34% | failed, exit code 1 | Node.js v22.23.5 |
| 13v/13 a lesson's letters, print and hyphens at every size, and the read-along, on pages of their own | 2453 | 6000 | 41% | passed | 22 passed, 0 failed |
| 13w/13 a say-along's pauses, and a page closed between two sentences | 163 | 600 | 27% | passed | 11 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 788 | 1800 | 44% | failed, exit code 1 | Node.js v22.23.5 |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 239 | 600 | 40% | passed | 170 games at 1 sizes (170 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in the light theme | 871 | 1200 | 73% | failed, exit code 1 | Node.js v22.23.5 |
| 13x/13 every word in every drawn picture, in the dark theme | 423 | 1200 | 35% | failed, exit code 1 | Node.js v22.23.5 |
| 13i/13 the reading lists' Details, in both themes | 59 | 240 | 25% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5608 | 9500 | 59% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in the light theme | 1086 | 3600 | 30% | failed, exit code 1 | Node.js v22.23.5 |
| 13y/13 every drawing on an answer tile, at its edge, in the dark theme | 293 | 3600 | 8% | failed, exit code 1 | Node.js v22.23.5 |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 7908 | 14000 | 56% | failed, exit code 1 | Node.js v22.23.5 |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 366 | 4000 | 9% | failed, exit code 1 | Node.js v22.23.5 |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 2969 | 5900 | 50% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 263 | 560 | 47% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 121 | 240 | 50% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 57 | 150 | 38% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 287 | 560 | 51% | failed, exit code 1 | Node.js v22.23.5 |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 211 | 420 | 50% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 281 | 600 | 47% | failed, exit code 1 | Node.js v22.23.5 |
| 13u/13 a quick look's cover, as a child meets it | 227 | 430 | 53% | passed | 11 passed, 0 failed |

## Run of 2026-12-29 23:44 UTC

Began 2026-12-29 23:44 UTC and ended 2026-12-30 04:16 UTC, 271 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 6565 |  |  | passed | 6345 passed, 0 failed |
| 2/13 curriculum coverage | 5 |  |  | passed | 390 passed, 0 failed |
| 3/13 spelling and style | 7 |  |  | passed | 82 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 147 |  |  | passed | 170 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 3 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 14 |  |  | passed | 26 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 23 | 60 | 38% | passed | 15 passed, 0 failed |
| 3f/13 the blind read proves itself | 20 | 60 | 33% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 419 | 850 | 49% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 11 | 60 | 18% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (6 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 38 | 150 | 25% | passed | 12 passed, 0 failed |
| 3n/13 the join tool proves itself | 17 | 150 | 11% | passed | 13 passed, 0 failed |
| 4/13 lesson lines and pictures | 161 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 9826 passed, 0 failed |
| 5b/11 art ledger | 23 |  |  | passed | 61 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 40 |  |  | passed | no summary line |
| 8/13 render smoke | 10 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 32 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 40 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 584 | 1500 | 39% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 11 | 120 | 9% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 39 | 150 | 26% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 22 | 120 | 18% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 243 | 420 | 58% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 34 | 200 | 17% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 58 | 200 | 29% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 134 | 330 | 41% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 195 | 350 | 56% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 91 | 240 | 38% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 453 | 900 | 50% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info and the Wonder pictures, on one page | 1402 | 3000 | 47% | passed | 135 passed, 0 failed |
| 13v/13 a lesson's letters, print and hyphens at every size, and the read-along, on pages of their own | 2624 | 6000 | 44% | passed | 22 passed, 0 failed |
| 13w/13 a say-along's pauses, and a page closed between two sentences | 157 | 600 | 26% | passed | 11 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 842 | 1800 | 47% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 219 | 600 | 37% | passed | 166 games at 1 sizes (166 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in the light theme | 857 | 1200 | 71% | passed | 6 passed, 0 failed |
| 13x/13 every word in every drawn picture, in the dark theme | 481 | 1200 | 40% | passed | 5 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 40 | 240 | 17% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5869 | 9500 | 62% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in the light theme | 2222 | 3600 | 62% | passed | 7 passed, 0 failed |
| 13y/13 every drawing on an answer tile, at its edge, in the dark theme | 2158 | 3600 | 60% | passed | 7 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 8259 | 14000 | 59% | failed, exit code 1 | 8 passed, 1 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 2154 | 4000 | 54% | failed, exit code 1 | 48 passed, 1 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 3020 | 5900 | 51% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 228 | 560 | 41% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 102 | 240 | 43% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 42 | 150 | 28% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 286 | 560 | 51% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 167 | 420 | 40% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 268 | 600 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 212 | 430 | 49% | passed | 11 passed, 0 failed |

## Run of 2026-12-29 00:47 UTC

Began 2026-12-29 00:47 UTC and ended 2026-12-29 06:07 UTC, 320 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 6458 |  |  | failed | 5797 passed, 1 failed |
| 2/13 curriculum coverage | 5 |  |  | passed | 386 passed, 0 failed |
| 3/13 spelling and style | 6 |  |  | passed | 82 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 132 |  |  | passed | 169 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 9 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 17 | 60 | 28% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 16 | 60 | 27% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 370 | 850 | 44% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 11 | 60 | 18% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (6 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 38 | 150 | 25% | passed | 12 passed, 0 failed |
| 4/13 lesson lines and pictures | 148 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 4 |  |  | passed | 9260 passed, 0 failed |
| 5b/11 art ledger | 26 |  |  | passed | 61 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 47 |  |  | passed | no summary line |
| 8/13 render smoke | 14 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 43 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 43 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 592 | 1500 | 39% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 11 | 120 | 9% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 40 | 150 | 27% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 24 | 120 | 20% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 262 | 420 | 62% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 36 | 200 | 18% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 61 | 200 | 31% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 209 | 330 | 63% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 215 | 350 | 61% | failed, exit code 1 | 21 passed, 1 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 99 | 240 | 41% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 416 | 900 | 46% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 6462 | 8200 | 79% | failed, exit code 1 | 164 passed, 1 failed |
| 13f/13 a game's welcome and its demonstration | 857 | 1800 | 48% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 227 | 600 | 38% | passed | 165 games at 1 sizes (165 opened, wide font, 44 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 4801 | 4800 | 100% | stopped at its limit | TIMEOUT: the drawn pictures' words was stopped at its 4800-second limit, a hang or a machine slower than the limit allows; read its last lines |
| 13i/13 the reading lists' Details, in both themes | 44 | 240 | 18% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 6118 | 9500 | 64% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 4200 | 4200 | 100% | stopped at its limit | TIMEOUT: the tile edges was stopped at its 4200-second limit, a hang or a machine slower than the limit allows; read its last lines |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 2395 | 7800 | 31% | failed, exit code 1 | Node.js v22.23.5 |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1963 | 2400 | 82% | failed, exit code 1 | 48 passed, 1 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 3128 | 5900 | 53% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 246 | 560 | 44% | failed, exit code 1 | 36 passed, 1 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 106 | 240 | 44% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 44 | 150 | 29% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 296 | 560 | 53% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 211 | 420 | 50% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 295 | 600 | 49% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 220 | 430 | 51% | passed | 11 passed, 0 failed |

## Run of 2026-12-28 02:21 UTC

Began 2026-12-28 02:21 UTC and ended 2026-12-28 06:24 UTC, 243 minutes in all. Verdict: CHECKS FAILED - read the lines above. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 4425 |  |  | passed | 5145 passed, 0 failed |
| 2/13 curriculum coverage | 3 |  |  | passed | 375 passed, 0 failed |
| 3/13 spelling and style | 5 |  |  | passed | 82 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 82 |  |  | passed | 168 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 3 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 7 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 13 | 60 | 22% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 13 | 60 | 22% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 313 | 850 | 37% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 11 | 60 | 18% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (6 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 37 | 150 | 25% | passed | 12 passed, 0 failed |
| 4/13 lesson lines and pictures | 142 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 3 |  |  | passed | 8535 passed, 0 failed |
| 5b/11 art ledger | 20 |  |  | passed | 61 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 38 |  |  | passed | no summary line |
| 8/13 render smoke | 9 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 27 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 37 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 570 | 1500 | 38% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 11 | 120 | 9% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 37 | 150 | 25% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 24 | 120 | 20% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 226 | 420 | 54% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 35 | 200 | 18% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 60 | 200 | 30% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 137 | 330 | 42% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 192 | 350 | 55% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 97 | 240 | 40% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 408 | 900 | 45% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 4329 | 8200 | 53% | failed, exit code 1 | 164 passed, 1 failed |
| 13f/13 a game's welcome and its demonstration | 810 | 1800 | 45% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 211 | 600 | 35% | passed | 162 games at 1 sizes (162 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 1987 | 4800 | 41% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 41 | 240 | 17% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5455 | 9500 | 57% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 2552 | 4200 | 61% | failed, exit code 1 | 6 passed, 1 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 4330 | 7800 | 56% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1099 | 2400 | 46% | failed, exit code 1 | 48 passed, 1 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 2783 | 5900 | 47% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 214 | 560 | 38% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 100 | 240 | 42% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 43 | 150 | 29% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 275 | 560 | 49% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 164 | 420 | 39% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 250 | 600 | 42% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 203 | 430 | 47% | passed | 11 passed, 0 failed |

## Run of 2026-12-25 18:11 UTC

Began 2026-12-25 18:11 UTC and ended 2026-12-25 22:09 UTC, 238 minutes in all. Verdict: ALL CHECKS PASSED. Run in 3 lanes by check.sh --lanes (pass QR), 5 of its browser steps alone after them: the steps overlap, so their seconds add up to more than the minutes.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 4231 |  |  | passed | 4618 passed, 0 failed |
| 2/13 curriculum coverage | 5 |  |  | passed | 370 passed, 0 failed |
| 3/13 spelling and style | 9 |  |  | passed | 82 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 100 |  |  | passed | 166 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 5 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 14 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 18 | 60 | 30% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 15 | 60 | 25% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 421 | 560 | 75% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 22 | 60 | 37% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 10 | 60 | 17% | passed | 67 passed, 0 failed (9 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 2 | 60 | 3% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 10 | 60 | 17% | passed | 17 passed, 0 failed |
| 3m/13 check.sh's lanes prove themselves | 44 | 150 | 29% | passed | 12 passed, 0 failed |
| 4/13 lesson lines and pictures | 156 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 8252 passed, 0 failed |
| 5b/11 art ledger | 20 |  |  | passed | 61 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 48 |  |  | passed | no summary line |
| 8/13 render smoke | 9 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 42 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 45 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 591 | 1500 | 39% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 11 | 120 | 9% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 34 | 150 | 23% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 26 | 120 | 22% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 236 | 420 | 56% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 37 | 200 | 19% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 67 | 200 | 34% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 163 | 240 | 68% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 206 | 350 | 59% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 108 | 240 | 45% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 412 | 900 | 46% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 4112 | 5400 | 76% | passed | 165 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 833 | 1800 | 46% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 217 | 600 | 36% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 2010 | 3400 | 59% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 47 | 240 | 20% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5657 | 9500 | 60% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 1968 | 4200 | 47% | passed | 7 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 3172 | 5200 | 61% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1567 | 2400 | 65% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 2914 | 3650 | 80% | passed | 80 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 225 | 560 | 40% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 104 | 240 | 43% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 49 | 150 | 33% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 298 | 560 | 53% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 185 | 420 | 44% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 267 | 600 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 210 | 430 | 49% | passed | 11 passed, 0 failed |

## Run of 2026-12-25 01:14 UTC

Began 2026-12-25 01:14 UTC and ended 2026-12-25 08:48 UTC, 425 minutes in all. Verdict: CHECKS FAILED - read the lines above. Resumed by check.sh --from after the run was killed, at 2026-12-25 02:44 UTC from 10/13 browser click-through (about twelve minutes) (24 steps kept from before it, the build made again first in 26 seconds): each kept step is the killed run's, as it ended, and the minutes are the seconds each part measured.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 3096 |  |  | failed | 4363 passed, 2 failed |
| 2/13 curriculum coverage | 3 |  |  | passed | 370 passed, 0 failed |
| 3/13 spelling and style | 4 |  |  | passed | 82 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 70 |  |  | passed | 165 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 7 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 11 | 60 | 18% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 10 | 60 | 17% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 318 | 560 | 57% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 71 |  |  | passed | 111 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 8063 passed, 0 failed |
| 5b/11 art ledger | 15 |  |  | passed | 61 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 21 |  |  | passed | no summary line |
| 8/13 render smoke | 5 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 17 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 18 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 599 | 1500 | 40% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 11 | 120 | 9% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 37 | 150 | 25% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 23 | 120 | 19% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 223 | 420 | 53% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 35 | 200 | 18% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 60 | 200 | 30% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 123 | 240 | 51% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 196 | 350 | 56% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 98 | 240 | 41% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 443 | 600 | 74% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 3539 | 5400 | 66% | passed | 165 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 813 | 1800 | 45% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 209 | 600 | 35% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 1700 | 1700 | 100% | stopped at its limit | TIMEOUT: the drawn pictures' words was stopped at its 1700-second limit, a hang or a machine slower than the limit allows; read its last lines |
| 13i/13 the reading lists' Details, in both themes | 39 | 240 | 16% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 5476 | 9500 | 58% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 1378 | 1800 | 77% | passed | 7 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 2617 | 3100 | 84% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 1090 | 1570 | 69% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1795 | 3650 | 49% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 204 | 560 | 36% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 97 | 240 | 40% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 42 | 150 | 28% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 286 | 560 | 51% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 168 | 420 | 40% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 252 | 600 | 42% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 224 | 430 | 52% | passed | 11 passed, 0 failed |

## Run of 2026-12-24 06:39 UTC

Began 2026-12-24 06:39 UTC and ended 2026-12-24 12:38 UTC, 359 minutes in all. Verdict: CHECKS FAILED - read the lines above.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 2982 |  |  | passed | 4081 passed, 0 failed |
| 2/13 curriculum coverage | 2 |  |  | passed | 365 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 81 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 60 |  |  | passed | 163 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 7 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 8 | 60 | 13% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 10 | 60 | 17% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 263 | 560 | 47% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 66 |  |  | passed | 109 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7791 passed, 0 failed |
| 5b/11 art ledger | 16 |  |  | passed | 61 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 22 |  |  | passed | no summary line |
| 8/13 render smoke | 6 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 16 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 17 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 580 | 1500 | 39% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 10 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 33 | 150 | 22% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 20 | 120 | 17% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 210 | 420 | 50% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 34 | 200 | 17% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 58 | 200 | 29% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 116 | 240 | 48% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 178 | 350 | 51% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 90 | 240 | 38% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 368 | 600 | 61% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 3337 | 5400 | 62% | passed | 165 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 804 | 1800 | 45% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 205 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 1068 | 1700 | 63% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 40 | 240 | 17% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 4707 | 6800 | 69% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 859 | 900 | 95% | passed | 7 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 1544 | 1600 | 97% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 815 | 1570 | 52% | failed, exit code 1 | 48 passed, 1 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1796 | 3650 | 49% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 200 | 560 | 36% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 95 | 240 | 40% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 41 | 150 | 27% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 267 | 560 | 48% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 151 | 420 | 36% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 222 | 600 | 37% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 205 | 430 | 48% | passed | 11 passed, 0 failed |

## Older runs, folded

27 runs folded, which began from 2026-11-16 02:14 CST to 2026-12-23 17:30 UTC; each step's median seconds over the folded runs that timed it, and those seconds, oldest first, so the median stays exact as more runs fold in (the 12 newest runs are above, whole).

| Step | Runs | Median seconds | Seconds, oldest first |
|---|---|---|---|
| 1/13 rules tests | 26 | 1603 | 853, 1022, 900, 892, 1125, 1260, 998, 961, 1027, 1001, 1004, 1581, 1754, 2151, 1624, 1247, 2055, 1708, 1763, 1626, 1930, 2311, 2154, 1629, 1761, 2976 |
| 2/13 curriculum coverage | 26 | 0 | 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1, 0, 3 |
| 3/13 spelling and style | 26 | 1 | 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 2, 1, 1, 2, 1, 1, 1, 1, 2 |
| 3b/13 the rules audit and algorithms match the code | 26 | 38 | 22, 25, 26, 25, 29, 34, 30, 28, 30, 28, 26, 36, 39, 41, 39, 33, 43, 42, 40, 39, 48, 49, 56, 45, 45, 64 |
| 3c/13 the pass packet copies its rows word for word | 26 | 2 | 1, 1, 1, 1, 2, 1, 2, 2, 1, 1, 1, 2, 2, 2, 2, 1, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2 |
| 4/13 lesson lines and pictures | 26 | 24 | 17, 21, 20, 18, 20, 24, 19, 18, 19, 17, 18, 26, 28, 33, 29, 23, 33, 29, 26, 24, 31, 37, 29, 24, 40, 66 |
| 5/13 stories | 26 | 1 | 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2, 2, 2, 1, 2, 2, 2, 2 |
| 5b/11 art ledger | 26 | 10 | 3, 2, 2, 2, 2, 3, 3, 8, 8, 8, 8, 9, 10, 12, 11, 9, 12, 12, 11, 10, 13, 14, 11, 10, 11, 16 |
| 5c/11 pictures | 26 | 0 | 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0 |
| 6/13 old backups still restore | 26 | 0 | 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 1 |
| 6b/13 updating a folder from a delivered zip | 26 | 1 | 0, 0, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1 |
| 7/13 build | 26 | 6 | 5, 6, 5, 5, 5, 6, 5, 4, 5, 4, 5, 5, 6, 7, 6, 5, 18, 17, 19, 15, 18, 19, 16, 13, 18, 22 |
| 8/13 render smoke | 26 | 5 | 4, 4, 3, 4, 3, 5, 4, 4, 3, 3, 3, 4, 5, 5, 4, 4, 8, 7, 5, 6, 8, 6, 5, 5, 5, 8 |
| 9/13 syntax | 26 | 4 | 3, 4, 4, 3, 4, 4, 4, 3, 4, 3, 3, 4, 4, 5, 4, 4, 15, 15, 14, 12, 14, 16, 13, 11, 13, 18 |
| 10/13 browser click-through (about twelve minutes) | 26 | 541 | 526, 539, 533, 533, 537, 541, 535, 535, 536, 534, 533, 542, 546, 548, 541, 536, 96, 551, 558, 549, 563, 569, 557, 548, 550, 591 |
| 10/13 license codes in the browser | 26 | 9 | 9, 9, 9, 8, 9, 9, 9, 8, 8, 9, 8, 9, 9, 10, 9, 9, 9, 9, 8, 8, 9, 10, 9, 8, 9, 10 |
| 10/13 dragging with a desktop mouse | 26 | 31 | 31, 31, 31, 30, 31, 31, 33, 32, 31, 29, 30, 31, 32, 32, 31, 31, 31, 31, 32, 31, 32, 32, 32, 30, 30, 34 |
| 10/13 changing the educator PIN | 26 | 19 | 8, 19, 18, 19, 18, 20, 19, 19, 18, 18, 18, 19, 20, 19, 18, 19, 19, 19, 19, 18, 19, 20, 19, 18, 19, 21 |
| 10/13 the first week tour, card by card, and pages that open at the top | 26 | 201 | 200, 203, 200, 197, 201, 203, 201, 199, 200, 198, 197, 201, 202, 208, 202, 201, 204, 200, 201, 198, 203, 205, 205, 197, 200, 210 |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 26 | 32 | 33, 32, 32, 32, 32, 32, 32, 31, 32, 32, 32, 32, 32, 33, 32, 32, 0, 32, 31, 32, 32, 34, 33, 32, 32, 32 |
| 12/13 dark theme: every word readable, paper screens light | 26 | 54 | 52, 52, 51, 53, 54, 55, 54, 54, 53, 53, 53, 54, 54, 55, 54, 53, 0, 54, 54, 53, 56, 56, 55, 53, 53, 56 |
| 13/13 standalone page keeps its data | 26 | 106 | 79, 78, 79, 80, 82, 84, 108, 105, 105, 105, 104, 107, 109, 111, 109, 105, 109, 107, 108, 106, 113, 112, 110, 106, 104, 115 |
| 13b/13 the scroll cue on a phone lesson | 26 | 171 | 40, 41, 41, 40, 40, 41, 40, 129, 128, 158, 170, 172, 172, 174, 173, 171, 173, 172, 171, 171, 174, 173, 173, 169, 170, 176 |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 26 | 78 | 24, 24, 24, 23, 24, 24, 78, 78, 78, 77, 77, 77, 79, 79, 79, 77, 79, 78, 78, 78, 81, 81, 79, 77, 78, 90 |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 26 | 284 | 249, 252, 247, 249, 254, 256, 250, 276, 277, 274, 276, 283, 284, 289, 288, 284, 149, 286, 286, 289, 302, 303, 299, 294, 307, 329 |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 26 | 2831 | 2647, 2628, 2611, 2591, 2629, 2624, 2656, 2651, 2664, 2651, 2674, 2798, 2810, 2862, 2887, 2851, 2860, 2860, 2866, 2907, 2972, 2989, 2976, 2949, 2982, 3572 |
| 13f/13 a game's welcome and its demonstration | 26 | 794 | 797, 794, 791, 796, 796, 796, 795, 792, 793, 790, 788, 794, 794, 796, 795, 790, 793, 792, 795, 788, 799, 802, 801, 791, 790, 857 |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 26 | 201 | 203, 202, 201, 201, 202, 201, 200, 200, 201, 199, 199, 201, 201, 202, 201, 198, 202, 200, 201, 201, 202, 205, 204, 201, 200, 208 |
| 13h/13 every word in every drawn picture, in both themes | 26 | 359 | 361, 343, 259, 334, 356, 331, 334, 290, 315, 254, 254, 330, 351, 442, 390, 312, 459, 422, 438, 407, 515, 646, 570, 390, 502, 1059 |
| 13i/13 the reading lists' Details, in both themes | 26 | 35 | 35, 36, 35, 36, 36, 35, 35, 35, 36, 35, 35, 35, 36, 36, 36, 34, 36, 35, 35, 35, 36, 38, 37, 35, 35, 40 |
| 13j/13 every pre-K line and question on a short phone, in both themes | 26 | 2780 | 1848, 1866, 1858, 1872, 1860, 1857, 1861, 1858, 1872, 1868, 2473, 2690, 2745, 2921, 3131, 3090, 3121, 3183, 3193, 3216, 3371, 3360, 3380, 3279, 3562, 2814 |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 26 | 325 | 276, 319, 322, 323, 324, 317, 320, 319, 325, 317, 318, 322, 324, 338, 388, 359, 366, 392, 393, 414, 452, 451, 453, 448, 564, 139 |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 26 | 633 | 661, 623, 608, 611, 631, 595, 584, 588, 622, 580, 608, 587, 611, 638, 799, 634, 683, 725, 736, 796, 914, 907, 813, 815, 1001, 38 |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 26 | 558 | 545, 519, 496, 514, 531, 504, 501, 500, 528, 475, 535, 532, 570, 606, 783, 570, 613, 612, 617, 613, 761, 768, 601, 592, 656, 74 |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 26 | 1721 | 1489, 1480, 1491, 1709, 1721, 1706, 1694, 1728, 1721, 1682, 1719, 1707, 1706, 1738, 1824, 1724, 1754, 1746, 1739, 1739, 1788, 1785, 1711, 1734, 1736, 86 |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 26 | 191 | 190, 192, 189, 192, 194, 191, 191, 188, 191, 185, 193, 189, 192, 191, 204, 188, 191, 191, 186, 187, 193, 194, 183, 186, 186, 358 |
| 13p/13 a student signed out after fifteen quiet minutes | 26 | 91 | 91, 92, 91, 91, 92, 92, 92, 90, 91, 90, 92, 91, 91, 92, 95, 91, 91, 92, 90, 91, 93, 94, 90, 91, 92, 13 |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 26 | 5 | 7, 2, 4, 4, 4, 5, 4, 4, 4, 4, 4, 5, 6, 6, 6, 4, 5, 5, 6, 5, 6, 6, 7, 5, 5, 8 |
| 3e/13 the rules test's block runner proves itself | 26 | 6 | 2, 4, 4, 3, 5, 5, 5, 4, 5, 5, 4, 6, 6, 8, 8, 6, 8, 7, 7, 6, 9, 7, 9, 7, 7, 9 |
| 3f/13 the blind read proves itself | 26 | 8 | 2, 2, 2, 2, 2, 3, 8, 8, 8, 7, 6, 9, 11, 11, 9, 7, 12, 10, 8, 8, 10, 11, 11, 8, 8, 12 |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 26 | 153 | 85, 110, 102, 87, 98, 108, 130, 128, 136, 127, 133, 149, 156, 167, 191, 148, 167, 199, 197, 178, 203, 240, 234, 187, 192, 284 |
| 13q/13 a lesson's look proves itself, screen by screen | 26 | 37 | 30, 29, 29, 30, 31, 30, 31, 30, 30, 30, 31, 37, 39, 38, 42, 38, 0, 38, 38, 38, 40, 40, 39, 37, 37, 83 |
| 13r/13 a question's printed words keep a hyphenated word whole | 22 | 202 | 158, 156, 157, 157, 158, 151, 162, 168, 188, 204, 222, 205, 212, 213, 208, 211, 215, 216, 189, 199, 204, 366 |
| 3h/13 the undo-alone tool proves itself | 20 | 10 | 9, 9, 9, 9, 8, 10, 10, 11, 10, 9, 10, 9, 9, 9, 11, 11, 10, 10, 9, 12 |
| 3i/13 the ripple read's manifest proves itself | 20 | 4 | 4, 4, 4, 4, 3, 5, 5, 5, 3, 4, 6, 4, 4, 5, 5, 6, 5, 4, 4, 6 |
| 3j/13 the usage count by model proves itself | 20 | 1 | 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1 |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 20 | 144 | 137, 134, 137, 134, 141, 140, 148, 144, 161, 142, 145, 145, 144, 144, 151, 152, 139, 141, 143, 290 |
| 3k/13 the scoreboard proves itself | 16 | 0 | 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1 |
| 3l/13 the Stop hook's check proves itself | 16 | 5 | 4, 4, 4, 5, 5, 4, 4, 5, 5, 4, 5, 5, 5, 4, 4, 5 |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 16 | 219 | 169, 221, 229, 226, 252, 224, 217, 216, 215, 214, 221, 222, 208, 210, 213, 335 |
| 13u/13 a quick look's cover, as a child meets it | 12 | 194 | 216, 193, 194, 194, 192, 191, 197, 202, 188, 190, 192, 276 |
| 9b/13 no name used that nothing declares | 1 | 20 | 20 |
