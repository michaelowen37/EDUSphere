// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// Every drawing on an answer tile reads at its edge (pass ND, EARMARKS A89, the screen read). Since pass MZ each pass measured the
// drawings its own new banks put on tiles (A83: the cat, the dog, the log, the moon...), never the whole course's, and in pass NC a
// tablet and a music note on two kindergarten banks read 1.25 and 1.03 to 1 on the dark theme's tile. In plain terms: every bank of
// every course is dealt at seeds 1 to 80, and every drawing it puts on an answer tile (a drawn icon, an animal, a feeling face, a
// colored shape or square, a coloring page's thumbnail, a shape, a solid, a die, a fair-shares picture, and since round one's code check
// a group of dots, a look of dots, a bar, a tower, a clock, a digital clock, tens, an array and writing as print) is shown on its tile in the
// real page, in the light theme and then the dark one, and shot alone, with every background up its ancestors made clear. Its edge is
// read against the theme's resting, right and wrong tiles (the tile's own colors, C.surface, C.greenSoft and C.claySoft), and since round
// two's code read its ruled-out tile, where a pre-reader's earlier wrong pick stays at full opacity after the answer (#EDEFEA, and in the
// dark theme #294035, since #2C4238, a hair lighter than the right tile, left the belt at 2.99 to 1 and three more drawings short): an edge pixel
// (opaque, within two device pixels of a clear one, at twice the size) reads on a tile when it, or an opaque pixel within eight device
// pixels of it (four on the screen, about two of the house's 3-unit outlines at a tile's 64 pixels, each 1.9 pixels), is 3 to 1 or better against
// the tile, since a dark outline on a dark tile melts into it and the eye takes the fill just inside it as the drawing's edge. A drawing
// reads when 95 percent of its edge reads on each of the four tiles. When this check was written 90 drawings fell short in one theme
// or both (107 of the 524 readings, 39 in the light theme and 68 in the dark; the camera's dark body on a dark tile read 0, the lake's
// pale land on a white one 0); pass ND edged every one, so every drawing is held to the bar and none waits. Its plant: the jar, which
// reads, its colors turned the tile's own, caught; and its near miss: the key's dark outline turned the dark tile's own color, its gold
// fill just inside reading, passed, as the eye reads it. Since round one's code check each threshold is pinned on both sides: R by the
// key's outline turned the dark tile's color at seven units wide, caught (at R 12 it would pass), beside the near miss above; the bar by
// two squares drawn in the page, one with a strip of its edge melted into the tile so about 92 percent reads (0.917, measured), caught, and one at about 96
// percent, passed. A blind spot, named: an edge pixel is opaque beside a clear one, so an edge that meets a translucent part (the sun's
// glow, a solid's soft shadow) is read where the opaque part ends. Only choice questions are read: an order question with pick draws
// the same icons, pictures, faces, items and shapes on its tiles, and at seeds 1 to 400 each of them is also on a choice tile.
// Since round three's screen read of pass NR it also reads the painted ink of a print question's drawings on their tiles, at two phone sizes
// in each theme, so that in Words all around us's "Which one has a word on it?" and "Which one has no words on it?" no answer stands out by
// its size (below, at INK_BANK), and since pass NX (EARMARKS L35) by its width too.
// Run: node tests/e2e/tile-edges.mjs, or one theme alone, as check.sh's steps 13k and 13y do since pass QW: --theme light, or --theme dark. Each
// theme reads every drawing, every container's level, every screen of the print question and of the story pictures, with the same floors and
// every plant in its own colors, so the two together read what the whole test reads.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
import { partsOf, onceMore, clockOf, drawn } from './steady.mjs';
const THEMES = partsOf('--theme', ['light', 'dark']); const clock = clockOf();
const G = execSync('npm root -g').toString().trim(); const { chromium } = createRequire(import.meta.url)(`${G}/playwright`);
const L = await import('../../src/logic.mjs');
let passed = 0, failed = 0; const ok = (name, cond, info) => { if (cond) { passed++; console.log('PASS - ' + name); } else { failed++; console.log('FAIL - ' + name + (info !== undefined ? '  ' + JSON.stringify(info).slice(0, 900) : '')); } };
// Every kind of answer a tile draws as a drawing (choiceFace in ui.jsx): until round one's code check the counted groups, the clocks, the
// writing and the looks of dots were left out as "read by their own checks", and none was; with them read, dots on a dark tile, bars on a
// light one and digital clocks on a dark one fell short.
const KINDS = ['few', 'sized',   // since pass RA: a group of one to five real things, and a thing at one of three sizes, in pre-K's grown banks
  'lined', 'jot',   // since pass QU (engineer C): kindergarten's first writing lessons, an animal doing something or somewhere, a child, or a thing two words tell about
  'coder',   // since pass QS (engineer T1): Tell and show's, First, next, then, last's and Do it again's parts, steps, patterns, loops and paths
  'icon', 'pic', 'face', 'item', 'swatch', 'art', 'shape', 'solid', 'dice', 'shares', 'dots', 'look', 'bar', 'tower', 'tens', 'array', 'clock', 'digital', 'print',
  'parts', 'fingers', 'things',   // since pass OE: the two parts, the hands and the blocks on an answer tile
  'sticks',   // since pass OF (engineer E1): the pieces of a shape, a group of sticks or a shape of sticks, on an answer tile
  'where',   // since pass OH (engineer E1): a thing alone, a thing at a place, a shelf of toys, an animal by a tree, on an answer tile
  'row',   // since pass OI (engineer E1): a row of four or six pieces (colored circles, green shapes, farm animals), on an answer tile
  'fill', 'hold',   // since pass OJ (engineer E1): a container full, empty, not full yet or spilling over, on an answer tile
  'weigh', 'scale',   // since pass OK (engineer E1): a thing to lift, or a balance tipped one way or level, on an answer tile
  'day',   // since pass OM (engineer E1): a thing in a day, or the sky in the morning or the afternoon, on an answer tile
  'graph',   // since pass OM (engineer E2): a picture graph, two or three rows of animals in squares, on an answer tile
  'sum',   // since pass OM (engineer E3): a story picture, ducks in a pond or birds on a branch and the ones that come or go, on an answer tile
  'real',   // since pass OM (engineer E4): a ball, a block, a drum, a party hat and the other real things shaped like the solids, on an answer tile
  'shade',   // since pass OM (engineer E5): a toy, a toy's shadow on a wall, a toy or a tree and its shadow on the floor or grass, on an answer tile
  'stall',   // since pass QT (engineer BU): Earning money's to Borrow, lend and make's stand, prices, jars, days and workers
  'nature',   // since pass QR (engineer S2): a living thing or a thing that is not, a plant, a need, a spot in the sun or shade, or something hot or cold, on an answer tile
  'guard',   // since pass QS (engineer H3): Health's helpers, portions, emergencies, belts, bubbles, places, tools and medicines, People who help us stay healthy's to Medicine's
  'sky', 'weather', 'seen', 'life', 'needs', 'earth', 'care', 'civic', 'music', 'active', 'doit', 'craft', 'shop', 'made', 'stage',   // made since pass PP (engineer PA2): a line, a part, an artwork or a way to make it on an answer tile; music since pass PP (engineer PB1): a thing to play, Stavros playing or still, a beat or a row of them on an answer tile; stage since pass PP (engineer PB3): a thing in a game, a worker, a part of a story, a part acted out or a page on an answer tile, each on its light card; active since pass PP (engineer PC1): a child on the move or balancing, a part of a body, a thing that tips, a footprint or the chalk path; doit since pass PP (engineer PC2): a person in a move, a move of a job, what happened or a row of moves on an answer tile; shop since pass OO (engineer EC2): a store, a thing, a step or a person on an answer tile; civic since pass OO (engineer EC4): a flag, Kerensa, a thing to vote on or three friends' votes on an answer tile; earth since pass OO (engineer EB1): a tub, a tipped pail or a use on an answer tile; care since pass OO (engineer EB2): a place outdoors, a thing, a bin or a thing used again on an answer tile; craft since pass OO (engineer EB3): a thing to build with, a tool or a thing built on an answer tile; needs since pass OO (engineer EA5): a pet, a plant, a need, a shelter or a toy on an answer tile; life since pass OO (engineer EA4): a living thing at a step of its life on an answer tile; seen since pass OO (engineer EA2): a thing seen closely on an answer tile;  weather since pass ON (engineer E2): a day's weather, a season or a thing on an answer tile; sky since pass OM (engineer E6): the sun, the moon, a cloud, the stars, or a day or night sky, on an answer tile
  'dance',   // since pass PP (engineer PB2): a music, a person moving to it or a thing that moves like it, on an answer tile
  'well',   // since pass QS (engineer H2): a night, a step, somebody moving, a day, a food or a body on an answer tile
  'fuel',   // since pass PP (engineer PC3): a food, a body, a heart or a lunch on an answer tile
  'tool',   // since pass OO (engineer EA1): a science tool, a cup, a thermometer, a rolled ribbon or a thing seen small or big, on an answer tile
  'tryit',   // since pass OO (engineer EA3): a try, a thing in the tub of water or a thing alone, on an answer tile
  'place',   // since pass OO (engineer EC3): a place at school, land or water, a model, a landmark, a room's photo or its map, on an answer tile
  'making',   // since pass PP (engineer PA1): an art material, what it made, or a thing glued or laid down, on an answer tile
  'handy',   // since pass PP (engineer PC4): a hand and what it does, a step that keeps us clean or a moment of the day, on an answer tile
  'safely',   // since pass PP (engineer PC5): a slide, a swing, a place in a school or what a child does there, on an answer tile
  'compare', 'openline',   // pass QV (engineer E6): a sign, two numbers and the sign between them, or an open number line
  'cents',   // pass QV (engineer E11): a coin or a group of coins, on an answer tile
  'bundle',   // pass QV (engineer E1): ten frames, bundles of ten sticks with loose ones, and a hundred square with strips and single squares
  'teens',   // since pass QQ (engineer KC4): a group past ten, a full ten frame and its loose ones, on an answer tile
  'fix',   // since pass OO (engineer EB4): a problem, a thing to try, a bridge, a change or a step, on an answer tile
  'friendart', 'learntool',   // since pass PP (engineer PA3): a friend's art, a hand or a friend by it, and a tool or a thing people did not make, on an answer tile
  'folk',   // since pass OO (engineer EC1): a person, a picture of two people, or a family's food, music, clothes or day, on an answer tile
  'tray', 'tenframe',   // since pass QQ (engineer KC1): a tray of dots, or an empty one, and a ten frame, on an answer tile
  'skylab',   // since pass QR (engineer S1): a thing and its light, a wall, a time of day, a weather chart or picture, or a thing the wind moves, on an answer tile
  'measure',   // since pass QV (engineer E4): a thing over units, on a ruler or in order, on an answer tile
  'chart',   // since pass QV (engineer E10): a clock, tally marks, a T-chart or a bar graph
  'lay', 'sorted',   // since pass QQ (engineer KC8): two ribbons, two towers, or shapes sorted into trays, on an answer tile
  'serve',   // since pass QT (engineer CA): Rules at home, at school and in town's to We vote's rules, helpers, workers, votes and ages
  'howto',   // since pass QU (engineer F): a step of a job, a kind of page, a part of the plan for finding out, a way to show an answer, a book or a place to look
  'page',   // since pass QU (engineer B): a true book's page with a ring around a part of it, a tablet page's words, picture or sound, or a kind of book
  'hearth',   // since pass QT (engineer CB): Needs first's, Families alike and different's and Technology's things, families, traditions and tools
  'atlas',   // since pass QT (engineer CE): Over, under, near and far's to Land, water and weather's places, maps, globes and houses
  'money',   // since pass QT (engineer EC): Needs, wants and choices' to Trading and markets' coins, jars, banks, stores and workers
  'yarn',   // since pass QV (engineer S2): old tales, stages, two tellers and a poem's lines, each in its own frame
  'folio',   // since pass QV (engineer S4): signs, pages, books and rings, each in its own frame
  'memo',   // since pass QV (engineer W4): comment cards, letters, places to look and book covers, each in its own frame
  'twin',   // since pass QX (engineer YF): a word's two meanings, a thing undone, plates, signs, things in the air and things that stand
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
  'move'];   // since pass ON (engineer E1): a thing still or moving, pushed, pulled or stopped far or close, on an answer tile
const BAR = 0.95;
// Each theme's resting, right and wrong tiles, read from the page itself (round one's screen read: typed into the test, a changed greenSoft
// or claySoft would have been measured against the old color and passed): a resting tile's background, then a wrong tap and Check answer,
// the tile tapped, then Try again, the right tap and Check answer, the answer's tile, and since round two's code read the wrong tile once
// more, ruled out, as a pre-reader's earlier wrong pick stays after the answer. Its plant: every tile turned a grey in the page, read
// as that grey, and the jar read against it, caught.
const TILES = {};
const hexOf = (rgb) => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(String(rgb)); return m ? '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('').toUpperCase() : null; };
const tilesOf = async (page) => {
  const q = await page.evaluate(() => window.__eduTest.question); const wrong = q.choices.find((c) => c !== q.answer);
  const bg = (tok) => page.evaluate((t) => { const b = [...document.querySelectorAll('button[data-choice]')].find((x) => x.getAttribute('data-choice') === t); return b ? getComputedStyle(b).backgroundColor : null; }, tok);
  const resting = hexOf(await bg(wrong));
  await page.locator(`button[data-choice="${wrong}"]`).click(); await page.getByRole('button', { name: 'Check answer' }).click(); await page.waitForTimeout(600); const wrongTile = hexOf(await bg(wrong));
  const again = page.getByRole('button', { name: 'Try again', exact: true }); if (await again.count()) { await again.first().click(); await page.waitForTimeout(300); }
  await page.locator(`button[data-choice="${q.answer}"]`).click(); await page.getByRole('button', { name: 'Check answer' }).click(); await page.waitForTimeout(600); const right = hexOf(await bg(q.answer));
  const ruled = hexOf(await bg(wrong));
  return [resting, right, wrongTile, ruled];
};
const TILE_QUESTION = ['p3-sort-red-blue', 11];
// The counts the code has (as the fold check's FLOORS): how many drawings the banks put on tiles, read in each theme.
// Since pass OM (its full records read, from fix engineer FX2's run alone on commit 9f6992c, December 21, 2026, 572 seconds) 1,405
// drawings in each theme, the count that run read, where pass OI's 978 had stood through passes OJ and OK.
// Since pass ON (engineer M1, its run alone on the merged tree of the pass's four science lessons, December 22, 2026) 1,450.
// EDGES_COURSES=<course ids, comma-separated> reads only those courses' lessons and questions, for a focused look (pass QW's screen read); it pins no floor,
// so a whole run alone counts as the check.
const ONLY = (process.env.EDGES_COURSES || '').split(',').map((x) => x.trim()).filter(Boolean); const COURSES_READ = ONLY.length ? L.COURSES.filter((c) => ONLY.includes(c.id)) : L.COURSES;
const FLOORS = { drawings: 3000 };   // 1450 through pass QT; the whole run read 6,786 drawings in pass QU (reader TB), and the floor counts one theme; 978 since pass OI (engineer E1), read alone on its copy (December 14, 2026: 978 drawings in each theme, Copy the pattern's and Copy it again's rows of pieces and their colored circles, green shapes and farm animals on answer tiles); 906 since pass OH (engineer E1), read alone on its copy (December 14, 2026, 395 seconds: 906 drawings in each theme, In, on and under's, Above, below, next to and between's and First, last, in front and behind's pictures with the rest); 819 since pass OF's fix round, read alone by its fix engineer on the fixed tree (17:24 to 17:32, December 8, 2026: 819 drawings in each theme, Make a shape's and Build a shape's sticks with the rest), where the floor had stood at 701 though engineer E1 read 819; 701 since round three's fixes of pass NR, the sitting dog (dog~sit) on Words all around us's tiles, read alone by the fix engineer after its fixes; 700 since pass NR, its two print lessons putting six more drawings on tiles (the milk carton, the cubby's name, the open door, the teacher's empty hands, the love note and the closed box of crayons; read alone after round three's fixes, the ripple read having found the floor still pass NP's); 694 since pass NP, its six lessons putting 31 more drawings on tiles (read alone after round three's fixes); 663 since pass NM, its three lessons putting six more drawings on tiles (read alone after round three's fixes); 262 when the check was written, 416 since round one's code check read every kind, 424 since pass NE, 432 since pass NF's new tile drawings (Hear it in a word's and A104's pictures, and Look and write's marks), 468 since pass NI's (Q, V and Y's six pictures, and Write your name's names in print, each order a try can take); 657 since pass NK, whose lessons put 189 more on tiles, the apple among them for the first time (it read 19.4 percent of its edge at 3 to 1 on the dark tiles until it took a light outline there), and round three's whole read of RULES-AUDIT found the floor still pass NI's
const LEAST = ONLY.length ? 0 : FLOORS.drawings;   // the floor a run holds: none for a focused look
// Where each drawing first shows on a tile: a bank, a seed and its module, and the questions that show them all.
// A kind of drawing no list above names is not skipped in silence: it is kept here and fails below (pass RA, whose few and sized went unread).
const where = new Map(); const unplacedKinds = new Map();
for (const c of COURSES_READ) for (const m of c.modules) for (const g of [...new Set(m.generators || [])]) for (let s = 1; s <= 80; s++) {
  let q; try { q = L.generateQuestion(g, s); } catch (e) { continue; }
  if (!q || q.type !== 'choice' || !Array.isArray(q.choices)) continue;
  for (const ch of q.choices) { const t = String(ch); const k = /^([a-z]+):/.exec(t); if (!k) continue; if (!KINDS.includes(k[1])) { if (/^[a-z]+:\S/.test(t)) unplacedKinds.set(k[1], g); continue; } const key = t.split('#')[0]; if (!where.has(key)) where.set(key, { gen: g, seed: s, mid: m.id, token: t }); }
}
const byQ = new Map(); for (const [key, w] of where) { const qk = w.gen + '|' + w.seed + '|' + w.mid; if (!byQ.has(qk)) byQ.set(qk, []); byQ.get(qk).push({ key, token: w.token }); }
// The painted ink of a print question's drawings (pass NR, round three's screen read, its MUST FIX 2). In plain terms: every tile of a
// question that shows a print drawing draws its picture in a box of one size (84 pixels, 69 on a short phone), but the ink inside the box
// differed: in Words all around us's "Which one has a word on it?" and "Which one has no words on it?" the print drawings stood 55 to 63
// pixels tall at 69 and the tree, the ball and the dog's face 36 to 48, so the answer was the one tall or the one short picture on all 2,000
// of seeds 1 to 2,000, and by its painted area the largest or the smallest on most. Here every screen that bank deals at seeds 1 to 2,000
// (each set of choices with its answer) is shown at 375 by 667 and at 320 by 568, in each theme, with the test page's margin taken off as
// the product has none, and each tile's drawing is shot alone, its box and the tile made clear as the edges' shots are, and read from its
// pixels: its height (the rows a pixel at least half opaque stands in), its width, and its painted area (every such pixel), in screen
// pixels. Over seeds 1 to 2,000, in each size and theme, the answer may be the one tallest picture, the one widest (since pass NX, EARMARKS
// L35), or the one largest by painted area or by the box its ink fills, where the question asks which one has a word on it, or the one
// shortest, narrowest or smallest where it asks which one has none, on no more than 45 percent of screens (chance is about a third); and the
// same the other way round, the tallest, widest or largest where it asks which one has none, since a cue that turned around would single
// out the answer as well. Plants, put in the page on a screen with the tree and the dog in each size and theme, those two tiles read again
// and the 2,000 seeds scored with their ink: the tree without its growth (PRINT_TILE_GROW in ui.jsx), the dog's face (as a tile in another
// bank draws it) in the sitting dog's place, and both, each caught. Until pass NX the width was read and held by no measure (pass NR's last
// short read found the answer the widest or narrowest its kind gives on 432 of 2,000 screens, 21.6 percent, and the other way on 667, 33.4,
// in every size and theme); it is held at the same 45 percent, since those reads sit inside it as the other three measures' do. Its plant,
// on a screen with the stop sign and the cubby (two of the answers where it asks for a word), in each size and theme: those two drawn
// WIDE_PLANT times as wide and as many times less tall about their middle, so their painted area and their box's area stay as they were
// and only their width and height move, read again and the 2,000 seeds scored with their ink, caught by the width alone (past the bound,
// the other three measures inside it both ways); its near miss, the same drawn WIDE_NEAR times as wide, passed by the live verdict; and,
// so the plant's own condition can fail, the same two drawn WIDE_PLANT times as wide at their own height, caught by more than the width
// (their painted area and their box's area grow with it), so a plant like that one proves nothing about the width's own bound.
const INK_BANK = 'p3-around-has'; const INK_MODULE = 'words-all-around'; const INK_SIZES = [[375, 667], [320, 568]]; const INK_BOUND = 0.45;
const inkKey = (q) => `${q.choices.slice().sort().join(',')}>${q.answer}`;
const INK_SEEDS = (() => { const first = new Map(); for (let s = 1; s <= 2000; s++) { const k = inkKey(L.generateQuestion(INK_BANK, s)); if (!first.has(k)) first.set(k, s); } return [...first.values()]; })();
const inkRead = {}; const inkPlant = {}; const inkWide = {};
// Adding to's and Taking away's four make tiles, two by two (round one's OPA-SS1, pass OM, fix engineer FXA): each story picture of a place
// alone (sum:bird3) as wide as its tile's inside allows, at each phone size. In plain terms: the child counts two to five birds or ducks on
// these tiles, and at 320 by 568 the picture drew 99 pixels wide in a tile of 123 (its inside 119), the birds about 11 pixels each, since
// the tile kept ten pixels of padding a side. Read: the picture's width over the tile's inside (its width less its border), at the first
// three seeds of each bank that draw birds and the first three that draw ducks (SUM_SEEDS; since round two's FA-C10, fix engineer FX2:
// seeds 1 to 6, read until then, all drew birds, so no pond tile was read), at least SUM_FILL. Its plant: the tile's old ten pixels a
// side put back in the page, which is the past mistake's own drawing (99 at 320, 127 at 375), at the first bird seed and the first duck
// seed, caught.
const SUM_BANKS = [['p4-add-make', 'adding-to-5'], ['p4-take-make', 'taking-from-5']]; const SUM_FILL = 0.92; const sumRead = []; const sumPlant = [];
const sumThing = (g, s) => (/^sum:(bird|duck)/.exec(L.generateQuestion(g, s).choices[0]) || [])[1];
const SUM_SEEDS = Object.fromEntries(SUM_BANKS.map(([g]) => { const by = { bird: [], duck: [] }; for (let s = 1; s <= 400 && (by.bird.length < 3 || by.duck.length < 3); s++) { const t = sumThing(g, s); if (t && by[t].length < 3) by[t].push(s); } return [g, [...by.bird, ...by.duck]]; }));
const sumFill = (page) => page.evaluate(() => { const tiles = [...document.querySelectorAll('button[data-choice^="sum:"]')]; if (tiles.length !== 4) return null;
  return Math.min(...tiles.map((t) => { const svg = t.querySelector('svg[data-sum]'); return svg ? svg.getBoundingClientRect().width / t.clientWidth : 0; })); });
// The width's plant and its near miss: how much wider the stop sign and the cubby are drawn, and as many times less tall (pass NX, above);
// drawn WIDE_PLANT times as wide at their own height, they are the plant that is not the width's alone.
const WIDE_PLANT = 1.2; const WIDE_NEAR = 1.05; const WIDE_TILES = ['icon:sign~stop', 'icon:cubby~name'];
// The reading, in the page: a shot of one drawing (a PNG, its background clear) and the share of its edge that reads on each tile.
const readEdge = (page, b64, tiles) => clock.of('read', page.evaluate(async ([png, tl]) => {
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
}, [b64, tiles]));
// The drawing on its tile, every background up its ancestors made clear (put back after the shot), shot alone at twice the size.
const shoot = async (page, token, plant = null) => {
  const handle = await page.evaluateHandle(([tok, pl]) => { const b = [...document.querySelectorAll('button[data-choice]')].find((e) => e.getAttribute('data-choice') === tok); if (!b || !b.firstElementChild) return null; const f = b.firstElementChild;
    window.__edgeWas = []; for (let e = f; e; e = e.parentElement) { window.__edgeWas.push([e, e.getAttribute('style')]); e.style.setProperty('background', 'transparent', 'important'); e.style.setProperty('box-shadow', 'none', 'important'); if (e !== f) e.style.setProperty('border-color', 'transparent', 'important'); }   // the tile's border too (pass QV, the screen read): a wide scene reaches it, and its pale line was read as the drawing's edge; the drawing's own border stays, since an empty tray is nothing else
    window.__edgeWas.push([document.documentElement, document.documentElement.getAttribute('style')]); document.documentElement.style.setProperty('background', 'transparent', 'important');
    // A plant: every color of the drawing turned the tile's own ({ all: color }), or only its outlines ({ strokes: color }), with every fill turned one color where fills names it.
    if (pl) { window.__edgePlant = [...f.querySelectorAll('*')].map((n) => [n, n.getAttribute('fill'), n.getAttribute('stroke'), n.getAttribute('stroke-width')]); for (const n of f.querySelectorAll('*')) { if ((pl.all || pl.fills) && n.getAttribute('fill') && n.getAttribute('fill') !== 'none') n.setAttribute('fill', pl.all || pl.fills); const st = pl.all || pl.strokes; if (n.getAttribute('stroke') && n.getAttribute('stroke') !== 'none') { n.setAttribute('stroke', st); if (pl.width) n.setAttribute('stroke-width', String(pl.width)); } } }
    return f; }, [token, plant]);
  const el = handle.asElement(); if (!el) return null;
  const png = await clock.of('shoot', onceMore(`the picture of ${token}`, () => el.screenshot({ omitBackground: true, animations: 'disabled' })));
  await page.evaluate(() => { for (const [e, s] of window.__edgeWas || []) { if (s === null) e.removeAttribute('style'); else e.setAttribute('style', s); } delete window.__edgeWas;
    for (const [n, f, s, w] of window.__edgePlant || []) { if (f === null) n.removeAttribute('fill'); else n.setAttribute('fill', f); if (s === null) n.removeAttribute('stroke'); else n.setAttribute('stroke', s); if (w === null) n.removeAttribute('stroke-width'); else n.setAttribute('stroke-width', w); } delete window.__edgePlant; });
  return png.toString('base64');
};
// A tile's drawing alone for its ink (the print question's check above): its svg, every background up its ancestors made clear and put back
// after, as shoot does. A plant changes only what it puts back: ungrow takes the growth's transform off the drawing and sets it again after;
// markup hides the drawing and draws another in its box (the old dog's face, as another tile drew it), then takes it away, so the nodes the
// page's own code keeps are never replaced; and since pass NX wide, [across, down], draws the drawing that many times as wide and that many
// times as tall about the box's middle (a transform on its own first node, put back after): [WIDE_PLANT, 1 / WIDE_PLANT] keeps its painted
// area and its box's area as they were.
const shootInk = async (page, token, plant = null) => {
  const handle = await page.evaluateHandle(([tok, pl]) => { const b = [...document.querySelectorAll('button[data-choice]')].find((e) => e.getAttribute('data-choice') === tok); const svg = b && b.querySelector('svg'); if (!svg) return null;
    window.__inkWas = []; for (let e = svg; e; e = e.parentElement) { window.__inkWas.push([e, e.getAttribute('style')]); e.style.setProperty('background', 'transparent', 'important'); e.style.setProperty('box-shadow', 'none', 'important'); }
    window.__inkWas.push([document.documentElement, document.documentElement.getAttribute('style')]); document.documentElement.style.setProperty('background', 'transparent', 'important');
    window.__inkUndo = [];
    if (pl && pl.ungrow) for (const g of svg.querySelectorAll('[data-print-grow]')) { const t = g.getAttribute('transform'); g.removeAttribute('transform'); window.__inkUndo.push(() => g.setAttribute('transform', t)); }
    if (pl && pl.wide) { const own = svg.firstElementChild; const t = own.getAttribute('transform'); own.setAttribute('transform', 'translate(50 50) scale(' + pl.wide[0] + ' ' + pl.wide[1] + ') translate(-50 -50)' + (t ? ' ' + t : ''));
      window.__inkUndo.push(() => { if (t === null) own.removeAttribute('transform'); else own.setAttribute('transform', t); }); }
    if (pl && pl.markup) { const own = svg.firstElementChild; const was = own.getAttribute('style'); own.style.display = 'none'; const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = pl.markup; svg.appendChild(g);
      window.__inkUndo.push(() => { g.remove(); if (was === null) own.removeAttribute('style'); else own.setAttribute('style', was); }); }
    return svg; }, [token, plant]);
  const el = handle.asElement(); if (!el) return null;
  const png = await clock.of('shoot', onceMore(`the picture of ${token}`, () => el.screenshot({ omitBackground: true, animations: 'disabled' })));
  await page.evaluate(() => { for (const f of window.__inkUndo || []) f(); delete window.__inkUndo; for (const [e, s] of window.__inkWas || []) { if (s === null) e.removeAttribute('style'); else e.setAttribute('style', s); } delete window.__inkWas; });
  return png.toString('base64');
};
// The ink of one shot, in screen pixels: its height and width (the rows and columns holding a pixel at least half opaque) and its painted
// area (how many such pixels), each divided by the device's pixels to a screen pixel.
const readInk = (page, b64) => (b64 ? page.evaluate(async (png) => {
  const img = new Image(); img.src = 'data:image/png;base64,' + png; await img.decode();
  const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0);
  const { data, width: W, height: H } = cx.getImageData(0, 0, img.width, img.height); const d = window.devicePixelRatio || 1; let n = 0; let x0 = W; let x1 = -1; let y0 = H; let y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] >= 128) { n += 1; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return n ? { w: (x1 - x0 + 1) / d, h: (y1 - y0 + 1) / d, area: n / (d * d) } : null;
}, b64) : null);
const browser = await chromium.launch();
// The level each container on a tile is drawn to, as drawn (its data-level), beside the one table in logic.mjs says (oj1DrawnLevel): since
// pass OJ's second fix round (fix engineer FB; round two's lesson read, its S5: the screen drawing a tile at six tenths of the table's level,
// or a pre-K 3 level by its square root, passed the rules test, which reads the screen's code for its calls and not what it draws).
const levelRead = [];
const levelFaults = (lv) => levelRead.flatMap((r) => { const m = /^(fill|hold):([a-z]+)-([a-z]+)$/.exec(r.key); const want = lv(m[1], m[2], m[3]); return r.drawn.length === 1 && r.drawn[0][0] === m[2] && Math.abs(r.drawn[0][1] - want) < 0.001 ? [] : [`${r.theme} ${r.key} drawn ${JSON.stringify(r.drawn)}, the table ${want.toFixed(4)}`]; });
// Each theme's own plants (pass QW: until then the dark theme alone had them, so a light part would have proved nothing about itself).
const errors = []; const read = {}; const plants = Object.fromEntries(THEMES.map((t) => [t, { turned: null, melted: null, wide: null, barLow: null, barHigh: null, tiles: null, grey: null, ruled: null }]));
// A square drawn in the page, white (on the light theme's tiles a dark green, since pass QW) on a clear ground with a strip of its top edge (from its left corner, this many pixels long, deeper than
// R) painted the theme's resting tile's own color, as a PNG: the bar's two cases (round one's code check).
// The ruled-out tile's plant in each theme: a grey that reads on the page's four tiles, and a shade for the fourth on which it does not (in the dark
// theme the old ruled-out tile, 3.07 to 1 on the page's and 2.97 on it; in the light one a tile a little darker than the page's).
const RULED = { dark: { grey: '#868686', old: '#2C4238' }, light: { grey: '#828282', old: '#DFE1DC' } };
const SQUARE_INK = { dark: '#FFFFFF', light: '#1F3A30' }; const KEY_FILL = { dark: null, light: '#3A2A10' };
const SQUARE_MELT = { low: 70, high: 34 };
const square = (page, melt, tile, ink) => page.evaluate(([m, t, c]) => { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 240; const cx = cv.getContext('2d'); cx.fillStyle = c; cx.fillRect(20, 20, 200, 200); cx.fillStyle = t; cx.fillRect(20, 20, m, 14); return cv.toDataURL('image/png').split(',')[1]; }, [melt, tile, ink]);
for (const theme of THEMES) { const plant = plants[theme];
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, reducedMotion: 'reduce' });
  await ctx.addInitScript((t) => { try { localStorage.setItem('edusphere_v1_theme', t); } catch (e) { /* none */ } }, theme);
  const page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(new URL('./page.html', import.meta.url).href);
  const screenIs = (n) => onceMore(`the ${n} screen in the ${theme} theme`, () => page.waitForFunction((x) => window.__eduTest && window.__eduTest.screen === x, n, { timeout: 15000 }));
  // A question shown and finished drawing itself: until pass QW a fixed 150 milliseconds, read beside this to give the same pictures.
  const showOne = async (g, s, m) => { const shown = await clock.of('show', page.evaluate(([a, b, c]) => window.__eduTest.showQuestion(a, b, c), [g, s, m])); if (shown) { await clock.of('show', screenIs('practice')); await clock.of('wait', drawn(page)); } return shown; };
  const tap = async (name) => { const b = page.getByRole('button', { name, exact: true }); if (await b.count()) { await b.first().click({ force: true }); await page.waitForTimeout(250); } };
  await screenIs('welcome'); await page.getByRole('button', { name: 'Create account', exact: true }).first().click(); await screenIs('educator-setup');
  await page.fill('input[placeholder="PIN"]', '2468'); await page.fill('input[placeholder="PIN again"]', '2468'); await page.fill('input[placeholder="This device\'s name"]', 'Edges'); await page.selectOption('select[aria-label="Your state"]', 'TX');
  await page.getByRole('button', { name: 'Create account', exact: true }).click(); await screenIs('educator-pick'); await page.waitForTimeout(400);
  for (const n of ['Skip tour', 'Later', 'Got it']) await tap(n);
  await page.getByLabel('Walk through early years').first().click({ force: true }); await screenIs('overview'); await page.waitForTimeout(300);
  await page.evaluate(([g, s]) => window.__eduTest.showQuestion(g, s), TILE_QUESTION); await screenIs('practice'); await page.waitForTimeout(300); TILES[theme] = await tilesOf(page);
  { const tag = await page.addStyleTag({ content: 'button[data-choice] { background: #8A9086 !important; }' }); await page.evaluate(([g, s]) => window.__eduTest.showQuestion(g, s), TILE_QUESTION); await screenIs('practice'); await page.waitForTimeout(300);
    const planted = await tilesOf(page); await tag.evaluate((n) => n.remove()); plant.tiles = planted.every((h) => h === '#8A9086') ? planted : false; }
  for (const [qk, list] of byQ) {
    const [gen, seed, mid] = qk.split('|');
    if (!(await showOne(gen, Number(seed), mid))) { for (const x of list) read[theme + ' ' + x.key] = null; continue; }
    for (const x of list) { if (/^(?:fill|hold):/.test(x.key)) levelRead.push({ theme, key: x.key, drawn: await page.evaluate((tok) => { const b = [...document.querySelectorAll('button[data-choice]')].find((e) => e.getAttribute('data-choice') === tok); return b ? [...b.querySelectorAll('[data-oj1-pot]')].map((g) => [g.getAttribute('data-oj1-pot'), Number(g.getAttribute('data-level'))]) : []; }, x.token) });
      const b64 = await shoot(page, x.token); read[theme + ' ' + x.key] = b64 ? await readEdge(page, b64, TILES[theme]) : null;
      // The plant, once a theme: the jar, which reads, its every color turned the resting tile's own, caught.
      if (plant.turned === null && x.key === 'icon:jar') { const p = await shoot(page, x.token, { all: TILES[theme][0] }); const r = p ? await readEdge(page, p, TILES[theme]) : null; plant.turned = !!r && Math.min(...r.shares) < BAR;
        // The tiles' plant: the jar, which reads on the page's tiles, read against the grey the page was made to show, caught.
        const g = plant.tiles && b64 ? await readEdge(page, b64, plant.tiles) : null; plant.grey = !!g && Math.min(...g.shares) < BAR; }
      // The near miss, once a theme: the key's outline turned the tile's own color, its fill just inside (gold on the dark tile, a dark brown on the
      // light one, where gold itself would not read), read as reading.
      if (plant.melted === null && x.key === 'icon:key') { const p = await shoot(page, x.token, { strokes: TILES[theme][0], fills: KEY_FILL[theme] }); const r = p ? await readEdge(page, p, TILES[theme]) : null; plant.melted = !!r && Math.min(...r.shares) >= BAR;
        // The second plant, R's other side: the key's outline turned the tile's color at seven units wide, wider than R reaches past, caught.
        const w = await shoot(page, x.token, { strokes: TILES[theme][0], fills: KEY_FILL[theme], width: 7 }); const rw = w ? await readEdge(page, w, TILES[theme]) : null; plant.wide = !!rw && Math.min(...rw.shares) < BAR; } }
  }
  // The ruled-out tile's plant, once a theme (RULED, above; in the dark theme round two's code read): a plain grey square, 3.07 to 1 on the page's ruled-out tile and
  // 2.97 on the old one, #2C4238, so it reads on the page's four tiles and is caught with the old one in the fourth's place. Until pass QU the
  // drawing was the seat belt, which left every tile in pass QS, so the plant was never read and the check failed with nothing wrong.
  { const grey = await page.evaluate((c) => { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 240; const cx = cv.getContext('2d'); cx.fillStyle = c; cx.fillRect(20, 20, 200, 200); return cv.toDataURL('image/png').split(',')[1]; }, RULED[theme].grey);
    const now = await readEdge(page, grey, TILES[theme]); const old = await readEdge(page, grey, [...TILES[theme].slice(0, 3), RULED[theme].old]); plant.ruled = Math.min(...now.shares) >= BAR && Math.min(...old.shares) < BAR; }
  // The bar's two cases, once a theme: a square about 92 percent of whose edge reads (0.917), caught, and one about 96 percent (0.962), passed.
  { const lo = await readEdge(page, await square(page, SQUARE_MELT.low, TILES[theme][0], SQUARE_INK[theme]), TILES[theme]); const hi = await readEdge(page, await square(page, SQUARE_MELT.high, TILES[theme][0], SQUARE_INK[theme]), TILES[theme]);
    const l = Math.min(...lo.shares); const h = Math.min(...hi.shares); plant.barLow = l >= 0.9 && l < BAR ? l : -l; plant.barHigh = h >= BAR && h < 0.99 ? h : -h; }
  // The print question's ink (round three's screen read of pass NR), after the edges: the old dog's face as a tile draws it in this theme
  // (for the plant), then every screen of the bank at each phone size, with the test page's margin taken off.
  const dogAt = where.get('icon:dog'); let oldDog = null;
  if (dogAt && await showOne(dogAt.gen, Number(dogAt.seed), dogAt.mid)) {
    oldDog = await page.evaluate(() => { const b = [...document.querySelectorAll('button[data-choice]')].find((e) => e.getAttribute('data-choice') === 'icon:dog'); const s = b && b.querySelector('svg'); return s ? s.innerHTML : null; }); }
  await page.addStyleTag({ content: 'body { margin: 0 !important; }' });
  for (const [w, h] of INK_SIZES) {
    await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(300); const cfg = `${theme} ${w}x${h}`;
    for (const seed of INK_SEEDS) {
      if (!(await showOne(INK_BANK, seed, INK_MODULE))) continue;
      const q = L.generateQuestion(INK_BANK, seed); const tiles = {};
      for (const c of q.choices) tiles[c] = await readInk(page, await shootInk(page, c));
      inkRead[`${cfg} ${inkKey(q)}`] = tiles;
      if (!inkWide[cfg] && WIDE_TILES.every((c) => q.choices.includes(c))) { inkWide[cfg] = { plant: {}, near: {}, flat: {} };
        for (const c of WIDE_TILES) { inkWide[cfg].plant[c] = await readInk(page, await shootInk(page, c, { wide: [WIDE_PLANT, 1 / WIDE_PLANT] })); inkWide[cfg].near[c] = await readInk(page, await shootInk(page, c, { wide: [WIDE_NEAR, 1 / WIDE_NEAR] }));
          inkWide[cfg].flat[c] = await readInk(page, await shootInk(page, c, { wide: [WIDE_PLANT, 1] })); } }
      if (!inkPlant[cfg] && q.choices.includes('icon:tree') && q.choices.includes('icon:dog~sit')) inkPlant[cfg] = { tree: await readInk(page, await shootInk(page, 'icon:tree', { ungrow: true })), dog: oldDog ? await readInk(page, await shootInk(page, 'icon:dog~sit', { markup: oldDog })) : null };
    }
    for (const [g, m] of SUM_BANKS) for (const seed of SUM_SEEDS[g]) {
      if (!(await showOne(g, seed, m))) continue;
      const r = await sumFill(page); if (r !== null) sumRead.push([`${cfg} ${g} seed ${seed} ${sumThing(g, seed)}`, r]);
      if ((seed === SUM_SEEDS[g][0] || seed === SUM_SEEDS[g][3]) && r !== null) { const tag = await page.addStyleTag({ content: 'button[data-choice^="sum:"] { padding-left: 10px !important; padding-right: 10px !important; }' }); await page.waitForTimeout(150);
        sumPlant.push([cfg, await sumFill(page)]); await tag.evaluate((n) => n.remove()); }
    }
  }
  await ctx.close();
}
await browser.close();
// The verdict: every drawing reads in each theme read, as many as the code has, its plants caught and its near miss passed. perPart counts what a
// check reads over the themes as if both were read, so one floor holds the whole test and each of its parts (a part reads half).
const barLow = Math.min(...THEMES.map((t) => plants[t].barLow || 0)); const barHigh = Math.min(...THEMES.map((t) => plants[t].barHigh || 0));
const every = (f) => THEMES.every((t) => f(plants[t], t)); const perPart = (n) => (n * 2) / THEMES.length; const themeWords = THEMES.length === 2 ? 'both themes' : `the ${THEMES[0]} theme`;
const lowest = (k) => (read[k] ? Math.min(...read[k].shares) : null);
const keys = Object.keys(read); const missing = keys.filter((k) => !read[k]);
const short = keys.filter((k) => read[k] && lowest(k) < BAR);
const perTheme = (t) => keys.filter((k) => k.startsWith(t + ' ') && read[k]).length;
ok(`every drawing a bank puts on an answer tile reads at its edge, 3 to 1 or better on ${Math.round(BAR * 100)} percent of it against the resting, right, wrong and ruled-out tiles, in ${THEMES.map((t) => `the ${t} theme (${perTheme(t)} drawings)`).join(' and ')} (pass ND, EARMARKS A89; the key's outline turned the tile's color at seven units wide, caught; a square reading about 92 percent of its edge caught and one about 96 percent passed; the jar turned the tile's own colors, planted, caught, and the key's outline melted into the tile with its fill reading, passed, in ${themeWords})`,
  missing.length === 0 && short.length === 0 && THEMES.every((t) => perTheme(t) >= LEAST) && every((p) => p.turned === true && p.melted === true && p.wide === true) && barLow > 0 && barHigh > 0,
  { missing: missing.slice(0, 6), short: short.map((k) => k + ' ' + lowest(k).toFixed(3)).slice(0, 12), counts: THEMES.map(perTheme), plants });
// The levels: every container on a tile drawn where the table says, in both themes; its plant, the readings set against the table with
// pre-K 3's not full yet drawn full, caught (the source plants, the screen's level times six tenths and pre-K 3's by its square root, each
// caught by this check alone in pass OJ's second fix round, their logs in its report).
const levels = perPart(levelRead.length); const levelBad = levelFaults(L.oj1DrawnLevel); const levelPlant = levelFaults((k, p, lv) => (k === 'fill' && lv === 'half' ? 1 : L.oj1DrawnLevel(k, p, lv))).length > 0;
ok(`every container on an answer tile is drawn to the level the one table in logic.mjs gives (oj1DrawnLevel, read from each drawing's data-level), ${levelRead.length} tiles in ${themeWords} (since pass OJ's second fix round; pre-K 3's not full yet planted as drawn full, caught)`, levels >= 100 && levelBad.length === 0 && levelPlant, { levelBad: levelBad.slice(0, 6), n: levelRead.length, levelPlant });
const tileSet = (t) => Array.isArray(TILES[t]) && TILES[t].length === 4 && TILES[t].every((h) => /^#[0-9A-F]{6}$/.test(h)) && new Set(TILES[t]).size === 4;
ok(`each theme's resting, right, wrong and ruled-out tiles are read from the page, not typed into the test (${THEMES.map((t) => `${t} ${(TILES[t] || []).join(', ')}`).join('; ')}; every tile turned grey in the page, read as that grey, and the jar caught on it; since round two's code read a grey square that reads on the page's four tiles read against another ruled-out tile, ${THEMES.map((t) => RULED[t].old).join(' and ')}, planted, caught)`, THEMES.every(tileSet) && every((p) => Array.isArray(p.tiles) && p.grey === true && p.ruled === true), { TILES, plants });
// The print question's ink: in each size and theme, over seeds 1 to 2,000, how often the answer is the one extreme its question's kind gives
// (and the other way round), by its height, its painted area, the box its ink fills and, since pass NX, its width, each seed scored with the
// ink read on its own screen; then the same with each plant's ink in the tree's or the dog's place.
const INK_MEASURES = { height: (v) => v.h, 'painted area': (v) => v.area, 'box area': (v) => v.w * v.h, width: (v) => v.w };
const inkRates = (cfg, swap = {}) => { const r = Object.fromEntries(Object.keys(INK_MEASURES).map((m) => [m, [0, 0]])); let n = 0; let unread = 0;
  for (let s = 1; s <= 2000; s++) { const q = L.generateQuestion(INK_BANK, s); const t = inkRead[`${cfg} ${inkKey(q)}`]; const ink = (c) => swap[c] || (t && t[c]);
    if (!t || q.choices.some((c) => !ink(c))) { unread += 1; continue; } n += 1; const big = !/no words/.test(q.prompt); const ai = q.choices.indexOf(q.answer);
    for (const [m, f] of Object.entries(INK_MEASURES)) { const vals = q.choices.map((c) => f(ink(c))); const a = vals[ai]; const o = vals.filter((_, i) => i !== ai); const most = o.every((x) => a > x); const least = o.every((x) => a < x);
      if (big ? most : least) r[m][0] += 1; if (big ? least : most) r[m][1] += 1; } }
  return { n, unread, r }; };
const inkCfgs = THEMES.flatMap((t) => INK_SIZES.map(([w, h]) => `${t} ${w}x${h}`));
const inkNow = Object.fromEntries(inkCfgs.map((c) => [c, inkRates(c)]));
const inkWorst = (x) => Math.max(...Object.values(x.r).flat()) / (x.n || 1); const inkNatural = (x) => Math.max(...Object.values(x.r).map((v) => v[0])) / (x.n || 1);
const PLANTS = { 'the tree without its growth': (p) => ({ 'icon:tree': p.tree }), "the dog's face": (p) => ({ 'icon:dog~sit': p.dog }), 'both': (p) => ({ 'icon:tree': p.tree, 'icon:dog~sit': p.dog }) };
const inkPlanted = Object.fromEntries(inkCfgs.map((c) => [c, Object.fromEntries(Object.entries(PLANTS).map(([k, f]) => [k, inkPlant[c] && inkPlant[c].tree && inkPlant[c].dog ? inkRates(c, f(inkPlant[c])) : null]))]));
const inkPct = (k, n) => `${k} (${Math.round((1000 * k) / (n || 1)) / 10}%)`;
const inkLine = (c) => `${c.replace(/ (\d+)x(\d+)$/, ' $1 by $2')}: ${Object.entries(inkNow[c].r).map(([m, [a, b]]) => `${m} ${inkPct(a, inkNow[c].n)}, the other way ${b}`).join('; ')}`;
const inkPlants = inkCfgs.map((c) => Object.entries(inkPlanted[c]).map(([k, x]) => (x ? `${k} ${Math.round(1000 * inkNatural(x)) / 10}%` : `${k} not read`)).join(', ')).join(' | ');
ok(`no answer of a print question stands out by its painted ink (pass NR, round three's screen read, MUST FIX 2): in Words all around us's which one has a word on it, or none, every tile's drawing read from its pixels on all ${INK_SEEDS.length} screens of seeds 1 to 2,000, the answer is the one tallest, widest or largest where the question asks for a word, and the one shortest, narrowest or smallest where it asks for none, on at most ${Math.round(INK_BOUND * 100)} percent of the 2,000, and the other way round too (${inkCfgs.map(inkLine).join('; ')}); the old drawings put back in the page, the tree without its growth, the dog's face in the sitting dog's place and both, each caught in every size and theme (its worst way: ${inkPlants})`,
  inkCfgs.every((c) => inkNow[c].n === 2000 && inkNow[c].unread === 0 && inkWorst(inkNow[c]) <= INK_BOUND) && Object.keys(inkRead).length === INK_SEEDS.length * inkCfgs.length && INK_SEEDS.length >= 30
    && inkCfgs.every((c) => Object.values(inkPlanted[c]).every((x) => x && inkNatural(x) > INK_BOUND)),
  { now: Object.fromEntries(inkCfgs.map((c) => [c, inkNow[c]])), read: Object.keys(inkRead).length, plants: inkPlants });
// The width's plant, its near miss and the plant that is not the width's alone, each scored over the 2,000 seeds with its two drawings' ink
// in their places, in every size and theme: the plant trips the width alone (past the bound, the other three measures inside it both
// ways), the near miss passes the live verdict, and the drawings drawn wider at their own height are caught by more than the width.
const inkWideRates = Object.fromEntries(inkCfgs.map((c) => [c, inkWide[c] && WIDE_TILES.every((t) => inkWide[c].plant[t] && inkWide[c].near[t] && inkWide[c].flat[t]) ? { plant: inkRates(c, inkWide[c].plant), near: inkRates(c, inkWide[c].near), flat: inkRates(c, inkWide[c].flat) } : null]));
const widthAlone = (x) => !!x.r.width && Math.max(...x.r.width) / (x.n || 1) > INK_BOUND && Object.entries(x.r).filter(([m]) => m !== 'width').every(([, v]) => Math.max(...v) / (x.n || 1) <= INK_BOUND);
const wideWord = (x) => (x.r.width ? 'width ' + inkPct(Math.max(...x.r.width), x.n) : 'no width measure') + ', the worst of the other three ' + inkPct(Math.max(...Object.entries(x.r).filter(([m]) => m !== 'width').flatMap(([, v]) => v)), x.n);
const wideList = (k) => inkCfgs.map((c) => c + ': ' + (inkWideRates[c] ? wideWord(inkWideRates[c][k]) : 'not read')).join('; ');
ok(`no answer of a print question stands out by its width either (pass NX, EARMARKS L35): the ink check holds each drawing's width at the same ${Math.round(INK_BOUND * 100)} percent, and the stop sign and the cubby drawn ${WIDE_PLANT} times as wide and as many times less tall, their painted area and their box's area as they were, are caught by the width alone in every size and theme (${wideList('plant')}), and drawn ${WIDE_NEAR} times as wide, passed (${wideList('near')}); drawn ${WIDE_PLANT} times as wide at their own height they are caught, and not by the width alone, so that plant would prove nothing of its own (${wideList('flat')})`,
  inkCfgs.every((c) => inkWideRates[c] && ['plant', 'near', 'flat'].every((k) => inkWideRates[c][k].n === 2000) && widthAlone(inkWideRates[c].plant) && inkWorst(inkWideRates[c].near) <= INK_BOUND && inkWorst(inkWideRates[c].flat) > INK_BOUND && !widthAlone(inkWideRates[c].flat)),
  { wide: inkWideRates });
const sumScreens = perPart(sumRead.length); const sumPlants = perPart(sumPlant.length); const sumLow = sumRead.length ? Math.min(...sumRead.map((x) => x[1])) : 0;
ok(`Adding to's and Taking away's four make tiles each draw their story picture at least ${Math.round(SUM_FILL * 100)} percent of the tile's inside wide, at 375 by 667 and 320 by 568 in ${themeWords} (round one's OPA-SS1, pass OM: ${sumRead.length} screens, the lowest ${sumLow.toFixed(3)}; the tile's old ten pixels a side put back, ${sumPlant.map((x) => `${x[0]} ${x[1] === null ? 'unread' : x[1].toFixed(3)}`).join(', ')}, caught)`,
  sumScreens >= 40 && sumLow >= SUM_FILL && ['bird', 'duck'].every((t) => perPart(sumRead.filter((x) => x[0].endsWith(` ${t}`)).length) >= 20) && sumPlants >= 16 && sumPlant.every((x) => x[1] !== null && x[1] < SUM_FILL), { low: sumRead.filter((x) => x[1] < SUM_FILL).slice(0, 6), plant: sumPlant });
ok('every kind of drawing a bank puts on an answer tile is on the list this test reads (pass RA)', unplacedKinds.size === 0, [...unplacedKinds]);
ok('no page errors along the way', errors.length === 0, errors);
console.log(clock.line('the tile edges'));
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;   // never process.exit(): it can drop the last lines of a piped stdout (2026-09-23)
