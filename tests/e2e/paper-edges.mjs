// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// Every drawing on the dark theme's lesson paper reads at its edge (pass NE, EARMARKS A92, found by the screen reader who edged A89's
// drawings). In the dark theme a lesson's line and a question's own picture sit on a light green paper (C.paperBoard, #D9E6DC), drawn
// with the light palette; in the light theme that paper is white, a light answer tile's own color, and tests/e2e/tile-edges.mjs reads the
// same kinds on a light tile, but a drawing can differ by whether it sits on a tile (a bar's cells take an edge on a light tile that the
// light paper does not give them), so no check reads the light paper's own drawings, a blind spot named below (round two's code read
// found no fault there by hand: the light palette's gold reads 3.24 to 1 on white). Until this check nothing read the dark theme's. In plain terms: every read-aloud lesson is walked line by line
// (step.show, and each picture in a pair or a row), and every bank of every course is dealt at seeds 1 to 80 (each question's own
// picture, and its explanation's, which shows once the right answer is checked); every drawing found there (a drawn icon, an animal, a
// feeling face or a group of them, a colored shape, square or item, a coloring page's thing, a solid, a die, a domino, fair shares, dots,
// tens, an array, a ten-frame, a bar or a tower, a clock, a digital clock, a row of shapes, and a letter, a line or dots drawing
// themselves on their card) is shown on its paper in the real page, in the dark theme, a lesson's line through the lesson's own Next
// (window.__eduTest.openModule) and a question through window.__eduTest.showQuestion, and shot alone, every background up its ancestors
// made clear and a step's number and a stand-in's note hidden. A picture of several drawings (a group of faces, the bars, a row of
// shapes) has each different drawing shot alone. Its edge is read against the paper's own color, read from the page as tile-edges reads
// its tiles: an edge pixel (opaque, within two device pixels of a clear one, at twice the size) reads when it, or an opaque pixel within
// eight device pixels of it (four on the screen), is 3 to 1 or better against the paper, since an outline that melts into the paper is
// seen by the fill just inside it; a drawing reads when 95 percent of its edge reads. When this check was written 320 of its 1399
// drawings fell short: every tens (10) and array (59) and every bar and tower (225), all at 0, in the dark theme's own green and gold;
// every group of dots (10, 0.68 to 0.76), their lit side pale; the cone (0.93); and fifteen icons, the bubble, the wind and the ice (0
// each), the plate and plate~food (0.04), the shadow (0.20), the hill (0.34), the soil (0.53), the table (0.64), the space bar (0.70), the
// lamp (0.79), the flat rock (0.81), the boulder (0.88), the plant (0.90) and the speckled rock (0.90). Pass NE edged each in src/ui.jsx
// with the house's patterns, on the dark theme's paper only (dkPaper, or the paper flag PictureInner passes), so none waits. Its plant:
// the digital clock, which reads, its colors turned the paper's own, caught; its near miss: the clock's dark outline turned the paper's
// own color, its dark body just inside reading, passed, as the eye reads it; R's other side: that outline at seven units wide, wider
// than R reaches past, caught; the bar's two sides: two squares drawn in the page, one with a strip of its edge melted into the paper so
// about 92 percent reads, caught, and one at about 96 percent, passed; and the paper read from the page: every paper turned the dark
// theme's card color in the page, read as that color, and the clock caught on it. Left out by name, so a kind the code adds fails here
// until it is placed: writing (letters and print, words set in the paper's own green, 5.82 to 1 there; the dark theme check, step 12,
// reads one lesson's lit letters on that paper, and no check reads every lesson's) and a pair and a row (each picture in them is read on
// its own). Until pass NF the diagrams, charts, maps and number lines were left out by name too (EARMARKS A98).
// Since pass NF (EARMARKS A98) it reads three things more. First the diagrams, charts, maps and number lines (DIAGRAM_KINDS, 31 kinds),
// as a group of their own: a diagram reads as a drawing does, 3 to 1 on 95 percent of its edge against the paper, except that its guides
// are hidden for the shot, since a guide (the faint lines a bar graph and a point's grid draw to lead the eye, marked data-guide in
// src/ui.jsx) is drawn faint on purpose and is no edge a child must find; every guide is held to a guide's look (a bare line no wider than
// one unit) and to a kind GUIDED names, so a part a child must find cannot hide as one. Before pass NF's fixes 660 of the 2,773 diagrams
// fell short, in 13 of the 31 kinds: every map (0.000 to 0.002, its pale ground), every group of sets (0.000), the percent grid (0.038
// to 0.043), the periodic table (0.057 to 0.060), the point's grid (0.310 to 0.327, its faint lines and the gold lines to its axes),
// every bar graph (0.510 to 0.930, its faint lines), the cell (0.584 to 0.632), the day and night (0.585) and the light ray (0.571 to
// 0.689), the light palette's gold sun and rays, the balance (0.836 to 0.869, its stand), the two-way arrows (0.855 to 0.861), 85 of the
// 197 angles (0.811 to 0.948, the gold arc) and the beaker (0.906 to 0.949, the liquid's top); pass NF edged each in src/ui.jsx with the
// house's patterns on the dark theme's paper (paperGold, PAPER_GRAY, and a frame, a rule or a deeper shade of a part's own color) and
// marked the two grids' faint lines as guides, so none waits. Its plant: the ray of light's deeper gold turned back to the
// light palette's gold in the page, as it drew before pass NF, caught; the guides' plants: the first bar graph read with its guides
// shown falls short (so the guides are what the rule leaves out), a bar marked a guide is caught by the guide's look, and a guide line
// 1.2 units wide is caught too. Second, More Info's paper boxes: every drawing a choice draws in a box (228 drawings in 176 sheets), shot
// alone in the real sheet, read against the box's own color read from the page; until pass NF the boxes drew through choiceFace with no
// paper flag, so their dots and the looks of dots had no rim (10 of them at 0.773, one at 0.932), and the baby (0.802, 0.831) and a small
// yellow square (0.932) were too fine at a box's size; its plant: a box's dots with their rim taken away, caught. Third, the paper's
// palette: a clock, a ten-frame and a fraction bar on the paper wear no color the dark theme's palette alone names (THEMES, read from
// src/ui.jsx), as every drawing on the paper is drawn in the light palette, B; until pass NF all three took the live palette there, a
// night-green face or cells on the light paper, which read at their edge and so no edge check could see; its plant: the first clock's
// face filled with the dark theme's surface, caught.
// Blind spots, named: an edge pixel is opaque beside a clear one, so a translucent part (a soft shadow, a bubble drawn at nine tenths)
// is read as its own color, not as it shows over the paper, and a part that meets it is read where the opaque part ends; and a drawing
// is read where it first shows, at that size, as tile-edges reads it on its tile; and the light theme's paper, whose drawings no check
// reads (above); and since pass NF a guide, whose own contrast no check reads; and the pictures a reader's lesson shows (its example, its
// other ways and its stories), which hold most of the diagram kinds DIAGRAMS draws and which no walk here reaches (EARMARKS A106); and the
// colors an icon takes from the live palette on the paper (IconPic's gold and green), which the palette's reading leaves to the icons'
// own edges (EARMARKS A107).
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import { readFileSync } from 'node:fs';
const G = execSync('npm root -g').toString().trim(); const { chromium } = createRequire(import.meta.url)(`${G}/playwright`);
import { onceMore } from './steady.mjs';
const L = await import('../../src/logic.mjs');
let passed = 0, failed = 0; const ok = (name, cond, info) => { if (cond) { passed++; console.log('PASS - ' + name); } else { failed++; console.log('FAIL - ' + name + (info !== undefined ? '  ' + JSON.stringify(info).slice(0, 900) : '')); } };
// Every kind the paper draws as a drawing: the kinds an answer tile draws too (tile-edges' KINDS, its print aside), and the paper's own
// drawings of the same sort: a group of faces, a row of shapes, a ten-frame, a domino and a letter, a line or dots drawing themselves.
const KINDS = ['few', 'sized',   // since pass RA: a group of one to five real things, and a thing at one of three sizes, in pre-K's grown banks
  'finder', 'lined', 'jot',   // since pass QU (engineer C): kindergarten's first writing lessons, an animal doing something or somewhere, a child, or a thing two words tell about
  'coder',   // since pass QS (engineer T1): Tell and show's, First, next, then, last's and Do it again's parts, steps, patterns, loops and paths
  'icon', 'pic', 'face', 'faces', 'item', 'swatch', 'art', 'shape', 'solid', 'dice', 'domino', 'shares', 'dots', 'tens', 'array', 'tenframe', 'bars', 'clock', 'digital', 'pattern', 'trace',
  'parts', 'spots', 'things', 'fingers', 'ways',   // since pass OE: Put together's parts, Quick look's placed spots, Show how many's blocks, hands and three ways
  'sticks',   // since pass OF (engineer E1): Make a shape's and Build a shape's sticks, loops of yarn and ring of play dough
  'where',   // since pass OH (engineer E1): In, on and under's, Above, below, next to and between's and First, last, in front and behind's places
  'copy',   // since pass OI (engineer E1): Copy the pattern's and Copy it again's pattern and its copy, a row of pieces over a row of pieces
  'fill', 'hold',   // since pass OJ (engineer E1): Full and empty's containers full, empty and not full yet, and Which holds more?'s containers and pours
  'weigh',   // since pass OK (engineer E1): Heavy and light's and Which is heavier?'s things alone, two things side by side, a balance and three balances
  'day',   // since pass OM (engineer E1): Now, next and later's and Morning and afternoon's things in a day, a row of them and the sky
  'graph',   // since pass OM (engineer E2): Our class graph's and Reading a picture graph's picture graphs, two to three rows of animals in squares
  'sum',   // since pass OM (engineer E3): Adding to's and Taking away's story pictures, ducks in a pond or birds on a branch, and the ones that come or go
  'real',   // since pass OM (engineer E4): Balls, blocks, cans and cones' real things shaped like the solids, one or a row of them
  'shade',   // since pass OM (engineer E5): Shadow play's and Where shadows fall's toys, shadows, walls, rooms with a lamp, the grass and the sky
  'stall',   // since pass QT (engineer BU): Earning money's to Borrow, lend and make's stand, prices, jars, days and workers
  'nature',   // since pass QR (engineer S2): Living or not living's, What a plant needs' and Hot and cold's lines and questions
  'guard',   // since pass QS (engineer H3): Health's helpers, portions, emergencies, belts, bubbles, places, tools and medicines, People who help us stay healthy's to Medicine's
  'sky', 'weather', 'seen', 'life', 'needs', 'earth', 'care', 'civic', 'music', 'active', 'doit', 'craft', 'shop', 'made', 'stage',   // made since pass PP (engineer PA2): My picture tells' and Make it, then tell about it's lines, scribbles, creatures and artworks; music since pass PP (engineer PB1): Sing and shake's and Copy the beat's things to play, scenes and rows; stage since pass PP (engineer PB3): Let's pretend's, Act out our own story's and Look it up together's things, workers, parts of a story, acted parts and pages, each on its light card; active since pass PP (engineer PC1): a child on the move or balancing, a part of a body, a thing that tips, a footprint or the chalk path; doit since pass PP (engineer PC2): Do what I do's and One move, then the next's moves, results and rows; shop since pass OO (engineer EC2): At the store's, What people need's and Things we buy, help we pay for's stores, goods, needs, steps and people; civic since pass OO (engineer EC4): Two flags and a promise's and Our class votes' flags, scenes, things and votes; earth since pass OO (engineer EB1): Rocks, soil, sand and water's and What the Earth gives us's tubs, pails and uses; care since pass OO (engineer EB2): Care for the outdoors' and Use it again's places, things and bins; craft since pass OO (engineer EB3): What can we build with?'s and Tools to build with's materials, tools and things built; needs since pass OO (engineer EA5): Care for a living thing's and What living things need's pets, plants, needs, shelters and toys; life since pass OO (engineer EA4): Babies grow up's and How living things change's animals, plants and people; seen since pass OO (engineer EA2): Ask about what you see's twelve scenes;  weather since pass ON (engineer E2): What is the weather?'s and Day, night and the seasons' days, seasons and things; sky since pass OM (engineer E6): Look up at the sky's and Sun, moon, clouds and stars' sun, moon, clouds, stars and day and night skies
  'dance',   // since pass PP (engineer PB2): Move to the music's and How the music moves' instruments, notes, people moving and things
  'well',   // since pass QS (engineer H2): Sleep's, Moving every day's and My plate's nights, steps, moves, foods and plates
  'fuel',   // since pass PP (engineer PC3): Food that helps me grow's and Good food and moving every day's foods, bodies, hearts and lunches
  'tool',   // since pass OO (engineer EA1): Tools help us look's and The right science tool's tools, cups, ribbons and thermometers
  'tryit',   // since pass OO (engineer EA3): Try it and see's tries and Guess, then try's tub, its things and the steps in a row
  'place',   // since pass OO (engineer EC3): places at school, land and water with their models, landmarks, and a classroom's photos and maps
  'making',   // since pass PP (engineer PA1): art materials, what each one made, and pictures made of many things (Paint, clay and crayons and Art from many things)
  'handy',   // since pass PP (engineer PC4): hands and what they do, the steps that keep us clean and the moments of a day (Clean and healthy, Strong little hands and Healthy every day)
  'safely',   // since pass PP (engineer PC5): the playground's slide and swing, the places of a school and what a child does in each (Playground rules and Safe all over school)
  'compare',   // pass QV (engineer E6): two numbers and the sign between them, or numbers lined up by place
  'cents',   // pass QV (engineer E11): coins in groups, counted, or traded (What a coin is worth and Count the coins)
  'bundle',   // pass QV (engineer E1): ten frames, bundles of ten sticks with loose ones, and a hundred square with strips and single squares
  'teens',   // since pass QQ (engineer KC4): groups past ten in a ten frame, in rows and spread out, over their numbers, and the numbers to twenty (Eleven to twenty and To twenty and back)
  'fix',   // since pass OO (engineer EB4): Find a way to fix it's problems and things to try and Plan it, build it, test it's bridges, changes and steps
  'friendart', 'learntool',   // since pass PP (engineer PA3): Look at our friends' art's and Ask about the art's pictures, hands and friends, and Tools that help us learn's tools
  'folk',   // since pass OO (engineer EC1): People I know's people, Things my family does' food, music, clothes and days and How families celebrate's families and things
  'split',   // since pass QQ (engineer KC6): Every way to make a number's lists of ways, their empty row, and the dots beside a cloth
  'skylab',   // since pass QR (engineer S1): Light and shadows', Day and night's and Kinds of weather's things, walls, times of day, Earth, charts and wind
  'measure',   // since pass QV (engineer E4): a thing over units, on a ruler, in order, or in two rooms with a string
  'chart',   // since pass QV (engineer E10): a clock, tally marks, a T-chart or a bar graph
  'lay', 'sorted',   // since pass QQ (engineer KC8): Longer and taller's ribbons and towers, and Sorting's shapes in their trays
  'serve',   // since pass QT (engineer CA): Rules at home, at school and in town's to We vote's rules, helpers, workers, votes and ages
  'howto',   // since pass QU (engineer F): a step of a job, a kind of page, a part of the plan for finding out, a way to show an answer, a book or a place to look
  'page',   // since pass QU (engineer B): a true book's page with a ring around a part of it, a tablet page's words, picture or sound, or a kind of book
  'hearth',   // since pass QT (engineer CB): Needs first's, Families alike and different's and Technology's things, families, traditions and tools
  'atlas',   // since pass QT (engineer CE): Over, under, near and far's to Land, water and weather's places, maps, globes and houses
  'money',   // since pass QT (engineer EC): Needs, wants and choices' to Trading and markets' coins, jars, banks, stores and workers
  'yarn',   // since pass QV (engineer S2): old tales, stages, two tellers and a poem's lines, each in its own frame
  'folio',   // since pass QV (engineer S4): signs, pages, books and rings, each in its own frame
  'memo',   // since pass QV (engineer W4): comment cards, letters, places to look and book covers, each in its own frame
  'twin',   // since pass QX (engineer YF): a word's two meanings, a thing undone, plates, signs, matched rows and heights, each in its own frame
  'saga',   // since pass QV (engineer S1): Stories and Books' rows of balls, book covers and small scenes, each in its own frame
  'tale',   // since pass QU (engineer A): Stories and True Books' animals, places and tales, each in its own frame
  'verse',   // since pass QU (engineer D): a poem's strong beats in dots, a drum, or a scene words can paint
  'geo',   // since pass QV (engineer E3): grade 1's shapes, line drawings, endings, cuts and shares
  'blox',   // since pass QV (engineer E9): grade 1's solids, joined shapes and piles of cubes
  'room',   // since pass QX (engineer YH): kindergarten's room, its shapes and where they are
  'draft',   // since pass QU (engineer E): Plan My Story's and Say a Little More's drawings, each in its own frame
  'mind',   // since pass QT (engineer PS): My brain and my senses to Fair shares' senses, dark shapes, faces, plans, friends, reasons and shares
  'studio',   // since pass QT (engineer SA): kindergarten Speech's and Art's children, steps, lines, pictures, beats and instruments
  'world',   // since pass QR (engineer S4): Test a push's to Get ready for the weather's pushes, roofs, animals, places, clues and weather
  'bio',   // since pass QR (engineer S5): a plant with a part in color, a page of a plant diary, or an animal with a ring around a part
  'clean',   // since pass QS (engineer H1): Washing hands', Brushing teeth's and How germs travel's steps, places, teeth and things
  'desk',   // since pass QS (engineer T2): Safe and kind online's to Ask, plan, build's private things, works, rules, keys, weather and plans
  'farm',   // since pass QS (engineer A1): a food, a farm animal, a farmer's job, a row of plants or a stop on a food's trip
  'move'];   // since pass ON (engineer E1): Push and pull's and Start, stop and turn's things, hands, feet, arrows and walls
// The diagrams, charts, maps and number lines (pass NF, EARMARKS A98; until then left out by name): read as a group of their own, as a
// drawing is read, except that a diagram's guides are hidden for the shot (GUIDED, below).
const DIAGRAM_KINDS = ['numberline', 'openline', 'sets', 'pans', 'picto', 'daynight', 'flow', 'sign', 'flag', 'map', 'compass', 'growthbars', 'loop', 'twoway', 'stack', 'bar', 'plot', 'groups', 'tri', 'para', 'percentgrid', 'angles', 'cell', 'alleles', 'periodic', 'beaker', 'lightray',
  'bunch',   // since pass QV (engineer E5): Count the groups' pairs, hands, starfish, boxes and bundles
  'hundred'];   // since pass QQ (engineer KC6): Count to one hundred's rows of a hundred chart
// Left out, each by name (above): writing and the holders.
const WRITING = ['letters', 'print']; const HOLDERS = ['pair', 'row', 'leaflet'];   // leaflet since pass QX: a little book's page, whose drawing is read and whose words are not
// Since pass OE, the quick look's cover (kind glance), left out by name: tests/e2e/quick-look.mjs reads its size, its words and its eye.
const COVERS = ['glance'];
const READ = [...KINDS, ...DIAGRAM_KINDS];
const placed = (k) => READ.includes(k) || WRITING.includes(k) || HOLDERS.includes(k) || COVERS.includes(k);
const BAR = 0.95;
// A diagram's guides (pass NF): the faint lines a bar graph and a point's grid draw to lead the eye, marked data-guide in src/ui.jsx and
// hidden for the shot, since they are drawn faint on purpose and are no edge a child must find. A guide must look like one (a bare line,
// no fill, no wider than GUIDE_WIDEST of its picture's units) and sit in a kind GUIDED names, so a part a child must find cannot hide as one.
const GUIDED = ['chart', 'plot']; const GUIDE_WIDEST = 1;
const guideLook = (g) => g.tag === 'line' && (g.fill === null || g.fill === 'none') && Number(g.width) > 0 && Number(g.width) <= GUIDE_WIDEST;
// The paper's palette (pass NF): a clock, a ten-frame and a fraction bar on the paper draw in the light palette, B, as every drawing there
// does, so none wears a color the dark theme's own palette names and the light one does not (THEMES in src/ui.jsx, read from the source).
const PALETTE_KINDS = ['clock', 'tenframe', 'bar'];
const UI = readFileSync(new URL('../../src/ui.jsx', import.meta.url), 'utf8');
const themeHexes = (name) => { const i = UI.indexOf(`  ${name}: {\n    mode:`); const j = UI.indexOf('\n  },', i); return i < 0 || j < 0 ? new Set() : new Set([...UI.slice(i, j).matchAll(/#[0-9A-Fa-f]{6}\b/g)].map((m) => m[0].toUpperCase())); };
const LIGHT_OWN = themeHexes('light'); const DARK_OWN = [...themeHexes('dark')].filter((h) => !LIGHT_OWN.has(h));
const themeColor = (name, token) => { const m = new RegExp(`  ${name}: \\{\\n[\\s\\S]*?\\b${token}: '(#[0-9A-Fa-f]{6})'`).exec(UI); return m ? m[1].toUpperCase() : null; };
const DARK_SURFACE = themeColor('dark', 'surface'); const LIGHT_GOLD = themeColor('light', 'gold');
// The deeper gold a gold line takes on the dark theme's paper (paperGold in src/ui.jsx), read from the source for the sun's plant.
const DEEP_GOLD = ((/const paperGold = \(\) => \(C\.mode === 'dark' \? '(#[0-9A-Fa-f]{6})'/.exec(UI) || [])[1] || '').toUpperCase();
// The counts the code has (as the fold check's FLOORS): how many drawings the lessons and questions put on the paper, and of how many kinds;
// since pass NF how many diagrams, of how many kinds, how many guides they hold, how many drawings More Info's boxes draw in how many
// sheets, and how many clocks, ten-frames and fraction bars are read for their palette. The drawings were 1,399 when this check was written
// and are 1,405 by pass NF's count, with no fix of pass NF's among them; since pass NI 1,411, with 234 drawings in 179 of More Info's
// sheets, the six more drawn by the two new lessons, Q, V and Y and Write your name, their lines and their questions. Since pass NK (round
// three's whole read of RULES-AUDIT found the floors still pass NI's) 1,519, with 423 drawings in 302 of More Info's sheets, its six
// lessons' shapes, letters and marks, read on a copy of the tree after round three's fixes; the diagrams, guides and palette unchanged.
// Since pass NM 425 drawings in 304 of More Info's sheets, read alone after its round three's fixes; every other count unchanged.
// Since pass NP (round three's whole read of RULES-AUDIT found the floors still pass NM's) 1,525 drawings, with 433 in 310 of More Info's
// sheets, its six lessons' books, pages and arrow among them, read alone after its round three's fixes; the diagrams, guides and palette unchanged.
// Since pass NR (round three's ripple read found the floors still pass NP's) 1,532 drawings, its two print lessons' seven (the milk carton,
// the open door, the cubby's name, the closed box of crayons, the love note, the teacher's empty hands and the note about dogs), with 439
// in 315 of More Info's sheets, the six of them a bank puts on a tile, read alone after its round three's fixes; the diagrams, guides and
// palette unchanged. Since round three's fixes 1,534, the sitting dog (dog~sit) and the three clouds Owl counted (cloud~three) among
// them, with 440 in 316 of More Info's sheets, read alone by the fix engineer after its fixes. Since pass NY 439 in More Info's 316 sheets:
// engineer content-c's fix to Talk about it put the bus where the glass of water had been (the thing the lesson says is not about a
// friend's news), so p3-talk-topic's More Info draws no glass, and the bus it draws instead is read in another sheet already; the boxes'
// floor follows the code down, with this reason, named in DECISIONS' Loosened bullet for pass NY (check.sh's first run of the pass failed
// here, and the drawings were listed by key on pass NX's tree and on pass NY's to find the one gone). The drawings rose to 1,537 with the
// pass's new lines, and that floor stays.
// Since pass OF's fix round the drawings floor is 1,769 and the kinds 27, the counts its fix engineer's run read alone on the fixed tree
// (17:37 to 17:47, December 8, 2026), where 1,534 and 21 had stood though engineer E1 read 1,769 of 27 kinds.
// Since pass OH (engineer E1) the drawings floor is 1,983 and the kinds 28, the boxes 648 in 448 sheets, the counts its run read alone on
// engineer E1's copy (December 14, 2026, 733 seconds), with the three lessons' pictures of where things are (where) as the kind added.
// Since pass OH's round two fixes the drawings floor is 1,989 and the where floor 220 (from 1,988 and 219), the counts the fixed tree's
// run read alone (December 14, 2026): the where-is-it kind of In, on and under now shows every toy at every thing both ways.
// Since pass OI (engineer E1) the drawings floor is 2,746 and the kinds 29, the boxes 768 in 477 sheets, the counts its run read alone on
// engineer E1's copy (December 15, 2026), with the two copy lessons' rows of things to copy (copy) as the kind added and every row a bank
// puts in More Info drawn in a full-width box (row).
// Since pass OI's fix round (fix engineer FA) the drawings floor is 2,739 (from 2,746) and the sheets 471 (from 477), the counts read on the fixed
// tree (December 15, 2026), each lower than engineer E1's and each the code's own count, with no kind gone and each drawing still one its
// bank deals past seed 80: the test reads only what seeds 1 to 80 deal, and the fixes changed what those seeds deal. Pre-K 3's not-a-copy row starts
// the other way one time in two (the Fable read's S1), so its yes or no kind dealt four rows with a third thing in them fewer and four rows
// that start the other way more within those seeds, and pre-K 4's say-it kind offers its AAB part in both its pairs (S4), so its banks
// dealt three six-piece patterns fewer there (4,382 drawings planned on round one's tree, 4,379 on this one, listed by key); the which
// kind's four rows put every row token in More Info's boxes by fewer questions (768 drawings, as before, in 471 sheets, not 477).
// Since pass OI's round two fixes (fix engineer FB) the drawings floor is 2,725 (from 2,739), the count read on the fixed tree (December
// 15, 2026), the code's own count, with no kind gone (29) and the sheets as they were (471): pre-K 3's not-a-copy row now starts the other
// way or changes its second piece, never its first (the Fable read's S1, round two: a child who read only how a row starts passed 68.5
// percent of rounds), so its yes or no, not-a-copy and heard banks have fewer different questions (54, 36 and 36, from 72, 54 and 48) and
// seeds 1 to 80 first show 14 drawings fewer on the paper, all pre-K 3's copy pictures, since no other change of this round changes what
// a bank deals.
// Since pass OM (its full records read, from fix engineer FX2's two runs alone, on commits 9f6992c and 2c1b877, December 21, 2026, which
// read the same) the drawings, kinds, boxes and sheets floors are the counts read, where pass OI's had stood through passes OJ and OK:
// 3,336 drawings of 38 kinds (fill and hold since pass OJ, weigh and scale since pass OK, and pass OM's own), 1,195 drawings in More
// Info's boxes in 704 sheets; the diagrams (2,773 of 31 kinds), the guides (2,377), the palette (99) and the where pictures (220) read
// as they were.
// Since pass ON (engineer M1, its run alone on the merged tree of the pass's four science lessons, December 22, 2026) 3,398 drawings of 40
// kinds (move and weather are new) and 1,240 drawings in 734 of More Info's sheets; the rest as they were.
// Since pass ON's round one (fix engineer FL, its run alone on its copy, December 23, 2026) 3,400 drawings and 733 of More Info's sheets
// (734), since the round's changed questions in the four science lessons open one box fewer, with every kind still read; the rest as they were.
// Since pass QV (the screen read, its run on the merged grade 1): 27 kinds of diagram, from 31. Grade 1's old sets, pans, tally marks, bar graph and joined
// shapes left the app, and things measured are read as drawings; the charts, solids and shapes that took their place are drawings too.
// EDGES_COURSES=<course ids, comma-separated> reads only those courses' lessons and questions, for a focused look (pass QW's screen read); it pins no floor,
// so a whole run alone counts as the check.
const ONLY = (process.env.EDGES_COURSES || '').split(',').map((x) => x.trim()).filter(Boolean); const COURSES_READ = ONLY.length ? L.COURSES.filter((c) => ONLY.includes(c.id)) : L.COURSES;
const FLOORS = { drawings: 3400, kinds: 40, diagrams: 2773, diagramKinds: 20, guides: 2377, boxes: 1240, sheets: 733, palette: 99, where: 220 };
const LEAST = ONLY.length ? Object.fromEntries(Object.keys(FLOORS).map((k) => [k, 0])) : FLOORS;   // the floors a run holds: none for a focused look
// A picture's fields that only place or size it (a pair's frame, a step's number, a lesson's caption) are no part of its drawing, and a
// name's #2 only tells two of one picture apart.
const LAYOUT = ['size', 'step', 'frame', 'snap', 'gap', 'grow', 'tight', 'align', 'caption', 'another'];
const leavesOf = (v) => (!v || typeof v !== 'object' || Array.isArray(v) ? [] : v.kind === 'pair' ? [...leavesOf(v.a), ...leavesOf(v.b)] : v.kind === 'leaflet' ? leavesOf(v.art) : v.kind === 'row' ? (v.items || []).slice(0, 3).flatMap(leavesOf) : [v.kind ? v : { kind: 'item', ...v }]);
const keyOf = (v) => JSON.stringify(Object.fromEntries(Object.keys(v).filter((k) => !LAYOUT.includes(k)).sort().map((k) => [k, v[k]])), (k, x) => (typeof x === 'string' ? x.replace(/#\d+$/, '') : x));
const nameOf = (v) => { const n = v.name !== undefined ? String(v.name).replace(/#\d+$/, '') : null;
  if (['icon', 'pic', 'art', 'solid'].includes(v.kind)) return `${v.kind}:${n}`;
  if (v.kind === 'shape') return `shape:${n}${v.variant ? '~' + v.variant : ''}${v.colour ? ' ' + v.colour : ''}`;
  if (v.kind === 'face') return `face:${v.feeling}`;
  if (v.kind === 'swatch') return `swatch:${v.colour}`;
  if (v.kind === 'item') return `item:${v.shape}-${v.colour}${v.scale ? '-' + v.scale : ''}`;
  const words = Object.entries(v).filter(([k]) => k !== 'kind' && !LAYOUT.includes(k)).map(([, x]) => (typeof x === 'string' || typeof x === 'number' ? String(x) : Array.isArray(x) && x.every((s) => typeof s === 'string' || typeof s === 'number') ? x.join(',') : null)).filter((x) => x !== null);
  return v.kind + (words.length ? ':' + words.join(' ') : ''); };
// Where each drawing first shows on the paper: a lesson's line, or a bank's question at a seed (its own picture, or its explanation's).
const planned = new Map(); const lines = new Map(); const asks = new Map(); const unplaced = new Map(); const unread = [];
const note = (v, where, into = unplaced) => { for (const x of leavesOf(v)) if (!placed(x.kind) && !into.has(x.kind)) into.set(x.kind, where); };
for (const c of COURSES_READ) if (c.readAloud) for (const m of c.modules) L.readAloudScript(m).forEach((st, i) => {
  note(st.show, `${m.id} line ${i + 1}`);
  const fresh = leavesOf(st.show).filter((v) => READ.includes(v.kind) && !planned.has(keyOf(v))); if (!fresh.length) return;
  for (const v of fresh) planned.set(keyOf(v), `${m.id} line ${i + 1}`);
  if (!lines.has(m.id)) lines.set(m.id, []); lines.get(m.id).push({ line: i, show: st.show });
});
for (const c of COURSES_READ) for (const m of c.modules) for (const g of [...new Set(m.generators || [])]) for (let s = 1; s <= 80; s++) {
  let q; try { q = L.generateQuestion(g, s); } catch (e) { continue; } if (!q) continue;
  // An explanation's dots and bars are drawn on the answer's own green or clay box, not on the paper (the practice screen).
  for (const [part, v] of [['visual', q.visual], ['explain', q.explainVisual && !Array.isArray(q.explainVisual) && q.explainVisual.kind !== 'dots' ? q.explainVisual : null]]) {
    note(v, `${g} seed ${s}`);
    const fresh = leavesOf(v).filter((x) => READ.includes(x.kind) && !planned.has(keyOf(x))); if (!fresh.length) continue;
    // The explanation shows once the right answer is tapped and checked, which only a choice question has a tap for.
    if (part === 'explain' && q.type !== 'choice') { for (const x of fresh) unread.push(`${g} seed ${s}: ${nameOf(x)}, its explanation, on a ${q.type} question`); continue; }
    for (const x of fresh) planned.set(keyOf(x), `${g} seed ${s}${part === 'explain' ? ', its explanation' : ''}`);
    const qk = `${g}|${s}|${m.id}`; if (!asks.has(qk)) asks.set(qk, {}); asks.get(qk)[part] = true;
  }
}
// More Info's boxes (pass NF, EARMARKS A98): every drawing a choice draws there (the kinds a tile draws, writing aside), at the first choice
// question at seeds 1 to 80 whose sheet draws it in a box, a wrong choice with a reason of its own or the answer under why it fits
// (choiceInsight, as the sheet reads it after the right answer is checked). A choice of a kind no list names fails here until it is placed.
const BOX_KINDS = ['few', 'sized', 'bundle', 'compare', 'openline', 'chart',   // grade 1's numbers, sums, lines and graphs (pass QV, the screen read)
  'finder', 'lined', 'cents', 'memo', 'serve', 'hearth', 'page', 'jot', 'howto', 'atlas', 'money', 'stall', 'mind', 'yarn', 'saga', 'twin', 'folio', 'tale', 'verse', 'geo', 'blox', 'room', 'draft', 'studio', 'world', 'bio', 'guard', 'clean', 'well', 'coder', 'desk', 'farm', 'icon', 'pic', 'face', 'item', 'swatch', 'art', 'shape', 'solid', 'dice', 'shares', 'dots', 'look', 'bar', 'tower', 'tens', 'array', 'clock', 'digital', 'parts', 'fingers', 'things', 'sticks', 'where', 'row', 'fill', 'hold', 'weigh', 'scale', 'day', 'graph', 'sum', 'real', 'shade', 'sky', 'move', 'weather', 'tool', 'seen', 'tryit', 'life', 'needs', 'nature', 'earth', 'care', 'civic', 'music', 'dance', 'active', 'doit', 'fuel', 'craft', 'fix', 'folk', 'shop', 'stage', 'place', 'making', 'made', 'friendart', 'learntool', 'handy', 'safely', 'teens', 'lay', 'measure', 'sorted', 'skylab', 'tray', 'tenframe'];   // tray and tenframe since pass QQ (the code read's P7: things in an egg tray, and dots on a ten frame, offered by Zero to five and Six to ten); teens since pass QQ (engineer KC4: a group past ten offered);   // making since pass PP (engineer PA1: an art material, what it made, or a thing glued or laid down offered);   // made since pass PP (engineer PA2: a line, a part, an artwork or a way to make it offered); dance since pass PP (engineer PB2: a music, a person moving or a thing that moves like it offered); stage since pass PP (engineer PB3: a thing in a game, a worker, a part of a story, a part acted out or a page offered); doit since pass PP (engineer PC2: a move, what happened or a row of moves offered); fuel since pass PP (engineer PC3: a food, a body, a heart or a lunch offered); handy since pass PP (engineer PC4: a hand and what it does, a step that keeps us clean or a moment of the day offered);   // folk since pass OO (engineer EC1: a person, a picture of two people or a family's thing offered); civic since pass OO (engineer EC4: a flag, Kerensa, a thing to vote on or three friends' votes offered); earth since pass OO (engineer EB1: a tub, a tipped pail or a use offered);  care since pass OO (engineer EB2: a place outdoors, a thing, a bin or a thing used again offered); craft since pass OO (engineer EB3: a thing to build with, a tool or a thing built offered); fix since pass OO (engineer EB4: a problem, a thing to try, a bridge, a change or a step offered); seen since pass OO (engineer EA2: a thing seen closely);  tryit since pass OO (engineer EA3: a try, a thing in the tub or one alone offered); life since pass OO (engineer EA4: a living thing at a step of its life offered as a tile); needs since pass OO (engineer EA5: pets, plants, needs, shelters and rows of needs); move since pass ON (engineer E1: a thing pushed, pulled, rolling or still offered); weather since pass ON (engineer E2: a day's weather, a season or a thing offered); sky since pass OM (engineer E6: the sun, the moon, a cloud, the stars or a sky offered); shade since pass OM (engineer E5: a toy, a shadow or a scene of light offered); real since pass OM (engineer E4: a real thing shaped like a solid offered); sum since pass OM (engineer E3: a story picture offered); graph since pass OM (engineer E2: a picture graph offered); day since pass OM (a thing in a day, or the sky); sticks since pass OF, where since pass OH, row since pass OI (a row of pieces offered), fill and hold since pass OJ (a container offered), weigh and scale since pass OK (a thing or a balance offered)
const BOX_WRITING = ['print'];
const boxPlanned = new Map(); const boxAsks = new Map(); const boxUnplaced = new Set();
for (const c of COURSES_READ) for (const m of c.modules) for (const g of [...new Set(m.generators || [])]) for (let s = 1; s <= 80; s++) {
  let q; try { q = L.generateQuestion(g, s); } catch (e) { continue; } if (!q || q.type !== 'choice' || !Array.isArray(q.choices)) continue;
  const ins = L.choiceInsight(q, [], {}); if (!ins.any) continue;
  for (const t of [...ins.wrong.map((w) => w.choice), ...(ins.right ? [String(q.answer)] : [])]) {
    const k = /^([a-z]+):/.exec(t); if (!k) continue; if (!BOX_KINDS.includes(k[1])) { if (!BOX_WRITING.includes(k[1])) boxUnplaced.add(k[1]); continue; }
    const key = t.split('#')[0]; if (boxPlanned.has(key)) continue; boxPlanned.set(key, `${g} seed ${s}`);
    const qk = `${g}|${s}|${m.id}`; if (!boxAsks.has(qk)) boxAsks.set(qk, []); boxAsks.get(qk).push({ key, token: t });
  }
}
// The kinds' plant: a pair with a half of a kind no list names, caught by the same walk.
const plantedKinds = new Map(); note({ kind: 'pair', a: { kind: 'icon', name: 'cat' }, b: { kind: 'a kind of no name' } }, 'planted', plantedKinds); const plantKind = plantedKinds.has('a kind of no name');
const hexOf = (rgb) => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(String(rgb)); return m ? '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('').toUpperCase() : null; };
// The reading, in the page: a shot of one drawing (a PNG, its background clear) and the share of its edge that reads on each color.
const readEdge = (page, b64, tiles) => page.evaluate(async ([png, tl]) => {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0);
  const { data, width: W, height: H } = cx.getImageData(0, 0, img.width, img.height);
  const lin = (c) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const T = tl.map((t) => lum(...hex(t))); const cr = (l, t) => (Math.max(l, t) + 0.05) / (Math.min(l, t) + 0.05);
  const A = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : data[(y * W + x) * 4 + 3]);
  const LUM = new Float32Array(W * H); for (let k = 0; k < W * H; k++) LUM[k] = data[k * 4 + 3] >= 230 ? lum(data[k * 4], data[k * 4 + 1], data[k * 4 + 2]) : -1;
  const R = 8; let edge = 0; const good = T.map(() => 0);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (LUM[y * W + x] < 0) continue;
    let near = false; for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) if (A(x + dx, y + dy) <= 25) { near = true; break; }
    if (!near) continue; edge += 1; const l = LUM[y * W + x];
    T.forEach((t, k) => { if (cr(l, t) >= 3) { good[k] += 1; return; }
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { if (dx * dx + dy * dy > R * R) continue; const xx = x + dx; const yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const m = LUM[yy * W + xx]; if (m >= 0 && cr(m, t) >= 3) { good[k] += 1; return; } } });
  }
  return { edge, shares: good.map((g) => (edge ? g / edge : 0)) };
}, [b64, tiles]);
// The papers a part of the screen holds, each paper's color and, for each picture on it in the order its visual names them (a pair's
// first half, then its second; a row's pictures from the left), the drawings it draws, each tagged for its shot.
const papersIn = (page, scope) => page.evaluate((sc) => {
  for (const e of document.querySelectorAll('[data-edge-i]')) e.removeAttribute('data-edge-i');
  const drawn = (el) => [...(el.matches('svg, img') ? [el] : []), ...el.querySelectorAll('svg, img')].filter((n) => !(n.parentElement && n.parentElement.closest('svg')))
    .map((n) => n.closest('[data-tray="0"]') || n);   // an empty tray's own svg is blank and its rim is the drawing, so the whole tray is read (pass QQ, test fixer U1)
  const slot = (s) => { const out = []; for (const k of s.children) { if (k.matches('[data-step-badge], [data-replace-note]')) continue;
    if (k.matches('[data-stand-in]') || /scale/.test(k.style.transform || '')) out.push(...slot(k));
    else if (k.matches('[data-pair]')) for (const h of k.children) out.push(...(h.matches('svg') ? [drawn(h)] : slot(h)));
    else if (k.matches('.edu-row-pic')) for (const cell of k.children) out.push(...slot(cell));
    else out.push(drawn(k)); } return out; };
  let n = 0;
  return [...document.querySelectorAll(sc)].map((p) => ({ paper: getComputedStyle(p).backgroundColor, leaves: slot(p).map((list) => list.map((d) => { d.setAttribute('data-edge-i', String(n)); return { i: n++, label: d.getAttribute('aria-label') || d.tagName.toLowerCase() }; })) }));
}, scope);
// The drawing on its paper, every background up its ancestors made clear and a step's number and a stand-in's note hidden (all put
// back after the shot), shot alone at twice the size. Since pass NF a diagram's guides (data-guide) are hidden too, unless the shot asks
// for them (guides: the guide plant's reading), and a drawing in More Info's sheet is shot with everything but it and its ancestors
// hidden (alone), since the sheet floats over the practice screen, which would show through the cleared backgrounds. Since pass OM
// (engineer E3) every ancestor's border and outline are cleared too, since the sheet sits inside the practice screen's question card,
// whose top border crossed the first row's picture in its shot once a story picture (sum:) drew there full width, and read as part of
// the drawing (a row of three birds read 68.2 percent with it, 100 without it; the birds' own edges unchanged).
const shoot = async (page, i, plant = null, alone = false, guides = false) => {
  const handle = await page.evaluateHandle(([n, pl, al, gd]) => { const f = document.querySelector(`[data-edge-i="${n}"]`); if (!f) return null;
    window.__edgeWas = []; for (let e = f.parentElement; e; e = e.parentElement) { window.__edgeWas.push([e, e.getAttribute('style')]); e.style.setProperty('background', 'transparent', 'important'); e.style.setProperty('box-shadow', 'none', 'important'); e.style.setProperty('border-color', 'transparent', 'important'); e.style.setProperty('outline', 'none', 'important'); }
    for (const b of document.querySelectorAll('[data-step-badge], [data-replace-note]')) { window.__edgeWas.push([b, b.getAttribute('style')]); b.style.setProperty('visibility', 'hidden', 'important'); }
    if (!gd) for (const g of f.querySelectorAll('[data-guide]')) { window.__edgeWas.push([g, g.getAttribute('style')]); g.style.setProperty('visibility', 'hidden', 'important'); }
    if (al) for (let e = f; e.parentElement; e = e.parentElement) for (const sib of e.parentElement.children) if (sib !== e) { window.__edgeWas.push([sib, sib.getAttribute('style')]); sib.style.setProperty('visibility', 'hidden', 'important'); }
    // A plant: every color of the drawing turned the paper's own ({ all: color }), or only its outlines ({ strokes: color }), or since
    // pass NF one color turned another wherever it fills or strokes ({ swap: [from, to] }).
    if (pl) { window.__edgePlant = [...f.querySelectorAll('*')].map((x) => [x, x.getAttribute('fill'), x.getAttribute('stroke'), x.getAttribute('stroke-width')]); for (const x of f.querySelectorAll('*')) { if (pl.swap) { for (const at of ['fill', 'stroke']) if ((x.getAttribute(at) || '').toUpperCase() === pl.swap[0]) x.setAttribute(at, pl.swap[1]); continue; } if (pl.all && x.getAttribute('fill') && x.getAttribute('fill') !== 'none') x.setAttribute('fill', pl.all); const st = pl.all || pl.strokes; if (x.getAttribute('stroke') && x.getAttribute('stroke') !== 'none') { x.setAttribute('stroke', st); if (pl.width) x.setAttribute('stroke-width', String(pl.width)); } } }
    return f; }, [i, plant, alone, guides]);
  const el = handle.asElement(); if (!el) return null;
  const png = await onceMore('a drawing\'s own picture', () => el.screenshot({ omitBackground: true, animations: 'disabled' }));   // the test died here on a full machine, December 29, 2026
  await page.evaluate(() => { for (const [e, s] of (window.__edgeWas || []).reverse()) { if (s === null) e.removeAttribute('style'); else e.setAttribute('style', s); } delete window.__edgeWas;
    for (const [x, f, s, w] of window.__edgePlant || []) { if (f === null) x.removeAttribute('fill'); else x.setAttribute('fill', f); if (s === null) x.removeAttribute('stroke'); else x.setAttribute('stroke', s); if (w === null) x.removeAttribute('stroke-width'); else x.setAttribute('stroke-width', w); } delete window.__edgePlant; });
  return png.toString('base64');
};
// A square drawn in the page, the paper's ink on a clear ground, with a strip of its top edge (from its left corner, this many pixels
// long, deeper than R) painted the paper's own color, as a PNG: the bar's two cases.
const SQUARE_MELT = { low: 70, high: 34 };
const square = (page, melt, ink, paper) => page.evaluate(([m, k, p]) => { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 240; const cx = cv.getContext('2d'); cx.fillStyle = k; cx.fillRect(20, 20, 200, 200); cx.fillStyle = p; cx.fillRect(20, 20, m, 14); return cv.toDataURL('image/png').split(',')[1]; }, [melt, ink, paper]);
const INK = '#24291F'; const PLANT_PAPER = '#1D302A';   // the paper's ink (the light palette's), and the dark theme's card for the paper's plant
// A diagram's guides as drawn (pass NF): each one's element, fill and width in its picture's units, for the guide's look.
const guidesIn = (page, i) => page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); return f ? [...f.querySelectorAll('[data-guide]')].map((g) => ({ tag: g.tagName.toLowerCase(), fill: g.getAttribute('fill'), width: g.getAttribute('stroke-width') })) : []; }, i);
// Every color a drawing paints with, as the page computes it (pass NF), for the paper's palette.
const colorsIn = (page, i) => page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const out = new Set(); if (!f) return [];
  for (const el of [f, ...f.querySelectorAll('*')]) { const cs = getComputedStyle(el); for (const c of [cs.fill, cs.stroke]) { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || ''); if (m) out.add('#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('').toUpperCase()); } }
  return [...out]; }, i);
// Where a where picture draws each thing (pass OH's fix round, round one's Fable read, its should fix 8: no check read the drawing, only
// that WhereScene was wired). In plain terms: In, on and under's, Above, below, next to and between's and First, last, in front and
// behind's pictures say where a thing is by where it is drawn, so a picture drawn wrong teaches the wrong word. Each one WhereScene draws
// marks its things (data-where-thing) and its tree's trunk and its line's pond (data-where-part); this reads each one's box on the page,
// as a share of its picture's own box, and its place in the page's order, and holds what the picture's name (data-where, read by
// oh1Scene) says: in a line the first animal is nearest the pond, the middle one next and the last farthest, and the pond is on the side
// the line walks to (to the right for line-r, to the left for line-l); by the tree an animal in front of it comes after the trunk in the
// page's order, drawn over it, and one behind it before the trunk, drawn under it; on the shelf a toy on the top shelf stands higher than
// one on the bottom; and, over every animal read both by the tree and behind it, the one behind is drawn smaller and higher than the one
// in front (its box shorter, its foot higher), as WhereScene's comment says. Its plants, each once, on the first picture of its kind
// read, put back after: a line drawn back to front (each animal moved to the other end's place), the tree the wrong way round (the
// animal moved to the trunk's other side in the page's order), and a line walking left with its mirror taken away; and the sizes read
// with front and behind swapped. Each is also proven in the code, each alone (the fix round's report): the line's places reversed, the
// tree's two orders swapped, and the mirror for a line walking left taken out of WhereScene, each caught here. Since round two's Fable
// read (pass OH, its should fix 6, which found three drawings wrong that this read passed): a thing in, on or under a box, a table, a bed
// or a chair is read against the box's front, the table's top, the bed's blanket or the chair's seat (each marked data-where-part); each
// shelf toy against its place across (left, middle or right); and an animal behind the tree held to be drawn across the trunk, so the
// trunk hides its middle. Their plants, each once on the first picture of its kind read: a thing on moved below or under moved onto, a
// shelf toy moved one place across, and an animal behind moved out beside the trunk; and in the code, each run alone (round two's fix
// round's report): the table's on and under spots swapped, the shelf's middle and right places swapped, and an animal behind drawn
// beside the trunk.
const whereAt = (page, i) => page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); if (!f || !f.matches('svg[data-where]')) return null;
  const R = f.getBoundingClientRect(); const box = (el) => { const r = el.getBoundingClientRect(); return { x: (r.left - R.left + r.width / 2) / R.width, left: (r.left - R.left) / R.width, right: (r.right - R.left) / R.width, top: (r.top - R.top) / R.height, bottom: (r.bottom - R.top) / R.height, h: r.height / R.height }; };
  return { show: f.getAttribute('data-where'), parts: [...f.querySelectorAll('[data-where-thing], [data-where-part]')].map((el, k) => ({ thing: el.getAttribute('data-where-thing'), part: el.getAttribute('data-where-part'), at: k, ...box(el) })) }; }, i);
const whereFaults = (g) => { const sc = L.oh1Scene(g.show); if (!sc) return [`${g.show}: no picture of that name`]; const th = (a) => g.parts.find((x) => x.thing === a); const pt = (a) => g.parts.find((x) => x.part === a);
  if (sc.type === 'line') { const pond = pt('pond'); const xs = sc.order.map(th); if (!pond || xs.some((x) => !x)) return [`${g.show}: a part not marked`]; const out = []; const d = xs.map((x) => Math.abs(x.x - pond.x));
    if (!(d[0] < d[1] && d[1] < d[2])) out.push(`${g.show}: the ${sc.order[0]} is not nearest the pond and the ${sc.order[2]} farthest`);
    if (!xs.every((x) => (sc.dir === 'r' ? pond.x > x.x : pond.x < x.x))) out.push(`${g.show}: the pond is not on the side the line walks to`); return out; }
  if (sc.type === 'tree') { const t = th(sc.thing); const trunk = pt('trunk'); if (!t || !trunk) return [`${g.show}: a part not marked`]; const out = (sc.pos === 'front' ? t.at > trunk.at : t.at < trunk.at) ? [] : [`${g.show}: drawn on the trunk's wrong side`];
    if (sc.pos === 'behind' && !(t.left < trunk.left && t.right > trunk.right)) out.push(`${g.show}: the ${sc.thing} behind is not drawn across the trunk, so the tree hides none of it`); return out; }
  if (sc.type === 'shelf') { const top = sc.top.filter((x) => x !== 'x').map(th); const low = sc.bottom.filter((x) => x !== 'x').map(th); if ([...top, ...low].some((x) => !x)) return [`${g.show}: a toy not marked`];
    const out = top.every((a) => low.every((b) => a.bottom < b.bottom)) ? [] : [`${g.show}: a top shelf toy not above the bottom shelf's`];
    // Each toy in its own place across, the first of three at the left, the middle one at the middle, the last at the right.
    for (const row of [sc.top, sc.bottom]) row.forEach((a, c) => { if (a === 'x') return; const t = th(a); if (Math.abs(t.x - SHELF_ACROSS[c]) > 0.1) out.push(`${g.show}: the ${a} is not drawn in its place across`); });
    return out; }
  // In, on and under by the thing it is at (since round two's fix round, its should fix 6): the box's front, the table's top, the bed's
  // blanket and the chair's seat each marked (data-where-part). On it, a thing's foot rests on the top and the thing stands over it; under
  // it, the thing is below the top, all of it; in the box, its foot is inside the box's front and its top peeks out over it.
  const at = (thing, pos, ref) => { const t = th(thing); const r = pt(ref); if (!t || !r) return [`${g.show}: a part not marked`]; const over = t.x > r.left && t.x < r.right;
    const so = pos === 'on' ? t.bottom <= r.top + 0.03 : pos === 'under' ? t.top >= r.bottom - 0.02 : t.bottom > r.top && t.bottom <= r.bottom + 0.02 && t.top < r.top;
    return over && so ? [] : [`${g.show}: the ${thing} is not drawn ${pos} the ${ref}`]; };
  if (sc.type === 'at' && sc.ref !== 'cup') return at(sc.thing, sc.pos, sc.ref);
  if (sc.type === 'two') return [...at(sc.top, 'on', sc.ref), ...at(sc.low, 'under', sc.ref)];
  return []; };
// Where a shelf's three places stand across its picture, as shares of its width (WhereScene's 27, 60 and 93 of 120).
const SHELF_ACROSS = [27 / 120, 60 / 120, 93 / 120];
// Over every animal read in front of the tree and behind it: the one behind smaller and higher.
const treeSizeFaults = (trees) => Object.entries(trees).filter(([, v]) => v.front && v.behind).filter(([, v]) => !(v.behind.h < v.front.h && v.behind.bottom < v.front.bottom)).map(([a]) => `the ${a} behind the tree not smaller and higher than in front`);
const browser = await chromium.launch();
const errors = []; const read = {}; const missing = []; const papers = new Set(); let linesShown = 0; let questionsShown = 0;
let plantTurned = null; let nearMelted = null; let plantWide = null; let plantPaper = null; let plantDark = null; let barLow = null; let barHigh = null;
// Since pass NF: the guides read and any whose look or kind is not a guide's, the paper's palette read and any dark theme color found, and
// the new readings' plants, each a number once it has run (the sun's share with its deeper gold turned back, a bar graph's share with
// its guides shown, the guides a bar planted as one and a guide line planted wide add, the dark theme colors a clock planted with its
// face in the dark theme's surface wears, and a More Info box's dots' share with their rim taken away).
let guidesRead = 0; const badGuides = []; let paletteRead = 0; const darkOwn = [];
// Since pass OH's fix round: the where pictures read, their faults, each animal's box by the tree, and the plants (each the faults found).
let whereRead = 0; const whereBad = []; const trees = {}; const wherePlant = { line: null, tree: null, mirror: null, onUnder: null, across: null, beside: null };
let plantSun = null; let guidesShown = null; let plantGuideBar = null; let plantGuideWide = null; let plantPalette = null; let plantRim = null;
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, reducedMotion: 'reduce' });
await ctx.addInitScript(() => { try { localStorage.setItem('edusphere_v1_theme', 'dark'); } catch (e) { /* none */ } });
const page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
await page.goto(new URL('./page.html', import.meta.url).href);
const screenIs = (n) => onceMore(`the ${n} screen`, () => page.waitForFunction((x) => window.__eduTest && window.__eduTest.screen === x, n, { timeout: 15000 }));
const tap = async (name) => { const b = page.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await page.waitForTimeout(250); } };
await screenIs('welcome'); await page.getByRole('button', { name: 'Create account', exact: true }).first().click(); await screenIs('educator-setup');
await page.fill('input[placeholder="PIN"]', '2468'); await page.fill('input[placeholder="PIN again"]', '2468'); await page.fill('input[placeholder="This device\'s name"]', 'Paper'); await page.selectOption('select[aria-label="Your state"]', 'TX');
await page.getByRole('button', { name: 'Create account', exact: true }).click(); await screenIs('educator-pick'); await page.waitForTimeout(400);
for (const n of ['Skip tour', 'Later', 'Got it']) await tap(n);
await page.getByLabel('Walk through early years').first().click({ force: true }); await screenIs('overview'); await page.waitForTimeout(300);
// One paper's drawings not read before, each read against the paper's own color (read from the page).
const readPaper = async (scope, visual, where) => {
  const got = await papersIn(page, scope); const specs = leavesOf(visual);
  if (got.length !== 1 || got[0].leaves.length !== specs.length) { for (const v of specs) if (READ.includes(v.kind) && !read[keyOf(v)]) missing.push(`${where}: ${nameOf(v)} (${got.length} papers, ${got.length ? got[0].leaves.length : 0} pictures for ${specs.length})`); return; }
  const paper = hexOf(got[0].paper); papers.add(paper);
  for (let j = 0; j < specs.length; j++) { const v = specs[j]; if (!READ.includes(v.kind)) continue; const key = keyOf(v); if (read[key]) continue;
    const diagram = DIAGRAM_KINDS.includes(v.kind);
    const ds = got[0].leaves[j]; if (!ds.length) { missing.push(`${where}: ${nameOf(v)} draws nothing`); read[key] = { none: true }; continue; }
    const subs = new Map(); for (const d of ds) if (!subs.has(d.label)) subs.set(d.label, d);
    const one = subs.size === 1; read[key] = { group: !one };
    for (const [lab, d] of subs) { const b64 = await shoot(page, d.i); const r = b64 ? await readEdge(page, b64, [paper]) : null; const k = one ? key : `${key} › ${lab}`;
      read[k] = r ? { share: r.shares[0], name: one ? nameOf(v) : `${nameOf(v)} › ${lab}`, where, kind: v.kind, diagram } : null;
      if (!r) missing.push(`${where}: ${nameOf(v)} was not shot`);
      // A where picture's places (pass OH's fix round), and its plants, once each, put back after.
      if (v.kind === 'where') { const g = await whereAt(page, d.i); if (!g) missing.push(`${where}: ${nameOf(v)} has no data-where`); else {
        whereRead += 1; whereBad.push(...whereFaults(g).map((x) => `${where}: ${x}`)); const sc = L.oh1Scene(g.show);
        if (sc && sc.type === 'tree') { const t = g.parts.find((x) => x.thing === sc.thing); if (t) { trees[sc.thing] = trees[sc.thing] || {}; trees[sc.thing][sc.pos] = t; } }
        if (sc && sc.type === 'line' && wherePlant.line === null) { await page.evaluate(([n, order]) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const at = (a) => f.querySelector(`[data-where-thing="${a}"]`);
            at(order[0]).setAttribute('transform', 'translate(-92 0)'); at(order[2]).setAttribute('transform', 'translate(92 0)'); }, [d.i, sc.order]);
          const gp = await whereAt(page, d.i); wherePlant.line = gp ? whereFaults(gp).length : -1;
          await page.evaluate((n) => { for (const x of document.querySelectorAll(`[data-edge-i="${n}"] [data-where-thing]`)) x.removeAttribute('transform'); }, d.i); }
        if (sc && sc.type === 'line' && sc.dir === 'l' && wherePlant.mirror === null) { const was = await page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const m = f && [...f.querySelectorAll('g')].find((x) => /scale\(-1/.test(x.getAttribute('transform') || '')); if (!m) return null; const w = m.getAttribute('transform'); m.removeAttribute('transform'); m.setAttribute('data-where-plant', ''); return w; }, d.i);
          const gp = was ? await whereAt(page, d.i) : null; wherePlant.mirror = gp ? whereFaults(gp).length : -1;
          await page.evaluate(([n, w]) => { const m = document.querySelector(`[data-edge-i="${n}"] [data-where-plant]`); if (m) { m.setAttribute('transform', w); m.removeAttribute('data-where-plant'); } }, [d.i, was]); }
        if (sc && sc.type === 'tree' && wherePlant.tree === null) { await page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const t = f.querySelector('[data-where-thing]'); const tree = f.querySelector('[data-where-part="trunk"]').parentElement;
            t.setAttribute('data-where-moved', t.nextElementSibling ? 'after' : 'before'); if (t.nextElementSibling) tree.after(t); else tree.before(t); }, d.i);
          const gp = await whereAt(page, d.i); wherePlant.tree = gp ? whereFaults(gp).length : -1;
          await page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const t = f.querySelector('[data-where-moved]'); const tree = f.querySelector('[data-where-part="trunk"]').parentElement; if (t.getAttribute('data-where-moved') === 'after') tree.before(t); else tree.after(t); t.removeAttribute('data-where-moved'); }, d.i); }
        // Round two's fix round (its should fix 6): a thing on a table, a bed or a chair moved to the floor below it, or one under it
        // moved up onto it; a shelf toy moved one place across; and an animal behind the tree moved out beside the trunk.
        const movedFaults = async (thing, how) => { await page.evaluate(([n, a, tr]) => { document.querySelector(`[data-edge-i="${n}"] [data-where-thing="${a}"]`).setAttribute('transform', tr); }, [d.i, thing, how]);
          const gp = await whereAt(page, d.i); await page.evaluate(([n, a]) => { document.querySelector(`[data-edge-i="${n}"] [data-where-thing="${a}"]`).removeAttribute('transform'); }, [d.i, thing]); return gp ? whereFaults(gp).length : -1; };
        if (sc && sc.type === 'at' && sc.ref !== 'box' && sc.ref !== 'cup' && wherePlant.onUnder === null) wherePlant.onUnder = await movedFaults(sc.thing, sc.pos === 'on' ? 'translate(0 45)' : 'translate(0 -45)');
        if (sc && sc.type === 'shelf' && wherePlant.across === null) { const c = sc.bottom.findIndex((x, i) => x !== 'x' && i > 0); if (c > 0) wherePlant.across = await movedFaults(sc.bottom[c], c === 1 ? 'translate(33 0)' : 'translate(-33 0)'); }
        if (sc && sc.type === 'tree' && sc.pos === 'behind' && wherePlant.beside === null) wherePlant.beside = await movedFaults(sc.thing, 'translate(45 0)'); } }
      // A diagram's guides, each held to a guide's look and to a kind GUIDED names (pass NF).
      if (diagram || v.kind === 'chart') for (const g of await guidesIn(page, d.i)) { guidesRead += 1; if (!GUIDED.includes(v.kind) || !guideLook(g)) badGuides.push(`${where}: ${nameOf(v)}: a ${g.tag} ${g.width || ''} marked a guide`); }
      // The paper's palette (pass NF): a clock, a ten-frame or a fraction bar wears no color of the dark theme's own.
      if (PALETTE_KINDS.includes(v.kind)) { paletteRead += 1; const own = (await colorsIn(page, d.i)).filter((c) => DARK_OWN.includes(c)); if (own.length) darkOwn.push(`${where}: ${nameOf(v)} wears ${own.join(', ')}`); }
      // The diagrams' plant (pass NF), once, on the ray of light and its mirror, which reads: its deeper gold (the ray in and the ray out)
      // turned back to the light palette's gold, as it was before pass NF, caught. It was made on the day-and-night picture until pass QY:
      // pass QW's new lessons on the sky drew scenes of their own, so no lesson shows that picture, and the plant had nothing to try.
      if (plantSun === null && v.kind === 'lightray' && r && r.shares[0] >= BAR && DEEP_GOLD && LIGHT_GOLD) { const p = await shoot(page, d.i, { swap: [DEEP_GOLD, LIGHT_GOLD] }); const rp = p ? await readEdge(page, p, [paper]) : null; plantSun = rp ? rp.shares[0] : -1; }
      // The guides' plants (pass NF), once, on the first bar graph, which reads: read with its guides shown, it falls short, so the guides
      // are what the rule leaves out; a bar marked a guide, caught by the guide's look; and a guide line 1.2 units wide, caught (each put
      // back after its reading).
      if (guidesShown === null && v.kind === 'chart' && /^b\./.test(v.show) && r && r.shares[0] >= BAR) {
        const gs = await shoot(page, d.i, null, false, true); const rg = gs ? await readEdge(page, gs, [paper]) : null; guidesShown = rg ? rg.shares[0] : -1;
        const marked = await page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const bar = f && [...f.querySelectorAll('rect')].find((x) => x.getAttribute('fill') && x.getAttribute('fill') !== 'none' && !x.closest('svg svg')); if (!bar) return false; bar.setAttribute('data-guide', ''); bar.setAttribute('data-guide-plant', ''); return true; }, d.i);
        plantGuideBar = marked ? (await guidesIn(page, d.i)).filter((g) => !guideLook(g)).length : -1;
        await page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); for (const x of f ? f.querySelectorAll('[data-guide-plant]') : []) { x.removeAttribute('data-guide'); x.removeAttribute('data-guide-plant'); } }, d.i);
        const was = await page.evaluate((n) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const l = f && f.querySelector('line[data-guide]'); if (!l) return null; const w = l.getAttribute('stroke-width'); l.setAttribute('stroke-width', '1.2'); l.setAttribute('data-guide-plant', ''); return w; }, d.i);
        plantGuideWide = was !== null ? (await guidesIn(page, d.i)).filter((g) => !guideLook(g)).length : -1;
        await page.evaluate(([n, w]) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const l = f && f.querySelector('[data-guide-plant]'); if (l) { l.setAttribute('stroke-width', w); l.removeAttribute('data-guide-plant'); } }, [d.i, was]);
      }
      // The palette's plant (pass NF), once, on the first clock: its face filled with the dark theme's surface, as it drew before pass NF,
      // and the dark theme colors it then wears counted (put back after).
      if (plantPalette === null && v.kind === 'clock' && DARK_SURFACE) {
        const was = await page.evaluate(([n, c]) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const face = f && f.querySelector('circle'); if (!face) return null; const w = face.getAttribute('fill'); face.setAttribute('fill', c); face.setAttribute('data-palette-plant', ''); return w; }, [d.i, DARK_SURFACE]);
        plantPalette = was !== null ? (await colorsIn(page, d.i)).filter((c) => DARK_OWN.includes(c)).length : -1;
        await page.evaluate(([n, w]) => { const f = document.querySelector(`[data-edge-i="${n}"]`); const face = f && f.querySelector('[data-palette-plant]'); if (face) { face.setAttribute('fill', w); face.removeAttribute('data-palette-plant'); } }, [d.i, was]);
      }
      // The plants, once, on the first digital clock that reads: its every color turned the paper's own, caught; its dark outline turned
      // the paper's color, the dark body just inside reading, passed; that outline at seven units wide, caught; and every paper turned the
      // dark theme's card color in the page, read as that color from the page, and the clock read against it, caught.
      if (plantTurned === null && v.kind === 'chart' && /^d\./.test(v.show) && r && r.shares[0] >= BAR) {
        const p = await shoot(page, d.i, { all: paper }); const rp = p ? await readEdge(page, p, [paper]) : null; plantTurned = !!rp && rp.shares[0] < BAR;
        const m = await shoot(page, d.i, { strokes: paper }); const rm = m ? await readEdge(page, m, [paper]) : null; nearMelted = !!rm && rm.shares[0] >= BAR;
        const w = await shoot(page, d.i, { strokes: paper, width: 7 }); const rw = w ? await readEdge(page, w, [paper]) : null; plantWide = !!rw && rw.shares[0] < BAR;
        const tag = await page.addStyleTag({ content: `.edu-paper-picture { background: ${PLANT_PAPER} !important; }` });
        plantPaper = hexOf(await page.evaluate((sc) => { const p = document.querySelector(sc); return p ? getComputedStyle(p).backgroundColor : null; }, scope)); await tag.evaluate((n) => n.remove());
        const g = plantPaper ? await readEdge(page, b64, [plantPaper]) : null; plantDark = !!g && g.shares[0] < BAR;
      } }
  }
};
for (const [mid, list] of lines) {
  await page.evaluate((id) => window.__eduTest.openModule(id), mid);
  try { await onceMore('a line or a question to show', () => page.waitForFunction((id) => window.__eduTest.screen === 'lesson' && window.__eduTest.moduleId === id, mid, { timeout: 15000 })); } catch (e) { for (const x of list) missing.push(`${mid} line ${x.line + 1}: the lesson did not open`); continue; }
  for (const x of list) {
    // Next, tapped until the line's own dot is lit (the lesson's dots, one for each line, data-lit on the line showing).
    const at = await page.evaluate(async (target) => { const lit = () => [...document.querySelectorAll('[data-lesson-dots] span')].findIndex((s) => s.hasAttribute('data-lit'));
      for (let t = 0; t < 300 && lit() < target; t++) { const b = document.querySelector('[data-lesson-next] button[aria-label="Next"]'); if (b) b.click(); await new Promise((r) => setTimeout(r, 0)); }
      return lit(); }, x.line);
    if (at !== x.line) { missing.push(`${mid} line ${x.line + 1}: line ${at + 1} shows`); continue; }
    linesShown += 1; await readPaper('.edu-rise .edu-paper-picture', x.show, `${mid} line ${x.line + 1}`);
  }
}
for (const [qk, parts] of asks) {
  const [gen, seed, mid] = qk.split('|'); const q = L.generateQuestion(gen, Number(seed));
  const shown = await page.evaluate(([g, s, m]) => window.__eduTest.showQuestion(g, Number(s), m), [gen, seed, mid]);
  if (!shown) { missing.push(`${gen} seed ${seed}: not shown`); continue; }
  try { await onceMore('a line or a question to show', () => page.waitForFunction(([p, v]) => window.__eduTest.screen === 'practice' && window.__eduTest.question && window.__eduTest.question.prompt === p && JSON.stringify(window.__eduTest.question.visual || null) === v, [q.prompt, JSON.stringify(q.visual || null)], { timeout: 15000 })); } catch (e) { missing.push(`${gen} seed ${seed}: did not show`); continue; }
  questionsShown += 1;
  if (parts.visual) await readPaper('.edu-paper-picture:not([data-explain-picture] .edu-paper-picture)', q.visual, `${gen} seed ${seed}`);
  if (parts.explain) {
    // The explanation's picture shows once the answer is checked: the right answer tapped, then Check answer.
    await page.evaluate((a) => { const b = [...document.querySelectorAll('button[data-choice]')].find((x) => x.getAttribute('data-choice') === a); if (b) b.click(); }, String(q.answer));
    await page.getByRole('button', { name: 'Check answer' }).click();
    try { await page.waitForSelector('[data-explain-picture] .edu-paper-picture', { timeout: 5000 }); } catch (e) { missing.push(`${gen} seed ${seed}: its explanation did not show`); continue; }
    await readPaper('[data-explain-picture] .edu-paper-picture', q.explainVisual, `${gen} seed ${seed}, its explanation`);
  }
}
// More Info's boxes (pass NF, EARMARKS A98): each planned question shown, its right answer tapped and checked, and its sheet opened from
// the More Info link; then each planned choice's drawing in its paper box is shot alone and read against the box's own color, read from
// the page. The page is scrolled to its top first and the sheet waited on until it rests (it places itself again 150 ms after it opens),
// since a drawing in the fixed sheet, shot from a scrolled page, came out a few pixels off, with a box's border in the shot.
const boxes = {}; const boxMissing = []; const boxColors = new Set(); let sheets = 0;
for (const [qk, list] of boxAsks) {
  const [gen, seed, mid] = qk.split('|'); const q = L.generateQuestion(gen, Number(seed));
  const shown = await page.evaluate(([g, s, m]) => window.__eduTest.showQuestion(g, Number(s), m), [gen, seed, mid]);
  if (!shown) { boxMissing.push(`${gen} seed ${seed}: not shown`); continue; }
  try { await onceMore('a line or a question to show', () => page.waitForFunction((p) => window.__eduTest.screen === 'practice' && window.__eduTest.question && window.__eduTest.question.prompt === p, q.prompt, { timeout: 15000 })); } catch (e) { boxMissing.push(`${gen} seed ${seed}: did not show`); continue; }
  const tapped = await page.evaluate((a) => { const b = [...document.querySelectorAll('button[data-choice]')].find((x) => x.getAttribute('data-choice') === a); if (b) b.click(); return !!b; }, String(q.answer));
  if (!tapped) { boxMissing.push(`${gen} seed ${seed}: no button for its answer`); continue; }
  try { await page.getByRole('button', { name: 'Check answer' }).click({ timeout: 5000 }); await page.waitForSelector('[data-more-info-link]', { timeout: 5000 }); await page.locator('[data-more-info-link]').first().click(); await page.waitForSelector('[data-more-info]', { timeout: 5000 }); } catch (e) { boxMissing.push(`${gen} seed ${seed}: its More Info did not open`); continue; }
  await page.evaluate(() => { window.scrollTo(0, 0); window.__sheetAt = null; window.__sheetStill = 0; });
  const rested = await page.waitForFunction(() => { const el = document.querySelector('[data-more-info]'); if (!el) return false; const r = el.getBoundingClientRect(); const at = [r.top, r.left, r.width, r.height].join(','); if (window.__sheetAt === at) window.__sheetStill += 1; else { window.__sheetAt = at; window.__sheetStill = 0; } return window.__sheetStill >= 6; }, null, { polling: 50, timeout: 8000 }).then(() => true).catch(() => false);
  if (!rested) { boxMissing.push(`${gen} seed ${seed}: its More Info never came to rest`); continue; }
  sheets += 1;
  for (const x of list) {
    // The choice's row (a wrong choice's, or the answer's), its paper box, and the drawings in the box, each tagged for its shot.
    const got = await page.evaluate(([tok, answer]) => { for (const e of document.querySelectorAll('[data-edge-i]')) e.removeAttribute('data-edge-i');
      const row = tok === answer ? document.querySelector('[data-more-info-right]') : [...document.querySelectorAll('[data-more-info-wrong]')].find((r) => r.getAttribute('data-more-info-wrong') === tok);
      const box = row && row.firstElementChild; if (!box) return null;
      const ds = [...box.querySelectorAll('svg, img')].filter((n) => !(n.parentElement && n.parentElement.closest('svg'))).map((n) => n.closest('[data-tray="0"]') || n); let n = 0;   // the empty tray by its rim, as on the paper (pass QQ)
      return { bg: getComputedStyle(box).backgroundColor, leaves: ds.map((d) => { d.setAttribute('data-edge-i', String(n)); return { i: n++, label: d.getAttribute('aria-label') || d.tagName.toLowerCase() }; }) };
    }, [x.token, String(q.answer)]);
    if (!got || !got.leaves.length) { boxMissing.push(`${gen} seed ${seed}: ${x.key} has no drawing in a box`); continue; }
    const bg = hexOf(got.bg); boxColors.add(bg); const subs = new Map(); for (const d of got.leaves) if (!subs.has(d.label)) subs.set(d.label, d);
    for (const [lab, d] of subs) { const b64 = await shoot(page, d.i, null, true); const r = b64 ? await readEdge(page, b64, [bg]) : null; const k = subs.size === 1 ? x.key : `${x.key} › ${lab}`;
      boxes[k] = r ? { share: r.shares[0], where: `${gen} seed ${seed}` } : null; if (!r) boxMissing.push(`${gen} seed ${seed}: ${k} was not shot`);
      // More Info's plant, once, on the first group of dots, which reads: its rim taken away, as it drew before pass NF, caught.
      if ((plantRim === null || plantRim >= BAR) && /^dots:/.test(x.key) && r && r.shares[0] >= BAR) { const p = await shoot(page, d.i, { strokes: 'none' }, true); const rp = p ? await readEdge(page, p, [bg]) : null; plantRim = rp ? rp.shares[0] : -1; } }
  }
}
// The bar's two cases: a square about 92 percent of whose edge reads, caught, and one about 96 percent, passed.
const paperNow = [...papers][0] || '#D9E6DC';
const lo = await readEdge(page, await square(page, SQUARE_MELT.low, INK, paperNow), [paperNow]); const hi = await readEdge(page, await square(page, SQUARE_MELT.high, INK, paperNow), [paperNow]);
const l = lo.shares[0]; const h = hi.shares[0]; barLow = l >= 0.9 && l < BAR ? l : -l; barHigh = h >= BAR && h < 0.99 ? h : -h;
await ctx.close(); await browser.close();
// The verdict: every drawing reads, as many as the code has, the plants caught and the near miss passed; since pass NF every diagram
// too, its guides aside and each guide a guide's look, every drawing in More Info's boxes, and the paper's palette, each plant caught.
const all = Object.values(read).filter((r) => r && r.share !== undefined); const rows = all.filter((r) => !r.diagram); const short = rows.filter((r) => r.share < BAR); const kindsRead = new Set(rows.map((r) => r.kind));
const dRows = all.filter((r) => r.diagram); const dShort = dRows.filter((r) => r.share < BAR); const dKinds = new Set(dRows.map((r) => r.kind));
const bRows = Object.values(boxes).filter((r) => r && r.share !== undefined); const bShort = Object.entries(boxes).filter(([, r]) => r && r.share < BAR);
const caught = (x) => typeof x === 'number' && x >= 0 && x < BAR;
// How many fall short in each kind, for a failure's report.
const byKind = (list) => list.reduce((o, r) => ({ ...o, [r.kind]: (o[r.kind] || 0) + 1 }), {});
ok(`every drawing a lesson's line or a question's own picture puts on the dark theme's paper reads at its edge, 3 to 1 or better on ${Math.round(BAR * 100)} percent of it against the paper (${rows.length} drawings of ${kindsRead.size} kinds, first shown on ${linesShown} lesson lines and ${questionsShown} questions) (pass NE, EARMARKS A92; the digital clock turned the paper's own colors, planted, caught; its dark outline melted into the paper with its body reading, passed; that outline at seven units wide, caught; a square reading about 92 percent of its edge caught and one about 96 percent passed)`,
  missing.length === 0 && unread.length === 0 && short.length === 0 && rows.length >= LEAST.drawings && kindsRead.size >= LEAST.kinds && plantTurned === true && nearMelted === true && plantWide === true && barLow > 0 && barHigh > 0,
  { missing: missing.slice(0, 6), unread: unread.slice(0, 4), short: short.map((r) => `${r.name} ${r.share.toFixed(3)} (${r.where})`).slice(0, 12), counts: [rows.length, kindsRead.size], plantTurned, nearMelted, plantWide, barLow, barHigh });
ok(`the paper is read from the page, not typed into the test (${[...papers].join(', ')}; every paper turned the dark theme's card color, ${PLANT_PAPER}, in the page, read as that color, and the digital clock caught on it)`, papers.size === 1 && [...papers].every((x) => /^#[0-9A-F]{6}$/.test(x)) && plantPaper === PLANT_PAPER && plantDark === true, { papers: [...papers], plantPaper, plantDark });
ok(`every kind of picture a lesson's line or a question shows is read as a drawing or a diagram or left out by name (${KINDS.length} kinds read as drawings and ${DIAGRAM_KINDS.length} as diagrams since pass NF; writing, a pair and a row left out; a pair planted with a half of a kind no list names, caught)`, unplaced.size === 0 && plantKind === true, { unplaced: [...unplaced].slice(0, 6) });
ok(`every diagram, chart, map and number line a lesson's line or a question puts on the dark theme's paper reads at its edge as a drawing does, its guides aside, 3 to 1 or better on ${Math.round(BAR * 100)} percent of it against the paper (${dRows.length} diagrams of ${dKinds.size} kinds) (pass NF, EARMARKS A98; the ray of light's deeper gold turned back to the light palette's gold, planted, caught at ${typeof plantSun === 'number' ? plantSun.toFixed(3) : plantSun})`,
  dShort.length === 0 && dRows.length >= LEAST.diagrams && dKinds.size >= LEAST.diagramKinds && caught(plantSun),
  { shortKinds: byKind(dShort), short: dShort.map((r) => `${r.name.slice(0, 80)} ${r.share.toFixed(3)} (${r.where})`).slice(0, 8), counts: [dRows.length, dKinds.size], plantSun });
ok(`every guide a diagram marks is a guide: a bare line no wider than ${GUIDE_WIDEST} unit, in a kind GUIDED names (${GUIDED.join(', ')}), hidden for the shot since it is drawn faint on purpose (${guidesRead} guides; pass NF; the first bar graph read with its guides shown fell short at ${typeof guidesShown === 'number' ? guidesShown.toFixed(3) : guidesShown}, so the guides are what the rule leaves out; a bar marked a guide, planted, caught; a guide line 1.2 units wide, planted, caught)`,
  badGuides.length === 0 && guidesRead >= LEAST.guides && caught(guidesShown) && plantGuideBar === 1 && plantGuideWide === 1,
  { badGuides: badGuides.slice(0, 6), guidesRead, guidesShown, plantGuideBar, plantGuideWide });
ok(`every drawing in More Info's paper boxes reads at its edge, 3 to 1 or better on ${Math.round(BAR * 100)} percent of it against the box, whose color is the lesson's paper's, read from the page (${bRows.length} drawings in ${sheets} sheets, every kind a box draws read or left out by name) (pass NF, EARMARKS A98; a box's dots with their rim taken away, as before pass NF, planted, caught at ${typeof plantRim === 'number' ? plantRim.toFixed(3) : plantRim})`,
  boxMissing.length === 0 && bShort.length === 0 && boxUnplaced.size === 0 && bRows.length >= LEAST.boxes && sheets >= LEAST.sheets && boxColors.size === 1 && [...boxColors][0] === [...papers][0] && caught(plantRim),
  { missing: boxMissing.slice(0, 6), short: bShort.map(([k, r]) => `${k} ${r.share.toFixed(3)} (${r.where})`).slice(0, 16), unplaced: [...boxUnplaced], counts: [bRows.length, sheets], boxColors: [...boxColors], plantRim });
ok(`a clock, a ten-frame and a fraction bar on the dark theme's paper draw in the light palette, wearing no color of the dark theme's own (${paletteRead} read; ${DARK_OWN.length} colors THEMES names for the dark theme alone, read from src/ui.jsx) (pass NF, EARMARKS A98; a clock's face filled with the dark theme's surface, ${DARK_SURFACE}, as it drew before pass NF, planted, caught)`,
  darkOwn.length === 0 && paletteRead >= LEAST.palette && DARK_OWN.length >= 20 && typeof plantPalette === 'number' && plantPalette >= 1,
  { darkOwn: darkOwn.slice(0, 6), paletteRead, plantPalette });
// Since pass OH's fix round: every where picture draws its things where its name says.
const sizeFaults = treeSizeFaults(trees); const swapped = Object.fromEntries(Object.entries(trees).map(([a, v]) => [a, { front: v.behind, behind: v.front }])); const sizePlant = treeSizeFaults(swapped).length;
ok(`every where picture draws its things where its name says (${whereRead} read, ${Object.keys(trees).filter((a) => trees[a].front && trees[a].behind).length} animals both by the tree and behind it): the first in a line nearest the pond, the pond on the side the line walks to, an animal in front of the tree after the trunk and one behind before it, drawn smaller and higher, and a top shelf toy above the bottom's, each in its place across, an animal behind drawn across the trunk, and a thing in a box, on a table, a bed or a chair or under it drawn there, by the thing's marked top (pass OH's fix round and round two's; planted, each caught: a line back to front ${wherePlant.line} faults, a line walking left unmirrored ${wherePlant.mirror}, the tree the wrong way round ${wherePlant.tree}, front and behind's sizes swapped ${sizePlant}, a thing moved from on to under or under to on ${wherePlant.onUnder}, a shelf toy moved one place across ${wherePlant.across}, an animal behind moved beside the trunk ${wherePlant.beside})`,
  whereBad.length === 0 && sizeFaults.length === 0 && whereRead >= LEAST.where && Object.keys(trees).filter((a) => trees[a].front && trees[a].behind).length === 4 && wherePlant.line > 0 && wherePlant.mirror > 0 && wherePlant.tree > 0 && sizePlant > 0 && wherePlant.onUnder > 0 && wherePlant.across > 0 && wherePlant.beside > 0,
  { bad: [...whereBad, ...sizeFaults].slice(0, 8), whereRead, wherePlant, sizePlant });
ok('no page errors along the way', errors.length === 0, errors);
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
