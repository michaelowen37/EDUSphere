# The writing review

Written 2026-10-03 (pass JE) from Mikey's review of the newest lessons on his Mac. Mikey first planned for Fable 5.1 to do the rewrite. After the Opus sample in pass JF he asked Opus to carry on ("You can continue editing each lesson, story, title, question etc."), starting with pre-K and working up (pass JG). The file keeps its name so older notes still point here; it says plainly what he wants, whichever model does the work. Read it with docs/NEW-CHAT.md before the first rewrite. The work list, in order, is docs/REVIEW-LEDGER.md.

## What Mikey said, in his words

- "It reads robotically and has grammatical issues."
- "It reads as if it is just a bulleted list of facts rather than flowing nicely, looking at information from various perspectives and truly focusing on getting an idea across. Sounds more like it's attempting to check a box that the fact was presented."
- "I don't care if long explanatory text increases length, the ability to truly learn the information is priority. Not shooting for memorization."
- "Maybe lessons can read like stories and be more explanatory with greater context. We want thorough understanding not merely mapping to and crossing off of standards."
- "The stories are written a little better but are just kind of off a little. Maybe make them sound even more natural. The varying sentence length is good but the constant use of colons, odd starting points and assumptions."
- "We can cut back a lot on colons in our writing and cut back a little with semi colons too."
- "Maybe an example or short explanation can be added to some of these questions for context? Only the early learners need shorter questions but even those should prioritize context and flow over character limits."

## Why the old writing came out this way

The house rules and the pace produced it. Teaching text was written one idea per line. A test requires every quiz answer to appear in the lesson, which rewarded naming terms over explaining them. Prompts were capped at 70 characters. Each pass shipped a whole course in one turn, and no check measured whether a lesson reads well. Pass JE lifted the prompt cap and rewrote the house rule. Keep the good parts of the old rules (every answer is taught before it is asked, key ideas stay at 28 words a sentence) and drop the habits.

## What good looks like

### Lessons, grade 3 and up

- Explain the idea as a system. Say what it is, why it exists, how its parts connect, where it shows up in a reader's life, and what goes wrong without it, in the order a curious person would ask.
- Write connected paragraphs, the way a good teacher talks, never a stack of one-line facts. Length is welcome when it buys understanding.
- Show the idea from more than one side. Give a worked example with real context, an everyday comparison, and the view of someone who would see it differently.
- Define a word in the sentence where it first matters, then use it again so it sticks.
- Every answer in the module's question bank is still taught in the lesson (tools/untaught.mjs), but taught by explaining it, never by listing it.
- Colons rarely, semicolons sparingly. A colon joining two thoughts is usually two sentences, or one sentence with "because".

### Early years, pre-K to grade 2

Short, spoken, and shown rather than told, as now, but natural. Context and flow come before length.

### Questions

- Ask in natural, complete sentences, the way a teacher would say them aloud. Write answers the way a person would say them.
- Give context when a question needs it, with a short example or the bank entry's setup line (returned as `story`). There is no character limit now. A 400-character guard only catches a pasted paragraph.
- Never trade accuracy for flow. Mikey's own example shows the trap. "As prices rise, what happens to demand? It falls." mixes up the exact idea the course teaches. A rising price lowers the quantity demanded, a move along the curve. A fall in demand means the whole curve shifted because something else changed, like income or tastes. A version that flows and stays right is "When the price of something rises, what usually happens to the amount people want to buy? It falls." In the same way, "Which word best describes when supply equals demand?" reads well but blurs the idea, so ask "What do economists call the price where the amount buyers want matches the amount sellers offer?"
- Mikey's other examples, to fix first: the production possibilities frontier question about the frontier moving outward (it needs a picture in words of what moved and why), "Comparing the benefit and cost of one more unit" (too blunt; give a small example, such as deciding whether to bake one more batch of cookies), "Where quantity supplied equals quantity demanded is called what" (sounds machine-made), and the lesson line "A cold snap raises demand for heaters while a new factory raises their supply: the quantity sold rises for sure, and the price depends on which shift is bigger." (explain each shift in its own sentence, then what the two do together).

### Stories

- A natural voice, varied sentence lengths and few colons. Open where a reader can follow, not on an odd detail.
- Never assume the reader knows something. "Adam Smith opened the Wealth of Nations" never says it is a book, Smith's 1776 book about what makes nations rich, and a line about "the day the transmission goes" assumes a car-repair idiom. Say what a thing is the first time it appears, and let the story grow when that is what it takes. The pin factory deserves the room.
- Keep the Miniature Gladwell arc, the cast rules and the true-story checks (every fact verified by web). Keep every picture beside the paragraph it shows (the art audit); a rewritten paragraph may need its picture's caption and prompt updated in docs/ART-REQUESTS.md.

## Sentence length

Mikey checked ElevenLabs' Eleven v4 page (his screenshots, 2026-10-03). It sets no sentence-length limit, takes up to 10,000 characters in one generation and stitches longer pieces together, and uses inline tags such as [pause], [long pause], [whispers], [excited] and [sighs] where older models used SSML breaks. So audio never shortens a sentence. Write each sentence as long as its thought needs. The only reader whose sentence length still matters is a pre-reader listening, and even there flow and clarity come first. The tests keep a 45-word run-on guard for stories and explanations (it was 32), the eighteen-word read-aloud rule for early-years stories, and 28 words for each sentence of a key idea.

## Audio tags

When a story is read, write its audio tags in the same pass (Mikey, pass JH). A story's `audio` field in src/stories.mjs is its words with Eleven v4 tags in square brackets and nothing else changed, and readers never see it. Use sound effects sparingly, one to three a story, where the story already names the sound (a splash, a moo, footsteps in snow). Use feeling and delivery tags where a line turns ([puzzled], [whispers], [sighs], [delighted]), and end an early-years story's closing lesson line with [slowly, warmly]. Questions are spoken warm, pleasant and mildly upbeat, never over-excited. Young learners hear words drawn out and stressed the way a favorite preschool teacher says them; older learners hear a warm, engaging voice that never talks down. Then run node tools/audio-ledger.mjs > docs/AUDIO-LEDGER.md. Mikey also welcomes more paintings wherever a picture would teach a lesson better; log each one in docs/ART-REQUESTS.md (the lesson screen will need a painting slot the first time one is used).

## How to work

1. One small batch a pass. Three or four modules (lesson, story and questions together), more for the early years. Slow is the point.
2. For each module, read the lesson, the story and the bank, then rewrite them together. Check every fact by web, with the newest research and older findings kept as history with their date. Read every sentence aloud.
3. Keep the standards citations exactly as they are unless one is wrong. Keep the bank at least as large as it is, since questions are never reduced, and keep every answer taught.
4. Mark each item in docs/review-status.json with the pass name, then run node tools/review-ledger.mjs > docs/REVIEW-LEDGER.md. The ledger's colon counts show the change.
5. Deliver the pass the usual way (docs/NEW-CHAT.md and CLAUDE.md), and say in the DECISIONS entry what changed in each module.
6. Mikey approved the voice after the JF sample. Keep showing him each batch, and change course when he says so.
7. New courses after the review (PHIL 1301 and the rest) are written this way from the start.
8. Read docs/PICTURE-CANDIDATES.md (node tools/picture-candidates.mjs) for the modules in the batch, and give each comparison its picture where seeing the real thing teaches more than the words.

## Learned in pass JF, from the first rewritten module

- The screen used to break every lesson paragraph into one sentence per line (formatTeachingText), which is a large part of why lessons read like checklists. Set `prose: true` on every rewritten lesson so its paragraphs stay whole, and put each key term in bold (**term**) where it is defined.
- Scarcity, trade and markets (college macroeconomics: the lesson, the story S3596 and the bank macro-markets) is the first rewrite and the reference for the new style. Read it before writing, and change it too if Mikey asks.
- A question that needs a situation gets a setup line, the bank entry's fifth item, and its prompt names the setup with "this". The untaught check reads answers of three words or fewer, so those words must appear in the lesson's paragraphs or key idea (for example "it falls" and "it moves outward").
- A short story may run to 350 words. If one truly needs more room, ask Mikey before raising STORY_WORD_LIMIT.

## The tour

Never change the words on the tour cards (Mikey, pass JI). The pages behind them come from the live lessons and titles, so look at them when a rewrite touches what they show, such as the fraction lesson behind card 2 or the sample students' modules.

## Order

Mikey's order (pass JG): pre-K first, then kindergarten, grades 1 to 12 and college, course by course, core courses before electives. docs/REVIEW-LEDGER.md lists every module in that order, then the long stories, the games and the Wonder questions. The three other modules Mikey named in his first review (Saving, investing and risk; The communication process; Communication and audience) come up in their grades.

## The full standard (pass JO, Mikey: more than grammar, accuracy, colons and audio)

Mikey asked whether the review covers writing style, explanatory quality and context in the lessons, titles, questions, answers and stories, and pictures that add value. Passes JG to JN did not, fully: they were a first pass, fixing facts, punctuation and story flow and writing audio tags, with some explanation fixes, but they did not rewrite lessons for teaching quality or add lesson pictures (the app had no lesson picture slot until pass JO). Those items are marked "firstPass" in docs/review-status.json, and the full standard goes back over them, starting again at pre-K. An item counts as reviewed only when all nine of these are done.

1. Accuracy. Every fact checked against a source; nothing a learner will have to unlearn later; the numbers inside a story add up.
2. Teaching quality. The lesson says why, not only what, and connects its ideas into one system (what causes what, how the pieces fit). It gives one clear example a learner can picture, at the right level for the grade, and teaches everything its questions ask. Since pass LE (Mikey): the same idea is shown from up to four angles, other ways of looking at it with pictures that change with them, where the topic bears it, and never an awkward angle to satisfy a count; most question kinds apply the idea to new numbers, words or pictures, so a screenshot of the lesson does not answer them.
3. Writing style. Natural sentences that flow, as in the Scarcity sample (pass JF): no colons or semicolons, warm plain words, no robotic runs, and the read-aloud limits for the early years. Since pass LE (Mikey) the read-aloud limits (eighteen words a sentence, and three syllables a word until pass LY retired that one) are guidelines against scrolling, kept when a longer sentence or word carries educational value or another rule needs it; the stories test reports them as a note.
4. Titles. Clear, accurate and inviting, shown in title case. In summary text a course or module title is in title case and emphasized, like a book title (pass LE).
5. Questions. Each reads as a natural sentence, with a setup line wherever the question needs a situation; distractors are mistakes a learner could really make; the answer is taught in the lesson.
6. Explanations. Each says the answer and the reason in whole sentences, so it makes sense read aloud or seen after a wrong answer, never a fragment that only continues the answer ("And in good shape."). A rule now checks this for pre-K to grade 1.
7. Stories. A real problem, a turn and a resolution; the lesson's facts and no others; one tense; smooth read aloud.
8. Pictures. A lesson picture (P serial) wherever seeing the real thing teaches more than words, such as landmarks, plant parts, instruments and the moon's shapes; story picture prompts match the story; every prompt follows Mikey's template, and a real place is checked against a photo. Since pass KZ (Mikey): whenever an app-drawn shape, diagram, coloring page or any other image would look better generated with Leonardo, add it to the ledger instead of drawing it, and keep a drawing only when it looks pleasant, sleek and accurate; a drawing that carries an exact count, time or length the question depends on stays drawn, and the real thing beside it becomes a painting on a line that states no count. Since pass LE (Mikey) the five pictures a story are a judgment, fewer when a picture adds nothing, more when it helps; and a generated picture is preferred over a drawing whenever it would look better (pass KZ).
9. Audio. Eleven v4 tags in every story.

## Learned in pass JP, the first full-standard batch (pre-K 3)

- For a pre-reader the spoken script is the lesson. The read-aloud screen shows one line at a time with its picture, and the paragraphs and key idea never reach the child, so the review rewrites the script first and the paragraphs to match. Every word the questions use must be spoken in the script: More once asked for fewer and never said the word.
- Forty read-aloud lessons have no script. Since pass JP they speak every paragraph and then the caption, far better than the single caption they spoke before, but a lesson written for the ear is better still. Write each one a script when the review reaches it.
- A lesson picture in a read-aloud lesson names its spoken line (step) and shares a word with it.
- Anchor an early idea to something that is truly so (yellow like a banana, not like the sun), and never model something unsafe, even in passing.
- Explanations say the answer and the reason in the lesson's own words (This one is red, like a strawberry; The big circle takes up more room, so it is bigger).

## Learned in pass JV (kindergarten Letters)

- Write every sound a voice will say as the sound or by its anchor word (cuh; the sound at the start of apple). A voice reads a bare letter as its name, so "C, a, t" was heard as see, ay, tee, which never blends into cat. Check scripts, setups, explanations and stories for this, not only lessons about sounds.
- Describe a traced letter the way the app draws it (TRACE_LETTERS), and check the drawing too: six letters were drawn from the bottom while their lessons said down.
- When a lesson cannot show everything its questions ask without becoming too long for its learners, split the asking across lessons by family rather than lengthen the lesson, say so plainly, and record it. Each round's review question keeps earlier lessons in practice.

## Pictures beside comparisons (pass JV, Mikey)

Mikey's example: the pre-K 3 Triangles lesson says a slice of pizza is almost a triangle, and a slice beside the triangle shows it at a glance. Whenever a lesson compares an idea to a real thing (almost a triangle like a pizza slice, a cone like an ice cream cone, red like a strawberry), part 8 asks whether a picture of the real thing beside the idea would teach more than the words. For young learners it usually would. Do both halves: give the line a drawn pair now when the app can draw the thing (show a pair, the real thing and the idea, adding a drawing if one is missing), and log a P painting in docs/ART-REQUESTS.md with the real thing and the idea side by side. A painting replaces the drawn pair on that line once Mikey uploads it. docs/PICTURE-CANDIDATES.md lists every early-years lesson line that compares and has no picture yet; read its rows for each module in the batch, and widen the tool to older grades when the review reaches them.

## Learned in pass JW (kindergarten Counting, part one)

- Check that every wrong choice is truly wrong when one category sits inside another. A square is a special rectangle (TEKS K.6A), so a square shown with rectangle offered as a wrong answer was a question with two right answers, and the old lesson taught a child something to unlearn.
- Check a story's way of solving its problem, not only its facts. Two boys settled who had more blocks by which row was longer, the exact mistake young children make (Piaget's number conservation); matching in pairs or counting is the honest way.
- In the early years an explanation gives its reason in the lesson's own counting words: Four dots are more than two dots, because you count past two to get to four.
- A real thing beside a shape is worth a line of its own, with a drawn pair now (add the drawing if the app lacks it, as the door and the window were) and a P painting logged for it.

## Learned in pass JX (kindergarten Counting, part two)

- When a standard names something with "including" (TEKS K.7A's capacity, K.6C's flat parts of solids) and the course never teaches it, teach it and give it a question kind of its own. A citation alone claims coverage the learner never got.
- A picture beside a counting question shows the things being counted (a group of squares, not dots standing in for them).
- Comparing length or height needs a fair start, both lines starting at the same place and both towers on the same floor, and the lesson says so.
- Before naming a one-off child in a story, read the names in the course's other stories. Five Counting stories gave their lead a name another Counting story already used.
- A comparison line gets its painting logged even when the app can draw the pair (P23), so docs/PICTURE-CANDIDATES.md never grows in a pass.

## Learned in pass JY (kindergarten Looking at the world)

- Check which edition of a standard is in force before checking its codes. Kindergarten science cited 2017 codes after the 2021 standards replaced them, and a code can name a different skill in each edition (K.9A was living and nonliving in 2017, and it is day and night in 2021).
- Test a definition against every example its bank uses. "It does not eat, so it is not living" was true of ice and untrue of every plant in the same bank.
- When a standard lists what must be taught (the five needs of a plant in K.12A), teach the whole list, each item true at the child's level (nutrients are not food, since a plant makes its own).

## Learned in pass JZ (kindergarten Me and my community)

- An explanation that says the question back teaches nothing (Who teaches you at school? A teacher teaches you at school). Say what the person does or why the answer is right.
- Read every example against its caption. Two more disagreed (four dots captioned five votes, a cup captioned a drop of water).
- Keep each claim true as said. Nobody must have an apple; an apple is a need because it is food, and that reason also tells it from candy.
- When the review finds a standard no lesson teaches, earmark it in docs/EARMARKS.md, the one list since pass KD, rather than build it (Mikey: accuracy of what exists comes first).

## Learned in pass KB (Taking care of me, and the trace arrow)

- A plan's source line can name the right section while its codes come from somewhere else. Read each code's words in the named section; the kindergarten health codes K.1A and K.1B were not in §115.12 at all.
- A read-aloud lesson without a script reads its paragraphs out. Write it a script for the ear when the review reaches it, as this pass did for all four.
- When a picture follows a curve, place what sits on it along the drawn curve, not along a straight tangent (the trace arrow).

## Learned in pass KC (kindergarten computer science)

- Read a code's subsection letter too. In the 2022 Technology Applications sections, (b) is the introduction and (c) holds the knowledge and skills, and a paragraph with a single expectation, such as 126.1(c)(2), takes no letter.
- A read-aloud lesson without a script reads its paragraphs over one picture; write the script so each line shows what it says.

## Learned in pass KD (I can listen, I can say)

- Check a social skill against how its own experts teach it today, not only against the standard. Whole body listening (Truesdale, 1990) had become a rule that marked a child who listens looking down as wrong; its creator calls it a tool, not a rule, and its publisher now teaches listening with brain and body. The brain is the listener, the body helps, and children listen in different ways.
- A clipped word written for a voice is usually another word (do, di, fun). Teach the end of a word by the words its last sound tells apart (cat, cap, can), never by spelling the clipped word.
- Keep idioms out of early-years lines (kind words open doors), and never make a feeling the wrong answer (crying, or a waaa among the choices). Say the feeling is okay and what words can still do.
- When a cited standard has lettered parts (SL.K.1.a and SL.K.1.b), read them and teach each part the lesson claims.
- A course's long story often repeats its lessons' mistakes; read it when the lessons change, even before section 2 of the ledger reaches it.
- Every earmark goes in docs/EARMARKS.md and that pass's DECISIONS entry, nowhere else.

## Learned in pass KE (kindergarten Me and my mind)

- Read each citation against the lesson, not only against the published text. Two codes were quoted exactly and taught nowhere (the meaning of goals, daily physical activity); a citation a lesson does not teach is a claim the learner never gets.
- When a standard names a count the world has outgrown (the five senses), teach the count the standard asks for and tell the truth beside it, so nothing has to be unlearned later.
- For feelings, the clue comes before the name. A child identifies a feeling by what the body does (hot and tight, shaky with a fast heart) and only then can say what it is called.
- Quote a national framework from its own document (CASEL's 2020 SEL Framework), never from the paraphrase that reached the plan.

## Learned in pass KF (kindergarten I wonder)

- A word a lesson uses about a person in history is a fact to check like a date. Plato was called Socrates's friend; he was his student, and the story said it too.
- When a pass retires a rule a learner was taught (listening with your ears and your eyes, pass KD), search every lesson and long story for the old wording in the same pass. I wonder had it twice.
- An example that shows a rule should say which part of the rule it passes or fails (a blue shirt is not about going outside; Tuesday has nothing to do with apples), or the child only hears that one is silly.

## Learned in pass KG (kindergarten Needs, wants, work and saving)

- A national framework has editions too. The Council for Economic Education's third edition (2025) replaced the 2010 standards the project cites, with new numbers and new words; check the newest edition before quoting any framework, as pass JY learned for TEKS.
- A computed question's explanation is read like any other. Colons hid in the sums (a deposit puts in, a withdrawal takes out: 8 take away 3 is 5).
- When a long story says a rule the lesson never does (a trade works when both want what the other has), the lesson gets it; the story is not where a child is taught.
- A sad feeling after a choice is part of the lesson, not a flaw in the child; name it as normal.

## Learned in pass KH (kindergarten On the farm)

- An earmark can be covered by a course in another subject. The science earmark listed the plant and animal codes, and the agriculture course had mapped every one of them; read every plan that cites the section before building anything from the list.
- A fact settled in one course must hold in every course. Looking at the world stopped calling nutrients food in pass JY, and From seed to plant still did; grep every lesson for a corrected claim in the pass that corrects it.
- A bank at the round's bare minimum (five questions for a five-question round) is a bank to grow, since no round can vary.

## Learned in pass KI (kindergarten Money and me)

- Two courses on the same strand say the same things in the same words. The business course and the economics course both teach goods and services, banks and income; a child who meets both should hear one voice.
- A thing a lesson names, it also says what it is. A food bank and an animal shelter were named for a five-year-old who may know neither.
- A computed question's words are checked like any other (one dollar, two dollars), and a bank whose setups the rules read for numbers never carries a wordy setup.

## Learned in pass LE (the rules audit rewritten, the limits made guidelines)

- A rule's reason decides its strength: the eighteen-word sentence exists so a young reader is not scrolling, so it is a guideline a longer sentence can outweigh, and the test now reports it instead of failing. A rule with a reason that admits no exception (an answer must be taught before it is asked, a count in a painting must not contradict the lesson) stays a hard test.
- The audit itself is the rule most worth keeping: whenever Mikey changes the app's structure or an algorithm, the change goes into docs/RULES-AUDIT.md in the same pass, and nothing there is deleted or changed without his approval.

## Learned in pass LK (a sample drawn by the real code)

- A sample built by hand to look like a real screen drifts: the LI tour sample missed the Merge link and the Wonder pill and was laid out differently, and Mikey saw all three at a glance. Feed made-up data through the real component instead, with taps switched off, and the sample can never differ from the page.
- Count a daily allowance against the day as it started, not as it stands: finishing the first review shrinks the queue, and a rule that rechecked the live queue would cancel the second review the backlog asked for.

## Learned in pass NX (the week's pass for the checks' own tools)

- A brief names the section a reader reads by its heading, never by its line numbers: round two's brief named the lesson brief by lines that the copies had outgrown, and one reader of four read only what the lines named.
- A part of a fix is proven only by a check that fails without it, and the proof is run, not argued: tools/undo-alone.mjs does it for every hunk of a change, and an engineer's own runner that copied no fresh tests (a command missing on the machine) had to be run again.
- A rule that compares choices reads them as a child sees them: two alike pictures tagged #0 and #1 are one picture, so a bank met the by-design rule only because its twins' tags made one picture two choices.
- A reader's finding is read against the project before it is called a plant or a false alarm: about sixty findings of the measured lesson reads were real defects of today's lessons, among them banks a child can answer by habit (a yes or no bank answering Yes on 70 percent of seeds, two fixed off-topic replies) and a line that sends a child to the slide with no grown-up named; they wait for the next lesson pass (EARMARKS A181; twelve lessons' fixed in pass NY).

## Learned in pass NW (the blind read names its by-design marks)

- A mark a reader judges by design is written where the tool that prints it reads it, with the share it was judged at and the reason, so the next reader reads the reason instead of judging the mark again. In Talking with a friend and Play with a plan, every question offers one of the lesson's right acts beside one that is not, so a child who always taps Listen, or always taps Give a high five, is right whenever that choice is shown: the habit is the lesson itself.
- A tie is pinned by the rule its members share, never by one member's name: Play with a plan's five right ways to plan and play each show on about a fifth of its questions, so which one a blind read names best changes with the seeds.
- A rule that holds a reader's judgment is a tripwire, never the judgment. Of the 135 p3- and p4- banks whose "always the same choice" row leaned in pass NW (four of them grade 3 Philosophy banks), 58 showed no right answer as a wrong choice, and 57 do since pass NX read a twin as its picture (54 of the 131 pre-K), since a small two-choice bank of k rows, each with its own right answer, leans by arithmetic (0.5 + 0.5/k), so a reader still says which ones are the lesson itself (EARMARKS A180).

## Learned in pass NV (five older pre-K yes or no banks one word gave away, the one-word check widened, and a question's printed words kept whole)

- A yes or no bank is read for what a child could answer by without the lesson: one word in every Yes row and no No row, two words together, and a Yes share far from half. Five older banks, as pass NU left them, each had a word that told the answer every time, and a child who always said Yes was right six or seven times in ten; each now asks its places, voices, steps, feelings and problems both ways, from its own lesson's lines.
- A row asked both ways is read for what it mirrors: a dose can ask one topic twice, and the first question's explanation tells the second its answer (EARMARKS A179).
- A new row never makes a child's body a wrong answer: "When your friend talks, do you turn away?" counted a child who cannot face a speaker wrong, and now asks whose turn it is, as the lesson does.
- A More right answers line under "Is it okay to feel sad when your balloon floats away?" names sad or its sign, never the other feeling, however the question is asked.
- A row and its twin are fixed together. "Can a friend far away by the slide hear a big outside voice?" asked about hearing, which the fair-bank row reads as ability, and was rewritten in round one while its No twin, "...hear your whisper?", waited for round two; both now ask which voice you use by the slide.

## Learned in pass NU (four waiting earmarks a person sees: the Key Words kept whole, the sign-out chip under every pop-up, a shared title's course on the Quick Review card, and Ready below the walk-through tab)

- A What's new note's first sentence is what the pop-up shows on a phone, so it is short, about two lines at 320 pixels, and says the change; its example goes in the second sentence, which More Details shows. A block of four long first sentences pushed Got it, the pop-up's only way out, below the box on small phones.
- A pass that keeps words whole on one screen keeps them whole in the What's new note that tells of it: the note promising "re-introduction" never splits had split "re- / introduction" on More Details.
- A child's card that names lessons follows the one rule the educator's sentences follow: a title another lesson shares carries its course, in print and in the spoken line, "More and fewer from pre-K 3 math".

## Learned in pass NT (Mikey's answer Q123 in his own words, and three tools items: the floor guard's plants, the names in the CLAUDE files, and the rules test's planted copies)

- A sentence of Mikey's own words that reads two ways is offered a fix as a choice and left as he wrote it until he takes one; his typo is fixed and told. He took two phrases in pass NT ("questions that come back" and "that point instead"), each saying outright what the score does.
- A worked example in a What's new note is worked out from the code, and its claims are held to what the code does in every state, not only the example's: "a student with eight right in a row" is the latest eight answers, since a miss in the newest round breaks the run.
- A note the pop-up shows alone, cut at its first sentence, stands on its own words; one that opens "For example" leans on a note the pop-up may not show beside it.

## Learned in pass NS (Mikey's answers Q120 to Q122: a packet for each agent, the grown-up's card for Print tells us something, and the Key Word on what holds a confidence score down)

- A card says its question in words that point at nothing while its picture hides ("What does this print tell us?" under a card with no print showing), so it tells the grown-up to read the question again once the picture shows (round one's code and screen reads).
- A sentence that joins two rules with "and until ... unless" can be read as one rule lifted by the "unless": the Key Word's new sentence on confidence is asked about again as Q123, its two parts as two sentences.
- A number a test compares with the tool's own constant is pinned nowhere: Mikey's 40,000 is written into the test as his number.

## Learned in pass NR (Mikey's answers Q117 and Q119, print all around us and connections to a story at both ages, and four early Wonder questions)

- After a negative a child hears "either", never "too": "I could not sleep last night either", where the first build had a friend who could not sleep say she could not sleep too, and a turtle's line had a double negative.
- A story's problem is read against the animal: most owls hunt at night, so an owl awake at night is no problem for a story to solve; Owl now could not sleep in the day and counted the clouds.
- A reason names only what the child heard: in a bank of two stories, a friend's other story is told whole before a reason may name any part of it, since a reason that named what the friend never said told a child she was wrong by words she never heard; and a pronoun in it has one owner (round two found a "she" that could be any of three).
- One word, one bar: a sign or a box that holds a word in a painting shows the word's mark, one short bar a word, so a stop sign that the lines say has a word is painted with its bar, and a bar is placed so it reads as a word, not as another sign.
- A friend's whole other story, not a piece of it: a connection to another story is heard as that story, so a child can find what the two stories share, the same problem, the same feeling or the same kind of place.
- A fixed sentence's pictures are read again: when a fix changes a line's or a paragraph's words, every picture those words stand beside is read against the new words in the same round (a book the words never put down lay on a bench; a view from above could not show the faces its rows asked for).
- A claim a lesson softens in a fix is softened in its stories in the same round, as passes KF, KH and MA learned: Words all around us came to say where a word is seen can help us know what it says, and its story's aunt still said that you can tell by where you see it.
- Three topknots in one batch: a look the writers reach for more than once in a pass is read across the batch before it is written again (a note for the next writer; nothing changed).
- A word a picture prints is a printed word: a note that says "I love you" on its own button, under a question about what the note says, answers the question for a child who only matches letters (round one's screen read), so a print's words stay off the question and off its buttons while the voice can speak.
- Two children in one course are told apart by color before anything else: the look tool passes a different garment and a different style word, but a four-year-old sees "the girl in black" twice (Florence now wears a navy-blue sweater; round two).
- A word the ear can take two ways is reworded where it stands: "a palm seed", heard right after "a seed sits still in your hand", is the hand's palm to a three-year-old, so it is "a palm tree seed" (round two).
- Two cards of one question never end on one frame: "She had written, you are brave." and "Grandpa had written, I love you!" read as one beat twice, so the first now says "It said, you are brave." (round two).

## Learned in pass NP (Mikey's answer Q111, six pre-K lessons of Domain III, the read-along in questions, Wonder and the book, and four early Wonder questions)

- A lesson that teaches a guess builds its stories in mirrored pairs: each picture is the good guess after one story and the wrong one after its mirror (dark clouds bring rain, and when the clouds go away the sun is the good guess), since when the rain was always the good guess a child who always tapped it was right about two times in three without listening.
- A picture that holds another picture is never set beside it: the snow is the cloud with three flakes under it, so a child who tapped the snow for "Which one was a clue?" had tapped a cloud, and heard that the snow is not in the story.
- Every word a reason or a question uses is said in the lesson's lines first, fit among them, and each kind of question is asked in a line in the words its bank uses: "Which one was a clue?" and "Was our guess right?" were worked in the lines and never asked.
- A feeling is told by the story's moment, never by another lesson's faces ("Mad is not a good guess, because a tear rolled down Ava's cheek.").
- What a line says a print says is the print it shows: the voice said "Ben helps Ava." over three prints of "Ben hugs Ava.", in the lesson that teaches following print.
- A claim about which way we read is said of English ("In English, we read along each line the way this arrow points"), since a child may have Arabic, Hebrew, Urdu or Persian books at home.
- Acting a story out, retelling it aloud and handling a real book are read alike, as the child's own: the lesson teaches and asks what each takes, a turn with a grown-up asks for the doing, and the outcome is cited in part.
- Two drawings alike in color and shape are kept off one row for a three-year-old: the apple and the ball, both red and round, never share a row in Act it out or Tell it again.
- A grown-up's look is read against the course's teachers too, since the look tool leaves them out (a grandma in a gray bob and teal repeated First Steps' teacher, the one color that had looked free), and a batch's people are read together: with the tool's palette spent near the pre-K Reading courses, four of the six leads came out blond (Q114).
- What a grown-up holds is put down in the words before a picture shows her hands free (Mom's half-folded towel goes on the stack), and a night scene says night in its prompts, in warm lamplight, its mood warm and not bright.
- One voice tag never asks for two paces ("quick ... slowly" became Ramona's "high, squeaky" voice, a sound and not a speed), and the narrator never states a general fact in the present tense ("where wheels go" became "the right way").
- A phrase that can belong to two words is moved to its own ("At school, Ramona heard a story about a fox."), and so before a feeling word is heard as very, so a line says "so we can guess she will feel happy".
- A Wonder voice brings a point no older early voice makes: Chloe's book that stayed the same while she grew was the skeptic's punchline in the question about shoes too small, and Frederick's count of a sad story's pages was the measure four older voices take of a bad day.
- Two short voices of one question never make one point, and a skeptic's doubt is never heard as an answer to the grandparent just before it, in the long voices as in the short.
- A round's fixes are read across the batch together: written voice by voice, they wore one opening thin (three of one question's long voices opened on a grown-up reading to the child) and brought in older images (a prayer of thanks at the door, a comfort that comes along the road home).
- A study a voice tells is read in its paper, and where only an extract could be fetched, the record says so and asks for one read against the page itself.

## Learned in pass NM (Mikey's answer Q108, pre-K's questions about a story and print and pictures in three lessons)

- A question that asks for a word is read for every word that does what it asks: "Which word can start your question?" had two true answers, since what can start a question about a time or a place, so the bank asks for the word by what it asks about.
- A bank's prompts are read across rounds as built: a later round leaves out the last two rounds' questions, so four prompts, one to an answer, made a word not asked lately right 50 percent of the time where chance is 25, until each question named its own example.
- The echo rule keys a question on the thing it asks about alone: keyed on the other picture too, two print kinds were dropped from about 45 percent of rounds; a check now holds each kind once a round.
- A reason is said in its own lesson's words: the feel reasons leaned on the feelings lesson's signs, a big smile and a tear, which no line of Listen to the story says; they tell a feeling by the story's moment now, and the app-wide face rule lets that one shape through.
- A story bank is read blind two ways, by a child who heard only the story and one who heard only the question, and its by-design 100s are named rather than hidden.
- A row is read for what stands together: two lines that teach who found a thing drew it beside the friend who did not.
- The stories a pass writes are read against their subject's stories at both ages before round one: the two listening stories told one plot a year apart, a grown-up's tale on a couch with the part the child missed.
- A Wonder voice that tells a study is read in the paper, not its press release: the release had the cats never in the slips, and the writer's own guess, which the release does not make, had only the misnamed asked, where the paper asked both and found cats rarely.
- A claim about words is said of the writing it is true of: in English words are made of letters, and these pictures have none.
- Screen-reader words written for one bank are read in every older bank: "the words, g" named a letter in Space between words.
- A new check is run before it is trusted: the voice card's lone-word check read the card's name, not its quote, counted the closing quote mark as a word, and took names a later check in its file held, so the file would not have parsed.
- A measure is read for the element it names, as its check is: the lead's measure of the voice card read a copy of the voice's name, the paragraph round two found the browser check reading, so the card's own counts were found only in round three.
- A record's claim about a check is read against the check: section 6's row called the whole rounds' blind reads bounded, and nothing bounds them; they are measured, and the record says so.
- A question's choices are named to a screen reader in one form: "the words" named Space between words' answer alone, every other choice "the writing", in every question of which one has spaces.
- A 2022 code's successor is read in the 2027 file's own note: E12 and E13 marked the predictions outcome as taught, where the lessons teach what the 2022 III.D.3 asked.
- A pick keeps its scope: "Three lessons, about 15" sized this pass; a standing rule and the Fable line beside it were Claude's, and are credited so.
- A report is saved the moment it arrives: two of round three's five were lost when the chat compacted before they were saved.

## Learned in pass NL (Mikey's answers Q105 to Q107 and his Wonder words, the CLAUDE files trimmed, and pre-K 4's eight small letters)

- A bank made for several lessons by one maker is read in every lesson it makes: the three-choice screens built for More small letters changed Small letters' big and find questions for every child, which a digest of the older banks now shows.
- A reason after a wrong tap on the asked letter's other size names only the letter tapped: the two lessons' first reasons named the letter asked, so a small letter asked was told and a big one asked held back every time.
- Two rhyming names on one screen are a shortcut too: with ee and tee the two wrong choices, More small letters' third letter was the answer every time, and a child who knew that and no letter scored 63 percent.
- A letter's shape is said as the screens draw it, measured in the faces the page names and against the other size: big U was said to have no line down its side, and small k is about as tall as big K, so nothing tells those two apart by size.
- A rule that keeps a word whole is read for every word a new lesson puts before a letter: "the big I" broke before its I at 320 pixels, and the grown-up's card drew it as a word.
- A lesson's look reaches every letter it asks: seeds 1 to 6 asked only four of the eight.
- What a round asks earlier is a cue later: in rounds a No on a letter met earlier scored about 70 percent on the yes or no and same questions, the echo rule's price, recorded with a bound and earmarked (A141) rather than traded for another lean.
- Mikey's later words outrank an answer letter given in the same message: his Q105 (b) was built under his own sentence in the words that sentence set aside, until round one's screen read took it out and his next word made the whole page his terms.
- Every browser test that pins a count follows the pass that changes it: the fold check's floors were raised for the two lessons and the cue words test's were not, so the two lessons could have dropped out of its read unseen until round three's whole read of RULES-AUDIT found it.
- The whole reads of the long files after the records found twenty-six things to fix, most of them older rows, briefs and earmarks the pass's own work had made untrue, as in pass NK: a pass that moves a file's lines (the CLAUDE design records) sweeps every pointer to them.

## Learned in pass NK (Mikey's answers Q100 to Q104, six pre-K lessons in two waves, and the records written once)

- A check that reads a bank's reasons is matched by one that reads its explanations, and a check that a line says a thing by one that it shows it: round two's lesson and code read planted twelve false explanations and four lines showing the wrong thing, and every check passed.
- A rule written for one bank's screen or screen-reader words is read against every older bank before it ships: a letter rule meant for Small letters' tap named the words I and a "big I" and "small a" in Reading words, and a two-by-two grid meant for it grew nine older banks by a row.
- A question asks about the thing that has one answer: asked what a sentence does, "We see the sun!" scored "It tells" wrong, though the sentence does tell; asked what its mark shows, there is one answer.
- A rule is said of the set it is true of: "a big letter is tall, and a small letter is short" is true of the seven small letters the lesson teaches and false of b, d, f, h, k, l and t.
- Keeping two items apart changes how often each is asked: with c, v and z kept apart by ear, the yes or no read by the letter shown rose from 50 to 57 percent until each letter was asked as often as it has partners; and where one lean is traded for another through a round's rule, both are recorded with their bounds.
- A fold or a wrap is read on the product's own page: the test page's 8-pixel margin made a prompt wrap in a narrower column, and the fold check failed where the product passed on one bank (p4-turn-odd, 675 with the margin and 637 without), while the same-shape banks were under the fold on both pages until they were fixed.
- A setup that grows by a line is read for what it pushes below the fold: round one's clearer shape setup took a third line and put Check answer under a phone's fold on the same-shape questions.
- Records written once, at the end, are held by markers and pointers the docs sync test reads, so a count left behind fails a test instead of waiting for a reader to find it.
- The long files are read whole once a pass's records are written: the pass's own rounds read what it changed, and round three's whole reads of RULES-AUDIT, EARMARKS and INDEPENDENT-CHECKS found twenty-eight things to fix across them, most of them older rows the pass's work had made untrue, and the grown-up's card browser test still pinned to the last pass's 44 banks, which would have failed check.sh.
- A rule kept in the lead's memory fails: six screen briefs in a row left out the earmark rows a screen read must name, so the list now lives in the pass packet tool, printed with the screen brief and held to EARMARKS both ways by a test.
- A style the app needs is keyed on a class the code sets, never on :has() alone: the sheet's room under the countdown chip was keyed on :has(), which browsers before Chrome 105 and Firefox 121 drop, while the app runs from Chrome 80 and Firefox 78.

## Learned in pass NJ (Mikey's answer Q99 and his new order, a student signed out after fifteen quiet minutes, and every Wonder question on by default)

- A rule that reads the clock is read with the clock set back a few seconds: the idle sign-out sent a child working on a question to the sign-in screen when a time sync stepped the clock back, and erased the practice round.
- A set of screens that turns a behavior on is a list in logic, named one by one in a test, and every screen the app has is placed once, on it or on a named list with its reason: a floor of fifteen let two of seventeen drop unseen, and placing them all found six educator screens the educator's clock never covered.
- A default changed for everyone is read for the people who chose before it: a school that had approved only some Wonder questions now has every one on, so What's new says so and Mikey is told.
- A one-tap action that undoes many careful choices is read for the mis-tap undone: Turn them all off and then on had brought back every question a school turned off.
- A build read from a page's style is read against what a child can open: Let's Color opens a page for every lesson passed, so its busiest pages open in pre-K.
- A control a pass makes central is read on a phone with every layer over it and in each of its states: the educator's countdown chip lay over the Wonder sheet's only button, an Off row read 2.9 to 1, and its link was 16 pixels tall.
- What's new is written before the first read: both readers met the old popup still asking for approval before anything else.
- A guard narrowed for one kind of event is read for every kind that used to pass through it, and a hold lengthened for every way its end can fail to come (round two's code read): holding only a press let a mouse's first move sign a child out and its click press what then stood there, and a key's hold waited three seconds for a click that never came.
- Room kept for a layer is read at rest, as the screen opens, not only scrolled to its end (round two's code read): 72 pixels kept at a sheet's foot cleared the countdown chip only once the sheet was scrolled down, so the chip now moves to the top while a sheet is open.
- What's new is read for what a change costs as well as what it gives (round two's final read): it told every educator nothing was lost at an idle sign-out, where a half-done practice round is.
- When a rule is removed, every line that states it is searched for (round two's whole reads): the approval gate still stood in RULES-AUDIT's Wonder text row, the Wonder brief and Q5's line after round one, and the old order's "after the standards review" in six of EARMARKS' status cells.
- A count in a record is taken again by the rule it states after a fix moves rows (round two's whole read of EARMARKS): L23's skin count had left out the long stories and taken in the coloring pages, which write no skin.
- A fix to a layer is read in every frame the app is shown in, the preview's page-tall frame among them (round three's code and screen reads): the sheet's 56 pixels, marked !important, beat overlayPlace's own room and opened every sheet out of sight in an 800-wide frame.
- A layer moved to clear one thing is read for what it covers once moved, at rest and scrolled (round three's screen read): the chip moved to a sheet's top cleared the button and lay over the words of 368 of 402 sheets scrolled to their end.
- A hold that ends on a timer is read for a press begun inside it and let go after it (round three's code read): a mouse moved, pressed at 600 ms and let go at 950 ms had clicked through the 800 ms hold.
- A test that walks in a page-tall frame presses from inside the frame (round three's second code read): a forced click outside the host's screen threw and ended the tour test with no summary.

## Learned in pass NI (Q98 (a)'s picture cards, pre-K 4's Q, V and Y and Write your name, four early Wonder questions on feelings, and their stories)

- A story's first draft is read against the story of the lesson before it, beat by beat, before anything else: "Letter day" walked "Bear hides"'s beats (a hiding game with letters), and was rewritten as "I spy on the rug".
- A call before the find is read for who makes it: the one call that may come first is the child's own, ending the sentence right before the find in its paragraph; a grown-up's "She pointed and said, Spoon!" a paragraph earlier names the find early, and the stories test now fails it.
- A find the child calls by a word's parts is a find too ("Duh, og, dog!", "Puh, eye, pie!"), and a picture before a find shows nothing it names, the child's own clothes included (A game on the porch painted the socks before Ingrid found them; its first two pictures are now framed from the waist up).
- A voice sound a story uses as a sound is named in its row ("Yuh!" can be read as "Yeah!"), and every letter of a run spelled aloud is named one at a time, a repeated letter too ("S, h, e, l, l"), sung where the clip is sung.
- A Wonder voice's count is counted against the people it names ("four of us" named five); the short voice, all a pre-reader hears, names the grown-up beside a child wherever a child could be alone (under a party table); and an answer is read as a child at that place might act it out ("Find a quiet spot", now "Ask for a quiet spot").
- A lesson that asks by a letter's name says that letter first, in each name it uses (Write your name asked T, N, e and d its lines never said), and a claim about writing is read against the scripts children meet at home ("In English, we write them from left to right").
- A new bank gets what the last pass's banks have before its notes say so: near misses proven with each guard taken out, the rule reads with their plants, and the blind reads alone and in rounds (the ten new banks had re-derivations only).
- A measure of several bounds gives each bound its own message and a plant made from the real thing with one thing changed that trips it alone (vvv's five bounds stood under one message, none tripped alone).
- What a fix moves off the screen is told to the person who must say it (the picture cards said the names before Ready and never again), and a control a fix adds is read for what it pushes below the fold as a child sees the screen (Show the words again pushed Check answer under the fold).
- A pattern that reads a name takes the forms a name has, a hyphen among them, in the code and in the tests that scan it (the yo-yo was icon:yo-yo to describeChoice and "yo" to the icon list).
- A thing a story leaves where a small child sits is read for its small parts (the marker painted with its cap on).
- A check a fix adds is run over every line it reaches before its record says what it holds, and its rule is the one the fix keeps: the lone-letter read, written for "comes / m.", failed six older lines whose letter comes after a mark and starts its own sentence or clause ("Letters have sounds. / M says mmm", "C says cuh, / G says guh"), which keepLoneLetters, holding a letter only to a word, rightly leaves; it now reads only a letter right after a word and counts the others. A list a check prints in short (its first four) is read whole before a rule is made from it: the first run's four were six.
- A scratch tool that writes into the project takes out what it wrote when it ends: two slices of the rules test sat in tests/ and a zip from inside the folder would have carried them; the docs sync test now fails a hidden file in src, tools, tests or docs (round two's whole read and code read).
- A test that lists texts reads an array part by part: String() of a story's paragraphs joins them with commas, which hid 17 stories' runs from the question screens test's list (round two's code read).
- Every fix a round makes has a check that fails without it, or is named as read by eye: four of round one's screen fixes had neither (keepLoneLetters' own rule, More Info's print size, the closing title, the yo-yo's string), and the rules test now pins each (round two's code read).
- A call alone before the find is read for who says it, as "said, Spoon!" is: "Spoon! said Mom." a paragraph early passed the find check, and so did a grown-up's "said, Spoon!" right before the find; the stories test now reads the speaker (round two's whole read and code read).
- A claim about every step of a thing is read against where the story puts it: "Each step made it softer!" holds outdoors and not in a room whose walls send the sound back, where the long voice already said "At ten steps the music was softer." (round two's accuracy check).
- The When section's second agent reads the prose alone: one story check that read the story, story flow and picture briefs together left no separate flow read, and round two ran one (round two's whole read of INDEPENDENT-CHECKS).
- A word cut to pay for another is read for what it leaves: cutting "both" from "Grandma wrapped them both in her quilt" to pay for "to herself" left "them" with no home in its paragraph, and "both" went back, paid for by another word (the third read's words read).
- A lone small letter that is a word to the ear is said as "the letter u" or "the u", in a line and in a reason alike: "It is u." and "This one starts with u" are heard as "It is you" and "starts with you" (round two's story flow read and the third read).
- A hold that keeps a letter with the word before it is read where the page cuts sentences: the no-break space before a middle initial ("Stephen F.") made the reading light end a sentence there, a sentence behind the voice, in six story paragraphs (the third read's code and screen reads); words a reader proposes are read again on the model that did not write them before they stand.

## Learned in pass NH (the pass packet, the grown-up's card on every letters question with the letter hidden beside it, and pictures at the screen's size)

- A picture of a screen read by eye is the screen's own size, one per scroll position. A picture of a whole page draws everything pinned to the screen (the green frame, the Walkthrough Mode tab, the scroll cue) where the screen stood when it was taken, so the frame's edge crossed the page in Mikey's screenshots of pass NG's own pictures, which no phone shows.
- An estimate a question gave is measured once its answer is built, and the record gives the measure beside it: the pass packet, estimated at about a fifth of the files a lead read, is about half for a pre-K pass, since the recent rows such a pass touches are most of the file.
- A question's mechanism is read against kinds it did not name, by the question's own measures: Q97 closed a Yes or a button's number carried across Ready, and A and B's sign word let a child carry a place there, the same route. A fix made by that reading is read again on its own words for the same route: the card that said the word in small letters gave the place back to a child who knows small letters.
- A general claim about a set is read against every member: "the card says what the voice says without the letter or its name" was untrue of the two kinds that ask for a letter by its name.
- A test that holds a tool's output is read for whether it holds the tool's choices: the packet test held every copy byte for byte, and seven parts of the packet's choosing, undone one at a time, passed it.
- A comment's reason is read against the measure it implies: "their answers are pictures, so they print nothing a child could match" was untrue of the seven picture banks that print the pictures' names beside the letter.
- A fix that moves words a person reads is read from that person's side: Q97 (a) took the question off the grown-up's card, and nothing on the card told the grown-up to read it after Ready, where every card until then had held the whole question.
- What a fix hides is read for everything else it told apart: the tiles hidden until Ready were also what told a capital I from a small l in "Tap the letter I."
- A count a browser test gives names its page: the test page keeps the browser's 8-pixel margin, which index.html takes away, so the card's fold count (7 of the 32) was the test page's, where the product's was 2.
- A pass's records are read again after every round's fixes: round two's final read found counts and statuses written before round one still standing after it (a waiting list called empty, 32 packet checks where there were 38, no open question where Q98 was open).
- The whole read of the three files is shared among readers, one part each, read from its first line to its last in the shell: one reader that also diffs and runs a pass cannot hold 1.2 MB, and a file tool can cut a line of thousands of characters short. Pass NH's four readers found eight findings on lines the pass packet had left in its index, and the screens and pre-K areas widened for them.
- A change to the product is swept through every line that describes it, in every file, the briefs among them: the rules audit's opening line and its plan's first step still said every chat reads the whole file, its row on a letter question's print still printed the whole question with no voice, and two brief lines still had the letter beside the card.
- A choice is credited to Mikey only as far as its words reach: Q95's choice (a) named the RULES-AUDIT and EARMARKS rows, and INDEPENDENT-CHECKS in the packet was Claude's reading of the question.
- A check.sh step keeps the line that says why it failed: check.sh's first run lost the cue's words test's failing line, since the step kept only its last line, and the test passed alone, so the step now keeps its whole log, as the click-through does.
- A test's plant is read for whether it took before its result is read: the say-along word's plant narrowed the word's box and read it, and in check.sh's long runs the page's own refit had set the room back first, so the box read 201 pixels wide and the check failed a working app; it now plants again until the box is the one asked for.

## Learned in pass NG (the grown-up's card, a note when the app cannot start, CLAUDE.md's third part and the model map)

- A failure path is checked where the code really fails, inside the real tree: the note's check swapped the whole app for one that throws, outside the crash guard, and passed, while a stop planted in the app's own screens met the guard's Go home and no note. Since round one the stops are planted inside the app as well as outside it: its first drawing, a layout effect, an effect, its first screen past Loading, an effect after the app's mark and a remembered screen.
- A question's count is a count of its scope, and the scope is read by every measure the question states: Q91 counted 22 kinds by matching the printed capital, and two kinds of a lesson it named, Write it by its sounds' last letter and yes or no, met its other measure (a child who knows small letters) or its own (the capital matched to the letter shown). A list such as the card's is held by a test that reads every bank, so a bank is never left off it by memory.
- A promise that two things never share the screen is read for what a child would compare, not only for the answers: in the card's yes or no kinds the letter asked about stays beside the card's words, and a child who matches shapes could compare them before Ready (Q97, measured over 400 seeds).
- A printed sound is read for letters the app's type draws alike, above all where a grown-up reads it aloud: a run of small l's read as the number III on a card of numbered buttons.
- A note that names a cause says only what is true of every way it can show: a stop after the app's script loaded may be a missing built-in or a fault, so it has its own note, and the too-old lines show only when the script never loaded.
- A pinned function is extended beside it, not in it, so its pins keep their words: the reason's runs of l's are drawn after partsWhole (ellsIn), where a new argument had broken the pins that build partsWhole from the screen code.
- Each model's share is read from the logs before a chat compacts, since the compaction rewrites the lead's log; the pass's total adds the reading taken before it.
- Every part of a fix is undone alone and its checks run before a round is called done: four of round one's fixes passed every check with the part that made them work taken out, and round two's code read found each by undoing it in a copy.
- A failure path is read in every state the app can start in: a stop in a screen that a refresh restores came before the app had shown a screen, so the note showed on every reload until such a stop erased the note of where the student was.
- A question for Mikey is read against every kind its mechanism reaches before it is sent: Q97 named the six yes or no kinds, and the five which-sound kinds keep their letter beside the card's numbered sounds too, so it was sent again whole, corrected.
- A record that says nothing changes with a voice is read against every path a voiced device takes: the reason after a wrong tap took the join and the serif runs with a voice as well.
- A check that claims every width reads every width: the note test claimed 320 to 1280 and read eleven widths, none in the band where "browser." stood alone on the note (468 to 568); since the third read it reads every 4 pixels on one page resized, each note's held words made plain as a near miss.
- A way back is read for where it returns to: Go home after a stop in a remembered screen brought the student back to that screen, through the note of where the student was, on every tap; since the third read the second such stop erases the note.
- Two fixes that move the same screen are read together, on a phone held sideways as well as on a short one: Ready's 16-pixel margin made the cue's tap scroll further, and Ready's own scroll, which ran only for a question above the screen, left its first line 2 to 4 pixels from the top at 667 by 375 (the third screen read).
- A face chosen for its letter shapes is read at one device pixel to the CSS pixel where its first choice is missing, not only zoomed: the serif run read as III in a laptop's Liberation Serif (EARMARKS A118).


## Learned in pass NF (pre-K 4's C, G, H and W, pre-K 3's writing with a model, every color edged, four early Wonder questions and the screen read's earmarks)

- Every bank of a lesson is scored blind, not only the ones a test already reads: Hear it in a word weighted its letter and first-sound banks so tapping the one letter that was not H or W was right a third of the time, while its picture bank drew evenly, and tapping the one picture that starts with cuh or guh was right half the time.
- A yes or no's one sound is read for what its kind gives away as well as what it is: a sound beside nothing sets nothing side by side, but when a No of the other kind is always No and a No of the letter's own kind can only be a name's sound, the kind and the sound answer it without the letter. Where no No can hide both, the yes or no asks about other letters, and a fix is measured before it ships (the reader's fix answered 87.5 in 100 by kind).
- A definition is tried against everything else the course names: "real letters have shapes with names" held for the circle and the triangle pre-K 3 teaches, and for the triangle in the marks drawing itself; a real letter is a shape we write words with.
- An every about letters is tried against the tracing lessons: "every letter starts at the top" fails at kindergarten's e.
- A drawing meant never to read as a letter is read against every letter its course traces, at its tile size and the lesson's: one mark read as H, another as L and o, and a smaller box filled in like a die.
- A story's premise is read against every early story of its subject at both ages, its occasion, its failure's cause and its closing picture (A card for Mom retold Back to the dot), and a letter a child writes for someone is never that someone's letter too (M for Matilda on a card for Mom).
- A rule the builder holds is read against every bank a lesson adds: Hear it in a word's yes or no, about H and W alone, could only echo a round's letter and sound questions, so a question its bank cannot draw without an echo hands its turn to another bank.
- A picture a pass adds to an older lesson is looked at on its tile beside the pictures it joins: the bird, drawn for a line, was half the sock's height on a tile, and takes the larger look Two words make one gave it.
- A short Wonder voice is read against its long voice and its source for what it says to do: the kite's short voice ran with the wind at its back, which gives the kite no air.
- Who hides a thing and who guesses it are read for an order that can happen: a grandmother who hid the onion could not truly guess it wrong.
- A count of one is read with its verb, not only its noun: the tidy step made 1 moles one mole and left its are, so four banks said a count of one with a plural verb.
- A finished piece of work is read as no reader has read it when its maker stops before its report: its notes and its runs are the record, and every change is read and run again on the merged copy.
- A fix a round applies is undone in a copy and the tests run before the round is called done: Write it by its sounds' weighted draw worked, and every test passed without it.
- A change is read in the state a child meets most, not only the one it was built in: Q90's edges were chosen for a resting tile, and a Wonder answer lit by the read-along green while the voice said it all but lost its yellow square; a story page's room was measured with no voice, and a story that reads itself kept it for the whole reading with no cue beside it.
- A room or a mark a part sets is read after the part goes, for whether it was given back, and a fix for the lone last words a room makes is read for every paragraph it rewraps where the room never reaches: a hold on every story paragraph rewrapped 550 of 2,005 at 390 by 844, so the hold is made only where the room would leave a word alone.
- A size a fix promises is read as drawn, through the drawing's own scale to the screen: a counted row's edge floor, set in the row's own units, drew 1.28 pixels at 320 by 568, where the row shrinks to fit its tile, and the figures it was set from, read by the circle's own box, were three quarters of the edge as drawn.
- A question for Mikey is read number by number against its measure before it is written: Q91's first text said 20 of the 24 kinds where its measure says 22, and said holding the questions out could not keep a round full, where the true reason is that most of the lessons would keep one kind of question.
- A blind read is scored in the rounds a child meets as well as in single draws: the round's echo rule and its handoff change what a round asks, so Hear it in a word's letter bank, tapped by the one letter that is not H or W, read 34 percent alone and 54.6 in rounds, a bound the lesson's shape sets and the rules test now holds.
- A question's key is read for what it makes the echo rule pass over: Look and write's yes or no, keyed only to what it showed, answered No in 62 of 100 rounds, and keyed to both its letter and its marks, about half.
- A fix a read proposes is measured where it acts, in every way a round is built, and what it gives back is counted before it is kept: a share guard on the echo handoff gave back 7.5 of the 19.4 echoes the handoff took out of a triple dose and read 73 percent Yes, where a rule that hands no turn to a question that names nothing gave back 1.5 and read 71.
- An exception is tried on every bank's sentences before it is written: "not after and" would have undone 72 fixed questions, where the "and" joins two clauses.
- A check of a call reads its argument whole, and a plant made in the page is matched by the code undone in a copy: the openers check read only lines with a literal while a refresh opened a story through its restore, and the put-back's re-hold check was shown to read its line only once a copy without the line failed it.
- A fix to what a lesson says is swept from every record that describes the lesson, What's new first, since it ships: round two took "start at the top" out of Look and write, and What's new still told educators a child starts every letter at the top.
- A test's floor follows a change to a line's sentences as well as its lines: Look and write's line 14 gained a second sentence, and the fold check's lit floor stayed at the count before it.

## Learned in pass NE (pre-K 4's P, D, N and X, a word written by its sounds, four early Wonder questions and the screen read's earmarks)

- A bank's answers and wrong choices are read over every seed for what a child could learn without hearing the question: Write it by its sounds' eight words put some letters only first and others only last, so a child who knew which group a letter was in scored 69, 70 and 84 percent, where chance is 33 and 50. A rule that sorts the choices is scored against chance, and the rules test holds the best such rule near it.
- Every picture a bank shows is drawn in its lesson, not only said, and looked at on its tile for what else it is: the nail was never drawn, and on a tile it was a gray capital T, in a course that teaches T.
- A story paints what a child finds only from the paragraph that finds it, the container as well as the things put in it (the box Ollie fills was in the first picture), and the narration gives each find to the child.
- What a scene paints beside a lesson's sounds is named as a child names it and read against the lesson's near pairs: a ball, a teddy bear and a toy boat start with buh and tuh, beside P's puh and D's duh.
- A drawing is read at its tile size for what else it could be: the nest's three even bands and four corner sticks read as a basket.
- A Wonder voice's fact is read against its cited page's own words (ice cream's liquid part stays soft well below freezing; the vocal cords close, not the top of the throat), and its events for an order that can happen (a coat buttoned before the arms go in; a birthday mark a few weeks after a pinch).
- A measure names the kinds it reads and logs the ones it leaves out: the paper's diagrams fall short where the light palette meets the paper, a restyle that is Mikey's to choose, so they wait as A98 rather than pass unread.
- Words make room for a control that floats over them, measured where they rest, rather than the control moving or shrinking under a child's finger (A63).
- A change that keeps words whole is read on every older line whose wrap it moves: keeping middle-sized whole left "biggest." alone on Big, bigger, biggest's fourth line at 320, and only the fold check's whole run found it.
- A fix that narrows one draw is read for what it leaves of another: drawing the picture bank's letter again on every retry, to keep the nest from X, left X shown on 19 of 400 seeds.
- A fact a round corrects is swept from every voice that says it, the short voice a pre-reader hears first: round one fixed ice cream's "drops of cream" in the long voice, and the short voice still said "bits of ice, air and cream".
- A rule written for one bank is read against every bank of the pass that asks the same thing: X, kept from the first-sound question since no English word starts with its sound, was still offered as a first letter in Write it by its sounds.
- A rule's reason is written as the fact it is: it is X's sound, cuh-sss, that starts no English word, while the letter starts x-ray.
- An every or a never about wrapping is tried on the longest word and the longest last pair in every course, not only the pass's own: great-great-great-grandmother ran into a story card's padding at 320, and "before seventy-three." still ends alone.
- A decision no check holds gets a check that fails without it, with the page changed while it works, before it is called needless: round two took out the scroll cue's decision at a feedback box's animation's end, and the third read found a phone turned during a wobble kept the old room until the 1,200 ms check, so the lines moved after the box stopped.
- A check reads the form a question takes: check 7b read a lone letter, and every yes or no of Write it by its sounds shows a picture and a letter as a pair, so it read 0 whatever the bank did.
- A round's record names what is read by eye: three of round two's fixes had no check while the record said every fix had one, and the docs sync test now fails a round that claims a check and names nothing read by eye.
- Every whole browser check runs on a round's fixes before the next round's copy is frozen: the fold check's two waits went stale and its plant stopped working, and round two found it; question-screens' two comparisons with a plain space, where a line's last two words are now held by a no-break space, reached the third read, and the click-through's one reached check.sh's first run.

## Learned in pass ND (Domain III's letters and their sounds, Domain IV's spaces between words, four early Wonder questions and the screen and story reads)

- A lesson models every kind of question its banks ask, and pass NC had learned it, so the second time it has a check: a phrase for each kind read against every line (the letters lessons never asked which picture starts with a letter's sound, or which letter a word starts with).
- A question about which writing has more words, or which group has a dot for each word, is read for what its look gives away: the widest writing answered it in four pairs of five, and one fewer, the right count and one more put the answer in the middle every time, so each lesson shows writing that looks long but has few words, and the banks choose so that neither the width nor the place answers.
- What the screen prints is read for what a child can match by sight, not only for what it says: a wrong tap's printed reason showed juh beside J, K and Z, so it hides the sound while the voice says it.
- A claim about all writing or all writers is read against the writing and the writers it leaves out ("When people write" is untrue of writing with no spaces, and grown writers do not make a space with a finger).
- A measure that says other checks read what it skips is read for whether they do: tile-edges left nine kinds to checks that did not read them, and with them read, three kinds fell short; and a browser check reads the page's own values (each theme's tiles, a dot's circle), never values typed into the test or the box a drawing sits in.
- A number written in a comment or a record is measured first: the dots "at a laptop's counting size, 60 pixels" drew 42.9 to 51.4, and an answer "a third of the time each" is 22, 46 and 33 percent at seeds 1 to 400, where the sentences' counts would give 28, 44 and 28, so an expectation is written as one and a measure as the other.
- A painting that would sit over the print a line shows and names is not logged, and a person's look is read against the cast and the course's grown-ups word by word, a beard and a style word as well as the whole look.
- A fix is read again for the fault it fixed and for the fault it may make: round one's "but I is" modeled a form pre-K 4 teaches as wrong, and the bulb's new filament still read as a capital M.
- A lesson's own definition is read against every reason its banks give: a word can be one letter, like I, so the banks count words, not groups of letters.
- A check is proven against the old way it was written for, with the fix undone in a copy: the widest writing's band of 30 to 70 percent passed the old draw at 62, so it is 45 to 55; and undoing each fix found five with no check at all.
- A style word is read in its forms (curly and curls), and a size is read as drawn, never as a font size a transform can hide.
- A rule a fix applies is searched for across the whole screen code: round two kept grown-up whole on a pre-reader's cards and a reader's voices, and a reader's options still printed it bare.
- A record says what a check holds and what is read by eye: round two's said every fix had a check, and with the content read's fixes undone every test still passed.

## Learned in pass NC (Domain III's phonemes, Domain IV begun, four early Wonder questions and the screen read)

- A child can answer by the kind of sound as well as by the sound: where an answer is one of the app's own sounds and its wrong choice a word the voice says, the voice gives the answer away, so every heard choice's kind is read against its answer's (Sounds in a word's first-sound question had always set a vowel the voice says beside the app's own sound).
- A line that counts sounds is heard as it plays: "just one sound. Fff." played two breaths, so in the lessons that count a word's sounds every hiss is one breath, and the exception to an older rule of Mikey's goes to him as a question (Q88), built the way that keeps his intent.
- A lesson models every kind of question its banks ask (Sounds in a word never played its picture game), and every word a question uses is a word its lines say (read, send, story, group).
- A rule that keeps text whole on the page is read for what else it keeps: a list of short words with commas between them matched it too, and counts and patterns ran off the card at 320 to 412 pixels, where the one-line read could not see them, since a nowrap span has one client rect.
- A plant proves nothing once its text no longer matches the code, so every plant asserts it ran; and a change to a bank's mix is read against the round's rules (drawing half the Nos from four words made a round ask about one word twice).
- A Wonder voice speaks from its own life, its point read against every older early question first, and a source is named as what it is (a review of many studies, grown-ups and not children).
- A key a round builder reads is measured on the round's other rules before it is kept: pass NB's one-way key, on fifteen banks of seven to nine words, made rounds ask about one word twice in 48 to 88 of 600, so the reasons changed instead and say another word only as what it is not.
- A look is read by hair alone as well as with the clothes (a mom's long blond braid passed in a blouse of another color), and a fix to one drawing is read across every drawing that draws as it does and every bank that puts it on a tile (the phone's fix found the tablet and the music note on older tiles).
- A run is kept whole sentence by sentence wherever it stands, in a story at rest and in a reason, and a browser check reads what the page draws and plays (every word's place under the light, a hiss by its clip), never a count a moved word or a second breath would pass.
- A Wonder voice never says always of what the next voice tests and finds otherwise (the sea always takes the castle).
- Text fitted to its room is fitted to a room its words do not size: the practice title sat in a column as wide as the title, so it never shrank, and on 238 of 712 titles at 320 pixels it pushed the speaker off the screen while the check read only the title's size and lines; a fix's check reads what the fix is for (the title inside its row, the speaker on the screen).
- A reason a fix rewrites is read for whether a child still hears it: Sound by sound's new taking-apart reason pointed at the answer among three runs, so the rule that holds such a reason back silenced it on 776 of 800 first wrong taps, and the twin rule, meant for alike triangles, silenced every first tap of Write to tell's three drawings; a rules check now holds every bank with three choices to a first tap that hears its reason (the third read).
- A check of what a tool writes reads what the app plays: the ledger's one-breath check took the tool's own flag and found one breath's symbols inside two breaths', so it could not fail; and a test plant that takes away a node the page's own code holds puts it back, or the next screen crashes and every read after it reads nothing.

## Learned in pass NB (Domain III's onsets and rimes, and four early Wonder questions)

- Read a claim about every word against the words that break it (at has no first part), and a sound pair a child confuses in research before two sounds stand side by side (some young children hear tr as ch; tuh and duh differ only in voicing), in every bank that compares first parts, a change's two first parts included.
- An explanation, a reason and a setup a pre-reader hears are the next question's setup too: read each against the round's later questions, and key what a question says and what it asks (a word's first part, a rhyme).
- A question ends on a word the voice says, never on a sound the app plays, and a turn's answer asks or says the answer, never praises what the child may not have said.
- A new Wonder question written during the fixes is read by the Wonder brief like the batch it joins, each voice against every older early question.

## Learned in pass NA (Mikey's answers Q86 and Q87, EARMARKS A75, and Domain III's III.B.7 and III.B.8)

- A question about a picture's name says the name: a child may call the fox a cat, the dog a puppy, the bear a teddy, and a question about a first sound or a word's beats hangs on the name the child gives the picture, so each picture bank says its pictures' names in the buttons' order (round one's lesson check); and once a question says its wrong choices, its key must leave them out, or every wrong choice said makes it a new question, a bank never stops making new ones and a round can ask the same thing twice (the lead's trial: keyStory).
- A check proves its guard alone or it proves nothing: nine of sixteen near misses were caught by mqOne's one hit or by a second guard, so each is now built from the question it changes and run through its derivation with its guard taken out, at every seed; and a key a check compares is read for whether anything else can meet it, since a key of two words met nothing and hid the echo it was for (round one's code check).
- A feature is real only where the screen runs it: a four-second wait for a child to think was tested through a call no screen makes, and every think turn ends its line, where nothing waits; a turn that ends its line already gives the child until Next.
- A wrong tap's reason is read for what it rules out: "just like moon" ruled moon out as surely as naming the answer, though the question had named all three (round one's lesson and screen checks).
- A rule Mikey corrects in the vision is swept from every place that states it, the notes, the summary above them and the rows of the rules audit, and a status is read with the row behind it (a placed lesson has no pass day; a writing module has no score) (round one's screen check).
- A word a fix adds is read in every frame it lands in: soap and milk, drawn so that Sun and sock asks about each word once, made its yes or no say "This is a soap." on 84 of 400 seeds, found by all three of round two's reads.
- A rule a pass writes reaches every bank it names, older ones too: the buttons' order was broken by two shuffles in the new pair question and in two of Clap the beats' banks, and pass MY's four naming banks kept keys that counted every wrong choice said (round two's content and code reads).
- A record that says a finding is done is read against the code: round one's two planted sentences were recorded as planted and never were, and a row named a scripts test that did not exist (round two's code and final reads).
- Mikey's choice keeps its scope, and the words around it are Claude's: Q86 corrected two rules, not every rule the vision outgrows later, and four phrases the pass wrote into the vision were Claude's, now named so (round two's final read).
- A turn that asks a child to make a word gets until Next, in every lesson: Two words make one said sunflower, and cup, cake, 1.2 seconds after its turns, the say-back wait (round two's final read).
- A tool that writes a record is read for what its second run does: the evidence tool counted pass NA again in eight headings of MISTAKE-CLASSES when round two's quotes went in, and the docs sync test now fails a heading that names a pass twice (the third read).
- A measure recorded is measured again after the next fix: EARMARKS A82 kept a lone word at 320 that the content read's split had already taken away (the third read).
- A claim that something always happens is read against the code's choice: Look Closely deals the fox and the cat on about half its boards, not on every one (the third read).
- A fix with no check can be undone in silence: round two's five drawing edges had none until the third read undid each in a copy and the rules test passed; each is a check now.

## Learned in pass MZ (Mikey's answers Q84 and Q85, EARMARKS A80, and Domain III's III.B.2)

- A claim about a word's sounds is read against a dictionary's pronunciation before it is written: spoon starts with two sounds, s and p, so moon and spoon differ at the very start, not in one sound (round one's lesson, story and flow checks each found it, in a bank's explanations, a lesson's paragraph, a story's line and the records); and a definition is tried against counterexamples both ways: sun and son sound the same and are two words, and either said two ways is one word whose sounds differ, so Same word or different? says how to listen (every sound, from the start to the end) and what is true of its own pairs, never a rule about all words (round one found the first, and round two's content read the second, in the rule round one had left).
- A wrong tap's reason says why the tapped answer is wrong and, while two or more choices are still open, nothing about what the right one sounds like: "sounds almost the same" after a tap on the partner pointed at the rhyme while two choices were open (with two choices only the answer is left, so a reason may say it).
- A cue is measured on the control it is about, never on a box that holds it: the lesson's scroll cue measured the row of Back, the speaker and Next, and once the speaker's dots joined that row a third of it was no longer a third of Next, so the cue sat on a Next wholly shown; a layout change re-reads every measure taken on the box it grew.
- A screen is measured as a child sees it, at several seeds: the walk-through marks a picture still waiting for its painting with notes a child never sees (up to 30 pixels), and seed 1 alone missed two questions whose fifth seeds ended under the fold there.
- A layout chosen by the screen's height is chosen once for a width (and, in a page-tall frame, from the screen's own height), so a browser's bars sliding in and out never redraw a page under a child's finger.
- A promise Mikey chose an answer on is tested in every way the app can reach it: Q84 (b) was chosen so no lesson already open for a child locks, the walk proved it for a child who follows the gates, and an educator's hand unlock on a lesson's old path, or an erase, can still lock a relinked lesson (Q87).
- A test's plant that changes something the app set keeps it and puts it back as it was: the fold check's first row plant cleared the dots' width and balanced wrap, which the app sets once on a row that stays on the page, and every later line at 320 pixels showed a dot alone.
- A Wonder voice is read against older early questions for the same point in other words, not only the same words, and a closing against every older closing.
- A decision made in one place is read from there by every size that follows it: bigScale read the window's height while shortPhone read the screen's and kept its decision, so a phone's pictures grew and its answers moved as Safari's bars slid away, and the preview on a phone drew a tall phone's pictures (round two's code check).
- A check needs what it guards to be present, or it cannot fail: question screens' (g) asked for a cue only when the row crossed the fold, and once the row came above the fold at 375 by 667 it passed whatever the cue did; and a floor is the count the code has, never a round guess.
- A near miss is rebuilt when a guard moves in front of its bound: round one's guard on the sentence's own question stopped a planted sentence before its words were read, so a derivation that never read them still passed; each near miss is run through its derivation with its bound taken out.
- A direction about a word reaches every clip that says the word, a word said alone above all: the near pairs' crisp starts reached only clips that said both words, and missed "Cat." and "Hat.", the very clips a child compares.
- A promise about a picture is tested with the picture in place: the rules audit said the fold check held a painting's cap and corners, and the test page has no paintings, so a stand-in painting the browser makes now stands in; and a browser's bars are tested with the screen's height held still (DevTools' own call), since Playwright's setViewportSize moves the screen with the window.
- A story's tags are fixed within the floor of four a paragraph, by its words where tags alone cannot: giving Grandpa's narrator words back to the narrator took seven tags, so the narrator now says first that Grandpa said it slowly and then told her why.
- A browser test that stalls on a tap is read with the page's long tasks and a CPU profile before the test is changed: the click-through's taps on the educator's report waited 30 seconds; letting them skip the driver's wait only moved the stop to the next tap, and a profile found each row of Progress by course working out every lesson's status twice, on a screen that draws every second (check.sh's first run).

## Learned in pass MY (Mikey's question on split lessons, Q84 and Q85, and Domain III's III.B.3 and III.B.4)

- A beat is written as the voice says it, as a word of its own (rab, bit; pen, sill; bah, nan, nuh; dye, nuh, sore), never a lone letter, which a voice reads as the letter's name, and never a speech sound the app plays itself (buh, tuh); and a run of beats is a sentence of its own, after the word said alone ("Umbrella. Um, brel, luh."), since inside a sentence its first beat is heard as a word or a pause ("Butterfly is but, ter, fly"; "Umbrella is, um, brel, luh"), and no word sits beside a run that could be heard as one more beat ("too, tur, tull").
- A bank of words offers only the words its lines say and draw (Clap the beats' first bank offered fifteen pictures no line named), and a question that asks about the words its pictures stand for says those words, since a picture's everyday name can have another count or lose the word (the dog drawn is a puppy to a child, two beats; a cupcake can be a muffin).
- A picture drawn for a word made of two words reads as that word, not as either part or a thing it looks like (the first snowball read as a moon), a snow's flakes are flakes and not circles a child might count, and a turtle has its feet and its shell's plates, since a green oval with a head reads as a blob at button size.
- A group of dots beside a drawing takes a frame of its own count, in the logic for every pair (dotsBesideDrawing), since a fix that lives in one lesson's data leaves the older lessons as they were (four older lines of Count and sort and Rhymes and shapes).
- A doc that says which lessons a rule draws from reads what the caller hands in, never the parameter's name: buildAttempt named its list masteredIds, the screen hands it every lesson passed, and pass MY's first correction of docs/ALGORITHMS.md said starred (the lead and round one's code check each found it); a name that misleads is renamed for what it holds (passedIds), and an example in an answer to Mikey is worked out before it is sent (two misses of five fail, so "miss both and pass" was wrong), as is what a rule covers (the checkpoint comes only to a student with no early-years course unfinished).
- A turn has the child do the putting together or the taking apart before the voice gives the answer (Sun. Flower. then the child, then Sunflower!), and a line that asks for a turn says so in the words the scripts test reads (Now you try).
- A story that teaches counting lets the child count by ear what the words say once each: a sound effect's count is not fixed (Eleven may play three booms for two), so the booms are the words' own, and the title and the narrator never say the count first.
- A word a reading lesson and a music lesson use two ways is bridged where they meet: reading's beats in a word are music's rhythm, not its steady beat, and each music lesson says so after its name-clapping line.
- A heard yes or no question's printed frame carries both answers among its rows (the rules test since pass MY), since a frame that is always Yes tells the answer by its look, and a reason's name agrees with its verb (One dot is, two dots are).
- A round asks about each word once while it can (aboutWords): the first question's explanation otherwise answers the second ("Yes. Bird and house make birdhouse." before "Which word do you hear in birdhouse?").
- A screen measure covers every lesson and bank, not the pass's alone, since Check answer under a short phone's fold and a star 22 pixels under it went unread by every browser test (tests/e2e/fold-check.mjs, with the older lines waiting by name).
- A suggested look is read against every pre-K row, teachers too, since the look echoes tool leaves teachers out: round one's teal cardigan for a gray-haired grandma was a gray-haired teacher's in First Steps, and a navy or a yellow sweatshirt for a brown-haired boy echoed three boys a course away.
- A Wonder voice speaks in its own frame in the longer voices too, from the first pass that writes it (EARMARKS L13's rule, met at once), and a claim in a voice is read against the newest evidence (a performer's excitement and how well they do: a 2025 replication found the felt effect and no observed one).
- A question for Mikey whose words sit in two files is written to read right in both ("the rules audit (docs/RULES-AUDIT.md)", not "this rules audit").
- A run of beats is a sentence of its own after its word everywhere a voice says it, a reason, a Wonder prompt, the music lessons' bridge and a story beside its booms included (round two found "but it does, rab and bit", "very slowly, but, ter, fly, is it" and "Cal, lum, boom, boom." after round one's fixes), and the audio ledger asks for it in even beats in every row it is said in.
- A count said with what it counts names the answer even where the question said the number ("one dot for each beat" let "because dog has one beat" through on a first wrong tap), so such a reason waits for the second tap.
- A rule a round gains is read in every place that deals questions and as the screen calls it (the Quick Review asked about one word twice in nine reviews of ten), and a screen measure reads both themes, since neither theme is always the taller.
- A drawing one line wants larger becomes a look of its own (bird~big), since other lines compare its size: the bird made larger everywhere stood wider than the big bear beside "a little bird".
- An answer sent to Mikey in the middle of a pass is kept word for word in the pass's scratch, so a later correction quotes it rather than hedging ("in case it said otherwise").

## Learned in pass MX (Mikey's answer to Q83, his goals for Eleven, and Domain III's III.B.1)

- Every form a grammar question offers that we do not say is said in its lesson first, beside the form we say ("And for two, we say two buses, and not, two bus."), for every form and not the pronouns alone, at most two to a line, so a child hears the correct form plainly and is never surprised by a choice (Mikey: "Q83 - A (I want the correct form and don't want to make it confusing)"); a lesson those lines would grow past fourteen splits where its ideas part (Q70) and is never shortened.
- An id is searched for before it is used: Object.assign lets a second bank of one id replace the first with no error, and She, he and they's yes or no first took Say it to fit's.
- A check that names its banks by hand misses the banks a later pass adds; it reads them from the lessons and asserts how many it read.
- A direction for Eleven says what the voice does and names the sound by the word it starts or ends, never by a letter ("the first sound of moon", since a goal read aloud says a letter by its name), writes the voice's noise in words (held, a breath, a rush of air), and is never written as a sound effect of its own (an article, a thing and an -ing word: "the lips popping open once"), since ElevenLabs' guide for Eleven v4 warns that a tag can be read as a request for a sound effect; and where two or more words follow a sound, the line's own direction comes again, since a tag carries forward across the line.
- A word in capitals for stress is written before a goal goes in, so no word inside a goal is ever capped.
- Counting the words of a sentence uses words of one beat, so a clap is never for part of a word while the beats in a word wait for their own lesson.
- A word a line uses as an example is set off as one ("Even a little word, like the, counts as a word."); "Little words like the count too" read as a broken sentence on the screen and in the voice.
- A counted word has one beat (teddy and little have two, and a child who claps beats claps them twice), and "a longer sentence has more words" is not taught, since it fails once words have several beats; "when we add a word, a sentence has more words" is what the counting shows.
- A sentence counted inside a longer sentence is said word by word ("I, run, is two words"): "I run is two words" is heard as broken grammar, and "the same number of words as the cat sleeps" as "while the cat sleeps".
- A counting question is a heard question: printed sentences answer it by their length, or by their words counted on sight, so while the voice can speak they print "Listen to the sentence.", "Tap to hear" and "Does the sentence you hear have three words?".
- Two people of one kind a lesson or two apart are told apart by more than a phrase: the ledger test reads every pre-K person's hair and clothing by color family (tools/look-echoes.mjs), since tangerine beside marigold passed every phrase search, and its first run found a fix of this pass's own (a black-haired girl's cranberry dress beside another's red one).
- A picture question asks in words its lesson says ("When a picture shows one dog, we say, I see a dog." before "Which one do we say for this picture?"), since "I see a ball." is arguably true of three balls until the lesson says how a sentence fits a picture; and a picture a question shows is one its own lesson draws (She, he and they's bus belonged to the lesson before).
- A painting keeps what its line names, since it takes the line's drawing's place (the cat the counting lines name), and a story's picture never shows a count before the child counts it (four cards before Noemi counted them; the title had said four too).
- A playground in words and pictures has a grown-up near and one child on a slide at a time (KidsHealth), and the words place every grown-up the pictures paint.
- A step a record gives is run against the tool it names (--no-goals could not remake a take the generator skips), and a claim about what something never does is read against every case ("none names a sound": several name the noise the voice makes).
- A rewrite a check proposes is read by that check's own rule before it goes in: round one's flow fix, taken word for word, kept the counted "I run" as a sentence's subject, the tangle its own finding named.
- Each wrong form a line says gets a sentence of its own ("We say she is happy, and not, she are happy. And we say he is happy, and not, he are happy."), since a right form run straight on from a wrong one can be heard as one thing said right.
- The central rule of an answer of Mikey's gets a test in the pass that builds it, and the test is proven failing on the lesson as it stood before the fix: the Q83 test, as round two first wrote it, read an -es and an -s as one change, so it could not have caught the two forms the lead found unsaid while writing it (two hat, one buses); since the third read it tells them apart and fails Words that change as it stood.
- A record that says something is unchanged is read against the code before it is written (the Q83 record said the yes or no questions and their reasons were unchanged where two questions and three reasons had been reworded), a quote of a line against the line as it stands after every round, and an example a doc gives of the code's output is made by the code; a doc a tool prints is held to its tool by the docs sync test.
- A check that skips a kind writes its reason beside the skip, and a reader reads every skip as a finding until the reason holds (the heard check skipped the counting yes or no kinds, which printed the sentences they count).
- A step a record gives is run end to end with what the first try leaves on disk: the remake step's failed retake was still there, so the generator skipped it, and the step now deletes it first.
- A direction for Eleven is read beside the line's own direction for a clash ("short and clear" beside "holding it about a second"; ElevenLabs: "Contrasting tags on the same words can blur the performance.").
- A line a fix shortens or lengthens is measured at 320 by 568 as well as 375 by 667, for the scroll cue over its words, and a picture is read against its neighbors for size (six dots in a frame of six had drawn smaller than three).
- A count check reads every way a count is said ("are four words", "three claps") and a line's groups of dots in the order it says its sentences, and a check that reads the banks reads the lessons and the stories too.
- A line lengthened by a fix is measured in every lesson the fix touched, not only the ones a measure script names (round two's measure read two of four lessons, and Words that change's line 5 hid Next), and a line that says one thing and then more says them in its picture's order.
- A check's exemption names what it excuses: a look met again is named by person, with the rows it repeats, since excusing any look an older row gave let someone take another's look word for word; and a check that reads people reads every way a look begins (a comma, an age, a teacher) and fails a new one it cannot read.
- A count check reads a count the way the lessons say it, after the word count ("that is four words, so four claps and four dots"), not only straight after the sentence.
- A check pairs two things by its own table, never by what the source pairs, and reads every way an id is written; a count a line says is worked out again from its words.

## Learned in pass MW (Mikey's audio direction, the audio ledger for Eleven, and Domain II's II.E)

- The lead looks before the checks: every new lesson line and six seeds of every new bank, in the real page, each picture read against its words. "Here is one cup, and here are two cups." drew two cups and no one cup; a cat the line says is sleeping was drawn awake; a crayon that broke was drawn whole.
- One thing and then more is shown as the one above the group, each drawn the same size, measured on a laptop as well as a phone, with both bounds and the spacing (a bound on one side passed a one cup twice as wide, and the row spread across a laptop).
- A wrong form a question offers is said in the lesson first, as the form we do not say ("We say she likes her hat, and not, her likes her hat."), and every word a question asks with (already, comes first, easy) is said in the script before it.
- A claim of every is read against the next lesson: "every word gets a little sound for more than one" where pre-K 4 teaches fish; many words, and the key idea says often.
- A yes or no question never says its answer's form ("If I kicked the ball yesterday, do I say kicked?" handed the child kicked).
- A form marked wrong is read against the dialects children bring to school: a verb's -s, a plural's -s after a number and a past's -ed left off, and is left out, are among the forms Analyzing Dialects of English lists for African American English and Southern White English (Q83; Mikey's answer in pass MX, "Q83 - A (I want the correct form and don't want to make it confusing)", keeps "Which one says it right?" and says every form we do not say in the lesson first), and a part of a sentence offered as not a whole sentence is never a whole sentence in any child's home speech ("The duck in the pond." gave way to "The little yellow duck.").
- An outcome that describes the child's own talk is taught with turns of the child's own, modeled first, and what stays the child's alone ("with increasing independence") is named in part.
- A game is played the way the words say, with the players it needs (catch needs someone to catch, so Vera tosses her ball up), a thing a child holds came from somewhere the words say, a sound the words name is drawn as it sounds (a tail that thumps lies low on the grass), and a pet's toy is safe for a pet (yarn can be swallowed).
- A moral credits what the lesson teaches: puppies means more than one; three says how many.
- A grown-up's hair is written in every look (the grandpa had none), and when two checks suggest looks for the same people, one set is taken and every phrase read against every pre-K row.
- A claim about another company's product is read against its own page for every rule it gives: ElevenLabs gives three rules for IPA in a text (slashes, standard symbols, double quotes), and the ledger had taken two; what the page does not document (a sound said alone) is written as untested, with what to do when it fails.
- A description written for every row is read against each row's own tags (the early story descriptions said calm where their tags ask for a quick stretch), and a capital letter alone is read as a word (the letter A is its name in IPA, /eɪ/).
- A near miss runs through the function the real check uses, never a copy of it (the say-along word's near miss ran its own).
- Length never tells the answer: the whole sentence had been the longer choice on every seed (round two), so half the parts are longer now; and a part offered as not a sentence is a part the lesson shows (a who with nothing it does), never a place it never named.
- Two looks a lesson apart are read side by side, color by color as well as phrase by phrase: a third light-haired pre-K 4 boy in orange, and two women in pale green with short pale curls, passed every phrase search (round two).
- A word of two letters is never stressed alone, since two capitals can be read as letters: HE KICKS, not HE.
- A capital letter is read as its name only by expectation, which no ElevenLabs page documents, so the letter A, which a voice can read as the word a, is its name in IPA wherever it is not the article, and a story that names letters says so in its description; an A that starts a sentence before any word, a letter included ("A T, dripping a little!"), is the article, unless the word tells what the letter does ("A starts at its top point."), and a small a after the, an or letters is a letter (the third read).
- A fix is read again for what it moves: a sentence added to a line pushed Next below a small phone's fold, and a picture rebuilt for one word dropped the bed its line adds (round two).

## Learned in pass MV (Mikey's answer Q82, the voices a lesson shows, Domain II's II.C, and Red and blue and Yellow and green with the game)

- A lesson that teaches a voice says its example that way: a child mimicking intonation (II.C.2) first hears it, so a whisper, a question's lift, a strong word, a happy or a sad voice is said as the lesson describes it (VOICE_MANNERS), and a question asks by ear only what every device voice can show, pitch, pace, a question's lift and a strong word, never loudness alone.
- A picture is drawn in the state its words describe: the baby a line says is sleeping was drawn awake, smiling, with a bottle held up, in two lessons (round one's lesson check); a sleeping baby is drawn now.
- A prompt never carries a reason that names its answer by meaning: "Where do you use a whisper, so others can read?" pointed at the book with no knowledge of voices.
- How a feeling sounds is read against the reviews, the newest included: a happy voice's clearest sign is a higher, livelier pitch, its pace quicker in some studies and slower in others (Kamiloğlu, Fischer and Sauter's review of how positive feelings sound, 2020), and a 2024 review of nearly three decades finds the mapping from sound to feeling still unclear (Larrouy-Maestri, Poeppel and Pell, Perspectives on Psychological Science), so a lesson claims the pitch and says often.
- A part of an outcome too thin to stand is not cited: P-LC 5's first sentence alone would have turned both Head Start Language and Communication plans ready, "Covered by" beside a goal that waits for II.E.
- A citation names no person, Mikey included, since the educator's Source line prints it.
- A child climbs off a swing once it has stopped, as Count to ten's Sam does, and every swing in a picture has a grown-up near; the height check reads swings now, which it never had.
- An object a story's words carry is followed in every picture, its only marks written (the sun painting was dropped from two of four).
- A new name is read against every name in its course and the course before, one letter apart too (Thea beside Theo, Pippa beside Pia), and a new look against every row, phrase by phrase, a suggested fix's look included (round one's own suggested hair was Arlo's).
- A rule in a story is a grown-up's, said or remembered, never the narrator's present tense, and a moral's every half is shown in the story ("down at the end to tell" never was).
- A feature handed from the screens to a shared function is tested through the screens' own calls, the receiving lines as well as the calling ones, with a stand-in that records every property the feature sets (pitch and volume, not only rate).
- A match by text is held by a near miss for each mark that alone tells two texts apart (the end mark tells "You have a dog?" from "You have a dog.").
- A generated report nothing reads is a check waiting to be made: the story art audit listed this pass's two new pictures, the second pass in a row, and is a test now.
- A helper that rebuilds a table row is checked on the row's columns before its words: the pass's script that rebuilt the new stories' picture rows kept each row's old scene beside the new, and the stories test's baby check caught it only because the prompt it read had moved.
- A question asked by ear is read with no device voice as well, as the grown-up who reads it aloud will read it: p3-tone-highlow printed the same words whether the answer was high or low, and prints its manner's cue now ("Listen. I see a dog. (For the grown-up: say it up high.)").
- A voice a lesson shows is set against the voice around it: never quicker than the words before it unless its pace is its point (a copied sentence came 6 to 16 percent quicker than the line before it), and a call drawn out rather than quickened (a quicker, higher outside voice would sound excited, the way a happy one goes; no check could hear it, so it is written as would).
- What a device voice is reported to do that nobody can hear in the sandbox (Chrome's network voices silent above rate 2, Edge's online voices ignoring pitch, the iPhone's going no lower than 0.5) is recorded as reported, guarded where the code can guard it (the rate cap), and put to Mikey's ear on the voice check page.
- A speech feature is played in the real page by a browser test that reads each utterance's rate, pitch and loudness, each check proven on its own record doctored, and it waits for the words it expects to end, never for a quiet half second, since the young voice rests between sentences (the question check's first try took that rest for the end).
- A test calls a helper as the page calls it: the young-voice case's setYoungVoice(true) set nothing, where the page says setYoungVoice('page', true), so its first run heard the plain voice and failed on its own test.
- A wrong choice is read again whenever a prompt is reworded: once "so they keep sleeping" was gone, "Who needs you to whisper?" fit a teacher at a quiet moment (round two's second read), so the where questions ask which one goes with each voice.
- A question asked by ear prints the same setup whatever its answer while the device can speak (with no voice the grown-up's cue must say how): the feelings question printed the happy sentence with "!" and the sad one with ".", a sign of the answer on every seed (round two's alignment read).
- A note printed for the grown-up says it is for the grown-up: a bare "(Say it up high.)" can be read to the child as words to copy, and gives the answer away.
- A look that nearly repeats another's is changed whole: a new outfit for Mabel was not enough while her hair was still a puff beside Ana's two puffs in the same course.
- A safety rule is read in the words as well as the picture: a swing that slows down has not stopped, so the words say it slows to a stop, and the teacher in a picture watches the swing.
- A wait is measured from the end of what it follows: the node:vm case timed the child's turn from the start of "Up high!", so a turn 150 ms short passed (round two's code read).
- A near miss is planted on the path the case runs: the first plant of a turn 150 ms short went into sayPieces's echo between the pieces of one sentence, but a lesson line is read sentence by sentence and waits in speakSequence's gap, so the plant changed nothing, and the case, which must fail on its plant, failed until the plant moved there. Read which code times what a case measures before planting, and keep a case's demand that it fail on its plant.
- A check reads the field the screen prints, and its label counts what it read: the coverage test's Source-line check read a lesson's own sources, which no lesson has, so it passed on anything until the third read, and a count of lessons in its label hid that it read no line.
- A rule that can fail two ways gets a near miss each way: the turn rule's near miss planted a line without its turn, and nothing planted a turn no line asks for until the third read.
- A fault a read finds gets a test that fails on its return: round two's fair teacher beside a whisper was fixed in the bank, and the whole rules test still passed with it put back, until the tables named it as a choice a child could fairly pick.
- A stand-in that logs a property needs a case that sets it: the stand-in logged loudness, but high, low and ask have none, so a voice that set no loudness passed until a sad question was heard too.
- A guess follows every change to what it guesses: the young voice slowed the manners in round one, and the child's turn, timed at the table's own pace, stayed about 150 ms short of the time the voice took.

## Learned in pass MU (Mikey's answers Q80 and Q81, his game in the eight older vocabulary lessons, and the app's sounds made again)

- A sound nobody can hear where it is made is measured against recordings of the real thing: pass MT's crowd passed every measure it had and still sounded like static to Mikey; beside forty real clapping clips its energy centred near 2,600 cycles a second where theirs centres near 1,700, so the crowd was made again from measured hand shapes and a room, and each measure that told them apart is a test.
- A sound is weighed as the ear hears it: a plain level is ruled by a vowel's low energy, so a release 3 to 8 dB over its uh in plain frames still ticked about 9 dB over it in the click's band as heard (round one's screen check); A-weighted frames are the measure now.
- A crowd is listened to from its first moment: most of its people clapped first within the same 60 ms and together again a quarter second later, a cue and not applause breaking out; its start is a test now.
- A game that comes to a lesson changes what its citations say the child does: two said a child "is not asked to say" words the game now asks the child to say.
- A table of numbers in a comment is credited to the paper it is printed in, read in that paper: the hand shapes are Table 1 of Jylhä and Erkut (DAFx 2008), built on Peltola, Erkut, Cook and Välimäki's synthesis (2007).
- A guard waits from the start it waits on: armed at play(), a sound's guard would have let a phone slow to start a sound move the reading on over its end.
- A near miss proves its own bound only when it trips that bound alone: the g plant was caught by the shape check's peak and nothing else.
- A guess two things share changes both: the light's letter-counting guess also changed the child's turn after each way on pass MT's words, which the change's first account did not say.
- A flavor is read against its word's meaning in its lesson: huge was squeaked like a tiny mouse in the lesson that sets tiny against huge.
- What a preview cannot play is said on the page: the rows the phone's own voice says stay silent in an app's preview while the app's own sounds play, and the voice check page's intro says so now.
- A line of Mikey's is read where he wrote it: "Doesn't matter too much since we will be using Eleven Labs." came after the rows he could not hear, and Q82 first read it as being about the made sounds and leaned its recommendation on that.
- A sound made gentler is told as a trade: duh's click was measured away as the ear hears it and its d grew gentler beside a louder uh, so the delivery says what to listen for rather than calling the sound fixed.

## Learned in pass MT (Mikey's answers Q77 to Q79, his say-it-together game, and the whistle and the crowd)

- When Mikey writes the words, they are used word for word and held by a test: his game on different is checked against his own sentences, and the other words' versions keep his shape and his openings, so a later edit cannot drift from what he wrote; what Claude adds around his words (the flavors on the other words, the device rates but slowly's) is recorded as Claude's.
- A playful image for a young child is read by the safety checks like any story's words: "stretch it out like bubble gum", a teacher's image, reached nine pre-K lessons through one call, and gum is a choking hazard; the stories test caught it, and play dough, which a pre-K classroom stretches every day, took its place.
- A light that follows a voice is looked at, not only measured: super fast's syllables last about 80 ms, and the read-along's 150 ms fade never lit one fully, which only a screenshot of the page showed.
- One way's pace is not another's: the slow ways (0.16 to 0.28) are slower than any way before them (slowly and the giant far slower), slowly itself three times as slow as pass MS's, and a phone may hold a rate at a floor, so the light learns a pace for each way.
- A light that fades while its ink turns at once blinks in the dark theme: a syllable was dark ink on the dark card for a moment at every change, so no read-along light fades now; look at both themes, and everywhere the same light is drawn (a Wonder choice being read still faded until the second read).
- A near miss is read again when a new check lands beside it: the list without Colors began failing round one's eight-lesson hold, so it no longer proved the Q77 (a) guard, which could have been deleted with every test passing.
- "Let's say it together!" says it, so the words before it end on the word ("Our word is match."); in 31 of 34 lines a child had last heard another word, a count or a thing in the picture.
- A question's example is not its rule: Q79's word-order lesson was first recorded as all of II.E, where his choice cites each outcome whole once every part of that outcome is taught.
- A question's numbers come from one model: Q80 first set this pass's games on a slow voice beside pass MS's on a quick one, which read as nearly three times longer when it is about twice.
- A name in a shared table is checked for a twin: the say-along's cheer way took the name of every welcome's cheer voice and changed how HAVE FUN was said everywhere.
- What Mikey says he missed is fixed for every pass: NEW-CHAT.md now goes first, in a card of its own with its own caption.
- A time limit is there to catch a hang, so it is read on every run: the click-through had grown to about 695 seconds against a 720-second limit set when it took 539, and a slightly slower run was stopped after 348 of its 354 checks, its log reading like a crash; check.sh now names a step stopped at its limit and notes one past two thirds of it, so the limit is raised first.
- His reason is a rule only when he says it: pass MS listed Head Start in full by Claude's reading and asked (Q78); his answer, "it's okay to have more than what's required by the state too for better outcomes.", made it his, and it is filed in his words.

## Learned in pass MS (Mikey's note on Q67, demonstrations that do what they say, Q73 to Q76, CLAUDE.md in two parts, and Domain II's II.B.1 and pre-K 4's words for actions and events)

- A feature of the voice is heard through the screen that uses it: pass MR's silly voices passed every test of the speech code and played on the voice check page, and no lesson ever said them, since the lesson handed the voice a sentence at a time; the lesson now reads a line's sentences together, and the rules test reads a lesson's chant the way the lesson does, beside its planted fault.
- A demonstration is read for what it does as well as what it says: Sort's pointer dragged the first shape dealt while its words named red, so every welcome's words are read against its picks and its rounds by a test, and the pointer is watched in the page.
- A timer an effect sets is keyed to what it belongs to (the line), never to a new array each drawing, which clears it at once: the say-along strip's light stuck on a word's first syllable until its listener was keyed by the line.
- A check that says nothing was lost reads every line it guards (the CLAUDE.md split check read only the dated lines, and a CLAUDE.md with its rule 5 deleted passed), and a list two files keep together is read both ways (NEW-CHAT still listed four answered questions as open).
- A young child is taught to call for help, so a lesson about saying just what is wrong sets it beside words that do not tell (uh oh, I cannot find it), never beside help; and a toddler or a baby in a picture sits buckled in, with a grown-up near.
- A question's own words never give its answer away: a word of the setup or the prompt that only the answer repeats ("You want more of this." over the plate, beside "May I have some more, please?") is a shortcut, not the lesson.
- A fair list is judged by its own reason: the reason a bus question skipped sleep and read ("you can sleep on a bus and read on one") fits eating, drinking and drawing too, and a bedtime story's reason fits a bedtime snack.
- A code that names no halves is cited whole when the lesson teaches each of its parts and a child using them is the lesson at work (II.B.1, as pre-K 4's II.B.2 and I.C.1 are in Let's play together), and a frequency word in a progression (sometimes, typically) makes no part.
- A part one age's lessons teach is teachable at the other age as well: tone and volume for a setting, taught at pre-K 4 in Say it to fit, waits for a pre-K 3 lesson, where it had been called the child's own.
- A story's name is read against the whole early years, not only its grade: a pre-K 3 Ivy beside a pre-K 4 Ivy of another look, with an Ivo one letter away, became Tilly.
- A prompt names every grown-up it paints with a look of their own, the same in each row, and the words place them (a woman on a park bench with no look, and a mother the words never sat on her bench).
- A game's hold after a right answer is the app's time, not the child's: a game that keeps a clock stops it while it holds, or a best time from before the holds is out of reach.
- A light that follows a device voice starts when the voice begins, never when the words are queued (a network voice can take 400 ms), and a guess of the pace covers one saying at a time: four sayings on one guessed timeline fell behind the voice and went dark before the last.
- A hold that waits for a voice ends a beat after the voice has said the whole line, however long the voice goes on saying it speaks, and while the line is said counts its backstop from the voice's last start or end, with room for a slow piece: counted from the tap it cut a slow voice's praise in four games, twice the backstop from the tap held a stuck device up to 27 seconds a letter, and one backstop from the last start cut a one-piece praise, since a piece reports nothing between its start and its end; a voice never heard goes at the hold.
- Whatever an educator sees or prints names published documents and nothing of how the app was built (a pass, a person, a path); and a printed page carries none of the screen's decoration.
- A place that shows one text and then another holds the height of its tallest, measured at the narrowest phone; a cover that asks for something takes the focus and leaves nothing in reach behind it; and a test that reads the code's own marks is matched by one that reads the thing itself.
- A rule split between logic and the screen is tested on both halves: the pace rule was held in logic while the screen could stop handing it the syllables, or never call a start heard, and every test passed; a welcome's "every" is read against what its round deals (Cut the Fillers deals two or three, and its two taps met "Tap every filler" by luck).
- Mikey's words are read only where they are kept as his (his messages, word for word): a quote found near his name in the record's own prose passed as his.
- A copy frozen for a read is built last, so the page a reader opens is the source it reads.
- A welcome is read on a short screen for what its words name staying in view while they name it (the star of ten walks lay under the floating Skip), and a line that says to press something presses it (Shape the Sound said to check the line and pressed nothing).
- A fold prints open only if it is drawn while closed: the report's Key Words printed without their definitions while every fold was said to print open; and words are read for lying over other words, not only for spilling out of their box.
- check.sh runs whole once a pass's first build is in, not only at its end: a link added to every page, hidden at the page's end, broke a walk that taps the last button, and only check.sh runs that walk. Since pass OL, at Mikey's answer to Q158 ("Q158 - A"), build mode runs the ten-minute pre-check (check.sh's steps 2 to 9 and the standalone page) after the first build in its place, and check.sh whole once, at the pass's end (RULES-AUDIT section 9's row on build mode).

## Learned in pass MR (Mikey's answers Q67 to Q72, the 2027 pre-K recommendations, the split lessons, the books' Details and the light theme)

- A rule the owner gives for one screen is swept across the whole app by a machine in the same pass ("I never want this to happen anywhere in the app and try to correct every example I find"): Grow the Plant's spilling word led to a sweep of every game at eight sizes, in a wide font and after a wrong tap, and the same rule read in the drawn pictures found lesson and question pictures of about thirty kinds with words cut off, piled up, crossed by lines or too faint, none of which any test had read.
- A drawing's words are read the way a reader meets them: inside the picture, apart from each other, clear of the lines and plain against what is under them. Only the line drawn on top counts, so a word on a box that covers a line is fine, and a word with a white outline is meant to sit on a coastline.
- A phone's font runs wider than the test machine's, so a word is read a twelfth wider than it is drawn there, grown away from where it is anchored.
- A drawing's fixed numbers are read against its own settings: a wavelength bar 40 units long was right only for a 40-unit wave, and a bar or a box sized for four ran off the edge at five.
- Every drawing on paper takes the paper palette, defaults included: Arrow's live-palette green and the periodic table's live-palette ink turned pale on the dark theme's light paper, and the symbols could not be read.
- A label that names a part sits by that part or reaches it with a thin line; a name placed where there was room ("chloroplast" by no chloroplast) teaches the wrong part.
- A lesson split in two is read as two whole lessons: each half's own script says every answer and direction word its questions use (the first split's halves asked "second" and "last" their scripts never said), and nothing the old lesson taught falls between them.
- A new standards edition gets its own files, and the test holds each quote to the file its citation names, so a new quote can never pass against the old edition's words; the old files stay as the record of what was cited.
- A rule recorded from the owner's choice is written in the choice's own scope, its kept exceptions named: Q69's (c) kept a few red-brown marks, and a rule that said "and nothing else" sent a later check to change them.
- A question's picture is read for its own answer as well as for where its words sit: the light ray drew "54° out" beside the choices, and a number in the wrong part of a drawing (the mirror's numbers in the angle between ray and mirror) teaches the wrong angle.
- A layout read is proven on every form its fault takes and run on the screens as well as the games: it had read flex rows only and never counted an ⓘ, a letter in a circle, as an icon, so a link and five paragraphs beside an ⓘ sat off center unseen.
- An edited document is read by its marks: each character by its color and its strike or underline bar, then checked against every page as an image, then read again by two readers with code of their own; the slips the editors left are listed, never silently fixed.
- A stylesheet rule inside a stray pair of braces is dropped by the browser without a word, so a rule that matters is read back from the live page by a test (the turn-upright ask had not shown for weeks).
- A book summary is a fact like any other: researched from the publisher, reviews and catalogs, written in the app's voice, then checked entry by entry by readers who did not write it (round one found twenty wrong in 281, among them a day that was a week, a woodsman who was a huntsman, a legend told as fact and an author's tense), and a claim no source confirms is taken out rather than guessed.
- A drawing's science is read against a source, not only where its words sit: reading all 860 lesson pictures found a seesaw balanced backwards, meiosis drawn making two cells, the flag's stars in five rows of ten, the Rift Valley in west Africa, water's hydrogens floating apart, and loops whose arrowheads sat under the next box.
- A lesson split in two is read as a child who meets each half weeks after the other: a wrong choice's picture is drawn in its own half, a tool the first half taught is said again where the second half's questions use it, a kind with one question is in every round, and the story's turn and moral belong to its own half.

- A browser test waits on what the board itself says (an attribute such as data-grow-plant), never on the page's text: the test page carries the app's whole script inside it, so "Four plants grown" was in the text before any plant grew, and a wait on it ended at once.
- Room held for words that change during a round (a clock, a count, a streak) is drawn by the stylesheet from an attribute, never by hidden words in the page, which a test reads as text ("line 4 of 41 of 4") and a copy would carry; the header then holds still from the first board, where a streak appearing had wrapped it and dropped the board under a child's finger.
- A read that samples hides a class: the drawn-picture read saw seed 1 of each bank, where 300 seeds draw 7,529 different pictures, and 1,539 of them, read the same way, held 59 faults in each theme, a triangle running off its picture among them; and the layout sweep's "wrong tap" was wrong in 29 games of 160. Read every seed's different picture, and make a wrong tap prove it was wrong.
- A fix that shows more of a picture sends its data back for a read: once every loop's arrowheads showed, the carbon loop drew an arrow from air into air.
- A table of lesson lines written by hand in a test is read against the lessons, or a split strands it: question-screens walked Two steps to a line twelve the split had moved, and timed out.

## Learned in pass MQ (Mikey's answers Q60 to Q66, a slower young voice, the note on every spoken page, and Domain II's vocabulary for both ages)

- An answer that picks a choice but leaves out what the choice asks for (Q60, "Q60 - B", where (b) asked for row numbers) is read as the choice's own example and said at the top of the delivery, so the owner can change it in one line.
- A standard is read one way at every age before anything is built on it: "understands (receptive) and uses (expressive)" was teachable at pre-K 3 and the child's own talk at pre-K 4 until this pass read both the same way, the receptive half taught and cited, the expressive half earmarked as the child's own.
- A test that reads more than one part of a batch runs again after the last part is written: the stories test reads the picture rows for a young child's safety, and it caught a balloon within reach and a baby in a high chair with no grown-up only when it ran after the rows were written.
- A picture inside a pair or a row is a picture on the line, and the line names it: three new lines showed a thing their words never said, which the scripts test read only for a lone icon; it reads them all since this pass, and the older ones wait by name (A49).
- A comment that says a test reads a value is a claim to check like any other: the duck's and the bee's outline's comment said so, and no test read it until this pass.
- A count written in a working note is recounted from the code before it reaches a document: the new lessons have 26 question kinds, not the 27 a note had.
- A pause added to a voice is a new state for every test that times speech: closing a page in the rest says nothing more, a speaker shows it reads through a rest, and a check that read the voice at a fixed moment waits for the rest instead.
- A wrong choice is read as a child lives the moment, not only as the lesson's table draws it: a bedtime story is read in bed, so a book is never the wrong picture for bedtime, and a hat is worn in the snow as well as a coat.
- A yes-or-no reason is written for its own question: one line shared by every No said "they do, but they do not" after "Are glad and happy opposites?", and the rules test now asks a reason to name a word of its question.
- A rule a document asks for (a voice of its own for each speaker, a [pause] at the turn) is held by a test from the first batch that should follow it, or the batch forgets it: all five new stories had neither, and the fix itself missed one [pause], which the new test found on its first run.
- A pass that reads a code anew, or teaches what an older citation said waits, re-reads every citation of that code the same day: four older lessons still said a conversation's turns, or an expressive half, wait.
- Which screens get a behavior is a rule like any other, so it lives in logic with a test for each part: taking practice out of the young voice's list passed every test, the browser tests too.
- A new character's look is read against the whole course and the course before it: four new people looked like a child a lesson or two away, and one suggested fix would have made two more alike.
- A row whose words change keeps the height of its tallest words, measured at the width it has: a right answer's two-line "Yes" had moved the boxes under it on a narrow phone, four questions in five.
- A probe never moves what it measures: a click scrolls its target into view first, and a 9-pixel scroll was read as an answer box moving, where a finger's tap at the box's middle reads the box alone.
- A fix for one width is measured at every common width: sunshine's first fix broke the word at every width under 414, where it was meant for 320.
- A new character's look is read against the core cast too: the fixes for four near-repeats gave a new boy Mike at four's haircut and Frederick at four's striped shirt, and a grown-up grown Mike's face.
- A check's place in its loop is part of the check: the scripts test's picture checks sat below its skip for instruction lines, so a picture on such a line was never read.
- A fix where no test reaches is moved where one does: Find the Letter's young backstop was right, and reverting it passed every test until it moved into the speech code the rules test runs.
- A test's label says only what it reads, and a store carried across a reload is put back whole; a run script saves its exit code before anything else.
- A rest added to a voice is read wherever the sentence rule cuts without a sentence ending: the young voice rested 450 ms inside "What number makes 7 + 2 = 2 + ? true?", where the rule cuts at a "?" that stands for a number, so a rest comes only before a piece that starts a sentence.
- A constant a pass changes is changed wherever the docs give it, and a change the owner did not ask for is named as Claude's: the welcome's line gap doubled from 350 to 700 ms with ALGORITHMS and RULES-AUDIT still saying 350, and nothing saying it was Claude's reading of his note.
- A safety cap is read with the tests' own settings: the cap on a welcome line whose voice never reports its end was multiplied by the tests' pace of 0, so in every test no welcome line waited for its voice.
- A sign made to show for everyone is read against every board's own use of its color, at rest and on a wrong piece: the red-brown dashed edge met 36 games whose wrong piece already turns red-brown and six boards with red-brown for something else, one of them a right answer about 3 boards in 10.
- A count in a question for the owner is taken from the code by a tool, never by hand: Q69's first draft had The Better Deal wrong and named 2 of the 14 kinds of game, and round three's own recount still missed two (Build a sentence and Green Flag or Red Flag), found only by searching every game's code for the color, as tools/game-colors.mjs now does.
- A meaning taught in one lesson is read against the lesson after it: "a pair is two that go together" would have made a hat and a sock a pair, and they go together as clothes in the next lesson.
- A page built from the app's code takes the rule itself, not a copy of it: the voice check page handed sayPieces its own pause and kept resting where speak() no longer does.
- A sentence the code builds from parts starts with a capital, or a rule that reads sentence starts misses it: the Quick Review card's lowered lesson name lost its rest when the rest learned to wait for a sentence's start.
- A case written for a rule reads every half of it: p48's case passed with digits, brackets or More Info's old pause planted out.
- A fix made for one ground is read on every ground the drawing sits on: three icons lightened for the dark theme's tiles fell below 3 to 1 on its paper.
- A rule decided long ago is read in the page as well as in the code: the ask to turn a sideways phone upright sat in a stylesheet block the browser drops, and with no test or row holding it, nobody saw it go.
- A test that taps reads that its tap landed: game-intro's whole round of Grow the Plant counted each plant before its tap, and on a phone held sideways its taps landed below the window, so it passed with no right answer given.
- A pop-up that names a game's keys holds them while it is open: a number key answered Which Sense behind the Instructions, whose words on a laptop say "or press its number".
- A color is read on every state of its ground: the dark tiles' icons read 3.6 to 1 on a resting tile and fell under 3 on a right answer's green one.
- A claim that nothing moves is tried with a wrong tap first: Grow the Plant's tiles held still on a right answer and dropped 54 pixels under a wrong tap's hint.
- A question's example is measured before it goes to the owner, never pictured: Q72's said the next tap could land on the tile below the one meant, where Grow the Plant's five tiles sit in one row, the second pass whose example went untried (pass MP's Q66).
- A finding is applied whole, every change it names, not only the part it gives words for: round five's docs read named three light-theme changes the delivery left out and wrote words for one, and only that one went in.

## Learned in pass MP (every game's spoken welcome with a demonstration, the sound fixes from Mikey's Q51 notes, Q55 to Q58)

- A game's welcome is a lesson said over a demonstration, so every line is read against the board's code and the course's lessons, and the written help with it: a welcome that restates the help inherits the help's errors (the soil jar's seventy percent sand, Pay the Price's "a dot for every coin", Ask the Right Question's "a question about you", Teach the Robot's "every guess change" and Cut the Fillers' line that "reads itself back" were all in the help text first).
- A demonstration keeps clear of the answers the child is about to meet, as far as its deck allows. One seed for every game coincided with small decks dealt in steps (977 is one more than 16 times 61), so each game's round is chosen against what its board deals, and the boards deal through the same functions the check reads.
- A count several screens share (a hush) is held once by its owner and given back once, whichever ending comes first; a step that outlives its owner never adds it back (a welcome ended mid-ask left every voice in the app silent until a reload).
- A parent's ordinary effects run after its children's, so a hush that must come before a child's first words is taken in a layout effect (five boards said half their question before the welcome hushed them).
- A pause added to a reader moves the reader's place on before it begins, and every new pause is run with a pace change, a stop and a lost end (a pace change in a story's new breaths said the last sentence again).
- A check that something was said reads when it was said: the welcome's question check counted a question said before the welcome began, and passed with the pointer's press removed.
- A phone layout is tested on a page with the real page's viewport line; a browser told it is a phone still lays a page without one out 980 pixels wide.
- A part hidden from screen readers is made inert as well, or the Tab key walks into buttons no one can hear, and a guard there can hold the focus.
- A sticky row never sticks in a page whose body is a scroll box of its own; what must stay in reach floats when its own place is out of the window.
- A game teaches what its course teaches, so its example is read against the course's own lessons: Fraction twins sat under Multiplication and division, which teaches no fractions, and its two times games under Fractions.
- A spoken example never gives away an item the board deals (one half and two fourths sat on every Fraction twins board).
- Words for three-year-olds name what they see ("the box with the big circle"), never left and right.
- A welcome on a device with no voice never points at a speaker that is not drawn.
- A self-test reads what it tests by name: the voice check page's sounds were counted only as "a sound", so a page that played sss for every row passed.
- Two fixes that move what a child sees are checked together: a control that floats at a short screen's foot and a scroll that brings a target only to that foot put the pointer under the control (round two). The welcome is played whole at a short size and every step's resting place read.
- A button that newly invites the next tap pulses like every such button (Begin ends every welcome), and a ring drawn on a different surface takes that surface's ink: the dark theme's mint ring would have vanished on the pale game paper.
- A spoken or written example is held to its deck by a test once the same slip comes back: the science help named a pair Science 6 deals, after round one had found two such examples by hand.
- A rule a game's welcome states is taught in its course, or the lesson gains it (Teach the Robot's nearest fruit); a word for three-year-olds names the color the board shows (a clay edge is red-brown, not red), and a sign a line names shows with motion off too (a wobble stops when a device asks for less motion, so the path's line names its red-brown edge, and every button or card that would have wobbled wears a still edge there, Spot It's and Teach the Robot's pieces a ring).
- A quote called Mikey's is traced to his own message, never to a record that retells it; and a never is read against the code's own exceptions.
- A voice direction fits the learner's age: the youngest games' welcomes are playful, and from grade 3 up upbeat and engaging, since older learners hear a voice that never talks down.

## Learned in pass MO (Mikey's Q51 notes, Q54 and the story head; pre-K 4's last Domain I lesson; Domain II's first part at both ages)

- A lesson that teaches a sound lets the child hear the sound: the app plays its own held sounds and crisp stops between the voice's words, so a line writes the sound as the sound (mmm, sss, tuh) and never asks the voice to say it; and a sounded-out run never leaves a vowel letter alone between two sounds ("Cuh, a, puh." is heard "cuh, ay, puh"), so a vowel is never handed to the voice alone (EARMARKS A42, Q57).
- Every word a bank asks is said in the lesson's own script, its setup lines' words too ("Listen. It is a triangle, and it is green."), never only in a lesson that gates it or in another course a child may not have.
- A question of two ideas shows all four corners (the answer, the color only, the shape only, neither), or the answer is the one most like the others and a child taps it by look.
- A square is a rectangle too: a direction asks for "the long rectangle", and the lesson says so over the drawn one.
- A direction's explanation names the steps in order ("First the hat, and then the ball, just as the words said."), never "you tapped", since a reader may meet it in a review.
- A habit is said to help only where the evidence reaches the age ("Saying them can help you remember both."), and an opinion is never told as fact ("Playing together can be more fun with a plan.").
- A wrong choice is read against what children sing and play (a stomp can be happy: "stomp your feet" is a verse of If You're Happy and You Know It), a shy child's way of holding back from a game or a talk is never a wrong choice (watching first, walking away from a game), while walking away from a friend who needs help stays a fair one, and a lesson asks a child to turn toward a friend rather than look at one.
- In a story a step said done is done in the words, in the lesson's order (Arun got his coat before the train stopped him; Anika sat back down after the napkin), and a young child who gets into a car is buckled into a car seat by a grown-up, with no bulky coat under its harness.
- A friend's words are said as the friend's: "You might ask, can you pass me a block? Your friend might say, here you go!", never both said by one voice as if by no one.
- A title can carry the lesson's idea, as its siblings' do: "Coat, then door", "Cup, napkin, table" and "Blue, and a yellow star" (The blue hat named one idea, the one that sent Keoni to the wrong hat).
- A picture sits under the paragraph whose moment it paints; a check note asks only for what the prompt paints; every person's hair is in every row; and a story row takes its course subject's style (a ledger test since pass MO).
- A lesson line shows what it says: a line that teaches a new way to answer shows it (the gold numbers on the pictures), "little" is shown beside something big, and "your tower" is a tower.
- More right answers holds right answers and true examples of the same idea, never advice on how to answer ("Listen for both ideas"; "so count to be sure"); a question with none has an empty list.
- A scan of every question of one family finds what reading a module at a time leaves behind: two rounds of reads found three lines under a question about a feeling that were not about that feeling, and a scan of every such question five more (pass MO, round four); the scan then became the check.
- Every screen that speaks as it opens is hushed when it is left, by every way out (pass MO, round four: the Wonder's voice cards talked on over the overview after the device's back; round five: a letter coloring page's letters did too). Find them by searching the code for speak( and speakSequence(, never from memory.
- More right answers answers the question as asked: under what to say, a thing to say; under a No about an act, another act that is not kind, never the kind act instead; under a feeling, that feeling (pass MO, round five, 56 rows); under what you might do when you feel it, its signs; under who, a person; never only a reason why (round six). Keep a check's near misses in the test beside it, where they run every time.
- A check is read for the mistake it guards by planting that mistake: a hush case that read the voice only at four seconds passed a hush without its cancel, and a ring check that read an attribute passed a ring with no ring (pass MO, round four).
- A mark over a picture sits clear of the drawing (the badge on the tile's corner); a cue points only at a button that is open; a laptop keeps a phone's picture sizes together; and a picture answer tells a screen reader its name.
- A check is trusted only once it has failed on the mistake it names, in a fresh copy (a scripts check that read a lesson's paragraphs passed a line removed from its script, which is all a pre-reader hears), and its proof log is read before it is called done (round two's widened advice check passed its own planted line, and the log said so).
- A new way to answer is read for what a child sees after two misses: a wrong choice greys out and a trace draws itself, so a direction lights its next step with the app's own "go here" ring, and nobody is left trying for ever (round three).
- What practice shows, the lesson shows first: Two ideas' fourth corner, which fits no idea, has a line of its own, and a reason uses the lesson's words ("is not blue, and it is not a square."), never a new one ("neither").
- Every reader of speech hushes rather than cancels beside the next words, and asks once more when a voice drops its first words; a reading that loses an end goes on (round three found a lesson's next first sentence lost).
- A rule a pass applies again is searched for in older courses (round three found grade 3 still teaching eyes on the speaker, which pass KD retired), and a square is a rectangle too in every grade's kinds, not only the pass's own.
- A story's picture rows are read again when its words change (Coat, then door's rows painted an open door the bell then rang at), and a page a message links is read back from its link (the voice check page was a version behind).
- A transform that places or sizes an element sits on a box no animation reaches: an animation's transform takes the element's own transform's place while it runs (round six: a lesson pair's 85 percent was lost with motion on; round eight: a Buckets chip shook half its size off its spot while it wobbled, older than the pass), and tests/scripts.test.mjs reads ui.jsx for it.
- What no check reads is found by planting, never from memory: a line planted under every question of every generator showed that the record named three of the seven families no check reads (round eight).
- A check's record names what it does not see as well as what it reads: the animation check's record named one of its five blind spots (round nine), and a reader trusts a check no further than its record.
- A change to how the app reads aloud is run through every browser test that drives a voice before the next round, not only the speech cases: this pass's fixes for a voice that drops its words read play-and-read's stand-in, stopped once, as dropped words, and a read meant to stop short ran on to the end (round nine; only check.sh at delivery ran it).

## Learned in pass MN (Domain I of pre-K 3's and pre-K 4's earmarks, built side by side)

- A wrong choice is wrong in a child's own words too: "grab a block" is how a three-year-old says "get a block", which the lesson calls right, so the unkind choice is "Grab their blocks".
- A friend's feeling is reasoned from what the friend is said to like or not like: liking pizza is not disliking cake, so a question that keys sad says the dislike outright (Repacholi and Gopnik, 1997).
- New feelings are set against each other as well as against the old ones, or a child passes by tapping the newest face; and two faces whose signs blur at a button's size (wide white eyes) are never set against each other.
- A painting shows the sign its lesson teaches for the feeling: pink cheeks and a smile are the happy face's signs, so an embarrassed child's eyes look down.
- A young child near a height, water or a road has a grown-up in the picture's prompt, since a check note paints nobody; children stand beside a slide's ladder, never at its foot, where a child lands.
- "Almost" before a past verb is heard as done ("Gabe almost giggled" as giggling at an embarrassed friend); a story says the wish.
- Asking is a kind way to join a game, not the only one: young children's direct bids are often refused (Corsaro, 2003), which watching first and a plan for not now allow for. And a child asks before holding a friend's hand or giving a hug, as kindergarten teaches, so pre-K never teaches the other way.
- A sentence never ends after a title before a name: "Mr. Beto" split the voice's pieces, the read-along's light and a lesson's printed lines, and the flow rules' counts; one rule now splits them all (SENTENCE_BREAK).
- A frequency word (often, consistently) does not by itself make a citation in part; what a child does on their own, independently or day to day does, where the code names it. A code's without a grown-up is cited whole where the lesson says when none is needed, and expressing a feeling is taught where a lesson teaches its words and signs, read the same way at every age (pre-K 3 and pre-K 4 had read P-SE 6 two ways).
- What a question asks, a line says first, in the question's own words: "no grown-up needed" was asked by two rows and said by none, and a cake line reversed the line before it ("But maybe your friend does not like cake" after "your friend likes cake").
- A split line keeps every word that made it true: "Then blow out a candle" lost its "pretend" when one sentence became two.
- A safety fact holds in every row that says it: "go down the little slide together" invited two children down at once, where the story and the AAP say one after the other; asking first lets a friend say yes or no, not only yes.
- A moment of conflict, fright or embarrassment names each face in its prompt and is gentle and warm, never cheerful and neat, or a painter may give the grab a smile.
- A guide a child must follow is drawn on top of the child's own ink, and its words fit every way a child can go wrong: an O traced the other way from its dot did start at the dot, so the words name the arrow.
- Two questions of one round never ask the same thing two ways, or the second is answered by the first (a letter heard, then the same letter by its lines), and a round never traces one letter twice in a row while another can come.
- Two faces a child can fairly take for each other are never set against each other, either way round: the worried face shares the sad face's eyebrows and has no smile, so Sad is a fair answer there too; and the scared face raises its eyebrows as worried does, while one moment, a slide a friend thinks too tall, is named both ways (round four).
- A reason given as true holds for children, or it becomes a plainer one: holding hands showed no significant calming effect in a 2023 study of children, so it "shows your friend you care".
- A line that says when a grown-up is not needed still leaves getting one allowed: "you do not need to get a grown-up", in the words of the questions that ask it.
- A middle initial after a name ends no sentence (Stephen F. Austin), nor does an initial in a run (B. F. Skinner), as a title before a name ends none; and every place the rule joins two pieces at an initial is a name someone has read.
- A file a tool records from is held to the code by a test: the audio ledger kept round one's words while the lessons changed, and a clip is found by its line's number.
- A check of a child's drawing follows the curve the child sees, with a sway that cuts corners; jitter point by point on the line through a shape's points could not see a cleared forward trace.
- A line in an earlier grade is read against what a later grade teaches about the same act: kindergarten says people ask before a hug, even from someone they know, so pre-K 3's line for a sad grown-up asks first, "can I give you a hug?", where it had said "A hug can help." (round four).
- A rule held for a round is held in every builder that deals questions: a Quick Review traced "k i t t k" after rounds no longer could (round four).
- An explanation More Info shows keeps each sentence to about eighteen words, the guideline a story's sentences keep (Mikey, pass LE); five ran to 19 to 25 and are two sentences now (round four), and six older pre-K banks, with more of kindergarten's, wait for their courses' next reads.
- A grown-up in a lesson's story does what the lesson teaches the child: Miss Rae asks, "Can I hug you?", before she hugs Tess (round five).

## Learned in pass MM (First Sounds and Letters read again through every layer, and the workflow read against the trust pyramid)

- A letter a question asks for by name is never printed where a child can match it: for a pre-reader a printed capital is a shape, so "Tap the letter E." above E, S and B is answered by matching, and the screen prints "Tap the letter you hear." while the voice says the letter.
- A line is judged as the voice says it, not as it is written: a held sound is said with a word on its end ("mmm" as the start of moon), so a reason that says mmm can name the moon a child is choosing. (Since pass MO no word is added: the app plays the sound itself, and the voice is handed only the words around it.)
- A sound a child is asked to hear is a plain one: train and track begin with the blend tr, which some young children say does not begin with t, and spell with ch, so a story says they "start the same way"; tuh and duh differ only in voicing, so a picture bank keeps them apart, as it keeps near rhymes apart ("red and pen" rest on a last sound alone).
- A stroke order is the handwriting programs' (Spalding, NSW Education, Learning Without Tears, Zaner-Bloser): T goes down the middle first, then across the top; when a check reads an order the other way, the lesson is read against the programs before either moves.
- In a story the child in it answers, with a speaker in the words, since the printed book has no tags: an answer on a line of its own after narration is the narrator's.
- One to three sound effects a story, each a sound the words name; a train rolling in is motion, and its tag is the reader's delivery.
- A picture's style is its course's subject's: a Reading course's long story is imaginative and expressive, with character-focused, dreamy lighting, whoever the cast.
- A look opened by a comma is closed by one, or the next person runs into it; a grown-up has two hands, so three children hold hands in a line.
- A game that asks for a name prints no name, ends its waits when the child asks to hear again, stops its voice when it closes, and says something warm at the end, for a child who cannot read the end line; and it takes no tap on a new board until the board's first ask is on its way (round four), nor after Hear it again (round five).
- A word said slowly is one word to the ear: "Mmm-at" runs into its letters, so a line is checked through the speech the voice is handed, never as written (round three); and what the screen prints after a wrong tap is read too, since a printed letter is a shape a child can match.
- A thing a child holds is followed through the whole story: Chloe set her cup down, picked it up to listen, and ran with it again until round three set it down once more; and a thing set down is gone back for before it is held again (round four: she picked up a cup she had left behind when she ran to the bat).
- A check that reads a whole population (every pre-K question with each wrong key, every moral, every scene for small things, every bank's answer place) ends its class; one that matches a wording moves it to the next wording (docs/MISTAKE-CLASSES.md).

## Learned in pass ML (First Steps read again through every layer)

- A pre-K 4 citation quotes the Head Start 48 to 60 month progression, the band its children are in, and names what waits; the plan rows follow the citations both ways, and a code a sentence only mentions is not cited.
- A wrong choice is wrong in the child's world too: a banana can be green and a lawn yellow, a toy car runs on a track, and a snail's feelers stand up like ears, so none of them is offered as the wrong answer where it is half right.
- A trap a story springs is taught on a line of its own first, followed by its count: a long row and big things can look like more, so count to be sure.
- A question that says every picture's name has given the answer's name too, so its reasons say only what the tapped picture is not, never what the answer is.
- A painting replaces its line's drawing, so a line whose drawing and painting would differ gets a line of its own for the painting.
- A check's own fixes can make a new flaw (round one's story fixes made three even stretches across a break), so the tools run again after every round, and a second read reads the fixes, not only the findings.
- A name a voice says like a word the course teaches is renamed (Bea, heard as bee, the course's tiny animal and the letter B's name).
- A young game is dealt from the pictures its course's lines draw, with a near pair the lessons call almost alike, so the game asks for the looking the lessons teach, and a wrong pair stays up long enough to see why it is wrong.

## Learned in pass MK (Listen and Point read again through every layer)

- A reason for a picture that has a twin rules the twin out too, whatever its words, so it waits while the twin is open.
- A run of short sentences sounds choppy across a paragraph break as much as inside one, since a listener hears no break.
- A line that says which words start with a letter shows each of them; one lit letter under the other letter's name is a contradiction a pre-reader sees.
- A narrator never answers the question a story just asked; the child in the story does.
- A child named as in another course of the same grade is the same child to a listener, so keeps the same look; red and green tell apart by lightness too.
- A wrong move shows the sign the instructions promise, even with motion off.

## Learned in pass MJ (Very First Steps read again through every layer)

- A pre-reader hears only the spoken script, so every phrase an explanation or a reason leans on (count past) is said on a script line first, and a yes or no question's idea (is it kind to laugh) is taught before it is asked.
- A heard reason can give a retry away without naming the answer: naming the other wrong picture still open leaves only the answer.
- A Head Start goal is read whole, every sentence of its 36 to 48 month progression; a lesson that teaches some of it cites it in part and names what waits.
- A story's count never ends on the bigger thing having more, even when the thing is named by its food (the cookie bowl was the big bowl).
- One look per person in every picture row of a story; a page or napkin with marks names its only marks, with a check note.

## Learned in pass MI (Mikey's answers Q30 to Q38 and his notes: a word said once, the place kept, the space shooter until the last ship, More Info read aloud)

- A test's stand-in must behave like the real thing where the bug lives: the test page's voice never reported speaking, so a retry that said a short word twice ("Blue, blue") passed every test for weeks. A browser test of speech uses a voice that reports speaking and pending and ends fast.
- The claude.ai preview on a laptop is a frame as tall as the page: window.scrollY is always 0 inside it. A place kept on a page is kept by what showed (visibleBand), in the page's own coordinates, by its bottom when the frame's top showed, and checked in such a frame twice and after a refresh.
- A game's closure and an interval see the state of the render that started them; anything they write back reads a ref of the latest (a best score was lost five seconds after it was set, older than the pass).
- A rule that keeps a game fair is played by the rules test, not only asserted: a careful player, a child's taps anywhere across a chip and tapped twice, a slow device three frames a step, and an idle player found three ways a ship was lost to a chip the child never aimed at.
- A portrait drawn flat from a 3D sheet names what the sheet is for and writes out the age it shows; a stand-in is looked at beside the others, since four faces drawn alike can swap their ages.

## Learned in pass MH (a reason for every wrong answer, four Wonder voices for the youngest, a long story at each celebration, the lit sentence, bigger question pictures)

- Feedback that only says wrong is the weakest kind (Shute, 2008): a wrong choice's reason, said against the answer and in the lesson's own words, teaches what the choice gets wrong. A reason names a sign only its own choice shows (sad by its tear, since the mad face's mouth turns down too) and only the colors, shapes and letters its lesson names.
- A voice must not answer a retry for the child, but holding every reason back left whole lessons silent: in a two-choice question only the answer is left, and many reasons only repeat what the question asked. Hold a reason back only while two or more choices are open and it says something of the answer the question has not.
- Smart words are only as true as the record behind them: "last time" is false when the earlier visit was not the last one, a reset clears what came before it, and the same words over another setup are another question.
- A word that sounds like a letter's name (bee, sea, tea) stays out of a letter lesson's script, its questions and its story, and a wrong picture is never a kind of the answer (rain is a cloud with drops).
- A setup line and its question read as one sentence wherever they can ("What is a kind thing to do when your friend looks sad?"); a split kept because an older rule allowed it is still worth asking about.
- Every Wonder voice speaks as its person, in the first person or with its own frame ("I think", "Technically", "To me"); a bare fact sounds like a textbook, and a doubt that opens a line can land on the line before it.
- A story written for a celebration is read whole as a careful parent would: three-year-olds drawn as three, a storm day with rain on every window, a grown-up beside every search, and no long grass for a small child to wade through.
- A drawing the app makes is looked at three times its size before it ships: a hand whose fingers float free reads as broken at any size, and no other check sees it.
- A bigger picture is measured against the button below it on the shortest phone, and a growth that pushes Check answer below the fold is not taken there.
- After a scripted rewrite of data, every field the script was not meant to touch is compared with a snapshot: the voices' script dropped forty questions' long voices, and only the comparison caught it.
- A word a voice must never say is searched for anywhere in a line, not only at its start: one "actually" sat mid-line, after Georgette's belief, and sounded like correcting her as well as the child.
- A worn opening is counted as a whole frame, not by its first two words: "Scientists have found that" and "Scientists found that" were one frame of nine lines, though each two-word count looked fine.
- A wrong answer that is always the same kind teaches the child to avoid that kind, not to read the question: happy was the wrong face in five of six feelings moments, so a child who never tapped the smile passed (A23); vary the wrong choice wherever another is as clearly wrong.
- A sentence the code puts together from parts is read whole, the way the child sees it: an older bank's note, a lower-case label, ran on after its sentence in More Info until every row was read as sentences.
- A count in a record names its unit and is worked out over many seeds: "37 situation kinds" were 37 questions in seven kinds, and one seed gave 68 kinds with more right examples and 814 with a setup line where three hundred seeds give 69, and 872 that can show one (770 on every question).
- An older explanation written as a label, a colon and a fragment ("The President: the executive branch. Carries out the laws.") reads as broken English the moment a sheet repeats it under the reasons, so it is written as a sentence wherever it shows.
- A check whose answer depends on where the page sits starts every case from the same place: cases measured after an earlier tap had scrolled the page passed while a child would have seen half a button.

## Learned in pass MG (Mikey's answers by number: a home button across the bottom, the rainbow strips back in the dark theme, a Surprise me picture, two careers as paths)

- A screen is looked at the way a device that asks for less motion shows it: a drifting rainbow stops on one end of its colors, a breathing ring stops on its empty frame and vanishes, and moving sparkles become stray dots. A sign that tells a child where to tap is measured where it shows (the computed shadow), never the variable that drives it.
- A gradient drawn into its letters is looked at on a wide screen too: a later rule's background shorthand resets the clip, and the title became a bar there, or nothing.
- A button the voice names by its place is checked on a short screen, where the place may be below the fold; the scroll cue points at it.
- A line a pre-reader hears on a card of its own is written to be heard once by a three-year-old: it points at nothing it does not name ("instead" of what?), uses the lessons' own words (mad, not cross), never sends a child outside without a grown-up, never points a child toward the sun, never sounds like crisis language ("Are you still here after both?"), and never sounds like another sentence when heard ("now that you fell over learning"). The short voice heard just before it is read the same way.
- A career is a path, and a story shows the step its chapter has reached; the path in docs/CHARACTERS.md skips no real step a reader could ask about (a degree, a license), while a story's one line that looks back may sum the steps up, and every picture of the person shows the age and clothes of that story's step, written out in the prompt, since a character sheet paints the age it was drawn at.
- A memory comes after the story that shows its moment, in grade order; an opening that recalls what no earlier story shows is backstory, not a memory.
- A check inside a loop sits above any skip that would pass over the lines it holds, and a rule the screens follow in many places is read from the source when the browser walks reach only some of them.
- A description pasted into a sentence keeps its closing comma ("a badge clipped on watches" reads as clip-on watches), and a page, a printout, a screen or a sign is written as what its only marks are, with a check note that names it.

## Learned in pass MF (Mikey's answers by number: home at the end of a celebration, readers celebrated, a surprise book, Two Plates' own trap, framed lesson paintings, two careers)

- A reader reads a button's words, so a button does what it says: a Quick Review's Back to my lessons that opened a celebration was a lie to a reader, while a young learner's single tap may lead on to the celebration first.
- A pre-reader hears the script and never the lesson's paragraphs, so a story's moral echoes the spoken lines ("Big is not the same as more"), not a phrase only a paragraph carries.
- When a story turns on a trap, the narrator never gives the answer before the child finds it; "and there were more of them" told the listener what Ana's count was for.
- A fact changed about a person is searched in every story about that person: Savanah's sonography sat in three stories, and a fourth ("had not written a line of code in her life") stopped being true once she studied engineering.
- Every picture of a story keeps one look for each person, and a character sheet is named only where that character is drawn; otherwise the sheet paints a mother or a girl as the sheet's person.
- A painting that replaces a drawing on a line that counts must count the same: P84 sits on "The crayon is five paper clips long."
- A lesson painting's framing follows what it shows: straight-on where a shape, a size or a length must read true, wide for a whole place, and from directly above for things that lie flat; a story subject's anchor stylizes a real thing, and a framing word is read as a style word too ("flat" beside a 3D style can paint flat design).
- A folder a browser test writes beside the page is ignored by git and left out of every zip, or a killed run ships it and the updater stops; the test that writes it clears it first and removes it on SIGTERM where it can (play-and-read does).
- A count is not an amount: when a child in a story wants more, the story says more of what. Three big crackers, each twice as wide, are more cracker than five little ones, so a child who wanted more and took the five took less food.
- A rule taught in one grade is read against the traps taught before it: kindergarten's "the longer row has more" holds only when each thing takes one same-size space, and pre-K 3 had just taught that a long row and big things can look like more.
- A painting shows the count its line says: P47 sat on "with three ships" and painted one, where the bank offers One as a wrong answer.
- A fix to a key idea sends its story's moral back for a read in the same pass: Picture Graphs' story still said "The longer row has more" after its lesson stopped saying it bare.
- A new check is proven against the near misses as well as the case it was written for: the careers check read only the cast, and a nurse sentence that said she passed it.

## Learned in pass ME (a celebration for a finished course, every heard story on the shelf, E12 part two)

- A standard's "one or more" is taught with more than one as well as one, or it is cited in part: V.B.1 and V.B.2 say one or more objects, and the lesson that cites them whole adds two dots and takes two away as well as one.
- A citation taught "in the counting" is counted, not only named: V.A.2 says up to five, and the lesson named five without touching five dots until the second read.
- A re-derivation that reads only the numbers lets a wrong count in words through: the rules test now reads what an explanation chants and the names it gives.
- A pick a child's arrow follows is decided in logic with a case for each part of its rule, and a browser check that a tap moved on names the screen it must reach; a tap that opened a locked lesson had passed as "not the celebration".
- A flow with a daily cap is walked at the cap: the celebration behind a Quick Review's Next never showed on a two-review day until the walk took two reviews.
- A check on an animation proves its end by jumping past it: the confetti check proved the fall and the waiting frame, and a fill mode that lined the pieces along the card after their showers would have passed.
- For Texas ears the dog and sock families are near rhymes, so they are never set against each other, and a three-year-old's rhyme question rests on a final sound a child can hear.
- A lesson picture's check note follows its line: when a line gains a count (two crackers), the painting above it counts the same.

## Learned in pass MD (Mikey's notes on pinning, state history, the story as a reward and the lit letters; E12 part one; numbered questions and checkpoints)

- A question for Mikey keeps its number for good, so he can answer "Q17. Keep it." in any chat; the numbers live in two files that a test holds together, and an answered question keeps its number with his words beside it.
- A pass that runs for hours sends checkpoint zips he can re-upload: the project as it stands plus a note that says exactly where the work is and what comes next. The sandbox kept everything when the chat stopped this time, but the next stop may land on a new container.
- A mirror of a regulation can print struck text: Cornell LII and Justia gave grade 5's social studies year as 2025-2026 while TEA's own text says 2024-2025. Read the agency's current chapter for a year, and treat the mirror as a convenience.
- A code is cited whole when the lesson teaches its whole ("with adult assistance" is I.B.2.c's whole), and "in part" names exactly what is left out (a distressed grown-up; a child's own managing of a big feeling), so the earmark can be narrowed from the citation alone.
- A question answered by echo is not a question: "You feel sad" followed by "I feel sad" is passed by matching the heard words. Show the face, never say the feeling, and make the wrong choice another feeling's words.
- A wrong face must be one the child could not fairly have: a grabbed toy can make a child sad as well as mad, so happy is the wrong face for that moment; and happy as every foil lets a child pass without reading a face.
- A story printed under a citation teaches it in what happens: a story under "happy, sad, mad, scared" that named only scared left the citation half true, and a fight rule said only by the narrator's moral belongs in a grown-up's mouth inside the story.
- Heard aloud, "almost grabbed the ball and ran off" says that he ran off; a three-year-old hears the verbs, not the adverb. Write "wanted to grab the ball and run off. But then..."
- A prompt gives every person one look (hair, clothes) that holds across a story's pictures, says night in every night scene, and leaves out anything the words never place (a candle by a bed, a ball in a boy's hands that undoes the turn).
- A drawn scared face with arched eyebrows over a round mouth reads as surprised; fear is worried eyebrows raised and drawn together over a wide mouth.
- A picture book for the list is read for what its notes tell grown-ups to do: a board book for ages 1 to 4 whose notes suggest yelling into a pillow and a mad dance with punches conflicts with the rule on hard feelings, however gentle its pages.
- Features drawn on yellow take the paper's ink in both themes; the dark theme's light ink is 1.37 to 1 on yellow, a blank disc.
- A check that measures contrast must name the surface it measured: with the paper gone, the lit letter passed on the dark card.
- A check driven by a voice must let the voice end by itself: a stop tap proves nothing about the end a voice reports, and the test page's 30 ms voice never shows an arrow resting.
- One set of words feeds a card, the voice that says it as the screen opens and the speaker that says it again; two sources drift (the card said the course was done while the voice said a story was earned).
- A list a child sees is decided in logic, newest first, with a cap: a shelf that grows forever is not a shelf a three-year-old can use.
- A walk-through needs the same log the real app keeps, in memory: skipping the reward's first read there made the book come twice.
- Nothing is kept out of a delivery by memory: the delivery zip, the updater and a test keep the checkpoint folder out.

## Learned in pass MC (Mikey's seven answers; Listen and Point's stories; A and B)

- Mikey's answers from this pass: ages in long stories halved and spread ("I think we should have half of that number for the 105 stories and keep a similar ratio throughout all of the grades/long stories"), the bans folded into the prompt for Nano Banana 2 ("Yeah, let's fold into the prompt"), and the day-one game kept as built ("I think that's a good setup as long as the rest of the courses unlock a new game.").
- Silence can give an answer away as surely as a voice. A pre-reader who taps each letter until a voice says A passes "Tap the letter A" by ear, so letters among letters stay quiet; but the first fix hushed "the one answer the question names", and then "Is it living?" fell quiet exactly when Living was right. Whether a choice speaks reads only the choices, never which one is right.
- Place can give an answer away too: every sign word held A in the middle, so a child could learn the tile's place instead of the letter. Vary where the asked thing sits, and test that it varies.
- A word chosen for a letter lesson must not sound like a letter's name: "Here is the word sea" with no C on screen muddles the lesson it serves (tea, pea, bee, eye, you, why, are).
- A description that tells one letter from another must be true of that letter alone: "tall, with a bar across the middle" fit A, B and H; "two slanted sides that lean in and meet at the top, with a bar across" fits A only. Show the look-alikes (H, P) before a question offers them.
- Removing a fact means hunting every place it hides: taking an age out of an opening sentence left "She was eighteen." seven paragraphs later, "at twenty" in a closing line, and "eighteen-year-old" in the about line the weekly note prints. Search the whole story and its about line, and widen the tool that counts.
- A cue put in place of an age can become the next habit ("As a young", "In high school"): read each new opening against its neighbors in grade order.
- A positive sentence can over-reach: "every surface plain and unmarked" was the positive way to say no text, and it would have blanked the picture cards a story turns on. Say exactly what is wanted ("wordless, telling everything through shapes and color"), and test a sentence against the scenes it lands on.
- A word that means a person in one row means a thing in another: a clock's hands, a fox's face, a cube's flat face, a grown-up's shoe, "its neighbors" in geometry. Read the subject only, never the style text, and let a missed person cost a helpful sentence rather than invite hands into a picture of shoes.
- A long story's character note belongs to the story, not to every picture: a jar of soil in Chloe's story gets no sheet, or the model paints Chloe into it.
- A screenshot with motion reduced can hide a failure: the Let's Play wash froze at its yellow end, and the line on it fell to 2.74 to 1 at the purple end. Measure moving backgrounds with motion on, and keep words off them.
- A test that types in the values it checks proves nothing about the thing: read the colors from the strip's own code, and a check passes only while the strip does.
- A floor reported by a tool is not a floor: reading-college fell to 398 words while docs/STORY-LENGTH.md said so and every test passed. The stories test holds 400 now.

## Learned in pass MB (Mikey's notes; Listen and Point)

- Mikey's standing rules from this pass: Wonder text ships when written and is listed for his later check ("You don't really need me to approve wonder questions, just add them and I'll check them all later."); core-cast ages now and then and relatives freely ("I think the ages and relatives are okay to mention in stories but keep the age part at a minimum.  It's actually good to state the age periodically just not consistently.  Relatives, no restriction anymore."); and every pass writes what it learned into the docs, the briefs, the tests and the tools and tells him what changed ("For each pass we do, if you learn anything new that should be remembered forever, please update the documentation, agent tasks, tests etc for future passes and let me know what changed.").
- A page shown inside the claude.ai preview sits in a sandboxed frame from another origin, where desktop Chrome blocks an email link and refuses the newer clipboard call. Anything that leaves the page is checked in such a frame, with a way that still works (the old way of copying does).
- A flow that differs by width needs a check at both widths: the tour runs only on wide screens, its end marked the news as seen, and every check of What's new ran at phone width.
- A rule recorded as built with no test can be dead: pass LI's early learners' Let's Read sat behind an early return from pass LI to pass MA, nineteen passes. When a rule waits for something to exist before it gets its test, write the test the pass it arrives.
- A count a person reads is defined before it is built: an elective read is a later read to the end, from a shelf, or from a lesson already mastered, so a struggling child's trips through a story on the way to practice never count as choosing to read.
- Log the fact, work out the verdict: the first build stored a story_reread only when the read looked elective as the story opened, so a later change to the rule could never reach a past read. Every read to the end is now logged with where and when it began, and the count is worked out from the log.
- Teach the attribute when you teach sorting. "The things that are the same go together" contradicted the lesson's own "same" (look just alike) over a red circle grouped with a red square; "Let's sort by color" says what goes together and why, and The Apple Puzzle's small red apple joins the red ones.
- A wrong choice is checked against everything a child knows, not only the lesson: a fish and a bird can both be cut into slices to eat, and a duck is a bird that swims, so neither stands against the pizza or the fish.
- A word in a lesson line names something the picture shows: the tree's branches were said and not drawn, and a palm has none, so a tree is known by its trunk.
- Every fix gets a second read: the first round's fixes broke four things (the sorting line, two wrong-choice lists, the tree, a sentence about two sounds) that only a second reader found.
- A picture prompt is read alone: Leonardo never sees the paragraph, so "the girl", "Mia" and "the yellow duck" become a small girl, nobody and a live duckling. Name kind, age, color and count in the prompt itself.
- A question where color alone decides never sets red against green, the most common color vision deficiency (MedlinePlus): to a child who has it, the two choices look alike. Pre-K 3's kinds where color alone decides keep them apart since pass MB (a question that names the color it asks for is exempt), and pre-K 4's wait (EARMARKS A11).
- A rule written only in a doc drifts: the Overlay rule had a site test that proved two pop-ups behaved, and thirteen hand-made ones were missed; a source check that finds any full-screen fixed style outside Overlay now catches the next one. Where a machine can see a rule, give it a check that fails on the next case, not only on today's.
- The careful parent reads everything: tall grass (ticks), a raw apple bite before age four (AAP: raw fruit chunks such as apple pieces), a three-year-old alone by a pond with her eyes shut, a white farm duck flying in (most farm ducks cannot fly), and a safety line that said only deep water needs a grown-up (a young child can drown in an inch or two).

## Learned in pass MA (the sweep again, through every layer)

- A lesson that changes its idea leaves its story and its long story behind unless someone reads them that day: More and Fewer stopped saying the bigger group, and both stories still said it. Read every story the lesson owns in the same pass (pass KF said so for long stories).
- A fix can be right and still not be a story: counting both plates only confirmed what the piled plate already showed. The turn is where the look misleads (a long row of three) and the idea settles it (count five).
- A picture can teach the wrong idea without a wrong word: a row of shapes spread across a card looked longer than the dots it matched, and a group of five drawn beside a group of three drew smaller dots. Draw counted groups on one grid and stack what is compared.
- Two specialists can disagree (the story check wanted four cookies painted in a bowl, the picture check wanted the bowls empty); choose what cannot be miscounted, and say why.
- A check that only reads one direction proves half: the yellow-or-green check read the color word but not the answer's shape, and nothing compared the spoken counts with the pictures until the code check asked.
- Who says a rule matters even in a story for three-year-olds: a sentence with no speaker reads as the narrator stating it.
- A grown-up belongs in every early-years scene where a careful parent would want one (a picnic in a park), and the story skill keeps the core cast's family ties out of the text, so a teacher can be that grown-up (until pass MB, when Mikey freed relatives: a core character's family may be that grown-up now). Before naming how far a rule is broken, scan for it: four older stories turned out to be at least 34. Check a new name against every story before using it (June was already a pre-K 4 child and a kindergarten lead).
- A game practices what a lesson teaches: the nine-dot house was kept for counting to nine, which no pre-K 3 lesson teaches, so the four-dot kite, which Three Dots teaches, took its place.
- Teach the trap before the story springs it: Two Plates' long row is now a lesson line first.
- The printed book lists a module's citations under its story, so a story is read for what its module cites, not only for its lesson's idea.
- A bank counts what a child meets, so a question carries only what it draws: a frame worked out from the wrong answer counted one counting task as up to four questions (30 for 12 tasks), and a triple dose repeated it. Layout shared with the choices belongs to the screen, and a rules check now holds every generator to it.
- A record can be wrong while the work is right: the final read found a bank size, a count of questions and a claim of what was read that no test could see.

## Learned in pass LZ (Mikey's notes before a new chat)

- The Wonder voices are the cast grown up, and the stories are the flashbacks (Mikey: "It's like a sophisticated story that has flashbacks to their childhood to show how they developed the mindset they have today"). Write a core-cast story knowing the grown voice it leads to.
- A reader looking for facts and safety stops hearing rhythm, so story flow gets its own reader (docs/INDEPENDENT-CHECKS.md, the story flow brief).
- An overarching reader sees what specialists cannot: two fixes that pull against each other, or a pass that drifts from the vision. In this pass it caught a rule I had written in Mikey's name that his words only offered as a perhaps.
- A national flag a picture needs may wave outdoors or hang in folds indoors, so part of its pattern is hidden; an exact flag is a try beside a safe picture, and where the words count stripes or stars, the picture leaves the count to the words.
- A sweep that stops at the first screen of results is not a sweep: read every row a search returns.
- When sources disagree on a fact, the words say only what they agree on, and DECISIONS names the sources (the Gonzales flag, pass LZ).
- A prompt that asks for a letter while its negative prompt bans letters asks for what it forbids; a picture that needs a letter is planned around things instead (a hand, a crayon, a trail in the sand).

## Learned in pass LY (pictures at the child's level, and voices with names)

- A coloring page is a scene with several things to color, never one object alone, and it grows more intricate with the child. A rule that lives only in the decisions log is lost: this one was decided in September and every planned page still shared one style line for every age. Put a rule where a test can see it.
- Before adding things to a picture, read what it stands in for. A flower on the butterfly page would make "which one has petals?" ambiguous; stars around the rocket would answer "which one has points?".
- Anything with writing on it attracts garbled text in a generated picture (clocks, signs, buses, books, keyboards, phones, coins, the N and S on magnets, number lines): plain faces, blank signs and a check note.
- Flags with exact star and stripe counts stay out of generated pictures unless a check note names the count to see before saving.
- A young child near water, a road or a height has a grown-up nearby, in pictures as in stories.
- Name the voices. Frederick in a story and Frederick in a Wonder question are one person, and the label says how he sees.
- Try a layout fix on every case it touches, not only the one in the screenshot: equal columns fixed four color chips and would have broken ninety-three three-answer questions on a phone.
- The browser tests read textContent, which includes hidden text and the page's style text (its comments say Mikey, so a search for Mike landed in the CSS); a check that something is hidden asks isVisible, and a search for words starts from a heading on the screen.
- A large set needs a reader who has not seen it: the coloring audit found 203 pages to change in 238.

## Learned in pass LX (safe scenes, and a second read after the fixes)

- Read every scene as a careful parent would. The first drafts had a girl waiting beside a moving swing, four-year-olds at a creek's edge and a child at the window in a storm close by; a bench, a park and a far-off storm kept every plot.
- Physical order matters to a child who knows it: lightning flashes before its thunder.
- Continuity is checked action by action. The words put the pile on a flat rock before a picture shows it there; a star's line comes back to a dot only if a dot was made; Grandma holds the card on her birthday, not in a classroom she was never in; one handful from two bowls of single colors cannot come out mixed.
- In a long story the children are the heroes, so they use the ideas, and a grown-up still says each rule (The last number tells how many, said Georgette).
- A line drawing has no color, so a lesson line beside one asks about its shape.
- A page the app draws can wait for Mikey's better page out of sight: keep the drawing, mark it, and let the saved file switch it everywhere (a G page), where a missing page (a D page) shows a placeholder card.
- Read the ledger rows a batch writes, not only the stories. A character note had been landing in the negative prompt, and one background per story put a dinner table on a town street; each row's prompt, background and negative prompt are checked against its scene.
- Fixes can break a limit or a voice. One fix took a story past the early years' 200 words, and another dropped a she said, which turned Georgette's rule into the narrator's; check lengths after every round and give the fixed batch a second read.

## Learned in pass LW (stories with a turn, and a second reader)

- A matching story needs a pair that looks like a match and is not. A pond where every animal came in twos had nothing go wrong; a red train beside a red car, a whale beside a fish and a fox's pointy ears on the fence each make the child look again.
- A narrator never says a child's mistake as fact. Same color, same stripes, a match! belongs to Finn (said Finn), and There it is! to Ivy, so the story never teaches the wrong match.
- A general fact inside a past-tense story is said by a grown-up (A train runs on a track, said Grandpa), so the narration keeps one tense and the fact has a voice.
- A solid is not a flat shape. A round block is a cylinder or a sphere, not a circle, and a triangle block has six corners (its top has three). A colors story that needs circles and squares sorts flat foam shapes.
- Tell things apart the way the lesson does. A balloon is light and has a string; floating is not in the lesson, only a helium balloon floats, and light things do not float.
- When the words give a count (three strawberries in a row, four in a bunch), the picture's prompt names it, so a painting can be checked against the story before it is saved.
- Read each scene for a young child's safety, not only the plot: the porch light goes on at dusk, and a grown-up opens the door after a fox has passed.
- A reader who has not seen the writing finds what the writer cannot: the independent check found eight things to fix in nine stories. Give every story batch one.
- A field a generator makes is checked on the screen, not only in the rules test: 34 kinds of question made explanation pictures that were validated every run and never drawn.

## Learned in pass LV (read the citation against the lesson)

- A citation is a promise about what the lesson teaches. Both size lessons cited V.D.1, which compares heights or lengths, and taught only the room a thing takes up; they now teach taller and longer too. Read the cited text against the lesson, not only the code against the plan.
- A count lesson asks every number it counts to: One, Two, Three had no question that asked for three.
- A setup line that names things in a random order counts every order as a new question, so the bank looks bigger than the variety a child meets (369 was really 69). Name them in a fixed order and shuffle only the pictures.
- Compare only what is clearly different. A bear and a whale are never set against each other, because the smallest whales are about the size of a big bear; the size groups the lessons name keep every comparison safe.
- A kind shared with another course is not widened for one course: the helper and good-choice kinds are kindergarten's too, so pre-K's new facts got kinds of their own.

## Learned in pass LU (banks that grow)

- A question is the same question when its words, picture and answer match, whatever the wrong choices (questionKey), so shuffling distractors never deepens a bank. It grows with new words, pictures or answers, and the best of those apply the lesson's own facts: where a boat goes, which shape is like a can, which animal has long ears.
- A property question needs wrong choices that do not share the property. A cat also has pointy ears, a butterfly has legs, a square is a special rectangle from kindergarten on, and a cylinder rolls too, so each is kept out of the choices for that question, and the rules test checks it.
- An everyday pair is not always the same. A left shoe and a right shoe match as a pair but are mirror images, so a lesson that defines the same as alike in shape, color and size uses two crayons from one box instead.
- Check that a bank can ask the lesson's own example: the lesson compared five dots with two, and the old generator never could. Widening it to every pair up to five closed the gap.
- "It does not look like the car" is not a comparison to a real thing, but the picture-candidate tool counted it as one. Say "It is not the same as the car" and the tool's list stays a list of real comparisons.
- The scripts test reads a line against its picture: a line that names an animal must show it, and a picture of squares needs the word square. Plan a line and its picture together.
- A new rules check is only as good as its failure: break what it guards on purpose, in a copy, and watch it fail before trusting its pass.
- A change made for one screen can quietly break another that shares its pictures: when the coloring pages moved to Leonardo, the matching questions' rocket, butterfly and flower became blank cards, and only screenshots of a real practice round showed it. Look at the questions in the real page, not only the lesson.

## Learned in pass LT (stories that are stories)

- A story's pictures can never carry letters: every Leonardo prompt bans text, so a story about letters is drawn with the things the letters start (a ball, a bee, an apple, an acorn) and the letters stay in the words. The old A and B story hung on a banner its pictures could not show.
- The lesson's facts and no others reaches a story's nouns too. A cow that moos and a dog card were true but untaught; with the lesson's own animals and pictures, the story becomes one more meeting with what the questions ask.
- A demonstration is not a story. A child tapping three cards in order has no problem and no turn; give the idea a moment where common sense fails (a word with no card) and let the idea solve it (the thing is up in the sky).
- Read a scene for what it models, not only what it says: a child with closed eyes belongs on a hay bale, not at the edge of a pond, and a grown-up is the one who takes a ball out of the water.

## Learned in pass LS (look before you name)

- A picture name in a lesson line is only as good as the drawing behind it: the animal drawings have no dog and the bird is an icon, so two new lines drew blank. The real-page screenshot caught it before delivery; check the drawing set before writing a line or a bank around a picture.
- A title is centered against the screen, not against what is left of a row: balance an icon on one side with an empty column on the other.

## Learned in pass LJ (one feature, one place)

- A feature whose rules are spread across logic, screens, sentences and the tour gets its own section in the rules audit, and the sentences there are generated from the code, never retyped, so the audit cannot drift from the screens.
- A cap fixes a burst but can starve a backlog: one review a day solved ten-in-a-day, and the same rule falls behind any student who masters more than one lesson a day. Check every rate limit against the rate that feeds it.

## Learned in pass LI (one quick look back a day, and a plain tour card)

- A schedule that is right for one lesson can be wrong for a day: ten lessons mastered together made ten reviews due together. A per-day cap with a queue fixes it, and the right test asks what a busy student's calendar looks like, not one lesson's.
- A tour card should look like the page it explains. The three-picture collage over a blurred page read as busy to Mikey; the real classroom with made-up students, one of them glowing, says the same thing in the same visual language as the other ten cards.
- Screenshots taken with reduced motion freeze animations: the tour's orbiting gold dot shows as a still circle at a corner, which is not a bug.

## Learned in pass LD (the rules audit)

- A standard enforced per module can pass a whole grade while a course-level rule goes unmet. The ledger listed long stories only where they existed, so no grade 1 course was ever marked as lacking one. A ledger must list what is required, not what is present: every course is a long-story row now, done or not.
- Claude keeps nothing between chats and loses the early part of a long chat as it goes; a rule survives only where it is written, and reliably only where a check runs it. docs/RULES-AUDIT.md says, for every rule, which of those it is. The work ahead is to move doc-only rules into checks, one at a time, as each comes up.

## Learned in pass LC (the grade 1 math course split in two)

- A course that outgrows its title can be split along the standard's own strands, and the split is cheap when modules carry their own ids and prerequisites: move the module list, give the new course a game and a Wonder question (the rules test requires one per course), and update the two tests that name the course. The plan is per grade and subject, so no plan row moves.
- A silent replace in a docs patch is a bug that lives for passes: the plan's source line kept saying the grade 1 codes were still earmarked for two passes because two patches replaced a string that was not there and did not say so. Every replace asserts its count, including the ones that only touch a comment or a source line.
- Title case is applied where the title is shown, not where it is stored: course lists had been showing the stored sentence case while headings showed title case, which read as an inconsistency to Mikey. Wherever a stored title is printed, it goes through titleCase.

## Learned in pass LB (earmark E7 part three (b), grade 1 equations and word problems)

- A course title is checked at the end of an earmark, not the start: Numbers to 20 was right for six modules and wrong for nineteen, so it became Numbers, shapes and measuring once every grade 1 math expectation had a lesson. A retitle touches one string in logic.mjs and one in the click-through test; the review ledger and games plan regenerate.
- A lesson picture reused from an older grade carries its own words: the algebra balance says to do the same to both pans, which a first grader has not met. A grade 1 version of a picture gets its own drawing rather than a prop that hides a caption.
- A question mark written as a blank after a space (= ? + 2) reads to the spelling test as stray punctuation. Lesson prose says a missing number; the picture carries the question mark; a prompt builds the sentence at run time.
- A number sentence written in single digits is not a word to spell out letter by letter: the letters picture shows it on one line when it holds a digit or a sign.

## Learned in pass LA (earmark E7 part three (a), grade 1 number sense)

- A picture drawn on the lesson card must use the paper palette (#2E2E2E ink, white, B.green), never the theme's ink: the first number line came out near-white on the light card in the dark theme, and only the real-page screenshot showed it. Every new drawing is screenshotted in the built page before delivery for this reason.
- A `letters` show in a read-aloud lesson must be said as written (a numeral shown is a numeral said); when the line says number words, show an open number line or another picture instead.
- When two helpers share a name across banks, the later one shadows nothing but breaks the earlier one's calls if a blanket rename touches them; rename within the new block only, by its own banner, and run the whole rules test before moving on.
- Names of dots on a number line are staggered when two sit close, or they overprint (70 and 73 read as 7073).

## Learned in pass KZ (earmark E7 part two, grade 1 measurement and data)

- The untaught tool lists six missing answers per module and stops. A clock bank can ask twenty-four time phrases, and the report showed six, so a lesson that fixes the six it names is still short; read the module count in the heading, run the check again after the fix, and teach the whole set (two lines that count around the clock, once for o'clock and once for half past).
- A spoken explanation that says a digit twice ("zero zero") trips the doubled-word flag and sounds like a stutter; say what the digits mean ("two zeros", "three zero, thirty minutes").
- Choices read as capitalized wholes, so a helper that writes time phrases returns them capitalized, and a prompt or explanation that embeds one lowercases it. The rules test's own copy of the helper follows the same rule.
- A lesson line added above a painting's line moves the painting's step; the scripts test catches the drift (the painting then shares no word with its line), so re-check every `pictures:` step after inserting lines.
- A drawing that carries an exact count, time or length the question depends on is never replaced by a painting, however much better the painting would look, because a painted count can disagree with the words; the real thing beside it is the painting, on a line that states no count (P83 to P87).
- When a turn fails mid-pass and the sandbox keeps the work, read every lesson and sample every bank before building on them. The reading found a plural slip, a lowercase sentence start, an awkward question and a drifted painting that no test had caught.

## Learned in pass KY (earmark E7 part one, grade 1 geometry)

- An inclusive definition has to hold in the questions, not only the lesson. Once a lesson says a square is a special rectangle and a special rhombus, no question may offer rectangle or rhombus as a wrong name for a square, or show a square as a wrong picture when a rectangle or a rhombus is asked for, and the same for a cube among rectangular prisms. Tables of what is also true (ALSO_TRUE_OF, IS_ALSO, SOLID_ALSO) carry the rule, and the rules test checks it on every seed.
- A question that shows the thing it asks about can give the answer away. "A camping tent is shaped like which solid?" beside a drawing of the triangular prism is no question at all, so a real-thing recall question shows no picture.
- Where books disagree, do not ask. A cone's point is a vertex in some first grade books and not in others, so the lesson says the cone comes to a point and no question counts its vertices.
- A drawing for a lesson line is drawn for paper. The cut shapes first used the theme's own surface and ink colors and showed as black pieces with white seams in the dark theme, where every diagram sits on the almond board; the paper palette (white pieces, dark seams, the light theme's green) reads in both themes. Look at every new drawing in the real built page, in the theme the test page uses.
- The same pieces can make different shapes, so a "which pieces make this" question must exclude every piece set that can make the asked shape, not only the one drawn, and a yes-or-no about joining is only safe when the no is plainly impossible (straight-sided pieces never make a circle; two, three or four squares never make a triangle).

## Learned in pass KX (grade 1 Beat, high, low, loud, soft)

- A plan can cite a real section with the wrong letters: both grade 1 music codes pointed at expectations about voices and instrument families while their text described the beat and pitch. Read the lettered expectation the code names, not the text the plan wrote beside it.
- The fine arts sections run in threes (art, music, theatre per grade): §117.103 is kindergarten music and §117.106 is grade 1 music. Check the section number against the subchapter list before reading.
- A standard that names the words to use (allegro/largo, forte/piano) is taught by using those words, so a grade 1 lesson can say forte and piano as long as it says loud and soft with them.
- An older-grade lesson left inside a read-aloud course (prose with example.another and no script) is not at the full standard even when its facts are right; write the script and let the prose follow it.
- Fixed-question banks for the early years are written as whole, capitalized answers, never lowercase fragments, because the child reads the choice as a sentence of its own.

## Learned in pass KW (grade 1 Our community)

- A bank can already ask what another subject's earmark lists (coins counted in a social studies lesson while the math earmark waits to build them). Teach it where the bank asks it, cite it from the other plan, and narrow the earmark, rather than build it twice.
- A lesson can cite a code and teach only its examples (signs, under the purpose of rules and laws). Teach the purpose first, then the examples, and say so in the title.
- A popular story about a symbol (the bell rang for freedom) is not a fact. Say what can be checked: the word cast on the bell, the crack, the gift from France.
- A question setup like Three dimes becomes a sentence a child hears (Here are three dimes), and the rules test that re-derives the arithmetic follows the new words.
- A compass rose, a road sign and a map are question pictures now, validated like the rest; a sign carries its words and its color.

## Learned in pass KV (grade 1 Sky, water and living things)

- A plan's header can name the current edition while its codes come from the old one, and a code can exist in no edition at all. Read the section the header names, in full, and check that every code and its words are there; the grade 1 science plan had none of its three codes in the 2021 text.
- A grade can lose a topic when a standard is rewritten. The 2021 Texas grade 1 science standard has no Sun and Moon expectation (grade 2 has it), so a lesson that teaches them cites the recurring theme it serves (patterns, 1.5A) and the national expectation that fits (NGSS 1-ESS1-1), and says so in its source line.
- A bank at the bare minimum (six different questions for a round of five) is not at the full standard even if the pools report is clean; grow it from the script, kind by kind, until a child meets different questions each round.
- A young-learner question that shows an icon names it in its own words (a drop of water, over a fire, in the freezer of the fridge), and a question with no natural name for its picture shows none.
- A toy pictured as a teddy is called a toy in the question, not a toy dog, so the words and the picture agree.

## Learned in pass KU (grade 1 Reading words and sentences)

- A reading course shows the word and speaks the instruction, so a lesson without a script reads its paragraphs out, letter names and formulas included (b + o + x = box). Every sound in a script is said by its anchor word or a sound the voice can hold (mmm, sss), and a bare pair (sh, ch, th) is asked by its anchor word (the same two-letter sound as shell), never as letters a voice would name.
- A decoding bank must hold only words the course has taught how to decode. Read the word asked boat, car, tree, cone, ball and fish under a lesson about sounding out closed syllables; a word that needs a vowel team, an r-controlled syllable, a silent e or a digraph waits for its lesson.
- A plan row's words are the standard's words. "Ask and answer questions about a text" was no code of 110.3; the lesson teaches 1.6I, 1.7C, 1.8B, 1.8C and 1.8D, and is cited to those.
- A tracing lesson's any-letter question asks only the letters that lesson traces; the other families have their own lessons. Every stroke the pad draws is said (the u's short line down), and a story about tracing is about the letters its lesson traces.
- No story child leads two stories in one course (pass JX's rule holds in reading too): Kai, Ana and Sam each led two here.
- A phonics rule is taught with its exceptions named at the child's level (most words ending in e; have and come do not), so nothing has to be unlearned.

## Learned in pass KT (grade 1 Numbers to 20, the first grade 1 course)

- A read-aloud course from an earlier pass can have no script at all; the first grade lessons read their paragraphs out. Write the script first and the paragraphs to match, as pre-K and kindergarten were done.
- A plan can paraphrase a code into something weaker than the standard asks (1.2B without "in more than one way", 1.3B without its unknowns). Quote the code in full, then check the lesson against every clause.
- A symbol a voice would read aloud (>, <, =) is taught on a line that starts with Look, so the scripts test treats the shown sign as the thing to act on and the voice says its name instead; the choices for a sign question are the signs themselves, drawn large, and a tapped sign stays silent.
- A story's real object must truly come in the count the lesson uses. An egg carton holds a dozen in most kitchens, so a box of ten juice pouches became the ten.
- A story that describes a stroke order is checked against TRACE_LETTERS, as the lessons are: The Five drew the five down first, and the app draws it across the top first.
- A question that shows a ten and some more shows both (a pair of a ten frame and dots), and the rules test validates the pair, so what a child sees never disagrees with what the voice says.

## Learned in pass KS (earmark E6, the last twenty letters)

- A letter's strokes are drawn the way handwriting is taught, not the way the font draws it: a ball-and-stick a with the font's two-story a switched off underneath, bumps that start from the top dot, tails that stay on the pad.
- On the tracing pad, 90 degrees is the bottom and -90 the top; an arc around the bottom from left to right runs from 180 to 0, and the first U went over the top. Every new letter gets an ideal-trace check and a screenshot in the built page.
- A story's audio is rebuilt from its words by a script after any trim, never edited as a second copy by hand; the tagged-words test catches the drift, but rebuilding avoids it.

## Learned in pass KR (earmark E5 part two, kindergarten technology)

- Check a new icon in the real built page, not only the icon sheet: the sheet renderer in /tmp cannot draw parts built with a map (the keyboard's keys, the comb's teeth), while the app draws them. build.sh, then tests/e2e/make-page.mjs, then a Playwright screenshot of the lesson step.
- A hands-on standard (keys, saving, posture) is still teachable by voice and picture: name the key, say what it does, show it, and let the practice be the lesson itself, which is an app.
- A design process for a five-year-old is a story with a failed test in the middle; the fix is the lesson, and a failed test is a clue in the story because information has four syllables.

## Learned in pass KQ (earmark E5 part one, kindergarten technology)

- An earmark written during a review pass can undercount: KC listed one unmapped code of 126.1(c) and there were ten. When an earmark comes due, read the whole section against the plan again before building, and widen the earmark in writing.
- A teacher's name with a period (Ms. Lin) splits a sentence for the flow audit and the read-aloud count; Miss Lin reads the same and keeps the sentence whole.
- Everything and information have four syllables; a kindergarten story says every picture and facts.
- A lesson about searching teaches the check, not just the search: a device brings back what it finds, right or wrong, so the story's first answer is wrong (thirty feet) and the class checks two more pages.

## Learned in pass KP (earmark E4 part two, kindergarten health)

- Body safety for a five-year-old is taught the way child-safety educators teach it, plainly and without fear: your body is yours, the swimsuit rule, a safe grown-up never asks you to keep a secret from your parents, it is never your fault, and keep telling until someone helps. It is abuse prevention, not human sexuality instruction, so it is not consent-gated.
- A story about danger shows the stop, never the act: Noah holds the pill to his mouth and stops; nobody drinks from the can; the hat stays on.
- A standard half taught in another course is narrowed, not duplicated: the online situations that call for a trusted adult went into Safe and kind online, with the health code in its sources and a plan row pointing there.
- An icon key is a word the line says (stop, bottle, cigarette, house); a made-up compound (handstop, pillbottle, nosmoke) fails the picture rule and sounds wrong read aloud.

## Learned in pass KO (earmark E4 part one, kindergarten health)

- A health claim for a five-year-old is checked against the agency that owns it (the CDC for lice, ticks and vaccines, USDA MyPlate for portions, the FDA's allergen list) and said at the child's level without being softened into something false: lice are no shame, and a hurt brain may not heal the way a scraped knee does.
- A law's threshold (a booster until eight unless four feet nine) is said as big enough in a kindergarten lesson, with the code cited in the comment, so the lesson stays true in every family's car without a number a child cannot use.
- An icon's key must be a word the spoken line says naturally; belt, not seatbelt, since the lesson says seat belt.
- Remembered and emergency have four syllables; the read-aloud rule shapes even a 911 story's closing line.
- A national framework's edition is checked before a new module cites it (the NHES third edition, 2024); when it has not been read in full, map under the row already there and log the move as an accuracy item, never quote a number from memory.

## Learned in pass KN (earmark E3 part two, places, families and technology)

- Teach religion and family shape as things each family decides, name several and the choice of none, and keep every painting free of a default: P57's prompt asks for no religious symbols so that no family's way is painted as the way.
- A place name with four syllables (Colorado) cannot appear in a kindergarten story under the read-aloud rule, so the lesson names the river and the story says a river; the same rule turns technology into tools in a closing line.
- When a geographic name is contested on current maps (the Gulf), teach the idea (the sea along our coast) and leave the dispute to a later grade.
- A patch that writes one file before asserting an anchor in the next can half-apply; guard each file's part on its own, so a rerun finishes the rest without repeating the first.

## Learned in pass KM (earmark E3 part one, kindergarten social studies)

- Quoted text is not ours to tidy. The Texas pledge keeps its semicolon and the United States pledge its capitals, because a child who learns them will say and later read the real words.
- Check a quoted law's latest enacted text, not only the version everyone recites. Bills to add words to the Texas pledge were filed in 2021 and 2023; the enacted text found still ends at indivisible, and the entry says so rather than guessing.
- A three-syllable rule shapes a story's plot. Indivisible and invisible are both four syllables or more, so the pledge story's mishearing had to be a three-syllable pair (library for liberty).
- A prompt that ends in an abbreviation (Stephen F. Austin) reads as two sentences to the wording check; say the name without the initial in a prompt, and keep the full name in the lesson.
- A scene icon can carry a word the line says (table, hill), so the picture rule holds without a label; a name like overunder that no sentence can say fails it.
- When a standard names four required figures, four paintings is right even though lessons usually carry three, and a figure with no true likeness (Columbus) gets a scene, not a face.

## Learned in pass KL (earmark E2, kindergarten coins and picture graphs)

- Check an earmark's whole section, not only the earmarked codes. The file said the math graphs were missing; reading 19 TAC 111.2 code by code found K.4 (coins by name) in no plan and no lesson, and K.5 cited with a letter it does not have.
- A picture whose count matters is kept out of the Leonardo prompt (P44 shows rows of toys with no counts), because a painted count that disagrees with the lesson would teach the wrong thing.
- When two drawn things differ only by size (a dime and a quarter), draw them to one scale and show them side by side, and give each a second difference a child can feel (a reeded edge against a smooth one).
- A screenshot taken before a pair's second half has drifted in shows one picture; wait for the animation before judging a rendered lesson.
- A line that compares two real things (ridges like a dime) reads as a picture candidate; say the same as instead when both things are already pictured.

## Learned in pass KK (earmark E1, five new kindergarten science modules)

- A national framework's assessment boundary can exclude the very thing a code seems to cover. NGSS K-PS2-1 (pushes and pulls) says in its boundary that it excludes non-contact pushes or pulls such as those produced by magnets, so a magnet lesson cites 3-PS2-3 with a note, never K-PS2-1. Read the boundary and the clarification statement, not only the performance expectation.
- Build a new module's wrong answers the way the review checks old ones. Sand puts out a fire, so it cannot be a wrong answer to what puts out a fire; most kitchen spoons and soda cans are not pulled by a magnet, so "metal" is never the rule, iron is.
- Draw every new icon, render the set to one sheet, and look at it before delivering. A penny's profile read like a letter R, and a shadow drawn as a patch under the feet did not sit on the side away from the sun; both were only visible in the picture.
- A one-off story child's name is checked against every story in the course before it is used (pass JX's rule holds for new stories too), and a new early-years story is counted before it is trusted: four of five ran a few words over the limit.

## Learned in pass KJ (kindergarten Looking and listening)

- Read every "including" in a standard against the lesson. The art standard names form and balance, and the lesson had five of its seven words.
- When the world's grown-up count differs from the child's (four instrument families, three in the lesson), name the grown-up pieces inside the child's groups, so nothing has to be unlearned.
- A rule settled in one course (listening is your brain on the words, pass KD) is applied in every course that says how to listen, the audience rule here included.
