# The algorithms, in plain terms

Everything numerical the product does, explained so that a person, or a model, can
check it against the code in `src/logic.mjs`. Where a number is a choice rather than a
law, it says so.

## The record

The only stored truth is a list of events per student: `lesson_viewed`,
`attempt_completed`, `wonder_answered`, `courses_enabled`, `progress_reset`,
`module_reset`, `looped_back`. Events are only ever appended. Every number on every
screen is recomputed from this list each time. A reset is an event too: derivations
ignore what came before the latest reset, but nothing is deleted. A lesson's own reset
(`module_reset`) starts that lesson again, and since pass NQ every reader of that
lesson's progress (its row, its confidence, its lines on Who Needs Help, Practice so far
and its story) leaves out what came at or before it, through one reading
(lessonResetTimes and clearedByLessonReset), as the report's row always did; the
student's activity, the Wonder cadence, question choice, the dated practice review
history, the quick check's one try and an educator's unlock still read the whole record
since the latest full reset.

## Questions

Each module names a list of generators. A generator takes a seeded random source and
returns one question: a prompt, the choices, the answer, and an explanation, all
computed by arithmetic. The seed comes from the time the round started, so two
students, or the same student twice, get different numbers. The test suite runs every
generator through 300 seeds and re-derives the answer independently from the question's
own words, so a generator whose answer is ever wrong cannot ship.

Two questions are the same question (questionKey) when their setup, wording, picture and answer are the same; the wrong
choices are left out on purpose (pass IU), so a round never asks one twice with another wrong choice. Since pass NA a question
that says its pictures' names in the buttons' order keys on its setup without them (keyStory), since the names it says are its
wrong choices said: until then Think of a word's banks never stopped making new questions in the rules test. Since round two's code read pass MY's four banks that say their pictures' names do too (Two words make one's three and Clap the beats' same number), whose keys had counted every wrong choice said, 216 to 669 keys for 12 questions, and 432 for 30 in Clap the beats' same-number bank, and a question that says its pictures' names says them in the buttons' order.

A round is `questions` core questions (default 5, settable per module) plus, once
another lesson is passed, memory-check questions from lessons already passed (a passing
round, a placement past it, or a clear Quick Review after Move Forward; progress.passedIds):
two once two other lessons are passed, one while only one is (CONFIG.REVIEW_QUESTIONS_PER_ATTEMPT,
two since Mastery v2). A lesson moved past and never passed gives none. Until pass MY this line
said one.

## Mastery

A round is passed when `coreCorrect >= toMaster` (4 of 5 through grade 5, 7 of 8 from
grade 6 and 8 of 10 from grade 9, unless a module or course sets its own: `moduleRules`).
A pass is per round, never accumulated across rounds, and opens what needs the lesson;
the star, mastery, is a second pass on another calendar day (Mastery v2, 2026-09-14).
For pre-reader courses, a student retries a wrong answer until right, and `correct`
records whether they were right first time, so retrying does not inflate a pass. (Until
pass MZ this section said a round "counts as mastered", from before Mastery v2.)

Every kind held (pass OL, Mikey's answer to Q157, "Q157 - B"; tried on one lesson first,
Which holds more?, the one module marked `kindsHeld`). A pre-K round asks one question of
each of a lesson's five kinds, so under four right of five a child wrong on one whole kind
every time passed every round. In a `kindsHeld` lesson a round passes only when it has
enough right answers and every kind it asked was answered right at least once
(`kindMissedWhole`, read from the round's own results). A kind missed in the round's first
four places is asked again, a different question of the same kind, in the last place
(`reaskSlot`, from the spare questions `buildAttempt` makes), so the round stays five
questions. The kinds missed in the lesson's last round are asked first in the next
(`kindsMissedLast`). Read on 300 seeds by the rules test: a child who knows the lesson
passes every round; a child wrong on one whole kind passes none, where four right of five
passed every one; a child who slips once passes when the slip is in the first four places
and does not when it is the last question, since a kind asked once and missed cannot be
told from a kind not known. That last-place cost is the trial's price, and what the trial
is meant to show before every pre-K lesson takes the rule. By pass OL's Fable read (3,000
rounds each), a child who knows the lesson and slips 5, 10 or 20 percent of the time passes
93.6, 85.6 or 66.3 percent of rounds, against 97.6, 92.1 or 74.4 by four of five alone. A
child wrong on one kind who also slips elsewhere can still pass a first round now and then,
when the re-ask takes the place that kind would have had (5.0 to 7.1 percent of first rounds
by the same read, against 23.9 to 65.3 by four of five alone); the next round asks the
missed kinds first and then the kinds the last round never asked (`kindsMissedLast`). The
rule holds rounds from December 17, 2026 (`KINDS_HELD_FROM`): a round finished before it
keeps the pass it earned. The educator's story says why a round at the mark was not a pass,
and the report's definition of a pass names the trial lesson.

## What is open

A module is open when every gating prerequisite is passed once or moved past
(`moduleStatuses`; until pass MZ this section said mastered, from before Mastery v2).
Prerequisites are the module before it in its course, unless the course is `linear:
false` (pre-K's courses), plus anything in its `requires` list, which may cross courses
and grades. A prerequisite from another course gates only when that course is assigned
to the student; placement above it is the educator's call, and an educator can open a
locked module by hand. Loop-back still uses the full list. The graph is checked for
missing links and loops; a loop would lock a student out forever.

Since pass MZ (Mikey's answer to Q84, "Q84 - B") each pre-K lesson's `requires` names the
lesson its ideas build on, or none, and its `requiresWhy` says why (every lesson that names one,
or named one in pass MY), naming each lesson it requires by its title; since pass MO each new pre-K lesson had named the lesson built just
before it. A lesson pass MY delivered names only a lesson it needed then, directly or
through the lessons those needed, so no lesson open for a child who followed the gates
locks; the rules test walks 300 children through pass MY's gates to prove it. Where the
lesson an idea builds on was not one it needed in pass MY, so a child can have it open with that
lesson not passed, the lesson names none and says so (Big and small, whose size words Big and
little teaches). Two kinds of educator action can still lock one of the ten lessons that now name another lesson: a lesson on its old path (its old prerequisite, or a lesson that one needed, as Words that change is for Count the words) was opened by hand (Unlock it anyway) and then passed, or moved past with Move Forward, while the lesson it now builds on never was; or the lesson it now builds on was erased (Yes, erase it) after the old one was passed. It opens again when the lesson it builds on is passed or moved past, or when the educator opens the lesson itself by hand; opening the lesson it builds on by hand does not open it (round one's code check, widened by round two's final read, pass MZ; Mikey kept it so in pass NA, his answer to Q87, "Q87 - A", rather than add a second way in that only the gate reads).

**A course that became two (pass QV).** Grade 1's Numbers to 120 is two courses now, Numbers to 120 (`numbers-1`) and Adding and subtracting to 20
(`adding-1`), and `COURSE_SPLITS` names the pair. What is assigned is still read from the record: a setting written before there were two, which assigns
the first and says nothing of the second, is read as assigning both, and nothing is written into the record. A setting written since then that leaves the
second out says so (`without`), so an educator can turn it off and it stays off. Finishing the first opens the second (`coursesToUnlock`). A child
who finishes a course of that grade waits for both before the next grade's course in that subject opens, and a course below them opens the first, never
the second. Where an educator turned the second off, the higher grade does not wait for it, and a child in a higher grade already waits for neither.

**The next course (pass QV).** Finishing a course opens its next one, once. The courses of a subject stand in one line (`subjectPath`): grade by grade,
and inside a grade in the order the screens list them, a second half right after its first. The next one is the first course after the finished one
that belongs to the same grade and that the child did not have when the course was finished, else the first course of the next grade up. If that one is
on already, nothing opens. A course finished by a quick check, or by an educator's mark, opens its next one at the next round, unless a higher grade's
course in that subject is on by then. So a child who
comes up through math gets Numbers to 120, then Adding and subtracting to 20, then Shapes, measuring and graphs, then grade 2. Until pass QV a
finished course was looked at again after every later round, and each round opened one more course. Now passing a finished lesson again opens
nothing, and a course an educator turned off is not opened again by a round that did not itself finish the course before it.

## Loop-back

After `LOOP_BACK_AFTER` (2) failed rounds in a row on a module, counted since that
lesson's own reset (pass NQ), the nearest prerequisite (the last its list names,
`loopBackTarget`) is reopened for a check and the student is offered it as the one thing
to do. A `looped_back` event records it. Re-passing the prerequisite clears the routing.
The number 2 is a judgment: one miss is normal, three is too long to wait. In pre-K the
prerequisite is the lesson the lesson's ideas build on (Q84, pass MZ), and a lesson that
names none never loops back: after four failed rounds the educator gets its Action Item.
Since pass NQ, Who Needs Help's reason after one miss names the same lesson a second miss
would loop back to (`fundamentalsOf` is `loopBackTarget`'s lesson), and names no route for
a lesson with none.

## Confidence, 1 to 5

The score reads the lesson's history since its own reset (since pass NQ; until then a
lesson reset to 0 attempts kept its score). Starts at 1 once a module has been
practiced. A pass adds 2, even before its star (the star is a second pass on another
day). A perfect latest round adds 1. Either the latest eight answers in its own rounds
all correct, or 80 percent or more right on two or more of its questions that have come
back, adds 1. Half or more of those returning answers wrong takes 1 away; memory checks,
checkpoints and practice reviews are counted together. The score stays between 1 and 5.
Two or more wrong answers under four seconds each in the latest round name the module,
when its course is assigned, under signs of guessing on Who Needs Help, and time never
changes the score. The numbers are judgments chosen to be easy to explain. Until pass NQ
(round one's code reads) this paragraph said mastered adds 2, gave the point for any
eight correct answers in a row and for memory checks alone, left out the point taken
away, and named a "guessing?" note that no screen shows.

## Timing

Every answer records milliseconds from the question appearing to the answer being
checked. The report compares the median of the latest round against the student's
median everywhere else. A latest round under 60 percent of their usual pace is called
out, and combined with quick wrong answers is read as guessing; nothing is said of pace
otherwise. Until pass NQ (round two's fixes) every other round was called a normal pace
for them, a round three times slower than usual and one with nothing to compare among them.

## Memory checks and spaced repetition

Once a module is passed (its first pass since Mastery v2; before it, the one pass was the
star), its questions reappear as the memory-check questions in later rounds, from the same
course or any other (Memory checks, below, says how they are drawn). They never affect the gate. Their results feed the confidence score
and the transcript. A memory check comes whenever a later round happens; the Quick Review
comes by the calendar, 21 calendar days after a star, and the checkpoint by count, after
every fourth lesson passed, for a student with no early-years course left unfinished
(both below). Until pass MY this paragraph said the
interval schedule was still to come.

## Reflections

A reflection is offered once `WONDER_EVERY` (2) different modules have been worked since
the last one was answered, pass or fail: each module counts once however many rounds it
took, so two rounds of one module are not enough, and a module passed twice to earn its
star does not count double (Mikey's rule, restated 2026-09-28). Each question carries a
theme (world, failure, feelings, ups-and-downs). The pool is every question still on (since pass NJ every question starts on and the school can turn any off; until then, every approved question) written for this course or for
this course's stage (early, growing, teen, grown), so courses share a pool. The order
(nextWonder): after a rough patch since the last answer, a round not passed or
`MISS_STREAK` (3) misses in a row inside one, the failure and feelings questions come
first and the ups-and-downs ones next, ahead of the rest; then, within each of those, a
question still resting comes last, then the one whose theme was met longest ago
(a theme never met first), then the one answered fewest times, then the one answered longest ago, then one written for this
course before one its stage shares, then one its stage shares before one written for
another course, and among those one for an earlier grade or this one before one for a
later grade (since pass QZ, so a child in pre-K is not asked about a class vote, a grade 2
question, while one of her own or a shared one waits), and questions tied on all of these
keep the order they are written in. A question rests from the time it is answered. From pre-K 3 to
grade 2 it rests until `WONDER_REST` (100) other questions have been answered, about 200 lessons
worked, so the four themes take turns and a question met once can come back before every
question of another theme has been met (pass RB, Mikey's answer to Q171, "Yes, take turns by
theme"), but never while its own theme still has one she has met fewer times. After a rough
patch there, a failure or feelings question comes first however lately it was met, and an
ups-and-downs one only once it has rested. From grade 3 up a question rests until every new one has
been answered, the order every grade had until pass RB, since those stages hold only 10 to 14
questions on hard days. With every question on, a young child who earns every star waits at
least 316 other questions, about 630 rounds, for one to come back; after bad rounds only, at least
160 for a failure or feelings one and 100 for a hard-days one. So the questions rotate rather than repeat. Until pass NQ (round one's code
reads) this paragraph said a reflection came after every two finished rounds and put the
theme met longest ago first. Pre-readers only ever draw questions that carry short spoken
voices (`simple`, four since pass MH). No question is offered more than `WONDER_MAX_REPEATS`
(2) times to one student; when every question in the pool has reached that, the
reflection is skipped. A pre-reader's round that finishes a course goes to the course-finished page, which ends at home
(pass MF), so a reflection due after that round waits for the next finished round; it stays due (Mikey kept it in
pass MG, Q25: "keep it"). A pre-reader hears the question and its choices, taps one, and then hears its two short
voices and, since pass MG (Q10), its closing line, one card each (wonderPreReaderCards).
Since pass MH every early question carries four short voices, so a pre-reader hears all four, Frederick, Chloe,
Georgette and Mike, and then the closing line, one card each; the closing card's title is PONDER_TITLES[n], picked by
ponderTitle from the question and the number of Wonder questions the child has answered, so one visit always shows the
same title and the next question another.

## More Info: why a wrong choice does not fit (pass MH)

A choice question may carry whyNot, for each wrong choice its name and why it does not fit, and alsoRight, more right
examples. choiceInsight(q, picked, before) puts the choice just tapped first and the others after it; whyNotClause names
the tap: "which you just chose" for this tap, "which you chose once before too" when it was also tapped on one earlier
visit to this very question, and "which you have chosen a few times now" after two or more; a choice tapped only on earlier
visits is "which you chose once before", or "which you have chosen before" after two or more. choiceHistory(events, q) finds those earlier taps in the active log only, skips any round at or before
the lesson's own latest reset, and counts an earlier round only when the question made again from its seed has this
question's questionKey, so the same words over another setup are another question. A pre-reader's wrong taps before the
right one are kept with the result as missed (missedPicks: only choices the question offered, each once, never a tracing
or anything typed). After a wrong tap a pre-reader hears the reason and "Have another try." (preReaderWrongWords), unless
two or more choices are still open and the reason names something of the answer the question has not said itself
(whyNotNamesAnswer: the answer's words, numbers as words, sizes and their kin both ways, plurals, a letter by its
capital); then "Not that one. Have another try.", since a voice never answers a retry for the child. Since pass MJ it is also
held back while it names another wrong picture still open that the question did not name (whyNotNamesOpenWrong: "Block
rhymes with rock" leaves only the answer), and since pass MK while a twin of the tapped picture (the same picture twice, or the same shape in another look) is
still open, since any reason the tapped one gets rules out its twin; the reason waits in More Info.

## Two celebrations a course (pass MH)

courseCompletedBy(progress, course, event) is true for the round whose pass first completes a course, every lesson
passed once: a round that passes a lesson never passed before when every other lesson has been, or a Quick Review's clear
fresh try on a lesson moved past and never passed. A lesson placed by a quick check, or starred by a review, completes
nothing, since placing is not doing every lesson; a course completed that way opens its long story on the shelf without a
party. courseFinishedBy is the round that earns the last star, as before. courseCelebrationStage names the stage a round
earned, complete or mastered (mastered when both happen at once), and celebrationStory picks the story: the course's long
story for the first, its next long story (MASTERY_STORIES) for the second, or the first again while it has none.

## Placement

A young learner (any early-years course still unmastered) is offered no placement check;
the early-years grade picker explains why and what a child should already be comfortable
with. A student who came up through the early years, with any early-years lesson mastered,
is offered none either: each subject that would ask starts at the beginning, the band's
first grade with nothing placed, its courses switched to that grade (the screens' cameUp
effect and skipPlacement). Anyone else is offered a check in Math, Reading and Science,
for each subject with grades in the student's band that is not yet placed or practiced:
four questions a grade (`PLACEMENT_PROBE`), three right to clear it (`PLACEMENT_TO_CLEAR`).
It starts at the grade the student was added at, or the band's first, climbs through the
band while each grade is cleared, and steps down, below the band if need be, while none
is. The student starts at the lowest grade not cleared, with every module below it placed
(passed for gating, never mastered). It applies at once, so a new student never faces a
blank screen, and it is skippable (Start at the beginning). Quick checks then let a
student skip single modules.
Corrected in pass NQ: this section said placement was designed and not yet built, that it
stopped after about a dozen questions and placed one notch conservatively, and it left
out the student who came up through the early years (found by round three's whole read of
RULES-AUDIT); the code has been built since and has no notch (RULES-AUDIT section 7's
placement row, corrected under Q85 in the same pass).

## The class view

Each student's need score: 3 per module they are stuck on (two or more misses in a row
with no pass since, not moved past), 2 per loop back, 2 per module with a guessing flag,
1 per mastered module whose confidence is 2 or less, 1 per lesson missed in the last
checkpoint, 3 per lesson stuck after a practice review, 1 for lessons a review reopened,
1 for lessons moved past, 1 for lessons missed once, 2 if assigned work has never been
started, and otherwise 1 plus one per week idle (capped at 3 extra) after seven days
without practice. Five or more is "needs help now", two to four is "keep an eye on". The
weights are judgments: one stuck lesson (3) counts as much as two weeks idle (1 plus 2),
and from three weeks idle (4) an idle student ranks above a student stuck on one lesson
with no loop back (3; with one loop back, 5, needs help now) (corrected in pass NQ, round
three: this line said a stuck student always outranks an idle one).

A row's Next up and the weekly note's come from one rule, nextUpModule (pass NQ): the first
lesson of an assigned course, in the report's order, that is not mastered, not moved past by
the educator and is open now and not yet passed, so the two never name different lessons,
and the note leaves its Next up out when that lesson is already under Still practicing. The
report's order is the one its Assigned now list draws (byGradeOrder, since pass NR): grade
by grade, beginner first, then subject, then the course's title, two courses alike in all
three kept in the course list's order, and each course's lessons in their order. Until pass
NR it walked the report's rows, which are sorted by course id, so a child given pre-K 3 and
pre-K 4 Math read "Next up: Colors", a pre-K 4 lesson, while seventeen pre-K 3 lessons were
open. Like every lesson a row names, Next up carries its course when another assigned
lesson has the same title (RULES-AUDIT section 7, a lesson named in a sentence).

A row that scores five or more says why it is near the top in one sentence, "... but N
things need attention right now". Since pass NR, N counts each lesson the row's reasons
flag (stuck, stuck or reopened after a practice review, moved past, missed once, guessing,
missed in a checkpoint, or shaky), the loop backs once and the days away once, so five
reasons read five things and two stuck lessons on one line read two. Until then it counted
stuck, guessing and shaky lessons and the loop backs only, so a row could read "1 thing
needs attention" above five reasons. A row scoring two to four reads "N mastered so far; a
couple of small flags, nothing urgent."

## Tracing

A letter is a list of strokes (its lines), each a list of points on a 100 by 100 grid. A
drawing matches when every sampled point along every stroke has a drawn point within 14
grid units, and at least 70 percent of the drawn points lie within 20 units of the
letter. The first rule forgives wobble but not a wrong shape; the second rejects a
scribble that happens to cover everything. A numbered dot picture must also be joined in
order: dot 1 reached before dot 2, and so on.

One line at a time (pass MN, Mikey's answer to Q49, Claude's (d)). The pad shows one
line's starting dot and arrow at a time, in the order the lesson's demo draws them, and
the next line's dot and arrow appear once a line is traced (traceLineState). Each point
of ink belongs to the line it is tracing: a finger touching down goes with the line whose
dot is nearest, and it stays with that line through a wobble where two lines meet,
handing over only when another line has been nearer by more than 4 units for 3 points in
a row. Without that, small a's circle would cover its short stem, which lies within 14
units of it, and the pad would never show the stem's dot. In pre-K the order is guided
and nothing fails. From kindergarten up, a line traced only from its end back to its
start does not count: the pad clears it the moment the finger lifts and the voice says
"Start at the green dot and follow the arrow." (a closed line traced the other way starts
at its dot, so the words name the arrow too). traceMatches holds the same rule for a lift
the pad never heard. The order of the lines is never failed, at any grade.

How a line's direction is read (traceDirections). The finger's places along a line,
smoothed over five points (fewer at a run's two ends), are split into pieces wherever the
finger turns back more than 10 units along it; less is a wobble. A place that leaps more
than 12 units along the line beyond the finger's own step starts a new piece, and when the
finger goes over to another line, the points at the end of its run that were already
nearer the new line go with it. A line counts as traced one way once the pieces that run
that way in one stroke of the finger cover half of its judged length together (since
round two's code check: a sway at a sharp corner cut a forward line into pieces, none of
which reached half alone), a closed line's stretches counted once a lap (since round
four's code read: O traced the other way a third of the way, off the line and back over
the same stretch, had counted twice and read as over half). A finger that touches down on
a dot two lines share is taken to the line it moves along next: its first point more than
4 units from the dot, past any rest or one-unit wobble there (rounds four and five: a
resting finger repeats its first point, and the pad keeps whole units). A stretch of a line within 4 units of another line is not judged, since
either line could be meant there, and a line with less than 12 judged units (the dot of
i) is never judged. A piece that turns straight back along the line the finger just went
forward on is a retrace, the way n, m and h go back up their stem to start a hump, never a
line traced from its end. A line is cleared only when it was traced backward and never
forward. These numbers were tried on every shape with traces drawn forward, reversed, in
one stroke of the finger, with handwriting's retraces, overshooting a dot, colored back
and forth and wobbling up to 5 units, and no forward trace was ever cleared; since round
one's code check also at a finger's paces (3 units a point is an ordinary pace, 12 or more
a flick). At one pace the first version cleared a closed shape traced there and back,
passed a line traced quickly from its end, and stuck the pad's next dot on eleven shapes;
the rules test holds all three at four paces each: forward traces with every point
jittered, line by line and there and back, at 1.5, 3, 5 and 8 units a point; every judged
line traced from its end at 1.5, 3, 5 and 13; and the next dot at 1.5, 3, 4 and 8. Jitter
point by point never cuts a corner, so since round two's code check the rules test also
traces the curve the pad draws (strokeSegments, in logic) with a smooth sway, as a child's
finger moves: five units at 1.5, 3, 5, 8, 12 and 16 units a point, four with every point
jittered at 8, 12 and 16, and the next dot with a three-unit sway at 8, 12 and 16. A few
lines traced from their end with a three- to four-unit wobble still pass (q's and a's
short stems, z, A), since telling them from a wobble would fail forward traces.

Rounds (pass MN, Mikey's answer to Q50, Claude's (b)). A round traces every letter, mark
or shape its lesson teaches before any comes again, where before each trace picked its
letter at random, and a longer round traces them once a set (a triple dose of three
letters, three sets). A Quick Review of a lesson that mixes traces and choices keeps a
round's share, three traces and two choices. Each of First Sounds and Letters' three tracing rounds is three traces,
one of each of its lesson's letters, and two choice questions among the same three: the
letter the voice says, and the letter found by its lines ("Which letter goes down, then
across the bottom?"). The two ask about two different letters while they can, in a round
and in its Quick Review, so the second is never answered by the first (round one's screen
check: 212 of its 600 rounds, and 177 of the rules test's 600, asked one letter twice);
every other lesson draws as before. A new set of traces never opens with the letter just
traced, so one letter never comes twice in a row while another can, in a round, a triple
dose or a Quick Review, which traces in sets the same way (round two's code check: "i k t
t i" in a round; round four's alignment read: "k i t t k" in a Quick Review); and, as in a
round, a Quick Review's trace bank with nothing new hands its turn to the lesson's other
trace banks (round five's code read: "r m k z r").

A round asks about each word once while it can (pass MY). A question names what its explanation answers for
(aboutWords: a word made of two words, a word whose beats it asks, a sentence whose words it counts, and since pass NA a word
whose first sound it asks and a word with its mate, each word named on its own: round one's code check found keys of two and
three words, sock sun and map sock sun, that no other question could meet, so the echo went unseen, and with each word its own
Sun and sock's eight drawn words, sun and sock and moon and map the only words of their sounds, asked about one word twice in 42
of the rules test's 600 rounds; it draws soap and milk since, words its lines already say, and reads 0, 1 and 2 of 600 rounds,
screen rounds and Quick Reviews, Think of a word 1, 6 and 2 and Put the beats together 0, 0 and 0, and since pass NF's handoff, below, every lesson that names its words 0, 0 and 0; an earlier explanation can still name a later question's answer word, in 247 of 2,000 Sun and sock rounds and 106 of Think of a word, since a question's answer stays out of its aboutWords by design: named too, it would have a round ask about a word twice in 1,456 of 2,000, round two's code read), and a round, and
since pass MY's round two a Quick Review, draws another question while one can be found rather than ask about a word
it has asked about, since the first explanation answers the second ("Yes. Bird and house make birdhouse." before
"Which word do you hear in birdhouse?"). Since pass NF a question its own bank cannot draw without an echo hands its turn to the
lesson's other banks that are not traces, as a bank with nothing new does, in a round and in a Quick Review, the first whose question
neither repeats nor echoes taking it: Hear it in a word asks its yes or no about H and W alone (round one's lesson read), so once its
letter and sound questions had asked about H and W, the yes or no could only ask about one of them again (58 of the rules test's 600
rounds, 77 of the screen's and 58 Quick Reviews). The handoff costs time once every word is used: each later echo then tries
every other bank forty times and keeps the echo when none is free, so a pre-K lesson that names its words builds a triple dose three to
five times slower than before (Spaces between words 24.4 milliseconds where it took 8.0, Two words make one 12.7 where it took 3.0, 27 at
the most, on the two-CPU machine pass NF's code read timed it on); a round with no echo draws exactly as before, and every round and
Quick Review the handoff changes had an echo before and has none after (the code read, every module at seeds 1 to 200). Since round two's code read a round's turn goes only to a question that names what it asks (its words, or what it asks the first of; in a tracing lesson with choice questions, any choice question): a question that names nothing never echoes, so it took every turn the others handed on, and in a triple dose built after two rounds of one dose Words in a sentence's yes or no, whose three such questions are each answered Yes, came 4.31 times in 15 and a child who always tapped Yes scored 78.8 percent on it; with the rule it comes 3.00 times and reads 71.1, its own lean with no handoff 70.2 (EARMARKS A112). The rule changes no round of one dose and only four lessons' triple doses, and gives back 1.5 of the 19.4 echoes the handoff takes out of a triple dose summed over the 29 lessons it reaches, where the read's first fix, a bank's share of the round, gave back 7.5 and read 73.0; a Quick Review keeps the handoff without it, where it changed none of 6,555. In a round as the screen builds it, the prompts of the last two rounds are
avoided for ten tries, and the echo keeps twenty tries of its own after them (round two's code read: with both in the
first ten, 48 of 2,000 rounds of Two words make one asked about one word twice; then 6, and 0 since pass NF's handoff). A wrong tap's reason may still
name a word a later question asks about: a child hears it only after tapping that wrong choice, and the later question
is then a retest after the correction.

## Backups

A backup is the roster, every record, and the educator's settings, in one JSON file
with a version number. Restore merges: students by ID, events joined without
duplicates, settings unioned. Restore can only ever add. A fixture file from each
format version is kept in `tests/fixtures` and must restore forever.
Since pass OA (Mikey's answer to Q135 (a)) the file is written compact, each
top-level part on a line of its own (backupText), the app's name and the
recovery code first; restore reads either form, and a fixture of each is kept.

## Memory checks (updated 2026-09-13)

A round asks two memory-check questions (buildAttempt), each from a lesson the student has
passed, in any course (the screen hands in progress.passedIds; until pass MY buildAttempt named the list
masteredIds, from before Mastery v2, when one pass was the star). The first: while a
missed Quick Review has reopened a lesson, a starred lesson that lesson requires seven times in
ten (probeIds); otherwise a passed lesson with a question missed in the last month, in its own
rounds or as a memory check, six times in ten (recentMisses); otherwise an earlier passed lesson
in the same course six times in ten; otherwise any passed lesson. The second: any other passed
lesson. Each picks a module at
random, then one of that module's question kinds, so a lesson's share of memory checks
follows how many lessons there are, not how much each teaches. Neither affects mastery of
the current module. Mastery v2 (see DECISIONS.md) raised this to two checks a round and
added the checkpoint after every fourth module; until pass MY this paragraph still said it
would.

## Checkpoints (2026-09-14)

After every fourth passed module (checkpointDue), and only for a student with no early-years course (pre-K to grade 2)
left unfinished (the screen offers none to a young learner, its gate in ui.jsx), buildCheckpoint draws eight questions from
passed modules (cycling through them, never repeating a question). makeCheckpointEvent records
per-module results. refresherIds returns modules missed in the latest checkpoint and not passed
since; computeConfidence counts checkpoint misses with memory-check misses, and a return that
is half missed or worse costs one point. A checkpoint never changes a pass or a star.

## The Quick Review and Move Forward (passes LF to LR; called the light review, then the quick look back, before pass LP)

The fourth exposure. A lesson is met in the lesson, in the practice that masters it, in memory checks inside later rounds (labeled "A question from an earlier module" since pass LQ, so they are not mistaken for this), and in the Quick Review weeks later, which decides whether the lesson is worth teaching again. Every rule here is held by tests; the full rules and the exact words on screen are in docs/RULES-AUDIT.md sections 7a and 7b, and tests/docs-sync.test.mjs fails if either doc stops matching the code.

**Schedule** (`lightReviewState(events, moduleId)` gives each lesson a stage and a due time):
- first: 21 calendar days after the lesson's star (LIGHT_REVIEW_FIRST_DAYS). Calendar days, not days logged in (Mikey, pass LK), because forgetting runs on the calendar.
- done: after a review passed clearly (four or five of five); no more reviews.
- retry: after a review nearly passed (three of five), another review 7 days later (LIGHT_REVIEW_RETRY_DAYS), opening with the kinds of question missed.
- reopened: after a review missed (two or fewer); nothing is due until the lesson is passed again, which earns a new star and restarts the schedule.
- moved: after Move Forward on a lesson stuck after its review; closed, with the star, the gate and the memory checks standing.
- fresh: a lesson moved past before it was mastered comes back 21 calendar days after the move; a clear pass earns the star (deriveProgress), a near pass retries 7 days later, a miss tries again 21 days later.

**The queue** (`lightReviewQueue`, `lightReviewDay`, `lightReviewDue`): every review that has come due waits, oldest first, counted as due from the start of its day, for lessons the student can see. The rule is one function, `reviewIsDue(dueAt, now)`: due from the start of the device's own day its date falls on, and on every day after until it is taken; since pass NR the queue and View progress read it alike (round one's code read), and a date in an educator's sentence is the device's own day too (`describeDay`, `niceDate`), where it had been the UTC day, so a move at 9:30 PM Central on November 11 read "November 12". At most two a day (LIGHT_REVIEWS_PER_DAY = 2): whenever two are due both are offered at the start of the day and taken back to back; a third waits for the next day. A day the student does not open the app costs nothing.

**The student's day.** When a review is due the overview opens on the start-of-day card, "First, A Quick Review" (or "One More Quick Review" for the second of two after a break), naming the module or both modules, with the speaker icon for an early learner and an x to exit; the lessons appear when the reviews are done. A review is five questions from the lesson's own bank with no repeats, headed "Quick Review" over "Question 1 of 5". The result never says fail.

**Stuck, two kinds, one ladder** (`lightReviewStuck` after a missed review, `neverMasteredStuck` for a lesson never mastered): counted from the missed review or from the last pass on the lesson, two misses (the app then loops back to the lesson before it), then two more misses with no pass in between. A lesson with nothing before it to loop back to is stuck after four misses. Until then the app works alone and the educator is not asked.

**Move Forward** (from the Action Item popup; `actionStuckItems` lists both kinds, one item at a time, stuck lessons before papers): one `moved_forward` event, nothing rewritten. After a review: the review closes; the star, the gate and the memory checks stand. Before mastery: no star (`perModule.movedPast`); the gate counts the lesson, so the lessons after it open (`moduleStatuses`; the gate also follows course order); the lesson stays on the student's list, open to practice, and returns as a fresh try. There is no switch to turn reviews off (Mikey, pass LF).

**View progress for a lesson moved past** (`moduleStory`, since pass NR: the screen read's SHOULD CONSIDER 3 and round one's code read). It says "<name> was moved past this lesson before mastering it<gate>. It stays on <name>'s list as not yet mastered and comes back as a practice review for a fresh try<day>." The gate clause is read from the gate itself (`moduleStatuses`, `gatingPrerequisites`): each assigned lesson that needs this one is read as the gate reads it now and with the move taken out, and the clause takes one of four forms. None, when no assigned lesson needs it, when the lesson was passed before the move, or when the lesson that needs it was opened by hand. ", so the lesson that needs it is open" when the move opened the one lesson that needs it, and ", so the lessons that need it are open" when it opened several. ", which counts for the lesson that needs it as a pass does" (or "for the lessons that need it") when one of them is still locked behind another lesson, as Teen numbers is, where Writing numbers also waits on Bigger and smaller to 100. The day is the fresh try's, three weeks after the move or a week after a bare fresh try: " from December 2" for a day still to come, ", which is due today" on its very day, whether its hour has come or not (`reviewDueToday`, since round two's fixes, where on November 16 it had said "which has been due since November 16"), and ", which has been due since November 1" for a day gone (`reviewIsDue`). A lesson a practice review reopened reads: "A practice review reopened this lesson, so it is back for a full round, its story offered again. The lessons it builds on come back in the next rounds' memory checks, and passing it again starts its practice reviews over. The star stays."

**What the educator reads** (Mikey's style: explanatory, varied sentence lengths, no jargon; titles in title case): `lightReviewHistory` lists every review, every Move Forward and every lesson stuck now, each with its date, newest first; the report shows the newest two, with a History link for the rest, and the section stays once it appears. `weeklyNote` adds the entries dated within the note's own seven days, and only those, as plain paragraphs under "Practice reviews:" in the same note as the week's other lines. `classView` (Who Needs Help) weighs a lesson stuck after a review like any stuck lesson, a reopened lesson like one miss, and notes a lesson moved past instead of calling it stuck.

## The space shooter (pass MI, Mikey: "go until failure")

Chips keep coming until the player's three ships are gone. Each chip falls a little faster than the one before: 0.16 board units a frame (a sixtieth of a second) at first, 0.006 more a chip to about 0.6 at chip 73, then 0.002 more a chip with no ceiling, so even the steadiest hand meets a speed it cannot keep up with. Chips come about 70 frames apart at first (70 frames less 1.2 for each chip already started, so 68.8 after the first), never closer than 30, and at most three fall at once, so early on a chip can wait longer than its gap. A ship is lost when a chip that fits the rule gets past the ship's line or a shot hits a chip that does not fit. Every five fitting chips hit is a new wave, and the best is how many were hit. A chip never starts in line with a chip of the other kind (the two sit wholly side by side with a gap of one unit), and a chip that does not fit never starts in a flying shot's lane, the ship's or where it is gliding. Why: the owner asked for a game that runs until failure and never asks a child to wait for a wrong chip to pass before taking the right one. Since pass MK (Mikey's answer to Q39, "both"), an older student starts further up the ramp, as if 5 chips had fallen for each grade above grade 2, up to 20 from grade 6 (shipStartFor, by the oldest grade among the student's courses), so a grade 6 student's first chips fall in about 5.7 seconds where grade 2's take about 9.9; and every tenth fitting chip hit brings back a lost ship, never past three (SHIP_BACK_EVERY), so a game turns more on speed than on one early slip. The rules test plays it (src/logic.mjs: shipStep and the rest), from grade 6's start too.

## A quick check that completes a course (pass MI, Mikey's answer to Q37)

A passed quick check places its lesson. When that lesson was the course's last one not yet passed, the course is completed, and the quick check's result offers the same celebration as a round, once, with the course's long story. A subject placement that clears whole grades does not celebrate, and a lesson passed before completes nothing new.

## The app's own speech sounds (pass MO, Mikey's notes on Q51)

A device's voice cannot say a speech sound alone: handed "sss" it may spell the letter, and handed "tuh" it may say "two", as it
did on Mikey's phone. So the app makes the sounds a lesson asks a child to hear itself, and the voice says only the words around
them. speechPieces(text) cuts a line into pieces, in order: the voice's words, each sound, and each rhyme ending a voice says badly
alone. A sound is a held sound written as three or more of one of the letters m, n, s, f, z, r or l (mmm, Sss), or a crisp stop
written tuh, puh, cuh or kuh; an all-capital run such as FFFFFF, a color, is never a sound. A word said slowly ("Mmm-at") is its
held sound and then the whole word, Mat, since a voice handed the rest of a word alone says it as a word of its own; a rest that
starts with h keeps its sounds apart (Sss-huh is sss and then huh, since s and h said together are heard as sh); a word stretched
at its end (Busss) is the word and then its sound; and a run of sounds (Mmm-a-puh) is each part in turn. The rhyme endings: ig is
handed to the voice as igg, and at is said as a word of its own where a line names it as an ending (after end or ends in or with,
after "sound," or after a word that ends in at), so "look at the cat" keeps its little word. The voiced stops (buh, duh and guh),
juh, huh, wuh and shh stay with the voice, which said buh and duh well on Mikey's phone. heardForm reads a line as a child hears
it, the line's own words, and since pass MO no word is added to a sound.

The sounds are made from numbers by soundClipSamples, 32,000 samples a second, the same on every device and every time: a seeded
noise source for the hisses and the bursts, and for the voiced sounds a woman's voice near 210 cycles a second (falling 5 percent
over the sound and wavering very slightly, five times a second, so it sounds breathed), shaped by the mouth's or the nose's
resonances. A held sound lasts 0.85 seconds, or 1.1 on the snail's slower pace, rising over 0.07 seconds and falling over 0.16,
so it never clicks. Since pass MP sss, fff and zzz are instead two breaths of 0.32 seconds with 0.13 of quiet between (0.4 and 0.17
on the snail), from Mikey's notes on Q51 ("fragments like sss sss sun"). sss is a hiss from about 4,000 to 9,500 cycles a second
whose loudest part sits near 6,500, high in the range where an s peaks; fff is a softer, flatter hiss from about 1,500 to 7,500;
zzz is the voice's buzz, a low hum near 230, with the hiss pulsing over it, more buzz than hiss since pass MP (he heard "static
behind it"); mmm and nnn are a hum through the nose, strongest near 280, with mmm's dip near 950 and nnn's near
1,750, which is what tells them apart; lll and rrr are the voice held in their mouth shapes, rrr's third resonance low, near
1,650, which is what makes an r sound like r. A crisp stop is 0.03 seconds of quiet, the burst as the tongue or lips let go (t
high, near 5,200; p low, under about 1,200; k in the middle, near 2,100), a short breath after it and, since pass MP, a tenth of a
second of a soft, voiced uh running out of the breath, softer than the burst, so the lessons' tuh, puh and cuh are heard rather
than "a tap on the rim of a drum" (Mikey of row 8), about 0.19 seconds in all (k 0.20; 0.14 and 0.16 before the uh).
Since pass MP the app also makes, for the voice check page alone until Mikey has heard them and chosen (TRIAL_SOUNDS, Q60), the
five short vowels (0.42 seconds each, 0.55 on the snail), buh, duh, guh and juh (the voice's low hum while the lips or tongue are
closed, the release and a short uh), and the endings ig, og and at made whole (the vowel gliding toward the closing consonant and
its release, with no uh after it); each vowel's resonances follow measured American English vowels in a woman's voice, and how
each is made is written beside it in logic.mjs. Since pass MU (Mikey of rows 39 to 44: "39 has a weird click sound but the duh sounds
good.  Guh in 40 has the weird clicking noise too but sounds correct otherwise.  Through 44 they all sound better but have odd
accompanying sounds."): every release is held to the band where a mouth's release is strongest (under about 6,000 cycles a second for d, t
and j, 4,500 for g, where pass MP's d and j ran to 16,000), opens over 0.6 ms and closes over its last quarter, and since round one's screen check it is weighed as the ear hears it
(A-weighted 5 ms frames): its part between 2,500 and 6,000 cycles a second, where a phone's click lives, stands no more than about 3
decibels over the uh (its plain power against the uh as heard) (d about 1, g 0, j about 3; pass MP's d about 10, the click he heard, and the pass's first fix still about 9 in d
and 8 in j), while the whole release leads the uh by 0 to 10 (d about 3, g 7, j 4, b 9); d's and g's uh begins with the release, and
juh's hush begins under its release and its uh under the end of the hush, which stays under 5,500. Against pass MT's they are a little louder
plainly (d about 2.7 decibels, g 1.2, j 1.4) and, as the ear hears it, d about 1 louder, g 1.5 quieter and j 1.8 louder, so d, g and
j sit from about 2 decibels under b, which he heard as better, to 2.5 over it; the uh alone is about 6 decibels louder in d and g and
4 in j, so the balance moved toward the uh. ig, og and at end in a release about 9 decibels under their vowel as heard (ig's release half the others', since its i is low
and so quieter to the ear; pass MP's stood 1 to 9 over it), g's hum fading over the closing, and their vowels are now as loud as the
app's own vowels, within about a decibel (pass MP's ig sat about 4 under them); b's burst opens and closes the same softer way, less than
half a decibel quieter, and t, p and k keep their numbers.
Since pass MQ (Mikey's answer to Q60, "Q60 - B", read as that choice's own example, "38 to 44 yes, the vowels not yet") the lessons
play the app's buh, duh, guh and juh wherever a line writes them, and ig, og and at made whole: ig and og wherever they stand as
words of their own (neither is an English word), at where a line names it as an ending, as above; huh, wuh and shh stay with the
voice, and only the five short vowels wait on the voice check page's trial rows (EARMARKS A42).
soundClipWav wraps a sound as a small WAV file (16-bit, one channel); 'quiet' is a twentieth of a second of silence. These are the
app's own stand-ins until the sounds are recorded (EARMARKS A41).

The screens play them (ui.jsx). One audio element plays every sound, and the first tap, key or touch anywhere plays the quiet one,
which a phone needs before a page may play sound. sayPieces hands the voice its words together up to the next sound, so they flow
as one line, plays the sound once the voice has finished them, and goes on with the words after it; a sound that cannot play ends
at once, and in pass MT none held a reading up longer than 1.9 seconds (1.7 until pass MT's crowd, a second and a half; since round one of pass MT the rules test holds every sound 300 ms under it); since pass MU no sound holds a reading up longer than its own length and 400 ms more from the moment it starts (soundGuardMs, armed when play's promise says the sound has started, the longest guard holding until then, since round one's code check), never past 2.9 seconds (SOUND_LONGEST_MS, the crowd's two and a half seconds and 400 ms), so sss lets a reading go on at about 1.17 seconds when a browser never reports its end; and a cheer's first whistle, once it has truly started, makes the crowd while it plays (about a quarter of a second of work on a desktop, more on a slow phone, and about two and a half seconds on a phone without a JIT, where the saying after that whistle waits about 1.7 seconds), so the crowd after the last saying starts at once; a whistle refused, left, or followed by another sound within 150 ms makes none. Since pass MT the cheer's sounds are made the same way: a fan's whistle, half a second, a tone that swoops up in its first tenth of a second from about 1,900 cycles a second to 2,700, holds there with a quick wobble (seven times a second, a little over one percent) and slides to about 2,450 as it ends, at about the level of the app's speech sounds (about 6 dB under its first build since round one); and the crowd, a second and a half of 320 claps, each a short burst around a pitch of its own between 900 and 2,600 cycles a second, thickest from a tenth of a second in and thinning over its last half, a hush of voices under them and a softer whistle (about 2,000 up to 2,900 and down to 2,600) from 0.18 seconds for a little over half a second. The rules test measures the whistle's tone and level and the crowd's onsets, thickness, band, whistle and quiet end. Since pass MU
(Mikey: the whistle "gets cut off too quickly.  It should be drawn out a bit more and slightly change the amplitude of the whistle sound
to sound natural as if a real breath was required", and "the clapping sounds like static") both are made again. The whistle is nine
tenths of a second on one breath (breathOf, whistleOnBreath): the breath builds over a tenth of a second, swells to its top about a third
of the way in (about 3 decibels; the whistle is loudest a little later, about 0.4 seconds in, as its tone fills out), sags as it is spent (about 4) and falls away over the last quarter second, with a slow, uneven sway;
the tone catches above about a fifth of full breath, so a breath of air comes first, swoops up from about 1,900 cycles a second to
2,750 in its first tenth of a second, rises a little with the breath, wobbles very slightly, and slides toward 2,350 over its last
quarter second, the air lasting a moment past it, with a little of its second and third harmonics; its middle about 0.1 of full scale,
pass MT's quieter level. The crowd is two and a half seconds of 44 people clapping in a small hall (crowdOfHands): each at their own
pace of three and a half to five claps a second, a little uneven, joining at their own moment over the first third of a second (round one's screen check: a start bunched in its first
tenth, the second claps landing together again, made a cued clap and then another) and stopping at their own
moment in the last second and a quarter; each person's hands one of the eight shapes in Jylha and Erkut's table (DAFx 2008,
Table 1, based on Peltola, Erkut, Cook and Valimaki's synthesis of hand clapping, 2007; the shapes are Repp's), which sets the centre (about 500 to 1,560 cycles a second) and width (about 90 to 375) of the clap's one
resonance, each clap's centre wandering about a fifth from that person's own; a clap is a 2.5 ms burst of noise through that resonance,
with a little of the smack itself (900 cycles a second up, to 5,000 near and 3,800 far); three people near, louder and brighter, the
rest farther off; then a room's echo blended through it all by a fast Fourier transform (roomEcho: a hush dying away 60 decibels in
0.75 seconds under 1,400 cycles a second and in 0.4 above, 9 ms after the claps), at the claps' own strength, and two whistles from the
crowd on top, the first at about half the claps' level around it; its loudest moment is 0.8 and its last 0.3 seconds fade. Pass
MT's crowd measured centred near 2,600 cycles a second against about 1,700 for forty recordings of real clapping (the ESC-50 set's,
measured in pass MU), with three times their share over 3,000 and nearly as smooth as static; the new crowd measures centred near 1,810,
5 percent of it over 4,000, about 58 claps standing out each second, and no 20 ms of its start more than about 3 decibels over its
middle. The rules test holds the whistle's length, swell and sag, air first, swoop, slide, tone and level, and the crowd's centre,
bands, spikiness, claps a second, loudness through its middle, start, whistle and quiet end, with a near miss for each (a whistle cut
off at half a second, one at one loudness, one that starts on its tone, one held on its note to the end, one with no breath before its
tone; a crowd that hisses, one as smooth as static, a few claps, a thud, one whose whistle drowns its claps, one that starts on a cue, one that stops without fading). A newer line cancels the voice and stops the sound (speak,
speakSequence), and voiceTalking counts a sound playing as the voice still talking, so the read-along's light and the voice's one
retry wait for it. The rules test measures every sound against these numbers; tools/voice-check.mjs builds a page from the same
code with numbered rows for Mikey to hear on his phone (Q51; since pass MP rows 33 to 50 hold the sounds made for the page alone, Q60; since pass MT rows 65 and 66 the whistle and the crowd and rows 67 to 72 his say-along game, rows 51 to 64 retired). The retry asks once more when the voice never started, and since
round two's code check each send is its own attempt, so the retry retires the try it replaces; a watch moves a line on when the
voice drops a batch's end event (after 1.2 seconds of quiet, or 1.5 if it never began); and leaving a round hushes it through
hushSpeech, whose cancel waits a tick and is skipped when a newer line has already spoken, so the next screen never speaks straight
after a cancel. Since round three's code check every reader's stop is that hush, a reading whose first words the voice dropped is
asked once more after 700 ms, sayPieces lights no piece past its batch, a story's watch waits for two seconds of quiet before it
ends a reading, and the result and a finished course are hushed when they are left; since round four's code check the Wonder's
voice cards are hushed too, a piece's end counts every piece before it in its batch as ended (a voice says its queue in order, though it may lose an end),
a piece that starts is the one lit, and the voice check page asks a row once more as speak() does; since round five's code check a coloring page is hushed when
it is left, and a piece the voice will not take counts only itself, since the pieces before it are still queued; since round six's code check it tells no one it began, and an end moves the light and the place only once every piece before it has ended, to the next piece not yet ended. The rules test runs this code in
node:vm on a fake clock against a voice that drops what Chrome drops.

## Following directions (pass MO, earmarks E12 and E13, Domain II)

A direction is an order question with pick, the number of steps (stepsQuestion in logic.mjs): two steps in pre-K 3's Two steps,
three in pre-K 4's Three steps. Its items are the steps' pictures and a few others, shuffled, but never with the steps first and in
their own order, since a child who tapped from the left would then pass without listening; its answer is the steps joined in order
with " | ", which checkAnswer compares with the taps, as for every order question. The screen draws the items in a grid that fits
a phone, two columns for four pictures and three for three or six; each tap puts its number on the picture in a gold badge, a tap
on a numbered picture takes back its number and every number after it, a tap past the last step does nothing, and Check answer
waits until every step is tapped. A wrong order hears "Let's listen again." and the direction once more (preReaderWrongWords),
turns every tapped picture clay alike, so the retry cannot be answered by color, and Try again clears the numbers; only the right
order turns them green. The directions name things the lessons say (askedNames reads each step a direction names by its picture
and holds the lesson to saying it), never red beside green, and a rectangle is asked for as the long rectangle, since a square is
a rectangle too. Since round one's screen check the gold badge sits on the picture's corner, half off its tile, so it never covers the
drawing (StepBadge, which also draws the numbers on a lesson line that teaches them); the scroll cue waits until every step is
tapped; on a laptop the grid keeps a phone's size (360 pixels for four pictures, 480 for three or six); and each tile tells a screen
reader its picture's name and, once tapped, its number. Since round three's alignment read a direction never leaves a child stuck:
after two wrong orders (misses, which only a new question resets) the next step's picture wears the app's green "go here" ring
(edu-breathe, still and full with motion off) and a green edge until it is tapped, then the next one does, while the taps so far are
the direction's own; a wrong tap took the ring away until it was taken back, until pass MP: since Mikey's answer to Q58 ("Q58 - A")
a tap on any other picture while the ring shows takes no number and wobbles a moment with a clay edge (0.6 seconds, shown with motion
off too), and the ring stays where it is, so the child always finishes the direction; a numbered picture still takes its number
back. Mastery is unchanged, since a pre-reader's result is right the first time or not.

## A game's welcome and a story's breaths (pass MP, Mikey's game and story notes)

A game's welcome (gameIntro in logic.mjs, GameIntro and makeDemoHands in ui.jsx) waits 450 ms for the board to settle, then says
its lines one at a time while each line's act plays, the next line waiting for both and then 700 ms more (INTRO_GAP; 350 until pass MQ); a line whose voice never reports its end goes on after
three times its reading time (since pass MQ). A line no
voice says (a muted device, a browser with no voice) stays up for about three words a second and never under 1.2 seconds
(introReadMs), and a line a voice said quickly keeps its caption up for at least six tenths of that. The pointer glides to a tap in
0.62 seconds and to a look in 0.65, carries a dragged piece at about 3 ms a pixel (0.42 to 1.3 seconds), waits 0.65 seconds beside a
key it shows before pressing it, and waits up to 2.6 seconds for a board to mark its next move (4 seconds for the space shooter's chip);
a target outside the part of the screen the pointer may use (above Skip's bar while it floats; in a page-tall frame, what the page
around it shows) is scrolled to that part's middle first, and the pointer waits until the page has stopped (three frames at one
place, 1.2 seconds at most) and 0.12 seconds more (0.06 with less motion asked for). When the pointer asks a game's question it
waits for the game's voice to finish, 7 seconds at most. Once the welcome has gone, by itself or by any way out, Begin is brought
back into what shows the same way (scrollShown): its cover's top 8 pixels under the top of what shows, or Begin itself centred when
that would leave it below; and after Begin, the board's top, if it sits above what shows. Only a visit that had a welcome scrolls. As the welcome ends, a
scroll its pointer started is stopped where the page is (an instant scroll to the same place ends a smooth one); GamePad then waits
until what shows has stopped moving (three frames at one place, 1.2 seconds at most) before it reads, and while the Instructions
pop-up is open it waits for the pop-up to close. The browser's scroll anchoring is off from the welcome's end until GamePad has read the
board after Begin, so a board in play taller or shorter than its welcome's leaves the page where it was, and the board's top where
Begin's was; in play it is back on, holding the answers still under a child's finger when a question above what shows changes
length.

The welcome plays a round of its own (demoRoundFor): a game's round number decides what it deals, so of rounds 500 to 1,499 the
welcome takes the first whose answered items (one for each line that taps, drags or presses a key, three at most, demoItemCount)
are none of the items the child meets in round 1, the child's first (its whole first board where a board shows all of itself at
once, as Buckets and a deck's Pairs do); where none is clear, as for the smallest decks (Spot It's four pictures, In order:
civilizations' three sets, Fraction twins' five pairs and the fractions scale's five amounts), it takes the round whose items the
child meets latest, and Pay the Price takes a round whose first price shows the big coin its welcome names. The rounds are worked
out ahead of time into DEMO_ROUNDS by node tools/demo-rounds.mjs, which the rules test holds to the search, so opening a game
never searches. A deck dealt in
steps deals set k of round r at r times its step plus k, round the deck (DEAL_STEP: 1 for In order and Sentence builder, 2 for
Find the evidence and Spot It, 3 for Debug the robot, Fix it and Teach the Robot, 5 for Walk the Robot).

A story read aloud breathes (storyGap and storyPause in ui.jsx): 0.65 seconds after its title (a full second on the snail), a
quarter second between paragraphs (0.55 on the snail), and on the snail a third of a second between sentences; the snail reads at
0.65 of the hare's pace (SNAIL_RATE; a recorded clip at 0.72), and two of the app's sounds in a row are 0.2 seconds apart
(SOUND_GAP_MS). A finished game's gold star fades after 2.2 seconds (DONE_STAR_MS).

## The young voice, a welcome's rests and a game break (pass MQ, Mikey's notes and answers)

A young learner, one with early-years lessons not yet mastered, hears the device's voice at 0.9 of its pace (YOUNG_RATE) with a
rest of 450 ms between one sentence and the next (YOUNG_PAUSE_MS) wherever it reads outside a story: a read-aloud course's lessons,
questions, explanations, results, Wonder cards and celebrations, the early learner's overview and coloring, and every game the
young learner opens (Mikey: "I think the speed of the sentences can slow a little bit with small pauses between sentences"). Each
sentence goes to the voice on its own and the next waits 450 ms after it ends when it starts a sentence (a capital, a digit, a quotation mark or a bracket; startsSentence and restBefore since round three's alignment read, so "What number makes 7 + 2 = 2 + ? true?", which the sentence rule cuts at a "?" that stands for a number, has no rest inside it, and the voice check page rests by the same rule); a word at play (a one-word sentence, a letter named,
an example word) keeps its own slow, lifted shape, the only stress a device's voice can give a word without cutting a sentence into
pieces. Every game's welcome, for every age, rests 450 ms between the sentences of a line (INTRO_PAUSE_MS: "the cadence should be
slow enough that a sentence can be properly absorbed before jumping into the next sentence"); a line no voice says stays up 450 ms
longer for each sentence after its first (introReadMs), and the demonstration waits for each line, rests included. While the voice
rests it counts as still talking (restUntil), so a speaker keeps showing it reads and a wait for the voice's end waits for the whole
line; a hush or a newer line ends the rest. A story keeps its own pace, the snail's and the hare's.

A game break (the report's "Game breaks taken" line, the weekly note and the changes since a report was seen) counts a game only
once the child has tapped Begin (Mikey's answer to Q63, "Q63 - A"): every visit is logged when the game closes, with begun false
when it closed during the welcome or on Begin's cover, and isGameBreak leaves those out; a visit logged before pass MQ has no begun
and counts, as it did.

## A right answer's beat, and a game head that holds still (pass MR, Mikey's answer to Q72)

After a right answer in Grow the Plant, the child gets time to see what the answer did before the next question comes (Mikey: "It is
way too fast of a transition."); every other game moves on in its own way, most after a fixed pause (0.65 to 2.6 seconds), some at a Next
button the child taps (Pay the Price, Find the evidence, Fix it and others), Spot It with its next ask the moment a shape is found,
and Find the Letter with its next letter about half a second after its praise, and whether the young games that speak their next
question should hold the same way was Q75 (round three of pass MR, the alignment read: this line
had said every game). Since pass MS (Mikey's answer to Q75, "Q75 - B") those four hold the same way, each saying its praise first:
Which Sense ("Yes: your nose."), Share the Cookies ("Every plate has the same. That is fair."), Spot It ("Yes, the blue square.", a cheer
it never said before; spotPraise in logic) and Find the Letter, whose praise names the letter and shows its shape, its next letter
asked once the hold is over; each board is marked data-right-hold while it holds (Find the Letter by its own data-letter-hold), and
the browser walk taps each one's right answer and finds its praise still on the board 1.6 seconds later (Find the Letter: the hold
on the board, and the next letter asked only once it ends). afterSaid(text, done) says the praise when there is one and calls done once three
things are true: the voice has finished the praise (read every 100 ms from voiceTalking()), a beat of NEXT_QUESTION_BEAT_MS (1000)
has passed since it finished, and RIGHT_ANSWER_HOLD_MS (2200) have passed since the tap. A voice that never reports its end is let go
at voiceBackstopMs(text) plus the beat, and with no voice the hold alone decides. Since pass MS the backstop counts from the voice's
last sign of life, the last time it reported a piece of the line starting or ending (voiceEventAt), rather than from the tap, so the
praise is said to its end however slowly the device says it, then the beat (with a voice at half a phone's pace the backstop, counted
from the tap, had let the next question cut the praise off in four of the five games, Mikey's Q72 complaint again, round one's screen
check found; round one's fix, twice the backstop from the tap once the voice was heard, made a stuck device wait up to 27 seconds a
letter in Find the Letter, round three's code read found). Since round four's code read the line's own end decides for a voice that
says it is still speaking: once the voice has said the whole line (speak's onDone), the hold goes a beat after its last end, however
long the voice goes on saying it speaks. While the line is being said, a voice heard since the tap gets two backstops from its last
start or end, since a piece reports nothing between its start and its end (round three's one backstop had cut Spot It's "Yes, the
green straight line." about six seconds after the tap, before its end, on a slow stand-in voice, with no beat before the next
question); a voice that has reported nothing since the tap, yet says it is speaking, goes one backstop after the tap; and a cancelled
line's errors, which arrive as the next line begins, mark no sign of life. A voice never heard at all is quiet from the first tick,
so it goes at the hold. Find the
Letter holds with no voice too, its heading showing the right letter's first sentence meanwhile ("Yes, that is the letter B."), as
the other games hold 2.2 seconds with none; since round four's screen read the board's third letter shows its praise too, in green
(it had read "All three found." in ink). afterSaid returns a cancel, which the game's effect
cleanup calls, so closing or resetting a game during the hold never moves it on. The browser walk (tests/e2e/click-through.mjs) holds
it end to end: 1.6 seconds after a right need in Grow the Plant, the grown plant is still on the screen. Since round one of pass MS
(the code check) the four that keep a clock, Grow the Plant, Which Sense, Share the Cookies and Spot It, stop it while they hold
(the clock skips a second while the hold is on), since a best time from before the holds was out of reach, by 26 seconds in Spot It's
twelve holds: the praise and its beat are the app's time, not the child's. Since round one's screen check the browser walk measures
each of the five holds let go no sooner than 2.1 seconds after the tap, and the rules test reads afterSaid on the speech code with a
slow voice, a voice stuck speaking and one never heard, and holds the 2.2 seconds and the one-second beat themselves, and since
round four Spot It's longest praise, one piece, on a voice at 240 ms a letter.

A game's head, its name at the left and its clock and count at the right, wraps onto a second line when the two do not fit on a
narrow phone. So that it never wraps in the middle of a round, which would drop the board under the child's finger, every part of
the head that changes during a round holds the room of its widest form from the first board (HeadRoom in src/ui.jsx): the clock
holds "888s", the count holds the round's last count ("10 of 10"), and the streak holds "· 10 in a row" for a ten-board round,
hidden until the streak reaches two. The head's digits are all one width (tabular-nums), so a clock going from 9 to 10 seconds
moves nothing. A head whose words change with each board (a sequence's title, a target number) can still change between boards.

## Say it together: Mikey's game on one word (pass MT, his answer to Q77; pass MS before it)

A young vocabulary lesson brings in a new word, its own words ending on it ("Our word is match.", since round one of pass MT), and then
plays Mikey's game with that one word, word for word as he wrote it on different (pass MT), and on the other words in his shape and
openings with flavors Claude chose: "Let's say it together!", said excited and emphasized; five steps, each called in his openings and then the word
said that way ("First, let's say it slowly.", "Now, let's whisper it twice.", "Now let's say it four times using silly voices.", "Now
let's say it three times super fast!", "Okay, let's try stretching it out now."); "Great job!"; and "One last time, nice and clear." and
the word at the young voice's ordinary pace. Every game keeps that shape; each step takes one of a few flavors of the same use,
Claude's, at his "Make the other versions of this similar" (SAY_ALONG_VOICES' slot): the first slowly or like a big, sleepy giant, the second whispered twice or squeaked twice like a tiny mouse,
the third four silly voices, slid down from high to low, bounced up high and down low, or cheered like a crowd, the fourth three times
super fast, and the fifth stretched out or stretched out like play dough. sayAlong(word, styles) writes the game into a lesson line
(five ways, one a step, thrown out at build time if a way sits at the wrong step); sayAlongParts reads a line back into its parts, the
opener, each call and each form with its way and which saying it is, the praise, and the clear one, the word read from the first
step's saying. speechPieces hands each part to the device voice: the opener in its own shape (SAY_ALONG_OPEN_SHAPE, rate 0.92 and pitch
1.5), the praise as a cheer, the calls in the young voice, and each form as its way's pieces (SAY_ALONG_SHAPES in ui.jsx, from the ways'
own rate, pitch and volume): one piece for a way said once; a piece a saying for a way said twice or more, each in its own shape where
the sayings differ (silly1 to silly4; bounce1 to bounce4; the slide stepping down, since a device voice holds one pitch for a word);
three times super fast as one piece, every saying in one breath (joined), since a saying a piece left the voice's own gap between
them; and a cheer's sayings with a fan's whistle after each but the last and the crowd after the last, the app's own sounds. A way that
asks for a brief pause after each saying but the last (pauseAfter: the four silly voices 350 ms, his "brief pauses between each one";
the bounce 200; whispered and squeaked twice 250) gets it, in a lesson across sentences (speakSequence) and inside one (sayPieces ends
its batch there); other pieces of a form run on, with no young rest between them. The rates follow his words (slowly's is his number, the
others Claude's reading of them): slowly 0.16, a third of pass MS's 0.48 ("three times as drawn out"); whispered 0.45, slower than pass
MS's whisper and quicker than slowly; super fast 2.2 in one breath ("faster than it is now"); the four silly voices four pitches and
paces (low and drawn out, high and quick, a little low and quick, a little high and slow; begun low since round one, so a tiny mouse's
two squeaks are never followed by a third); the clear one 0.78, the young voice's ordinary pace. A device voice cannot whisper, take an accent or slide inside
a word; the recordings do each by their tags (the four silly voices low, high, Australian and British "in the same voice"). The child's
turn follows each form's last piece (sayAlongEcho: three fifths of the time the voice took, pauses included, and 400 ms more, held
between 700 ms and 1.8 seconds); the child says the word with the voice ("Let's say it together!"), so the turn is a breath for a child a
beat behind, never the whole saying again. A lesson's games differ: no two words play the same five ways, and a lesson of two games or
more plays both flavors of the first, second and fifth steps (but Animal sounds' second step, the whisper for all six words since
pass NR, the learner first, SLOT_LET_OFF) and as many silly thirds as it has games, up to all four. Only the lessons
SAY_ALONG_LESSONS names play it, and since Mikey's answer to Q77, "Q77 - A", every new pre-K lesson that cites a vocabulary outcome (the
2027 II.D.1 or II.D.2, or Head Start's P-LC 6 or P-LC 7) joins them; SAY_ALONG_WAITS named the eight older ones built without it until
pass MU, when Mikey's answer to Q81, "Q81 - A", gave them the game too, on the words each teaches (39 words, which words being Claude's
reading), so it is empty and the scripts test holds it so. On a phone's voice a game takes about 20 to 57 seconds by the voice's pace (on pass MU's model, over all 73 games it had, the four Red and blue and Yellow and green play since pass MV taking the same shape),
about twice pass MS's, and every new word plays the whole game however many a lesson has (Mikey's answer to Q80, "Q80 - A"; the model
is kept in pass MT's scratch, and pass MU's for the eight in its own).

Under the line a strip shows the word large with the call above it ("Great job!" while it is said) and lights the syllable being said
(SAY_ALONG_SYLLABLES, Merriam-Webster's division; a word of one syllable lights whole, since inside a syllable a letter and a sound do not
always pair), with no fade, its fill coming and going in the same frame as its ink (pass MT: super fast's syllables last about 80 ms,
and the read-along's 150 ms fade never let one light fully; in the dark theme any fade left a syllable dark on the dark card for a
moment, so the read-along's lit sentences lost their fade too), with a ring
for each saying of a way said more than once, the one being said filled; the label above the word keeps the height of its tallest text,
the opener, every call and the praise stacked in one cell with only the current one showing, so nothing under the child's finger moves
at 320 pixels. The device voice tells when a piece starts and ends, never where it is inside a word, so the light follows
sayAlongTimeline's guess of the pace (a syllable about 210 ms at a rate of 1, SAY_ALONG_SYLLABLE_MS, divided by the voice's rate, and each
syllable's share of a saying its letters and one more; super fast's three sayings walked in turn inside its one piece at 85 percent of
the guess, SAY_ALONG_JOINED_LEAD, since run together they carry one guess's error three times over), corrected by the voice's own starts
and ends as it goes. Since pass MU a syllable's letters count in the guess itself: 210 ms is a syllable of three letters, and each letter
more or fewer adds or takes 34 ms (SAY_ALONG_LETTER_MS: dif, fer and ent 210 each as before, ba and by 176, lice 244), two words said
as one run together with no time between them, each syllable's share of the saying is its own guess, since a voice says a word by its sounds
and a word with few letters to its syllables (tiny, meow, mail carrier, police officer) is said quicker than its syllables alone guess:
with Q81's 39 words the light's last syllable came after a simulated quick phone had ended the word on 8 to 13 of 691 sayings, and none
does now. Every way walks its saying in 92 percent of its guess (SAY_ALONG_LEAD; super fast keeps its 85), so a voice quicker than the
test's three paces (30 ms a letter) still never ends a saying before its last syllable lights (at the full guess police officer slid
lit late three times there; a phone that quick which also holds rates between 0.5 and 2 still leaves two late, round one's code
check). The child's turn after each way (sayAlongEcho) follows the same guess, so since pass MU it changed for pass MT's words too, on
119 of the 204 child's turns in pass MT's 34 games, from about 0.2 seconds shorter (baby, whispered twice) to about 0.4 seconds longer
(clothes, like a sleepy giant). Since pass MT the pace is kept for each of the voice's shapes and for all (sayAlongLearn): a shape's first heard
saying of two syllables or more sets its own pace outright, each later one moves it two fifths of the way, between a quarter and four
times the guess, and only a saying at a rate a phone says as asked (0.4 to 1.6) moves the pace of all, by sayAlongPaceNext's rule (two
fifths of the way, between half and 2.2 times, a one-syllable saying teaching nothing); a shape not yet heard starts at the pace of all.
A phone may hold a very slow or a very fast rate at a floor or a ceiling, and the slow ways (0.16 to 0.28) are slower than any way
before them (slowly and the giant far slower), slowly itself three times as slow as pass MS's slowly, so one way's pace would have
thrown another's light off: over every say-along line in order, on a phone that says every rate and on one
that holds rates between 0.5 and 2, every saying's last syllable lights before the voice ends it, but a shape's first on the visit,
where pass MS's one pace leaves the slow ways short about half the time on the second phone (31, 31 and 27 of their 68 sayings at
the three paces). Logic says which shape and rate a piece's light learns by (sayAlongShapeOf), and the screen and the test both ask
it. On such a phone a visit's first slow saying can still light only part of the word, since a shape's first heard saying sets its
own pace (recorded in pass MT: starting it at a rate a phone says as asked would run the light ahead on every phone that says the
slow rates). The light waits for the voice to begin each
saying (sayPieces tells the strip whether the voice has begun a piece; a voice that never reports a start is followed from 700 ms on,
until a voice has reported one this visit); a recorded clip's own timings take over once the recordings arrive (EARMARKS L12). With no
voice the strip lists the calls and "Great job!", one to a line, for a grown-up to lead, and lights nothing. The strip's listener is keyed by the line's
sentences, so its timers live as long as the line (pass MS).

## A demonstration does what its words say (pass MS, Mikey)

"A while back I saw a game demo talking about putting the red and blue shapes into the appropriate boxes but when it said to drag the
red shape, the demo showed dragging the blue shape.   These small details should be accurate too." A welcome line that names what it
drags names its picks (Sort's Red and Blue: red first, then blue; Sort It Again: red, then yellow; every Buckets game: one of each
group in the order its words name them), and the board marks one piece of each pick with data-demo-what and the place it goes with
the same; the pointer drags the named piece to its own place (makeDemoHands' drag(pick)), so it never drags a blue shape while the
words say red, and the welcome's log records what it dragged. Where a demonstration would otherwise do something its words do not,
the board deals or acts by logic: the seven swipe games flick their first card to the side their words name first (DEMO_SHOWS, and
swipeSide, one rule for a card's flick and its key); Balance the Scale drags the fewest weights that level the scale, its words
saying "until the scale is level" (balanceFewest, shared by the board and the search, the line's drags counted twice); Binary
Switches completes its number in the taps it makes; Buckets drags one chip of each group first (bucketDemoOrder); and a line
promises nothing its act does not show (Connect the Dots: "Tap the dots in order, one, two, three, and keep going. When you tap the
last dot, a picture appears."). DEMO_ROUNDS was worked out again with each demonstration's own count of items (demoItemCount counts
the picks), so a welcome still never shows the answers to the child's first items.

Since round three's final read a walk that promises its goal reaches it, read by where each demonstration stops on its board: 22
games had stopped short. A young path's line says to walk the dot to the star, and its eight taps are the way on the largest board
(pathSize gives a side of five, or four for long words, and the fitting chips' path runs only right and down, so the way is
2 x (side - 1) steps); the board marks no step once the dot is on the star. An older path's drag follows every cell of the way, and
where the next cell lies outside the part of the window the pointer may use (a short laptop window), the pointer lets go, the page
brings the rest of the way into view, and the pointer presses the dot again and carries on, as a child lifts a finger; where the page
cannot move (at its end, or at the foot of a page-tall frame), it lets go once and carries on held from then on (round four's code
read: it had let go and pressed again at every point left, about 0.7 seconds each). In order's six
taps and Build a sentence's five are caps, the longest set and the longest first sentence, and in a welcome each board marks only its
first set or sentence, so the pointer numbers every step of that set, or builds that whole sentence, and never runs on into the next.
Shape the Sound gives seven nudges, the most any line takes from the bars' start, to the line dynamicsNearest finds (the fewest
nudges, one rule for the board and DEMO_SHOWS). A maze's pointer drags only the first eight cells of a way of 24 to 32, so its words
say toward the star. Each board marks data-demo-reached once the welcome's goal is reached, which the welcome browser test reads.
Since round four's code read Cut the Fillers' welcome round deals a first line of two fillers, the two its pointer taps, so "Tap every
filler to strike it out." leaves the line clean (DEMO_SHOWS; a line deals two or three, and the round had dealt two by luck). Since
round four's screen read the goal a line names shows while it is named: a look with nothing marked brings the whole board into the
part of the screen the pointer may use where it fits (else its middle, as before), a path's drag brings its dot with the board (the
dot first where the board cannot fit), and the pointer first appears inside that part, so on a short screen the floating Skip no
longer covers the star a walk heads for; and a line that says to press something presses it, so Shape the Sound's "Then check the
line." is a tap of its own after its nudges, and the board says "Matches the score."

## The voices a lesson shows (pass MV, the standards review of Domain II's II.C)

II.C.2 asks a child to mimic and use intonation (changes in pitch or stress) at both ages, and Head Start's P-LC 4 for three-year-olds
a tone and volume for different situations, so a lesson that teaches a voice says its example that way and the child hears it before
copying it. A script line or a question lists the sentences said in a manner and the manner of each (voices: [[sentence, manner]], or
[[sentence, manner, 'turn']] when the child says it back); the screen shows the words as written. speechPieces matches each listed
sentence whole (mannerOf, the sentence trimmed) and hands it to the device voice in its manner's shape, said-<manner>, at the rate,
pitch and volume VOICE_MANNERS gives it, the young voice slowing it with the words around it (YOUNG_RATE, since round one's screen
check: kept at its own pace, a sentence the child copies came quicker than the line before it). Beside the plain voice (rate
0.86, pitch 1.15), the numbers are Claude's choices:

- a whisper: rate 0.5, pitch 1.05, volume 0.3. A device voice cannot whisper, so it says one slow and soft.
- an inside voice: 0.82, 1.12, volume 0.7, calm and everyday, a little softer than plain.
- a big outside voice: 0.7, 1.5, volume 1, high and drawn out, as a call is (shouted sentences run 20 to 24 percent longer, Raitio,
  Suni and others, Interspeech 2013; at 0.95 it would sound excited rather than called, round one's screen check, reasoned from its
  numbers, since no check can hear a device voice).
- a kind, soft voice: 0.68, 1.08, volume 0.65, slow and soft.
- a voice up high: 0.86, pitch 1.95 (0.9 until round one's screen check: no manner but a happy voice is quicker than the plain voice,
  so a sentence the child copies comes no quicker than the words before it unless it is said happy); a voice down low: 0.75, pitch 0.4. High and low are
  said by pitch, which most voices follow (some online voices are reported to ignore it, worth a listen in Edge; the iPhone's voice is
  reported to stop lowering at 0.5).
- asking: 0.86, 1.3; telling: 0.82, 1.0. A device voice already lifts a question's end at its question mark and lowers telling's at
  its full stop; the higher and the lower pitch help it.
- a happy voice: 1.1, 1.7, higher and a little quicker; a sad voice: 0.58, 0.7, volume 0.7, slower, softer and lower. Studies of how
  feelings sound in speech find happiness with a higher, livelier pitch, its pace quicker in some and slower in others (Kamiloğlu,
  Fischer and Sauter's review of how positive feelings sound, 2020), and sadness slower, softer and lower, while a 2024 review of
  nearly three decades of work finds the mapping from sound to feeling still unclear (Larrouy-Maestri, Poeppel and Pell, Perspectives
  on Psychological Science), so the lessons claim a happy voice's pitch alone and say often.
- one word said strong: 0.55, 1.5, volume 1, the sentence's one word written in capitals (strongWordOf: one word of two capitals or
  more, else none) said as a piece of its own, slower and higher, and handed to the voice in small letters, since a device can spell a
  word written in capitals letter by letter; the words before and after it are said as usual.

A child's turn after a 'turn' sentence (mannerTurnMs) is about as long as the voice took to say it, 62 ms a letter at the manner's
rate (for a strong sentence, since round one's code check, the strong word at the strong rate and the rest at the plain voice's
0.86, MANNER_PLAIN_RATE, which the scripts test holds to the screens' plain rate), and 600 ms more, held from 1.2 to 2.6 seconds,
since a sentence takes a young child longer than a word: since round two at the young voice's pace, as every line with voices is said (MANNER_YOUNG_RATE, 0.9, held to the screens' YOUNG_RATE): 1,321 ms after "Is it a ball?" asked, 2,097 after "I want the RED circle." (1,249 and 1,947 at the table's own pace, until round two). A turn that asks a child to say a word slowly and clap once for each beat waits 900 ms and then 750 a beat, up to four seconds (pass MY, the third read: 1.36 seconds after "Butterfly." left no time for but, ter, fly and three claps). A turn that ends its line waits for nothing: the line ends on it, and the next line comes when the child taps Next, so a child thinks of a word for as long as they need (pass NA, round one's code check: a four-second wait written for the think turns never ran, since each is the last sentence of its line, and was taken out).
Some phones ignore how loud a voice is asked to be, so on them a whisper is only slow and a big outside voice only bright and drawn
out; for that reason a question asks by ear only what every device voice can show (pitch, pace, a question's lift and a strong word),
never loudness alone, and a question that asks which word was said strong prints its sentence in small letters while the device can
speak (printedStory), so the screen never shows the answer; with no device voice a sentence said in a manner prints its manner's cue
in parentheses for the grown-up who reads it aloud, headed for the grown-up since round two so it is not read to the child as words to
copy (mannerCues: "(For the grown-up: say it up high.)", whisper it, say it happily, up high (quick and up high until pass NZ, whose fix round took quick out, since the lessons claim a happy voice by its pitch alone; the rate stays 1.1), say it sadly, slow, soft and
low; each sentence matched whole, as mannerOf matches it, and cued once), asking, telling and a strong word showing by their end marks
and capitals; and a question asked by ear prints the same setup whatever its answer while the device can speak (with no voice the cue must say how), so the feelings question prints its sentence with
a full stop, happy or sad, while the voice is handed the happy one with an exclamation mark (printedStory, since round two's alignment
read found the end mark matching the face on every seed). The recordings will say each sentence by its manner's Eleven tag, which the audio ledger writes before it ([whispers], [in a high voice, way
up high], [asking, the voice rising at the end] and the rest). A network voice (Chrome's Google voices) is asked no faster than rate
2 (NETWORK_RATE_CAP), since some are reported to say nothing above it; super fast's 2.2 is 2 there.

## The audio ledger for Eleven (pass MW, Mikey's direction)

Mikey, pass MW: "Just be sure to add emphasis tags and descriptions within the audio ledger for Eleven.  It will be easier to test later within the artifact instead of opening several browsers and hunting down sounds." tools/audio-ledger.mjs writes docs/AUDIO-LEDGER.csv and .md from the code, one row a clip, keyed to the file the app plays (audio/<key>.mp3): its kind, source, grade, voice, group, characters, the text Eleven is sent, a description, and for the app's own sounds their takes (three for a speech sound, four for a sound effect) and for a sound effect its seconds and prompt influence.

- The description says what the clip is and how it should sound, in plain words, for whoever makes it and whoever listens: where it plays, its voice and way, the sounds it names, the words to stress, a story stretch its tags ask to go quickly, a fraction a voice could read as a date, a sound a story writes as letters, and the cheer's sayings asked for in the voice alone (the app plays the whistle and the crowd). The scripts test fails a row whose description is missing or does not read as words.
- Emphasis is written in capitals, the way Eleven v4 reads it ("Capitalization increases emphasis", ElevenLabs' best practices): a word the app's voice draws out in a list that starts or ends alike, the say-along word in the sentence that names it ("Our word is RED."), a strong word (the one a lesson's voices say strong), and a line's own stress list (stress: [words] on a script line, for the ledger alone), every stress word said in its line and in capitals in its clips ("Yesterday I KICKED the ball."), and never a word of one or two letters alone, since two capitals can be read as letters (HE KICKS, not HE). Eleven v4 has no emphasis tag, so capitals are the whole of it; most of the older young lesson lines, tagged to draw out their key words, name none yet (EARMARKS A67).
- A speech sound a line writes (sss, tuh, buh, the ending ig) is sent in IPA as ElevenLabs asks: "Enclosed in forward slashes (/)", "Written using standard IPA symbols" and "Wrapped in double quotes when passed as a string parameter" (ipaQuoted and VOICE_SOUNDS in src/logic.mjs: "/sː/", "/tʰ/", "/bə̆/", "/ɪɡ/"). ElevenLabs documents IPA "for names, technical terms, and other words" and says "results can still vary by voice and phrase", so a sound said alone is untested: every clip with a sound names its sounds in its description, every take is heard before use, a sentence whose sound comes out wrong is cut at the sound and the sound's own take played between its parts, as the app does today, and the Voice Changer is the fallback (EARMARKS A41). A vowel set off in a run that blends into a word is its short sound ("Cuh, a, nnn." is "/kʰ/", "/æ/", "/nː/"); the letter A named as a letter is its name, "/eɪ/", since a capital A alone can be read as the word a, wherever it is not the article (isLetterNamed: an A that starts a sentence or follows a comma before any word but one that tells what the letter does or has (and, or, is, was, says, sounds, starts, comes, has and the like) is the article, and a small a after the, an or letters or before a comma is a letter, "The letters a, e, i, o and u", while a vowel set off among speech sounds stays a sound, so "A dog runs." and "A T, dripping a little!" keep theirs, while "Apple starts with A." and "A and B are letters." name the letter), other capitals are expected, not documented, to be read by their names, and a story that names letters says so in its description; a voiced stop's uh is the shortest, the extra-short mark over the schwa (/bə̆/).
- The app's own sounds have rows of their own (SOUND_RECORDINGS): each speech sound in the young voice alone, its symbols quoted, three takes; the cheer's whistle and crowd are sound effects (Q82 (a)), a prompt that describes the sound, its seconds (1 and 2.5) and prompt influence (0.7 and 0.5, Claude's choice: ElevenLabs says a higher influence follows the prompt more closely and varies less; lower the whistle's if its four takes come out alike), four takes for Mikey to pick by ear.
- tools/audio-generate.mjs makes each kind (requestFor): a sound effect to POST /v1/sound-generation with its text, seconds and influence (eleven_text_to_sound_v3, or another with --sfx-model, since ElevenLabs lists that model as in limited access), its description never sent; a speech sound alone, with no neighbors' words; a clip of words with the words before and after it (previous_text and next_text), none for eleven_v3, where ElevenLabs says request stitching is not available. Takes go to audio/takes, which git ignores, and the one Mikey picks is copied to audio/<key>.mp3; the app plays a line's clips in place of the device voice once every clip of the line exists.

## A goal before every speech sound, and counting the words in a sentence (pass MX)

Mikey, pass MX: "Since Eleven doesn't document a sound said alone like "/sː/", those rows in the ledger can include a short descriptor which can also be pasted into Eleven which describes what we are trying to achieve.  Since it is an AI, it allows for some explanatory text and might be able to provide a better output knowing the goal."

- Each speech sound has a goal in src/logic.mjs (SOUND_RECORDINGS' goal, VOICE_SOUNDS' goal for huh, wuh, shh and ks, and goalOne for the single breath of sss, fff and zzz in a run of sounds that blend into a word): a short direction for the voice that opens with saying and names the sound by the word it starts or ends, never by a letter, "[saying just the first sound of moon, a steady hum with the lips closed]", and says the noise in words, never letters (held, a breath, a rush of air). goalTag puts it in square brackets, and SOUND_GOAL_TAGS lists every one (29).
- tools/audio-ledger.mjs puts a sound's goal right before its quoted IPA in every row that sends one, the sound's own row and every lesson line (22 and 53), so pasting the text column or the generator sending it gives Eleven the goal with the symbols. A mark holds each goal's place while the capitals are written (a stress word, the say-along's word), and the goals go in after, so no word inside a goal is ever capped; a blended run gets the one-breath goal with the one-breath symbol.
- The goals say what the voice does, since ElevenLabs' guide for Eleven v4 warns that "a tag can occasionally be interpreted as a request for a sound effect rather than a delivery instruction (or vice versa)"; none is written as a sound effect (an article, a thing and an -ing word, the form the stories test reads as one). A tag carries forward across the line, so where two or more words follow a sound's symbols, before the next goal or the line's end, directionBack puts the line's own direction in again before them. No tag for a sound alone is documented, so every take is still heard before use; a take that reads a bracket aloud is deleted and made again as it is (the generator makes only what is missing), and if the new take fails too, it is deleted as well and made with the voices used before and tools/audio-generate.mjs --only <its key> --no-goals (withoutGoals sends a row's text with every goal and the space after it taken out and every symbol kept), since the generator skips every clip already on disk. The letter A named as a letter ("/eɪ/") takes no goal.
- Counting the words in a sentence (Words in a sentence, pre-K 3, and Count the words, pre-K 4): a sentence's words are its words split at spaces once its end mark is off (wsWords), said one by one with commas for the explanation ("The, cat, sleeps"); a count question offers groups of dots, every count from two to four at pre-K 3 and any three of three to six at pre-K 4, so the answer is never always the middle one; every word in the sentences has one beat, so a clap for each word never claps the parts of a word. A same-number question's answer shares no word with the sentence heard (the and I aside), so it is never the only choice that repeats one. A counting question is a heard question: while the voice can speak, its sentence prints as "Listen to the sentence." (printedStory) and a sentence choice as "Tap to hear" beside a speaker (heardChoices; printedChoice returns HEARD_CHOICE, and the button says the sentence when it is tapped and names it to a screen reader), and a yes or no that counts a sentence prints "Does the sentence you hear have three words?" (printed), so neither the print's length nor its words answer it; with no voice everything prints, for a grown-up. A counted sentence said as part of a longer sentence is said word by word ("I, run, is two words"). Pre-K 4's count questions draw their dots in a frame of six (dotFrame), so six is one row.

## A lesson split in two, and the machinery (pass MY, Mikey's question)

Mikey asked, opening pass MY, how breaking a long lesson into two (Q70) affects the mastery rules and the memory checks. No rule
changes, since every rule counts lessons and works from the record of events, each event carrying its lesson's id. A split changes
what is counted: where there was one lesson there are two. The half that keeps the old id keeps its whole history; the new half
starts empty.

- The gate is sharper. A round asks one question from each of a lesson's kinds when it has five kinds and five questions, so before
  pass MX's split a round of Words that change asked one pronoun question and one agreement question, and a child could miss either
  one, the round's only question on that idea, and still pass at four of five. Each half's round asks only its own ideas, and each needs its own star on another day.
- More rounds for the same material: at least four passed rounds where there were two. The first pass opens the second half the
  same day, so the least calendar time is unchanged, two days.
- Memory checks pick a lesson, then a kind (above), so a split lesson's material comes back about twice as often as an unsplit
  lesson's, a side effect of counting lessons, not a weighting anyone chose.
- Both halves are usually starred on one day, so their Quick Reviews come due together and fill the day's two; a third waits.
- A checkpoint comes after every fourth lesson passed, but only for a student with no early-years course (pre-K to grade 2) left
  unfinished (a young learner keeps memory checks only), so a split in those grades moves no checkpoint while the child is young,
  though once the child moves on the count of lessons passed includes the early ones, so each later checkpoint comes one lesson
  earlier; from grade 3 up a split brings it a little sooner for the same material; a course's first celebration, its game from pre-K to grade 2, and the next course
  switched on wait for one more lesson; one more coloring picture is earned.
- Spoken courses offer no quick check ("I already know this"), so a pre-reader who knows the second half still does its rounds.
- Wonder questions come after every two different lessons worked, so a split brings more of them; the rules test sizes each
  stage's pool from the live lesson count, so a split cannot quietly empty it (the early pool was at 188 of its 192 places before
  pass MY's four new questions).
- Loop back after two failed rounds sends the child to the lesson the half requires, usually the first half, the right suspect;
  but since pass MO each new pre-K lesson has named the lesson built before it, so a lesson can loop back to one it does not build
  on (Count the words to She, he and they). Since pass MZ (Mikey's answer to Q84, "Q84 - B") each pre-K lesson names the lesson its
  ideas build on, or none, with its reason, so Count the words loops back to Longer sentences (What is open, above).
- For a child with progress (EARMARKS A57, before the first classroom): the lesson after a new half locks again, a child who had
  finished pre-K sees the pre-K groups again, a finished course celebrates again when the new half is passed, and a game that names no
  lesson, opened by every lesson passed and never played, closes until then (since pass RA a game that names its lesson stays open).

## A student signed out after fifteen quiet minutes (pass NJ, Mikey: "Maybe we should have students auto-logged out after a period of inactivity kind of like the instructors?")

While a student is signed in on one of their own screens (`STUDENT_SCREENS`, seventeen: the overview, a lesson, practice, a story, the map,
the five result screens, a course's end and its story, Wonder and its voices, coloring, where a game is played, My progress and a writing
sent), every tap, key, scroll or pointer move marks the time. A check every fifteen seconds, a check as the page comes back into view and a
check at the first touch after a long quiet send the student to the sign-in screen once `STUDENT_IDLE_MS` (fifteen minutes) have gone by
(`studentIdleOver`), with nothing counting down on the screen and no backup file. A clock moved back is not quiet: the count starts again
from now (`quietStart`). The touch that wakes a device left too long signs out and presses nothing: every waking event but a scroll is held by
its kind, a press until its click or 400 ms after the finger lifts or the touch is cancelled, at most three seconds, and a key, a
pointer move or a wheel 800 ms (round two's code read: holding only a press let a mouse's first move through), a press begun inside
those 800 ms held as a press from then on (round three's code read). The note that brings a student back after a refresh carries the time of the last activity, and a
browser opened again goes back to the student's place only within fifteen minutes of it, or with a note at most `STUDENT_CLOCK_SLACK_MS`
(a minute) ahead of the clock (`whereNoteFresh`); otherwise the sign-in screen shows and the note is erased, a practice round left half
done with it. A reload counts as activity: a note still fresh brings the student back and starts the fifteen minutes again. A walk-through
is never signed out, and the first week tour pauses the clock. Every screen the app uses is on exactly one of the student's list, the
educator's (`EDUCATOR_SCREENS`, a quiet minute, counted down on a chip) and `UNTIMED_SCREENS`, the front door and six educator screens the
educator's clock does not cover (EARMARKS A131), each with its reason.

## The play clock, and a page's colors kept (pass RB, Q173 and Q174; the colors from pass NY)

One clock serves every game and every coloring page (Mikey's answer to Q173, December 31, 2026). Finishing rounds adds five minutes to it,
`PLAY_UNLOCK_SECONDS`, at every age ("5 minutes instead of 3 was on purpose since they are sharing games and coloring"). It holds fifteen at most,
`PLAY_HELD_SECONDS` (Mikey: "Maybe we should cap the amount they can earn at 15 minutes", then "I meant saved up time"), so play cannot be
saved up into an afternoon. A day has no limit of its own. Until pass RB each game and page had a clock of its own: three minutes to
grade 2, 2.5, 2 and 1.5 above, and then a rest of 15, 30, 45 or 60 minutes. Older students got less so that their day tilted toward the lessons (pass AP); he chose the
same for every grade, and the rounds hold that balance now.

`playClock` reads the log since the latest reset, from start to end, and stores nothing:

- It starts at five minutes, so nobody's first day meets a locked door.
- A finished round counts, passed or not. So do a Quick Review, a checkpoint, a quick check that was read and a paper handed in, one a
  lesson until an educator marks it. When the rounds since the last five minutes reach `CONFIG.ROUNDS_TO_PLAY`, five more are added and the
  count starts again. The setting has one number for rounds in a pre-K course and one for rounds from kindergarten up. Both are 2,
  Mikey's answer to Q174, "Every two finished rounds". The course the round is in decides, not the child's grade, so the log alone gives the answer.
- A round in a reader's course that was tapped through does not count (`roundTappedThrough`): three in five of its answers came in under
  `RUSHED_ANSWER_MS`, two seconds, and it was not passed. Without this five minutes would cost twenty seconds of tapping. A quick round that is
  passed counts. A read-aloud course has no such rule, since each question there stays until it is right.
- A visit takes the seconds its event says it played, at any game or page. What it leaves waits. A visit logged before pass RB says no
  seconds and takes nothing, since it ran on a clock of its own, so an older record opens with five, ten or fifteen minutes. A game closed before Begin
  takes nothing.
- Under twenty seconds, `PLAY_LEAST_SECONDS`, nothing opens, since a game would end as it began. Those seconds are kept, and they join the
  next five minutes.

The clock runs only while a child plays or colors. It waits through a game's welcome, and while the page is out of sight. No time of day is
read, so a wrong clock on the device changes nothing. Two devices' logs are joined in time order, and the play clock comes from the joined log. A
page closed in the middle of play is logged when the student is next here, from the count the device keeps every five seconds
(`visitLeftOpen`), so closing the page never hands play time back. One student open in two tabs has a clock in each until the page is opened
again, and can play the same five minutes twice.

A day's play for a child who plays as soon as she can, worked out by the rules test, in each choice of Q174, A being his answer, beside one favorite game under
the old rests (a round taken as seven minutes, ten from grade 4 up). A first day has five minutes more.

| Child | Rounds | Before | A: every two rounds | B: every round | C: one in pre-K, two after |
|---|---|---|---|---|---|
| Pre-K 3 | 6 | 9 minutes | 15 | 30 | 30 |
| Pre-K 4 | 6 | 9 | 15 | 30 | 30 |
| Kindergarten | 8 | 9 | 20 | 40 | 20 |
| Grade 4 | 8 | 7.5 | 20 | 40 | 20 |
| Grade 7 | 8 | 4 | 20 | 40 | 20 |
| Grade 10 | 8 | 3 | 20 | 40 | 20 |

Before, a child who hopped from game to game had no such limit: with six or more open, one was always rested, and a day with no round at
all could be all play. Now a day with no round gives what the clock holds and no more, fifteen minutes at most.

When the time runs out, a page keeps the colors the child put on (Mikey's answer to Q131: "Yes, the color pages can keep the colors from
the child's previous coloring time even after timer resets."), so it opens with them again; a game keeps none. Every writer (the five-second save and the end of a visit) stores a picture's colors
through `keptArt`: each point taken to one decimal of the picture's 100 units (`artPoint`), a point of a stroke kept only once the finger
has moved `ART_STEP` (half a unit) from the last one kept, and a page's colors thinned to `ART_BUDGET` (16,000 characters of JSON) by
`thinArt`, which drops every other inner point of each stroke as often as needed, each stroke keeping its two ends and every fill kept.
Measured in pass NY by script: a three-minute visit of steady scribbling at 60 pointer moves a second took about 418,000 characters
before, and 10,600 to 15,300 after. The clock bar, its whole the fifteen minutes the clock can hold, shows what is left from the first frame the screen paints (set before the paint, in a layout
effect, and held still until the second frame, so it never slides from the last picture's time; round one's screen read, its S6).

## Where the records are kept, and two waits (pass OA, Mikey's answer to Q135 (a))

On the standalone page every record lives in the browser's IndexedDB, moved once
from localStorage (tools/store-shim.mjs): copied in one transaction, read back word
for word, marked moved in both stores, and only then removed from localStorage. A
read that fails is never taken for a missing key: storageGet answers null only for
a key the page's script marks missing, and every other failure stops the step, so
nothing is written over a record that could not be read.

Two waits, each a choice:

- OPEN_WAIT_MS, 10,000 ms: how long the database may take to open before the page
  goes on without it, so a browser that never answers does not hold the Loading
  word for ever; far past the few milliseconds it takes on a working device.
- LOCK_WAIT_MS, 5,000 ms: how long a load waits for the lock that lets one tab at a
  time make the move (navigator.locks), asked only when there is something to
  move; far past the moment a move takes (engineer S measured thirty records of
  3,017,728 characters each, 90,531,840 in all, saved and read back in 223 ms in
  Chromium), after which the load goes on as after a failed move, using
  localStorage for that visit.

