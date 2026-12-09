OG: picture ledger on Nano Banana 3 in the Gemini app; first thread pass

- Pass OG (committed through OF): a pictures pass with no lesson (Mikey's answers to Q142 and Q145), and the first pass run in one of the Project's threads.
- The picture ledger moved from Nano Banana 2.1 in Leonardo to Nano Banana 3 in the Gemini app (tools/prompts-csv.mjs: MODEL, PAINT_PLACE, HOUSE_STYLE @wisehuman):
  - Every prompt that uploads a reference opens by naming the person each one shows, in the order uploaded, and every prompt ends by asking for its shape (4:3 paintings, 3:2 character sheets, 1:1 Wonder portraits and coloring pages, each map its box's nearest ratio).
  - The settings column in the app's words: the shape, 2K, 2 or 4 images, what to upload, and the custom style.
  - The coloring and letter pages too (Q145, "Gemini too, trial first"): the five trial pages painted once each, each saved as its level's coloring style; Leonardo out of the plan.
  - Both spreadsheets written again: 5,553 rows, all Nano Banana 3; the early file 2,157 rows and 5,074 images. No prompt's words changed but the two new sentences.
- docs/LEONARDO-BRIEF.md: The model and its settings, new (the shape, 2K, images at once, references, custom styles, privacy, the visible mark and the app's Media Watermark switch, ownership, other places to paint), the coloring trial rewritten, A22's first sentence to delete where a sheet is left off.
- tests/ledger.test.mjs: every row's place, shape, image count, naming sentence and style, with the numbers and names written in the test and eight planted mistakes in it.
- Questions: Q142, Q145 and Q146 answered (the first band ends at grade 1, as planned); Q143 answered (a pass now comes as a pull request, no zip); Q144 asked and withdrawn (the Gemini app's switch for the visible sparkle). None open.
- Threads: tools/session-check.mjs works out the module link from where the repository is; NEW-CHAT says how a thread starts, pushes at milestones, and the two scheduled tasks (Sundays at 4:15 PM Central and every six hours) that keep the work moving.
- Reads: one Fable read (13 must fixes, among them the watermark switch, a privacy quote put back, the test pinning numbers) and the short final read (10 must fixes, among them Q146 and the pinned names), each fixed.
- check.sh: 46 of 51 steps passed in one run of 254 minutes; the other 5 could not start (no sharp in the container, and four tests loading Playwright or sharp from the old chats' folder), and passed alone once fixed.
- Tests: four browser tests find their packages by npm root -g; the docs sync test fails on a package loaded from a machine's own folder; tools/session-check.mjs names missing global packages.
- Records: DECISIONS' pass OG entry; RULES-AUDIT's rows on the prompts and the coloring trial, eight rows changed at Mikey's word with their pass OF words in RULES-AUDIT-HISTORY, section 9's row on what pass OG learned, Q141 to Q146; EARMARKS L14, L23 and A22; AI-RESEARCH's pass OG entry; ART-REQUESTS, LICENSING-AND-HOSTING, PROJECT-CONTEXT, HANDOFF, INDEPENDENT-CHECKS and the two skills.

Passes: OG

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01NP3XVNS69ZS3M4rBnDzHeN
