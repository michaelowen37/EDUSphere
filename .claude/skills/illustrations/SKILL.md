---
name: illustrations
description: How pictures come into EduSphere: the prompt template (Nano Banana 3 in the Gemini app since pass OG), serials, file paths, sizes, and placeholders. Use whenever a picture is requested, received, or wired into a screen.
---
# Illustrations

## The prompt template (Mikey's rule)

`[Core Subject Concept], [Playful Modifier]. Style: Clean 3D vector illustration, vibrant and engaging color palette, minimalist background, balanced lighting. Professional educational graphic style, clear focal point, uncluttered layout, [Visual Anchor].`

A story row (S or CS) puts the scene's mood after the subject's whole modifier (pass NY, Mikey's answer to Q128): `[Core Subject Concept], [Playful Modifier], [Scene Mood]. Style: ...`, the mood two to four feeling words; a hard moment's is "gentle and warm", in a Math course after Math's words without "cheerful and" (Q132), and the ten subjects the table gives no words of their own take Reading's words where the scene shows a person and Science's for things (Q133).

Fill it by subject, each modifier word for word from docs/LEONARDO-BRIEF.md's table: science (wonder-filled and vibrant, stylized, curious; dynamic close-up, glowing elements, soft shadows), history (friendly and whimsical yet respectful, stylized historical accuracy; heroic composition, soft cinematic lighting), math (cheerful and neat, colorful, geometric; high-contrast, distinct geometric shapes, no text labels), reading and writing (imaginative and expressive, storybook style; character-focused, dreamy lighting, central framing).

Lesson paintings (P rows, pass MF, Mikey's answer to Q8): a lesson painting shows a real thing a lesson line names, so it keeps the house style and never takes a story subject's anchor; its framing follows what it shows: a dynamic close-up for one thing, a straight-on view (never "flat", which can read as flat design) where a shape, a size or a length must read true, a wide view where a whole landmark or place must show, each ending on soft shadows, and a thing that lies flat is seen from directly above. A painting that replaces a drawing on a line that states a count names that count. The ledger test holds the framings.

Three golden rules: forbid text in every row's bans (text, words, letters, labels, numbers); one model for the whole set (Nano Banana 3 in the Gemini app since pass OG, the house look held by the custom style @wisehuman; Nano Banana 2.1 in Leonardo from pass MK, style preset None, Prompt Enhance off; Nano Banana 2 before); minimalist or solid backgrounds. Anything with writing on it (a periodic table, a graph, a clock face) is drawn by the app, not requested. Two exceptions since pass ML: a story scene, a long story's scene or a lesson painting for grade 3 or older may carry one or two short scene words (Mikey's answer to Q42, "relax it for scene words only, from grade 3 up.": a sign, a shop's name, a book's cover, a jersey), written in the prompt in double quotes, spelled out letter by letter in the scene's check note, its bans saying text other than the scene words, and never a word a lesson teaches or a question asks for; and the coloring pages are painted last, level by level, each level in its own coloring style (COLORING_STYLES), once the five-page trial at the top of the spreadsheet passes (Q44, "run the trial, then move them if they pass", and since pass OG Q145, "Gemini too, trial first", where they were to move to Lucid Origin in Leonardo; COLORING_TRIAL).

The Nano Banana models have no negative prompt, so the bans reach Nano Banana 3 (2.1 until pass OG) through `docs/LEONARDO-PROMPTS.csv` (pass MC): `tools/prompts-csv.mjs` folds them into closing sentences that say what the picture is, names the character sheets to attach only where the scene shows a person, and, since pass MK, lists every row in Mikey's painting order with its model, its settings and the character references to attach by name (Mike - 1), as docs/LEONARDO-BRIEF.md's Generation day explains; and marks the pictures EARMARKS A6 lists Re-plan first (A6); since pass OG it opens each prompt by naming the person each attached reference shows and ends it by asking for its shape, and the settings column says where each row is painted (referenceSentence, ratioSentence and settingsFor). Write every prompt the same way, as what the picture is, never what it is not ("only green leaves on the water", not "no lily flowers"); the ledger test holds the old rows that still say what a picture is not to a ceiling that only falls. Rebuild the spreadsheet after any ledger change.

## Serials and files

Serials: S story scene, C character sheet, I item picture (since pass ML, Mikey's answer to Q43: the app's object, animal and face drawings, painted as their own set after the review, EARMARKS L15; none yet), G game or coloring page, L letter page (Let's Color's letters), U screen picture for the app's own screens (since pass MH: U2 to U5, the Wonder voices' portraits, flat and outlined since pass MI, each the same person as its 3D sheet, Frederick, Chloe, Georgette and Mike, painted 1:1 and shown as a circle 96 pixels wide on a pre-reader's card and 64 on a reader's, so a simple head and shoulders with the background showing above the head; until one is saved the app draws a flat stand-in, and no placeholder shows. U1, pass MG's Surprise me painting, was retired in pass MH, since Mikey kept the drawn question marks, SurpriseThumb, and the serial is never reused). Numbers never change. The ledger is `docs/ART-REQUESTS.md`.

Story scenes are raster: Mikey uploads PNG or JPG, Claude resizes to about 1200 px wide and converts to WebP (`python3` with Pillow, which the sandbox has), and saves it as `art/stories/<serial>.webp`. They are loaded only when a story opens, so index.html does not grow. Never inline them as base64.

Icons and coloring pages are vector: ask the painting model for flat, solid-color, no-gradient art (Nano Banana 3 in the Gemini app since pass OG; Leonardo before it), vectorize, and keep them small; a vectorized 3D render is huge and blurry and is refused.

## Reuse

A story picture belongs to one story. A drawn diagram kind may serve several lessons only with its own parameters each time (a different bar, a different angle); an identical picture on two lessons fails the rules test. Across modules, courses, stories and grades the aim is that nothing feels recycled.

## Placeholders

A story whose picture is missing shows a dashed frame with its serial. Coloring pages never show a placeholder; a page without art simply is not listed.
