# check.sh's step times

check.sh writes this file at the end of every run a pass makes, after its verdict line, and nobody edits it by hand (pass NQ, EARMARKS L20): a pass's own runs name it in CHECK_TIMES_FILE (CHECK_TIMES_FILE=<the project>/docs/CHECK-TIMES.md ./check.sh), and a run without it, as a run in Mikey's folder is, records nothing here, so his folder stays as the zip left it and another machine's times never mix with the pass machine's in the medians. Each run is a short dated table, newest first: when the run began and ended, its verdict and its minutes in all, then one row for each step, with the step's name as check.sh echoes it, its seconds, its time limit where it runs under one (check.sh's run), the share of that limit it used, its status (passed, failed, or stopped at its limit, with its command's exit code where that was not 0) and its summary line, the line its verdict reads. The twelve newest runs are kept whole; older runs are folded into one table at the end, each step's median seconds over the runs folded, with every folded run's seconds kept beside it so the median stays exact as more runs fold in, and the file stays small.

tools/check-times.mjs reads it and prints, step by step, its seconds over the runs recorded, its median, and a flag where the newest run is more than a quarter over the median of the runs before it or past two thirds of its limit (check.sh's slow rule), so a step's growth is seen and a raised limit carries its cause. tests/floor-guard.test.mjs reads the newest run's limits and each step's count of checks from its newest passing run. Nothing is written here while the steps run, since a step reads the tree (pass MT's third run failed when a doc changed mid-run); a run on a frozen copy of the project writes into the file CHECK_TIMES_FILE names, the project's when the lead sets it so.

A step whose seconds say not recorded was not measured: the oldest run, pass NP's final run, was written here in pass NQ from its DECISIONS entry, with the counts that entry lists and the limits check.sh had then.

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

## Run of 2026-12-23 17:30 UTC

Began 2026-12-23 17:30 UTC and ended 2026-12-23 21:53 UTC, 264 minutes in all. Verdict: CHECKS FAILED - read the lines above.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 2976 |  |  | passed | 3889 passed, 0 failed |
| 2/13 curriculum coverage | 3 |  |  | passed | 361 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 81 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 64 |  |  | passed | 162 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 8 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 9 | 60 | 15% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 12 | 60 | 20% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 284 | 420 | 68% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 12 | 60 | 20% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 6 | 60 | 10% | passed | 67 passed, 0 failed (6 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 13 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 66 |  |  | passed | 107 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7530 passed, 0 failed |
| 5b/11 art ledger | 16 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 22 |  |  | passed | no summary line |
| 8/13 render smoke | 8 |  |  | passed | PASS - artifact loads and renders its first screen (66000 chars of HTML) |
| 9/13 syntax | 18 |  |  | passed | no summary line |
| 9b/13 no name used that nothing declares | 20 |  |  | passed | names: none unknown, the planted one caught |
| 10/13 browser click-through (about twelve minutes) | 591 | 1500 | 39% | passed | 389 passed, 0 failed |
| 10/13 license codes in the browser | 10 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 34 | 150 | 23% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 21 | 120 | 18% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 210 | 420 | 50% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 56 | 200 | 28% | passed | 88 passed, 0 failed |
| 13/13 standalone page keeps its data | 115 | 240 | 48% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 176 | 350 | 50% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 90 | 240 | 38% | passed | 19 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 329 | 600 | 55% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 3572 | 5400 | 66% | passed | 164 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 857 | 1800 | 48% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 208 | 600 | 35% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 1059 | 1300 | 81% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 40 | 240 | 17% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 2814 | 6800 | 41% | failed, exit code 1 | Node.js v22.23.5 |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 139 | 900 | 15% | failed, exit code 1 | Node.js v22.23.5 |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 38 | 1600 | 2% | failed, exit code 1 | Node.js v22.23.5 |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 74 | 1570 | 5% | failed, exit code 1 | Node.js v22.23.5 |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 86 | 3650 | 2% | failed, exit code 1 | Node.js v22.23.5 |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 358 | 420 | 85% | failed, exit code 1 | Node.js v22.23.5 |
| 13p/13 a student signed out after fifteen quiet minutes | 13 | 240 | 5% | failed, exit code 1 | Node.js v22.23.5 |
| 13q/13 a lesson's look proves itself, screen by screen | 83 | 90 | 92% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 366 | 420 | 87% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 290 | 300 | 97% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 335 | 480 | 70% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 276 | 430 | 64% | passed | 11 passed, 0 failed |

## Run of 2026-12-21 21:31 UTC

Began 2026-12-21 21:31 UTC and ended 2026-12-22 02:11 UTC, 280 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1761 |  |  | passed | 3858 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 387 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 45 |  |  | passed | 160 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 5 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 7 | 60 | 12% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 192 | 420 | 46% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (3 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 40 |  |  | passed | 107 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7494 passed, 0 failed |
| 5b/11 art ledger | 11 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 18 |  |  | passed | no summary line |
| 8/13 render smoke | 5 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 13 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 550 | 1500 | 37% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 30 | 150 | 20% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 200 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 53 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 104 | 240 | 43% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 170 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 78 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 307 | 600 | 51% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2982 | 5400 | 55% | passed | 162 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 790 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 200 | 600 | 33% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 502 | 1300 | 39% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3562 | 6800 | 52% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 564 | 900 | 63% | passed | 7 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 1001 | 1600 | 63% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 656 | 1570 | 42% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1736 | 3650 | 48% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 186 | 420 | 44% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 92 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 37 | 90 | 41% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 204 | 420 | 49% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 143 | 300 | 48% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 213 | 480 | 44% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 192 | 430 | 45% | passed | 11 passed, 0 failed |

## Run of 2026-12-17 06:33 UTC

Began 2026-12-17 06:33 UTC and ended 2026-12-17 10:56 UTC, 263 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1629 |  |  | passed | 3789 passed, 0 failed |
| 2/13 curriculum coverage | 1 |  |  | passed | 385 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 45 |  |  | passed | 159 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 5 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 7 | 60 | 12% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 187 | 420 | 45% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 4 | 60 | 7% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 24 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7395 passed, 0 failed |
| 5b/11 art ledger | 10 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 13 |  |  | passed | no summary line |
| 8/13 render smoke | 5 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 11 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 548 | 1500 | 37% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 8 | 120 | 7% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 30 | 150 | 20% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 18 | 120 | 15% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 197 | 420 | 47% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 53 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 106 | 240 | 44% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 169 | 350 | 48% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 77 | 240 | 32% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 294 | 600 | 49% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2949 | 5400 | 55% | passed | 162 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 791 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 201 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 390 | 1300 | 30% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3279 | 6800 | 48% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 448 | 900 | 50% | passed | 6 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 815 | 1600 | 51% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 592 | 1570 | 38% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1734 | 3650 | 48% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 186 | 420 | 44% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 91 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 37 | 90 | 41% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 199 | 420 | 47% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 141 | 300 | 47% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 210 | 480 | 44% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 190 | 430 | 44% | passed | 11 passed, 0 failed |

## Run of 2026-12-16 21:43 UTC

Began 2026-12-16 21:43 UTC and ended 2026-12-17 02:30 UTC, 279 minutes in all. Verdict: ALL CHECKS PASSED. Resumed by check.sh --from after the run was killed, at 2026-12-17 01:20 UTC from 13l/13 every drawing on the dark theme's lesson paper, at its edge (41 steps kept from before it, the build and the test page made again first in 28 seconds): each kept step is the killed run's, as it ended, and the minutes are the seconds each part measured.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 2154 |  |  | passed | 3787 passed, 0 failed |
| 2/13 curriculum coverage | 1 |  |  | passed | 385 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 56 |  |  | passed | 158 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 7 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 9 | 60 | 15% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 11 | 60 | 18% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 234 | 420 | 56% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 10 | 60 | 17% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (5 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 29 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7395 passed, 0 failed |
| 5b/11 art ledger | 11 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 16 |  |  | passed | no summary line |
| 8/13 render smoke | 5 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 13 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 557 | 1500 | 37% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 32 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 205 | 420 | 49% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 33 | 200 | 17% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 55 | 200 | 28% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 110 | 240 | 46% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 173 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 79 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 299 | 600 | 50% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2976 | 5400 | 55% | passed | 161 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 801 | 1800 | 45% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 204 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 570 | 1300 | 44% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 37 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3380 | 6800 | 50% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 453 | 900 | 50% | passed | 6 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 813 | 1600 | 51% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 601 | 1570 | 38% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1711 | 3650 | 47% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 183 | 420 | 44% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 90 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 39 | 90 | 43% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 189 | 420 | 45% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 139 | 300 | 46% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 208 | 480 | 43% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 188 | 430 | 44% | passed | 11 passed, 0 failed |

## Run of 2026-12-16 14:49 UTC

Began 2026-12-16 14:49 UTC and ended 2026-12-16 19:39 UTC, 290 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 2311 |  |  | passed | 3775 passed, 0 failed |
| 2/13 curriculum coverage | 1 |  |  | passed | 385 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 49 |  |  | passed | 157 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 6 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 7 | 60 | 12% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 11 | 60 | 18% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 240 | 420 | 57% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 11 | 60 | 18% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 6 | 60 | 10% | passed | 67 passed, 0 failed (6 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 37 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 1 |  |  | passed | 7377 passed, 0 failed |
| 5b/11 art ledger | 14 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 1 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 19 |  |  | passed | no summary line |
| 8/13 render smoke | 6 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 16 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 569 | 1500 | 38% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 10 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 32 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 20 | 120 | 17% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 205 | 420 | 49% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 34 | 200 | 17% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 56 | 200 | 28% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 112 | 240 | 47% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 173 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 81 | 240 | 34% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 303 | 600 | 51% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2989 | 5400 | 55% | passed | 161 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 802 | 1800 | 45% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 205 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 646 | 900 | 72% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 38 | 240 | 16% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3360 | 6800 | 49% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 451 | 900 | 50% | passed | 6 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 907 | 1600 | 57% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 768 | 1570 | 49% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1785 | 3650 | 49% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 194 | 420 | 46% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 94 | 240 | 39% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 40 | 90 | 44% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 216 | 420 | 51% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 152 | 300 | 51% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 222 | 480 | 46% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 202 | 430 | 47% | passed | 11 passed, 0 failed |

## Run of 2026-12-16 03:51 UTC

Began 2026-12-16 03:51 UTC and ended 2026-12-16 08:31 UTC, 280 minutes in all. Verdict: CHECKS FAILED - read the lines above.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1930 |  |  | passed | 3775 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 385 passed, 0 failed |
| 3/13 spelling and style | 2 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 48 |  |  | passed | 157 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 3 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 6 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 9 | 60 | 15% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 10 | 60 | 17% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 203 | 300 | 68% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 11 | 60 | 18% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (5 seconds) |
| 3j/13 the usage count by model proves itself | 1 | 60 | 2% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 0 | 60 | 0% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 5 | 60 | 8% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 31 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7377 passed, 0 failed |
| 5b/11 art ledger | 13 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 0 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 1 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 18 |  |  | passed | no summary line |
| 8/13 render smoke | 8 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 14 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 563 | 1500 | 38% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 9 | 120 | 8% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 32 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 19 | 120 | 16% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 203 | 420 | 48% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 56 | 200 | 28% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 113 | 240 | 47% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 174 | 350 | 50% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 81 | 240 | 34% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 302 | 600 | 50% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2972 | 5400 | 55% | passed | 161 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 799 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 202 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 515 | 900 | 57% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 36 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3371 | 5000 | 67% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 452 | 660 | 68% | passed | 6 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 914 | 1600 | 57% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 761 | 1570 | 48% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1788 | 3650 | 49% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 193 | 420 | 46% | failed, exit code 1 | 36 passed, 1 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 93 | 240 | 39% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 40 | 90 | 44% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 215 | 420 | 51% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 151 | 300 | 50% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 221 | 480 | 46% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 197 | 430 | 46% | passed | 11 passed, 0 failed |

## Run of 2026-12-15 08:44 UTC

Began 2026-12-15 08:44 UTC and ended 2026-12-15 13:06 UTC, 261 minutes in all. Verdict: ALL CHECKS PASSED.

| Step | Seconds | Limit | Share of limit | Status | Summary line |
|---|---|---|---|---|---|
| 1/13 rules tests | 1626 |  |  | passed | 3763 passed, 0 failed |
| 2/13 curriculum coverage | 0 |  |  | passed | 385 passed, 0 failed |
| 3/13 spelling and style | 1 |  |  | passed | 80 passed, 0 failed |
| 3b/13 the rules audit and algorithms match the code | 39 |  |  | passed | 156 passed, 0 failed |
| 3c/13 the pass packet copies its rows word for word | 2 |  |  | passed | 56 passed, 0 failed |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 5 |  |  | passed | 24 passed, 0 failed |
| 3e/13 the rules test's block runner proves itself | 6 | 60 | 10% | passed | 13 passed, 0 failed |
| 3f/13 the blind read proves itself | 8 | 60 | 13% | passed | 28 passed, 0 failed |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 178 | 300 | 59% | passed | 41 passed, 0 failed |
| 3h/13 the undo-alone tool proves itself | 9 | 60 | 15% | passed | 33 passed, 0 failed |
| 3i/13 the ripple read's manifest proves itself | 5 | 60 | 8% | passed | 67 passed, 0 failed (4 seconds) |
| 3j/13 the usage count by model proves itself | 0 | 60 | 0% | passed | 27 passed, 0 failed |
| 3k/13 the scoreboard proves itself | 1 | 60 | 2% | passed | 11 passed, 0 failed |
| 3l/13 the Stop hook's check proves itself | 4 | 60 | 7% | passed | 17 passed, 0 failed |
| 4/13 lesson lines and pictures | 24 |  |  | passed | 106 passed, 0 failed |
| 5/13 stories | 2 |  |  | passed | 7359 passed, 0 failed |
| 5b/11 art ledger | 10 |  |  | passed | 57 passed, 0 failed |
| 5c/11 pictures | 0 |  |  | passed | 2 passed, 0 failed |
| 6/13 old backups still restore | 1 |  |  | passed | 38 passed, 0 failed |
| 6b/13 updating a folder from a delivered zip | 0 |  |  | passed | 25 passed, 0 failed |
| 7/13 build | 15 |  |  | passed | no summary line |
| 8/13 render smoke | 6 |  |  | passed | PASS - artifact loads and renders its first screen (63687 chars of HTML) |
| 9/13 syntax | 12 |  |  | passed | no summary line |
| 10/13 browser click-through (about twelve minutes) | 549 | 1500 | 37% | passed | 374 passed, 0 failed |
| 10/13 license codes in the browser | 8 | 120 | 7% | passed | 7 passed, 0 failed |
| 10/13 dragging with a desktop mouse | 31 | 150 | 21% | passed | 14 passed, 0 failed |
| 10/13 changing the educator PIN | 18 | 120 | 15% | passed | 13 passed, 0 failed |
| 10/13 the first week tour, card by card, and pages that open at the top | 198 | 420 | 47% | passed | 130 passed, 0 failed |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 32 | 200 | 16% | passed | 25 passed, 0 failed |
| 12/13 dark theme: every word readable, paper screens light | 53 | 200 | 27% | passed | 86 passed, 0 failed |
| 13/13 standalone page keeps its data | 106 | 240 | 44% | passed | 36 passed, 0 failed |
| 13b/13 the scroll cue on a phone lesson | 171 | 350 | 49% | passed | 22 passed, 0 failed |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 78 | 240 | 33% | passed | 18 passed, 0 failed |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 289 | 600 | 48% | passed | 96 passed, 0 failed |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 2907 | 5400 | 54% | passed | 161 passed, 0 failed |
| 13f/13 a game's welcome and its demonstration | 788 | 1800 | 44% | passed | 79 passed, 0 failed |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 201 | 600 | 34% | passed | 160 games at 1 sizes (160 opened, wide font, 43 read after a wrong tap): 0 problems |
| 13h/13 every word in every drawn picture, in both themes | 407 | 900 | 45% | passed | 9 passed, 0 failed |
| 13i/13 the reading lists' Details, in both themes | 35 | 240 | 15% | passed | 10 passed, 0 failed |
| 13j/13 every pre-K line and question on a short phone, in both themes | 3216 | 5000 | 64% | passed | 34 passed, 0 failed |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 414 | 660 | 63% | passed | 5 passed, 0 failed |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 796 | 1600 | 50% | passed | 9 passed, 0 failed |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 613 | 1570 | 39% | passed | 49 passed, 0 failed |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 1739 | 3650 | 48% | passed | 79 passed, 0 failed |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 187 | 420 | 45% | passed | 37 passed, 0 failed |
| 13p/13 a student signed out after fifteen quiet minutes | 91 | 240 | 38% | passed | 15 passed, 0 failed |
| 13q/13 a lesson's look proves itself, screen by screen | 38 | 90 | 42% | passed | 12 passed, 0 failed |
| 13r/13 a question's printed words keep a hyphenated word whole | 211 | 420 | 50% | passed | 4 passed, 0 failed |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 144 | 300 | 48% | passed | 3 passed, 0 failed |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 214 | 480 | 45% | passed | 100 passed, 0 failed |
| 13u/13 a quick look's cover, as a child meets it | 191 | 430 | 44% | passed | 11 passed, 0 failed |

## Older runs, folded

20 runs folded, which began from 2026-11-16 02:14 CST to 2026-12-14 14:18 UTC; each step's median seconds over the folded runs that timed it, and those seconds, oldest first, so the median stays exact as more runs fold in (the 12 newest runs are above, whole).

| Step | Runs | Median seconds | Seconds, oldest first |
|---|---|---|---|
| 1/13 rules tests | 19 | 1125 | 853, 1022, 900, 892, 1125, 1260, 998, 961, 1027, 1001, 1004, 1581, 1754, 2151, 1624, 1247, 2055, 1708, 1763 |
| 2/13 curriculum coverage | 19 | 0 | 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1 |
| 3/13 spelling and style | 19 | 1 | 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 2, 1 |
| 3b/13 the rules audit and algorithms match the code | 19 | 30 | 22, 25, 26, 25, 29, 34, 30, 28, 30, 28, 26, 36, 39, 41, 39, 33, 43, 42, 40 |
| 3c/13 the pass packet copies its rows word for word | 19 | 2 | 1, 1, 1, 1, 2, 1, 2, 2, 1, 1, 1, 2, 2, 2, 2, 1, 2, 2, 2 |
| 4/13 lesson lines and pictures | 19 | 21 | 17, 21, 20, 18, 20, 24, 19, 18, 19, 17, 18, 26, 28, 33, 29, 23, 33, 29, 26 |
| 5/13 stories | 19 | 1 | 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2 |
| 5b/11 art ledger | 19 | 8 | 3, 2, 2, 2, 2, 3, 3, 8, 8, 8, 8, 9, 10, 12, 11, 9, 12, 12, 11 |
| 5c/11 pictures | 19 | 0 | 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0 |
| 6/13 old backups still restore | 19 | 0 | 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0 |
| 6b/13 updating a folder from a delivered zip | 19 | 0 | 0, 0, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1 |
| 7/13 build | 19 | 5 | 5, 6, 5, 5, 5, 6, 5, 4, 5, 4, 5, 5, 6, 7, 6, 5, 18, 17, 19 |
| 8/13 render smoke | 19 | 4 | 4, 4, 3, 4, 3, 5, 4, 4, 3, 3, 3, 4, 5, 5, 4, 4, 8, 7, 5 |
| 9/13 syntax | 19 | 4 | 3, 4, 4, 3, 4, 4, 4, 3, 4, 3, 3, 4, 4, 5, 4, 4, 15, 15, 14 |
| 10/13 browser click-through (about twelve minutes) | 19 | 536 | 526, 539, 533, 533, 537, 541, 535, 535, 536, 534, 533, 542, 546, 548, 541, 536, 96, 551, 558 |
| 10/13 license codes in the browser | 19 | 9 | 9, 9, 9, 8, 9, 9, 9, 8, 8, 9, 8, 9, 9, 10, 9, 9, 9, 9, 8 |
| 10/13 dragging with a desktop mouse | 19 | 31 | 31, 31, 31, 30, 31, 31, 33, 32, 31, 29, 30, 31, 32, 32, 31, 31, 31, 31, 32 |
| 10/13 changing the educator PIN | 19 | 19 | 8, 19, 18, 19, 18, 20, 19, 19, 18, 18, 18, 19, 20, 19, 18, 19, 19, 19, 19 |
| 10/13 the first week tour, card by card, and pages that open at the top | 19 | 201 | 200, 203, 200, 197, 201, 203, 201, 199, 200, 198, 197, 201, 202, 208, 202, 201, 204, 200, 201 |
| 11/13 back button from every screen, and the words in their boxes on every screen it lands on | 19 | 32 | 33, 32, 32, 32, 32, 32, 32, 31, 32, 32, 32, 32, 32, 33, 32, 32, 0, 32, 31 |
| 12/13 dark theme: every word readable, paper screens light | 19 | 54 | 52, 52, 51, 53, 54, 55, 54, 54, 53, 53, 53, 54, 54, 55, 54, 53, 0, 54, 54 |
| 13/13 standalone page keeps its data | 19 | 105 | 79, 78, 79, 80, 82, 84, 108, 105, 105, 105, 104, 107, 109, 111, 109, 105, 109, 107, 108 |
| 13b/13 the scroll cue on a phone lesson | 19 | 158 | 40, 41, 41, 40, 40, 41, 40, 129, 128, 158, 170, 172, 172, 174, 173, 171, 173, 172, 171 |
| 13c/13 the quick look back and Action Items, walked as a student and an educator | 19 | 77 | 24, 24, 24, 23, 24, 24, 78, 78, 78, 77, 77, 77, 79, 79, 79, 77, 79, 78, 78 |
| 13d/13 game breaks, elective stories and Let's Read, walked as a student and an educator | 19 | 276 | 249, 252, 247, 249, 254, 256, 250, 276, 277, 274, 276, 283, 284, 289, 288, 284, 149, 286, 286 |
| 13e/13 question pictures, More Info, the Wonder pictures and the read-along | 19 | 2664 | 2647, 2628, 2611, 2591, 2629, 2624, 2656, 2651, 2664, 2651, 2674, 2798, 2810, 2862, 2887, 2851, 2860, 2860, 2866 |
| 13f/13 a game's welcome and its demonstration | 19 | 794 | 797, 794, 791, 796, 796, 796, 795, 792, 793, 790, 788, 794, 794, 796, 795, 790, 793, 792, 795 |
| 13g/13 every game on the narrowest phone, in a wider font, after a wrong tap | 19 | 201 | 203, 202, 201, 201, 202, 201, 200, 200, 201, 199, 199, 201, 201, 202, 201, 198, 202, 200, 201 |
| 13h/13 every word in every drawn picture, in both themes | 19 | 334 | 361, 343, 259, 334, 356, 331, 334, 290, 315, 254, 254, 330, 351, 442, 390, 312, 459, 422, 438 |
| 13i/13 the reading lists' Details, in both themes | 19 | 35 | 35, 36, 35, 36, 36, 35, 35, 35, 36, 35, 35, 35, 36, 36, 36, 34, 36, 35, 35 |
| 13j/13 every pre-K line and question on a short phone, in both themes | 19 | 1872 | 1848, 1866, 1858, 1872, 1860, 1857, 1861, 1858, 1872, 1868, 2473, 2690, 2745, 2921, 3131, 3090, 3121, 3183, 3193 |
| 13k/13 every drawing on an answer tile, at its edge, in both themes | 19 | 323 | 276, 319, 322, 323, 324, 317, 320, 319, 325, 317, 318, 322, 324, 338, 388, 359, 366, 392, 393 |
| 13l/13 every drawing on the dark theme's lesson paper, at its edge | 19 | 622 | 661, 623, 608, 611, 631, 595, 584, 588, 622, 580, 608, 587, 611, 638, 799, 634, 683, 725, 736 |
| 13m/13 no word under the scroll cue on a short phone, in both themes | 19 | 532 | 545, 519, 496, 514, 531, 504, 501, 500, 528, 475, 535, 532, 570, 606, 783, 570, 613, 612, 617 |
| 13n/13 the grown-up's card on a device with no voice, in both themes | 19 | 1719 | 1489, 1480, 1491, 1709, 1721, 1706, 1694, 1728, 1721, 1682, 1719, 1707, 1706, 1738, 1824, 1724, 1754, 1746, 1739 |
| 13o/13 a browser too old for the app sees a note, and the page uses nothing newer than it names | 19 | 191 | 190, 192, 189, 192, 194, 191, 191, 188, 191, 185, 193, 189, 192, 191, 204, 188, 191, 191, 186 |
| 13p/13 a student signed out after fifteen quiet minutes | 19 | 91 | 91, 92, 91, 91, 92, 92, 92, 90, 91, 90, 92, 91, 91, 92, 95, 91, 91, 92, 90 |
| 3d/13 no floor, count, wait or limit loosened without its DECISIONS line | 19 | 4 | 7, 2, 4, 4, 4, 5, 4, 4, 4, 4, 4, 5, 6, 6, 6, 4, 5, 5, 6 |
| 3e/13 the rules test's block runner proves itself | 19 | 5 | 2, 4, 4, 3, 5, 5, 5, 4, 5, 5, 4, 6, 6, 8, 8, 6, 8, 7, 7 |
| 3f/13 the blind read proves itself | 19 | 8 | 2, 2, 2, 2, 2, 3, 8, 8, 8, 7, 6, 9, 11, 11, 9, 7, 12, 10, 8 |
| 3g/13 the planted-defect set builds, leaks nothing and scores as it must | 19 | 133 | 85, 110, 102, 87, 98, 108, 130, 128, 136, 127, 133, 149, 156, 167, 191, 148, 167, 199, 197 |
| 13q/13 a lesson's look proves itself, screen by screen | 19 | 31 | 30, 29, 29, 30, 31, 30, 31, 30, 30, 30, 31, 37, 39, 38, 42, 38, 0, 38, 38 |
| 13r/13 a question's printed words keep a hyphenated word whole | 15 | 168 | 158, 156, 157, 157, 158, 151, 162, 168, 188, 204, 222, 205, 212, 213, 208 |
| 3h/13 the undo-alone tool proves itself | 13 | 9 | 9, 9, 9, 9, 8, 10, 10, 11, 10, 9, 10, 9, 9 |
| 3i/13 the ripple read's manifest proves itself | 13 | 4 | 4, 4, 4, 4, 3, 5, 5, 5, 3, 4, 6, 4, 4 |
| 3j/13 the usage count by model proves itself | 13 | 1 | 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 1 |
| 13s/13 a print question's drawings: each word inside its outline and each picture at its size, in both themes | 13 | 142 | 137, 134, 137, 134, 141, 140, 148, 144, 161, 142, 145, 145, 144 |
| 3k/13 the scoreboard proves itself | 9 | 0 | 0, 1, 0, 0, 0, 0, 1, 0, 0 |
| 3l/13 the Stop hook's check proves itself | 9 | 4 | 4, 4, 4, 5, 5, 4, 4, 5, 5 |
| 13t/13 each record kept in IndexedDB, moved once from localStorage, and the Home Screen note | 9 | 221 | 169, 221, 229, 226, 252, 224, 217, 216, 215 |
| 13u/13 a quick look's cover, as a child meets it | 5 | 194 | 216, 193, 194, 194, 192 |
