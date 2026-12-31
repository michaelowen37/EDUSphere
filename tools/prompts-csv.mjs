// The Wise Human. Copyright (c) 2026. Source-available; not for reuse. See LICENSE.md.
// The art ledger as a spreadsheet for painting sessions (2026-09-23, Mikey; in Leonardo until pass OG, in the Gemini app since,
// MODEL below): one row per serial with the serial, where it goes,
// the scene, the prompt to paste, the character sheets to attach, the bans and the status. Since pass MK the rows come in the
// order Mikey paints them, with the model, the settings and each character reference's name (generationOrder, below).
//
// Since pass MC the prompt is ready for Nano Banana 2, the model Mikey paints with in Leonardo. That model has no negative prompt
// (Leonardo's page for it lists none), so the ledger's negative prompt would never reach it. Mikey: "Yeah, let's fold into the
// prompt." foldPrompt turns each row's bans into closing sentences of the prompt, said the way Google advises for this model:
// "Use positive framing: Describe what you want, not what you don't want (e.g. "empty street" instead of "no cars")." (The
// ultimate Nano Banana prompting guide, Google Cloud Blog, March 6, 2026, which covers Nano Banana 2.) So the sentences describe
// the picture as it should be: wordless, told through shapes and color, crisp outlines on white, sunlight from beyond the
// frame. A picture card, a poster or a mural still shows its drawing: "every surface plain and unmarked", the first wording,
// would have blanked the cards a story turns on (the story check's second read, pass MC). None of them says no, not, never or without (the ledger test reads them).
// Hands and skin are said only where the subject names a person, since the model draws what the words name and a clock's hands
// or a fox's face are not a person's. A ban this file does not know is kept word for word in a last "Do not include" sentence,
// so nothing is ever dropped (the ledger test holds those at none). The character-sheet note (Character: C1.) leaves the prompt
// for its own column, since Nano Banana 2 takes the sheet as an image reference and might letter the note into the picture.
// A long story's pictures all carry its character's note, even a picture of a jar of soil, so the column names the sheet only
// when the scene shows a person: attached to a scene with no one in it, a sheet would put the character there.
// A row EARMARKS A6 lists, a picture that asks for drawn letters, words or numerals, carries the status "Re-plan first (A6)",
// since its folded prompt would ask for the writing and forbid it at once. docs/ART-REQUESTS.md keeps both columns as they are.
// Since pass ML two of Mikey's answers live here too. Q42, "relax it for scene words only, from grade 3 up.": a picture from
// grade 3 up may carry a few large words that belong to its scene (a sign, a shop's name, a book's cover, a jersey), written in
// its prompt in double quotes and spelled out in its check note; its bans say 'text other than the scene words', and the fold
// names those words as the only writing (SCENE_WORDS_BAN, sceneWords). Q44, "run the trial, then move them if they pass": five
// coloring pages are painted first on Nano Banana 2.1 and on Lucid Origin, and the coloring pages move to Lucid Origin, painted
// last, unless the trial fails (COLORING_TRIAL, modelFor, trialRows); since Q145 (pass OG) the trial and the pages are on Nano
// Banana 3 in the Gemini app, each level's pages in its own coloring style (COLORING_STYLES).
// Since pass OG the paintings are made with Nano Banana 3 in the Gemini app, for which Google documents no negative prompt either,
// so the fold stands; each prompt also opens by naming the references it uploads and ends by asking for its shape (MODEL, below).
// Run: node tools/prompts-csv.mjs > docs/LEONARDO-PROMPTS.csv, and since pass NJ node tools/prompts-csv.mjs --build 1 > docs/LEONARDO-PROMPTS-EARLY.csv
import { readFileSync } from 'node:fs';
import { MODULES, getCourse, GRADES, gradeLabel, MAPS } from '../src/logic.mjs';
import { levelOf } from './coloring-levels.mjs';

// The bans the ledger uses, grouped, each group with the sentence that says it.
const WRITING = ['text', 'words', 'letters', 'labels', 'numbers', 'logos', 'watermark', 'signature'];
const HANDS = ['extra fingers', 'extra limbs', 'deformed hands'];
const LINE_ART = ['shading', 'gray fill', 'color', 'gradients'];
const MAP_BANS = ['borders', 'country lines', 'state lines', 'roads', 'cities', 'flags'];
// Bans a single page carries, each with its own sentence (the flower page D4, the rocket D5, the butterfly D6), said as what the
// page shows: these pages stand in for things that questions ask about, so a stray flower or star matters.
const ONE_PAGE = { 'many flowers': 'This single flower is the only one on the page.', bouquet: null, stars: 'The sky is clear apart from the round moon.', flowers: 'The only plants are the leafy bush and the grass.' };
// Scene words (Mikey's answer to Q42, pass ML: "relax it for scene words only, from grade 3 up."). In plain terms: a picture
// for grade 3 or older may show a few large words that belong to its scene, such as the words on a shop's sign, a book's cover
// or a jersey. The prompt writes each one in double quotes, the way Leonardo's prompt guide asks for words in a picture (short,
// under about 25 characters), and the scene's check note spells it out, so the painting is read letter by letter before it is
// saved and painted again if a letter is wrong. Such a row's bans say this instead of 'text, words, letters'. A word that
// teaches, or that a question asks for (a letter in a reading lesson, a numeral, a count, a clock, a label on a diagram, a
// map's names), is never a scene word: the app draws it, where it is always right, can be read aloud and changes without
// repainting. Pre-K to grade 2 keep the old rule whole, since their lessons teach letters by their shapes to children learning
// to read. The ledger test holds every part of this.
export const SCENE_WORDS_BAN = 'text other than the scene words';
export const SCENE_WORDS_FROM = '3';   // the first grade whose pictures may carry scene words
// The words a prompt puts in double quotes, in order (only scene words are ever quoted in a prompt).
export const sceneWords = (text) => [...String(text).matchAll(/"([^"]+)"/g)].map((m) => m[1]);
// A list said as people say it: "A", "A and B", "A, B and C".
const listOf = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const KNOWN = new Set([...WRITING, ...HANDS, ...LINE_ART, ...MAP_BANS, ...Object.keys(ONE_PAGE), 'blurry', 'photorealistic skin', 'photorealism', 'jagged lines', 'broken outlines', 'tiny details', 'crowded scene', 'background scenery', 'sun', 'text other than the two letters', 'extra letters', SCENE_WORDS_BAN]);
// A person in the subject (the words before "Style:"). The hands and skin sentences go only where a person is drawn, because
// Nano Banana 2 draws what the words name: told about hands, a clock or a fox might grow some. So the test leans toward
// leaving a person out (a missed person only loses one helpful sentence) and reads these words. Since Mikey's answer to Q133
// (pass NY, November 23, 2026: "Q133 - A") the same reading also gives a story row of the ten subjects the table gives no words of
// their own Reading's words where it finds a person and Science's where it finds none (tools/stories/batch.py's style_for), so a
// missed person costs a scene its look too; a reader checked it on those 1,446 rows in pass NY, and the words and catches it found
// are marked "(pass NY, the person reader)" below:
// - a person by kind, role or tie (a boy, a coach, a class cheering, a crossing guard, a finger tracing a line). Pronouns are
//   left out, since his, her and its also name animals and things, and so are names (a prompt says "a boy", as the ledger asks);
// - a mother, father, family or baby, unless an animal follows it (a mother duck) or "its" comes before it;
// - a class or a team, only when it does something (a class singing, the whole class at the zoo, a small team at laptops),
//   not a class garden, a team name or vowel teams;
// - a hand, unless it is a clock's (the short hand, the hour hand, a clock's two hands) or the word means something else
//   (hand-drawn, by hand);
// - a face, only a person's (his face, her face, their faces), never a clock face, a cliff face, a cube's flat face or a
//   drawn smiling face;
// - a person named in a label (sorted by artist) does not count, and neither does a person's thing (a grown-up's big shoe, a
//   child's drawing), unless it is a part of the body (a little boy's toes), nor an angle's neighbors.
// The accuracy check's second read (pass MC) found the possessive: a counted picture of exactly two shoes had been told about
// hands and bodies.
const PEOPLE = 'boys?|girls?|m[ae]n|wom[ae]n|child|children|schoolchildren|kids?|baby|babies|infants?|toddlers?|teens?|teenagers?|' +
  'persons?|people|humans?|grown-ups?|adults?|parents?|grandparents?|students?|teachers?|graders?|mom|moms|mother|dad|dads|father|' +
  'grandma|grandmother|grandpa|grandfather|family|daughters?|sons?|siblings?|friends?|classmates?|farmers?|ranchers?|cowboys?|' +
  'vaqueros?|doctors?|nurses?|dentists?|surgeons?|patients?|workers?|technicians?|engineers?|builders?|carpenters?|crowd|guests?|' +
  'customers?|shoppers?|cashiers?|clerks?|tellers?|bankers?|merchants?|traders?|sellers?|buyers?|vendors?|shopkeepers?|owners?|' +
  'riders?|fishers?|fishermen|colonists?|settlers?|pioneers?|immigrants?|guards?|knights?|lords?|weavers?|players?|scientists?|' +
  'researchers?|assistants?|soldiers?|airmen|king|queen|chef|cooks?|bakers?|pilots?|sailors?|captains?|lookouts?|coach|coaches|' +
  'drivers?|artists?|sisters?|brothers?|uncle|aunt|cousins?|neighbors?|rangers?|firefighters?|officers?|sheriffs?|astronauts?|' +
  'explorers?|climbers?|hikers?|campers?|president|governor|mayor|judges?|jurors?|lawyers?|lawmakers?|senators?|citizens?|voters?|' +
  'members?|statesm[ae]n|historians?|professors?|principals?|librarians?|docents?|tutors?|counselors?|volunteers?|strangers?|' +
  'readers?|writers?|authors?|reporters?|photographers?|architects?|illustrators?|vets?|musicians?|singers?|drummers?|dancers?|' +
  'athletes?|runners?|swimmers?|crew|audience|priests?|monks?|friars?|nuns?|painters?|coders?|grocers?|interns?|registrars?|' +
  'paramedics?|sonographers?|families|new hires?|insurance agents?|someone|anyone|fingers?|thumbs?|hands?|faces?|class|teams?|' +
  'cardiologists?|mail carriers?|toy makers?|apprentices?|electricians?|scouts?|wife|wives|husbands?|' +   // pass MF, the picture check
  // Pass NY, the person reader (Q133): people its rows name that the list had not, and the ones that decide no row yet.
  'directors?|conservators?|bookkeepers?|psychologists?|economists?|experts?|questioners?|teammates?|listeners?|orators?|' +
  'villagers?|pharmacists?|dispatchers?|detectives?|scoutmasters?|receptionists?|narrators?|landlords?|lifeguards?|nieces?|' +
  'nephews?|grandsons?|granddaughters?|grandchildren|tentmates?|millers?|nutritionists?|harbor masters?|everyone|everybody|' +
  'classes|bands?|speakers?|crowded|managers?|officials?|helpers?|guides?|clubs?|groups?|figures?|parade|legs|conductors?|visitors?';
const PERSON = new RegExp(`\\b(${PEOPLE})\\b`, 'gi');
const ANIMALS = 'duck|ducks|ducklings?|hen|hens|bird|birds|cat|cats|dog|dogs|fox|foxes|cow|cows|calf|calves|horse|horses|foal|' +
  'sheep|lambs?|goat|goats|bear|bears|cubs?|deer|rabbit|rabbits|frog|frogs|fish|whale|whales|owl|owls|pig|pigs|elephant|' +
  'elephants|lion|lions|wolf|wolves|bee|bees|ant|ants|turtle|turtles|penguin|penguins|seal|seals|monkey|monkeys|mouse|mice|' +
  'squirrel|squirrels|swan|swans|goose|geese|chicken|chickens|chicks?|robin|robins|spider|spiders|snail|snails|butterfly|' +
  'butterflies|beaver|beavers|otter|otters|koala|koalas|kangaroo|kangaroos|puppy|puppies|kitten|kittens|hamsters?';
const ANIMAL_AFTER = new RegExp(`^\\s+(of\\s+)?(an?\\s+)?(${ANIMALS})\\b`, 'i');
const CLOCK_HAND = /\b(short|long|hour|minute|second|big|little)\s+(dark\s+|black\s+|thin\s+|red\s+)?$/i;
const BODY_AFTER = /^['’]s\s+(\w+\s+){0,2}(hands?|fingers?|thumbs?|toes|feet|foot|face|faces|arms?|legs?|knees?|shoulders?|head|hair|eyes|nose|mouth|ears?|lap|palms?|smile|cheeks?|wrists?)\b/i;
export function hasPerson(subject) {
  // A label is no one drawn: sorted by artist, and since the person reader (pass NY) a letter signed by three students, a chart by
  // student, and a card's written lines ("A card with three lines: ... tell someone ..."), up to a clause that sets something beside
  // the card ("beside a girl reading it"; round two's code read of pass NY).
  const text = subject.replace(/\b(labeled|marked|sorted|grouped) by \w+/gi, '').replace(/\bsigned by\s+(\w+\s+){0,2}\w+/gi, '')
    .replace(/\bby students?\b(?=\s*(,|$))/gi, '').replace(/\blines:.*?(?=,\s*(beside|with|while|as|and|near|by)\s+(a|an|the|his|her|their)\b|$)/i, '');
  const clock = /\bclocks?\b|\bwatch(es)?\b/i.test(text);
  for (const m of text.matchAll(PERSON)) {
    const w = m[0].toLowerCase(); const after = text.slice(m.index + m[0].length); const before = text.slice(0, m.index);
    // A mother duck, its family, a baby bird: an animal's.
    if (/^(mother|father|family|mom|dad|parents?|baby|babies)$/.test(w) && (ANIMAL_AFTER.test(after) || /\bits\s+$/i.test(before))) continue;
    // A family kitchen or a family photo: no one in it.
    if (w === 'family' && /^\s+(kitchen|log|photo|photos|tree|room|car|recipe|farm|business|name|garden|home|house|messages?|texts?|chat|calendar)\b/i.test(after)) continue;
    // A class or a team doing something counts; a class garden, a team name or vowel teams do not.
    if (w === 'class' && !/^(\s+(\w+ing|at|with|of|on|in|ready)\b|\s*[,.]|\s*$)/i.test(after)) continue;
    if (/^teams?$/.test(w) && !/^\s+(\w+ing|at|with|of|on|in|ready)\b/i.test(after)) continue;
    // A clock's hands, and hand-drawn or by hand.
    if (/^hands?$/.test(w) && (CLOCK_HAND.test(before) || (clock && /\b(two|its|both|the clock's|with)\s+(dark\s+|black\s+|thin\s+|red\s+)?$/i.test(before)) || /^-/.test(after) || /\bby\s+$/i.test(before))) continue;
    // Patient as a scene's mood (pass NY, every story row's mood after its subject's words: "curious and patient", "patient and
    // hopeful"), not a patient in a clinic; after a, the, one or the like it is still a person, as in "a young patient".
    if (w === 'patient' && (/\b(and|yet)\s+$/i.test(before) || /^\s+(and|yet)\b/i.test(after)) && !/\b(a|an|the|one|each|every|another|his|her|their|our|my|your)\s+(\w+\s+)?$/i.test(before)) continue;
    // A word joined to the next by a hyphen names a thing, not a person (a child-sized plate, a man-made lake; pass MF, the
    // picture check's second read: P62's plate drew a hands sentence).
    if (/^-\w/.test(after)) continue;
    // Pass NY, the person reader (Q133). Names in a list are no one drawn (a list of ten thousand customers, a list of people
    // quoted, but not a mom holding a list of chores: a word like a or the begins someone new; round two's code read), nor are a
    // plant's children (a row of tall bean children) or the planning words on a speech's card (audience, occasion, purpose).
    if (/\blist of\s+((?!(with|beside|and|in|on|at|by|near|under|over|from|a|an|the|his|her|their|my|your|our)\b)\w+\s+){0,3}$/i.test(before)) continue;
    if (/^child(ren)?$/.test(w) && /\b(bean|pea|plant|seed|corn)\s+$/i.test(before)) continue;
    if (w === 'audience' && /^,\s+occasion\b/i.test(after)) continue;
    // Everyone laughing is people; everyone in a thought bubble's words or on a label is not.
    if (/^every(one|body)$/.test(w) && (/:\s+$/.test(before) || /\b(labeled|says|saying|reads|reading)\s+$/i.test(before))) continue;
    // Classes, clubs and groups count only when they do something (two classes on a rug, a robotics club counting money, a group
    // practicing), as a class or a team does; never a group chat, a food group or a club roster.
    if (w === 'classes' && !/^(\s+(\w+ing|at|with|of|on|in|ready)\b|\s*[,.]|\s*$)/i.test(after)) continue;
    if (/^(clubs?|groups?)$/.test(w) && !/^\s+\w+ing\b/i.test(after)) continue;
    // A band is its players when it plays, listens or votes, or is a marching, school or mariachi band; never a rubber band, a
    // band of color or silt, or a band room.
    if (/^bands?$/.test(w) && (/\b(rubber|wrist|head|hair|arm|waist)\s*$/i.test(before) || !(/\b(marching|mariachi|school|brass|jazz|rock|steel)\s+$/i.test(before) || /^\s+(\w+ing|parades|plays|takes|turns|marches)\b/i.test(after)))) continue;
    // A speaker at a lectern is a person; a device's speaker is not (its speaker, a small round speaker, into the speaker, on
    // speaker, a speaker pushing sound waves or glowing), nor a written dialogue's new speaker.
    if (/^speakers?$/.test(w) && (/\b(its|round|little|on|new|into (a|the)|to the|near a)\s+$/i.test(before) || /^\s+(pushing|glowing|showing|starts)\b/i.test(after))) continue;
    // A crowded hall, street or cafeteria is full of people; a crowded page, sum or skyline is not.
    if (w === 'crowded' && !/^\s*,?\s*(\w+\s+){0,2}(rooms?|halls?|cafeterias?|streets?|squares?|markets?|meetings?|stations?|bus|buses|trains?|steamships?|classrooms?|gyms?|auditoriums?|stadiums?|churches|church|plazas?|platforms?|hallways?|beach|parks?|playgrounds?|sidewalks?|subways?|stores?|shops?|courtrooms?)\b/i.test(after)) continue;
    // A manager, an official, a helper, a guide, a figure, a parade, legs, a conductor and visitors are people but for their
    // second meanings: a password manager; an official map or seal; helper nineteen, a chart's label; a voter guide, a guide dog
    // or guide words; a welded figure or export figures (a figure counts when it speaks, stands or walks); a parade drum or float
    // (a parade counts after the or a); a table's, a dog's or a tadpole's legs (legs count when running, walking, kicking or
    // dancing, since his legs may be a dog's); a lifeguard chair; a conductor of heat; visitors on a scoreboard (home and
    // visitors, visitors 2) or per visitor.
    if (/^managers?$/.test(w) && /\b(password|file|task|download)\s+$/i.test(before)) continue;
    if (/^officials?$/.test(w) && /^\s+(seal|map|maps|document|documents|record|records|letter|letters|rules?|name|names|language|flag|state|stamp|website|portrait|photo|forms?|report|count|vote|results?|policy|title)\b/i.test(after)) continue;
    if (/^helpers?$/.test(w) && /^\s+(\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\b/i.test(after)) continue;
    if (/^guides?$/.test(w) && (/\b(voter|school|finished|study|field|style|user|pocket|printed|tv)\s+$/i.test(before) || /^\s+(dogs?|words|books?|ropes?|lines?|pages?)\b/i.test(after))) continue;
    if (/^figures?$/.test(w) && !/^\s+(speaking|talking|standing|sitting|walking|waving|waiting|watching|listening|cheering|clapping|dancing|marching|running)\b/i.test(after)) continue;
    if (w === 'parade' && (!/\b(the|a)\s+$/i.test(before) || /^\s+(floats?|routes?|drums?|maps?|posters?)\b/i.test(after))) continue;
    if (w === 'legs' && !/\b(running|walking|kicking|dancing)\s+$/i.test(before)) continue;
    if (/^lifeguards?$/.test(w) && /^\s+(chairs?|stands?|towers?|stations?)\b/i.test(after)) continue;
    if (/^conductors?$/.test(w) && (/\b(good|poor|electric|electrical|copper|metal|heat)\s+$/i.test(before) || /^\s+of\s+(heat|electricity)\b/i.test(after))) continue;
    if (/^visitors?$/.test(w) && (/\b(home\s+(and\s+)?|per\s+)$/i.test(before) || /^\s+\d/.test(after))) continue;
    // A person's thing is not a person (a grown-up's big shoe), though a person's hand, toes or face is.
    if (/^['’]s\b/.test(after) && !BODY_AFTER.test(after)) continue;
    if (/^neighbors?$/.test(w) && /\bits\s+$/i.test(before)) continue;
    // A face is a person's only when it is his, her or their face.
    if (/^faces?$/.test(w) && !/\b(his|her|their|your|someone's|person's)\s+$/i.test(before)) continue;
    return true;
  }
  return false;
}

// The words of a ledger prompt that say what the picture is not ("no lily flowers", "not touching it"). Google's guide for the model
// asks for what the picture is instead ("empty street" instead of "no cars"), so the ledger test holds the number of such prompts
// as a ceiling that only falls: the picture check rewrites them as it reads each grade's rows (EARMARKS A13).
export function saysNot(prompt) {
  const body = String(prompt).replace(/\s*Character: [C\d, ]+\.\s*$/, '');
  const m = body.match(/[^,.]*\b(no|not|never|without)\b[^,.]*/i);
  return m ? m[0].trim() : null;
}

// The prompt for the Nano Banana models (2 from pass MC, 2.1 from pass MK, 3 from pass OG) and the character sheets its note named.
export function foldPrompt(prompt, negative) {
  const bans = String(negative || '').split(',').map((x) => x.trim()).filter(Boolean);
  const has = (x) => bans.includes(x);
  const note = /\s*Character: ([C\d, ]+)\.\s*$/.exec(prompt);
  const body = note ? prompt.slice(0, note.index).trim() : prompt.trim();
  const subject = body.split(/\s*Style:/)[0];
  const out = [];
  // Writing. A letter page keeps its two letters, and a picture whose bans leave letters out keeps the letters its scene names.
  // A coloring page tells its scene in outlines, everything else in shapes and color.
  const told = LINE_ART.some(has) ? 'telling everything through clean outlines' : 'telling everything through shapes and color';
  if (has('text other than the two letters')) out.push('The only marks on the page are the two letters themselves.');
  // A scene word (Q42): the quoted words are the only writing, spelled as quoted, and the rest stays wordless.
  else if (has(SCENE_WORDS_BAN)) out.push(`The only writing in the picture is ${listOf(sceneWords(subject).map((w) => `"${w}"`))}, spelled exactly so in large, plain letters.`, `The rest of the picture is wordless, ${told}.`);
  else if (has('text') || has('letters')) out.push(`The picture is wordless, ${told}.`);
  else if (WRITING.some(has)) out.push(`Apart from the letters the scene names, the picture is wordless, ${told}.`);
  // Line art for coloring pages.
  if (LINE_ART.some(has)) out.push('It is crisp black outline art on pure white, every shape left empty and white for coloring.');
  const lines = [has('jagged lines') && 'smooth', has('broken outlines') && 'unbroken and closed'].filter(Boolean);
  if (lines.length) out.push(`Every outline is ${lines.join(', ')}.`);
  if (has('tiny details')) out.push('The shapes are big and simple, large enough for a small child to color.');
  if (has('crowded scene')) out.push('The scene is roomy, with space around each thing.');
  if (has('background scenery')) out.push('The background is plain white.');
  // Quality and people.
  if (has('blurry')) out.push('Every edge is sharp and clean.');
  const person = hasPerson(subject);
  // A head-and-shoulders portrait (the Wonder voices, pass MH) shows no hands, so naming hands would only invite them in.
  const portrait = /head-and-shoulders/i.test(subject);
  if (HANDS.some(has) && person) out.push(portrait ? 'The head and shoulders look natural.' : 'Hands have five fingers, and bodies look natural.');
  if (has('photorealistic skin') && person) out.push('Skin is smooth and stylized like the rest of the illustration.');
  if (has('photorealism')) out.push('Every part of it is a drawn illustration.');
  // Maps and the sun.
  // A continent keeps its islands (National Geographic: a continent usually includes the islands associated with it), so the
  // sentence names the natural features rather than calling the land unbroken (the accuracy check's second read, pass MC).
  if (MAP_BANS.some(has)) out.push('The land shows only natural features, such as coastlines, islands, mountains, lakes and rivers.');
  // A scene after sunset keeps its sun set, where "beyond the edge" could light it as day (round five's record read, pass MM: CS660's
  // sky glows "just after sunset, the sun already down").
  if (has('sun')) out.push(/after sunset|sun already down|after the sun (?:has )?set/i.test(subject) ? 'The sun has already set below the edge of the picture, and only its glow lights the sky.' : 'The sunlight comes from beyond the edge of the picture.');
  for (const [ban, sentence] of Object.entries(ONE_PAGE)) if (has(ban) && sentence) out.push(sentence);
  // Anything else, word for word.
  const rest = bans.filter((x) => !KNOWN.has(x));
  if (rest.length) out.push(`Do not include: ${rest.join(', ')}.`);
  return { prompt: [body, ...out].join(' '), sheets: note && person ? note[1].trim() : '', note: note ? note[1].trim() : '', bans, unknown: rest, person, words: has(SCENE_WORDS_BAN) ? sceneWords(subject) : [] };
}

// Every ledger row, planned rows and tries alike, as [serial, where, scene, prompt, negative, status].
export function ledgerRows(ledger) {
  const rows = [];
  for (const line of ledger.split('\n')) {
    // A row under Images to try (pass LZ) goes in under its serial with its own status (Try), so a Leonardo session sees the
    // hoped-for version of a picture under the same serial as the planned one.
    const m = /^\| ((?:CS|[A-Z])\d+) \| (.*?) \| (.*?) \| (.*?) \| (.*?) \| (\w+) \|$/.exec(line)
      || /^\| Try ((?:CS|[A-Z])\d+) \| (.*?) \| (.*?) \| (.*?) \| (.*?) \| (\w+) \|$/.exec(line);
    if (m) { rows.push(m.slice(1)); continue; }
    // A character sheet's row has no where column (| C1 | Mike, age 4 | prompt | negative | status |); since pass MC it is listed
    // too, as a character sheet, since the sheets are painted in the same Leonardo sessions and need their bans folded as well.
    const c = /^\| (C\d+) \| (.*?) \| (.*?) \| (.*?) \| (\w+) \|$/.exec(line);
    if (c) rows.push([c[1], 'character sheet', c[2], c[3], c[4], c[5]]);
  }
  return rows;
}

// The pictures EARMARKS A6 lists, which depend on drawn letters, words or numerals and wait to be planned around things.
export function replanSerials(earmarks) {
  const at = earmarks.indexOf('A6, by course and module'); if (at < 0) return new Set();
  const end = earmarks.indexOf('\n## ', at);
  return new Set([...earmarks.slice(at, end < 0 ? undefined : end).matchAll(/\b(?:CS|S|P|D)\d+\b/g)].map((m) => m[0]));
}

// Generation day (Mikey, pass MK, October 18, 2026, for after the standards review): "I think we can create a \"character
// reference\" image and reuse that image for all future images pertaining to that particular character ... You can give each
// version of Mike a serial number like Mike - 1, Mike - 2, Mike -3 and Mike-4 ... If a scene has multiple core characters, label
// it with all appropriate reference images that would be needed.", "Let's group all of the core characters in a way that allows
// me to generate all images for one particular character before moving to the next character so I can keep my focus and not
// jump back and forth between characters.  Then, we can order the rest by grade so I can start at prek and work up." and "Can
// you identify the specific model in our spreadsheet of prompts for each image too?" In plain terms: the spreadsheet lists the
// pictures in the order he paints them, says which model and settings each takes, and names each character reference by its
// person and number. docs/LEONARDO-BRIEF.md (Generation day) has the whole plan.
//
// The cast in the order their pictures come, and each character sheet's reference name: one reference for each chapter of
// docs/CHARACTERS.md's clock the person appears in, numbered in age order. The eleven that were still to be made (Mike - 2, 3 and 5,
// Chloe - 3 and 5, Frederick - 2 and 5, Georgette - 2 and 4, Savanah - 1 and 4) are written since pass QY, C15 to C25; a name never
// changes once given.
export const CAST_ORDER = ['Mike', 'Chloe', 'Frederick', 'Georgette', 'Savanah', 'Jaxon', 'Harlow'];
export const REFERENCE_NAMES = { C1: 'Mike - 1', C2: 'Mike - 4', C12: 'Chloe - 1', C3: 'Chloe - 2', C4: 'Chloe - 4', C13: 'Frederick - 1', C5: 'Frederick - 3', C6: 'Frederick - 4', C14: 'Georgette - 1', C11: 'Georgette - 3', C7: 'Savanah - 2', C8: 'Savanah - 3', C9: 'Jaxon - 1', C10: 'Harlow - 1',
  C15: 'Mike - 2', C16: 'Mike - 3', C17: 'Mike - 5', C18: 'Chloe - 3', C19: 'Chloe - 5', C20: 'Frederick - 2', C21: 'Frederick - 5', C22: 'Georgette - 2', C23: 'Georgette - 4', C24: 'Savanah - 1', C25: 'Savanah - 4', C26: 'Savanah - 5' };
// The reference each person starts from, painted from its words alone; every other age is an edit of it (since pass QY, EARMARKS L14;
// docs/LEONARDO-BRIEF.md, The reference set). In plain terms: a grown face carries the features every other age keeps, so it is painted
// first, and the spreadsheet lists it first in its person's group whatever its number. Savanah - 5, her in her twenties (EARMARKS A21),
// came after her other four, and a number is never given twice, so hers is the one out of age order.
export const FIRST_REFERENCE = { Mike: 'C2', Chloe: 'C4', Frederick: 'C6', Georgette: 'C14', Savanah: 'C8', Jaxon: 'C9', Harlow: 'C10' };
export const personOf = (sheet) => (REFERENCE_NAMES[sheet] ? REFERENCE_NAMES[sheet].split(' - ')[0] : null);
export const referenceLabel = (sheet) => (REFERENCE_NAMES[sheet] ? `${REFERENCE_NAMES[sheet]} (${sheet})` : sheet);
// The model every picture is made with, and where it is painted. Since pass OG it is Nano Banana 3 in the Gemini app (Mikey,
// December 9, 2026: "Nano Banana 3 is available now so we will use that for our images.   Do your research on it to optimize
// our ledger submissions"; his answer to Q141, "A - I will try Gemini"; and, opening pass OG, "We don't have to trial Gemini
// before deciding on it.  I will just use it."). From pass MK to pass OF it was Nano Banana 2.1 in Leonardo (Mikey: "After I
// created the text above, I saw that there is now a Nano Banana 2.1 so that is the one I would use over Nano Banana 2"), and
// the settings column used the words of Leonardo's panel (Custom 4:3 at Medium, Style None, Prompt Enhance Off, Private Mode
// On). Since Mikey's answer to Q145 the coloring pages are painted there too (below), so one model paints the whole set, as
// the brief's rule 2 keeps it.
// In plain terms, the Gemini app has no panel of switches like Leonardo's, so a row's settings say only what is chosen there,
// in Google's own words (docs/LEONARDO-BRIEF.md, The model and its settings, gives each source): the shape, which is asked for
// in the prompt's last sentence (ratioSentence, below), as Google's prompt guide for its image models says ("Prompt for your
// desired aspect ratio (like 4:3, 1:1, or 9:16)"), and named in the settings too so the painter can check it; the size, 2K,
// the largest the model paints before upscaling (1K and 2K native, 4K and 8K upscaled, by Google's post on the model as pass
// OG's research agent and Fable read read it); how many images to ask
// for, since "You can create up to four images at once" (10 on AI Pro and Ultra); the references to upload, in the spreadsheet's
// order; and the custom style, HOUSE_STYLE, which the app builds from a few reference images ("Create your custom style.") and
// calls by its @ name ("Then @mention it using tags like @stylename or @mybrand"), in place of Leonardo's approved painting
// attached at Mid for the look. Another model or another place to paint (AI Studio, Google Flow) is an edit
// here and in the brief.
export const MODEL = 'Nano Banana 3';
export const PAINT_PLACE = 'Gemini app';
export const HOUSE_STYLE = '@wisehuman';
// The coloring pages (Mikey's answers to Q44, pass ML: "run the trial, then move them if they pass", and to Q145, pass OG, on its
// card: "Gemini too, trial first"). In plain terms: a coloring page is black outlines on white and shares no look with the
// paintings. From pass ML to pass OF the plan was Leonardo's Lucid Origin, which Relaxed Generation keeps painting once every
// token is spent, after a trial of five pages on both models; since pass OG the paintings are made in the Gemini app, which
// spends no Leonardo tokens, so at Q145 the pages are painted there too, on the same model, and Leonardo leaves the plan. The
// trial stays, now on the one model: five pages are painted first (TRIAL_PAGES, one each for pre-K 3, pre-K 4, kindergarten and
// grade 2, chosen for a round shape that must close, a page that stands in for a thing, a count, fine detail with people and
// coins, and the letters A and a), and a page passes when every outline is clean and closed and nothing extra is on the page
// (docs/LEONARDO-BRIEF.md, The coloring trial). Each approved trial page is saved as its level's custom style (COLORING_STYLES),
// in place of the Style Reference it gave each level's pages on Lucid Origin, so a level's outlines stay alike; the pages are then
// painted last, level by level, each picking its level's style. COLORING_TRIAL holds the outcome, one for the scene pages (D and
// G) and one for the letter pages (L), since a letter's exact shape is a risk of its own: 'waiting' until Mikey reports the
// trial, then 'passed' or 'failed'; a kind that fails goes back to its old place by grade, painted from its words alone with no
// coloring style, and its plan is settled with Mikey before more pages are painted. Changing one word here moves the whole
// spreadsheet.
export const COLORING_TRIAL = { pages: 'waiting', letters: 'waiting' };
export const TRIAL_PAGES = ['D40', 'D5', 'D90', 'D140', 'L1'];
// The approved trial page each level's coloring style is saved from (grade 1's style from its own first approved pages).
export const TRIAL_REFERENCE = { PK3: 'D40', PK4: 'D5', K: 'D90', 2: 'D140', L: 'L1' };
// Each level's coloring style, by its @ name in the Gemini app: one a level, since a level's line weight is its own (extra thick
// for pre-K 3 down to fine for grade 2), and one for the letter pages.
export const COLORING_STYLES = { PK3: '@coloringpk3', PK4: '@coloringpk4', K: '@coloringk', 1: '@coloring1', 2: '@coloring2', L: '@letterpages' };
export const coloringKind = (serial) => (/^L\d/.test(serial) ? 'letters' : /^[DG]\d/.test(serial) ? 'pages' : null);
// Whether a picture is a coloring page painted in the coloring set, last, with its level's style: yes until its kind's trial fails.
export const inColoringSet = (serial) => { const k = coloringKind(serial); return k ? COLORING_TRIAL[k] !== 'failed' : false; };
// The model a picture is made with, in the spreadsheet's words: since Q145 one model for every picture.
export function modelFor() { return MODEL; }
// A coloring page's level for its coloring style: its lesson's grade or its place in Let's Color, and L for a letter page.
const pageLevel = (serial, page) => (/^L\d/.test(serial) ? 'L' : levelOf(serial, page));
const RATIOS = [[1, 1], [2, 3], [3, 2], [3, 4], [4, 3], [4, 5], [5, 4], [9, 16], [16, 9], [21, 9]];
const nearestRatio = (w, h) => RATIOS.reduce((best, r) => (Math.abs(Math.log(r[0] / r[1] / (w / h))) < Math.abs(Math.log(best[0] / best[1] / (w / h))) ? r : best)).join(':');
// The shape a picture is painted at: a character reference 3:2, wide enough for a front and a side view; a Wonder portrait and
// a coloring page square; a map the ratio nearest its own box in MAPS; and every story and lesson painting 4:3, the shape the
// story and lesson pages show it at, cropped to fill, so a 16:9 painting would lose a quarter of its width there.
export function ratioFor(serial, box = null) {
  if (/^C\d/.test(serial)) return '3:2';
  if (/^[UDLG]\d/.test(serial)) return '1:1';
  if (/^M\d/.test(serial)) { const [w, h] = box ? [box[2] - box[0], box[3] - box[1]] : [1, 1]; return nearestRatio(w, h); }
  return '4:3';
}
// The prompt's last sentence, which asks for that shape in words, as Google's guide says to ("Prompt for your desired aspect
// ratio (like 4:3, 1:1, or 9:16)"): "The image is 4:3, in landscape." or "The image is square, 1:1."
export const ratioSentence = (ratio) => { const [w, h] = ratio.split(':').map(Number); return w === h ? 'The image is square, 1:1.' : `The image is ${ratio}, in ${w > h ? 'landscape' : 'portrait'}.`; };
// The prompt's first sentence where a picture uploads character references: it names the person each one shows, in the order
// they are uploaded, as Google's prompt guide for its image models asks ("Upload clear reference images, and assign a distinct name to each
// character or object in your prompt.") and as EARMARKS L14 planned for Leonardo, and asks that each person keep what rule 4
// of the brief keeps (face, eye color, skin tone, hair color and build). No picture uploads two references of one person, so a
// first name is distinct. A Wonder portrait's prompt already opens on its sheet ("Using the attached character sheet ..."), so
// it takes none; nor does a person's other ages, whose prompts open "Using the attached reference image, show the same man as ..."
// (since pass QY), since the sentence would keep the hair and the build the edit changes; and a picture with no reference takes none.
export function referenceSentence(serial, refs = []) {
  if (!refs.length || /^[UC]\d/.test(serial)) return '';
  const names = refs.map((s) => personOf(s) || s);
  return names.length === 1
    ? `The attached reference image shows ${names[0]}, who keeps the face, eye color, skin tone, hair color and build shown there.`
    : `The attached reference images show, in order, ${listOf(names)}, each keeping the face, eye color, skin tone, hair color and build shown in their own image.`;
}
// A row's settings, by kind of picture, in the words of the place it is painted (the long comment above MODEL says why).
export function settingsFor(serial, refs = [], box = null, page = '') {
  // A coloring page in the coloring set (Q44, Q145): square, 4 images, its level's coloring style, saved from the level's
  // approved trial page, so the outlines of a level stay alike.
  if (inColoringSet(serial)) {
    const level = pageLevel(serial, page); const ref = TRIAL_REFERENCE[level];
    const from = ref ? `saved from the approved ${ref}` : `saved from ${level === '1' ? "grade 1's" : 'its level\'s'} first approved pages`;
    return `${PAINT_PLACE}, 1:1 (asked in the prompt), 2K, 4 images; the custom style ${COLORING_STYLES[level]}, ${from}, so the outlines of a level stay alike`;
  }
  // Everything else: the shape (asked in the prompt), 2K, how many images, then what to upload and the style.
  const at = `${PAINT_PLACE}, ${ratioFor(serial, box)} (asked in the prompt), 2K`;
  if (/^C\d/.test(serial)) return refs.length
    ? `${at}, 4 images; upload ${referenceLabel(refs[0])}, this person's first reference, once it is approved, so the person keeps one face, and pick the custom style ${HOUSE_STYLE} once it is saved`
    : `${at}, 4 images; this person's first reference, painted from its words alone before their other ages; once every person's first is approved, save them as the custom style ${HOUSE_STYLE} and pick it for the other ages, so all seven share one look`;
  if (/^U\d/.test(serial)) return `${at}, 2 images, no custom style, since the house style would pull a flat portrait back to 3D; upload the person's reference, and once one portrait passes, that portrait too for the other three`;
  if (/^[DLG]\d/.test(serial)) return `${at}, 4 images, no custom style, since its kind's coloring trial failed`;
  if (/^M\d/.test(serial)) { const [w, h] = box ? [box[2] - box[0], box[3] - box[1]] : [1, 1]; return `${at}, 2 images, cropped to the map's own box (${w} by ${h} in MAPS) before its hit areas are traced`; }
  const style = `the custom style ${HOUSE_STYLE} for the look`;
  return refs.length ? `${at}, 2 images; upload ${refs.length > 1 ? 'the references in the order listed' : 'the reference'}, and pick ${style}` : `${at}, 2 images; pick ${style}`;
}
// A picture's grade, from where it goes: a lesson or its coloring page (lesson-<module>), a module's story, or a course's long
// story; null for a Let's Color drawing or letter page, a map, the star and the Wonder portraits.
export function gradeOfWhere(where) {
  const id = String(where).replace(/^lesson-/, ''); const m = MODULES.find((x) => x.id === id);
  const c = m ? getCourse(m.courseId) : getCourse(id); return c ? c.grade : null;
}
// The order Mikey paints in: each person's references, then the pictures with that person alone, person by person in
// CAST_ORDER; then the pictures with two or more of the cast; then everything else by grade from pre-K 3 up; last, what has
// no grade (the Let's Color drawing and letter pages, the maps, the star). Within a group, by grade and then ledger order.
// Since pass ML (Q44) the coloring pages come after everything else, level by level from pre-K 3 to grade 2 and then the letter
// pages (first so Relaxed Generation could cover them on Lucid Origin, and since Q145, pass OG, so each level's coloring style
// is picked once for all its pages); and the group of pictures with no grade is named for what is left in it.
export const COLORING_LEVEL_ORDER = ['PK3', 'PK4', 'K', '1', '2', 'L'];
export function coloringGroupName(build = 1) {
  // Since pass NJ by build: the letter pages are build 1's, so build 2's group names the coloring pages alone.
  const kinds = Object.keys(COLORING_TRIAL).filter((k) => COLORING_TRIAL[k] !== 'failed' && (build === 1 || k === 'pages'));
  const what = kinds.length === 2 ? 'Coloring and letter pages' : kinds[0] === 'letters' ? 'Letter pages' : 'Coloring pages';
  return `${what}, painted last, level by level in each level's coloring style${kinds.some((k) => COLORING_TRIAL[k] === 'waiting') ? ' once the trial passes' : ''} (Q44, Q145)`;
}
export function noGradeGroupName(build = 2) {
  // Since pass NJ by build: build 1's holds the Let's Color drawing pages, the letter pages and the star only if their trial fails
  // (until then they are painted in the coloring set, last), and build 2's the maps. The Wonder portraits sit in their persons' groups,
  // so no group of what has no grade names them (round one's code read).
  const pages = COLORING_TRIAL.pages === 'failed'; const letters = COLORING_TRIAL.letters === 'failed';
  const left = build === 1 ? [pages && "Let's Color drawing pages", letters && 'letter pages', pages && 'the star'] : ['maps'];
  const list = left.filter(Boolean);
  return list.length === 0 ? 'No grade' : list.length === 1 ? `No grade: ${list[0]}` : `No grade: ${listOf(list)}`;
}
// Since pass NJ the spreadsheet comes in two builds (Mikey, opening pass NJ: "When we get all the way through 1st grade, I want to start
// work on the illustrations from Leonardo (stories, coloring pages, lessons etc) and Sound from Eleven Labs for everything spanning
// prek3 to 1st." ... "So maybe we need to reorganize the ledgers containing the illustrations/sounds to reflect these changes so that I
// can prioritize the early learning designs/sounds and access them easily.  We can still develop the core characters reference images
// (including Savanah with her two kids Jaxon and Harlow) in these beginning image builds too (just to ensure we can have proper
// reference images for later)." ... "Just the reference image for older versions is adequate for now so I can feed it back into
// Leonardo when I need to later."). In plain terms: build 1 is everything pre-K 3 to grade 1 shows, painted first so young learners can
// try the app, and it opens with every character reference of all seven people at every age, the older ones too, so the young and
// old looks are made in one sitting and one style; build 2, grade 2 and up, is painted after those grades' review, as planned before.
// Inside each build the order is his of pass MK: the coloring trial first while it waits (build 1), each person's references and then
// the pictures with that person alone, person by person; the pictures with two or more of the cast; the rest by grade; what has no
// grade; and the coloring pages in the coloring set last. A row's build: a character sheet or a Wonder portrait, 1 (the voices speak from
// pre-K 3 up); a map, 2 (the map games start at grade 3); a lesson's, a story's or a long story's, its course's grade; and every Let's
// Color drawing page, letter page and the star, 1, since a page opens for each lesson passed (coloringUnlocked) and pre-K 3 and pre-K 4
// hold more lessons than Let's Color has pages, so a child opens every one before grade 2 (round one's code read: the last four drawing
// pages, at grade 2's style level, had gone to build 2; the ledger test reads the pages against the lessons). docs/LEONARDO-PROMPTS.csv holds
// both builds, numbered through, and docs/LEONARDO-PROMPTS-EARLY.csv build 1 alone, with the same numbers (--build 1).
export const EARLY_GRADES = ['PK3', 'PK4', 'K', '1'];
export const BUILDS = { 1: 'Build 1: pre-K 3 to grade 1, with every character reference', 2: 'Build 2: grade 2 and up' };
export function buildOf(r) {
  if (/^[CU]\d/.test(r.serial)) return 1;
  if (/^M\d/.test(r.serial)) return 2;
  if (r.grade) return EARLY_GRADES.includes(String(r.grade)) ? 1 : 2;
  return 1;   // a Let's Color drawing page, a letter page or the star: every one opens before grade 2
}
export function generationOrder(rows) {
  const people = (r) => [...new Set(r.refs.map(personOf).filter(Boolean))];
  const gradeAt = (r) => { const i = GRADES.indexOf(String(r.grade)); return i < 0 ? GRADES.length : i; };
  // A story's pictures stand together (pass QY). In plain terms: a story's first pictures and its later ones were written into the
  // ledger in different passes, hundreds of rows apart, and its children keep their clothes only when its pictures are painted in one
  // chat (docs/LEONARDO-BRIEF.md, How to keep them consistent, step 6), so every story picture takes the place of its story's first.
  const firstAt = new Map(); const storyKey = (r) => (/^C?S\d/.test(r.serial) ? `${r.serial.replace(/\d+/, '')} ${r.where}` : r.serial);
  for (const r of rows) if (!firstAt.has(storyKey(r)) || r.at < firstAt.get(storyKey(r))) firstAt.set(storyKey(r), r.at);
  const keyed = rows.map((r) => {
    const build = buildOf(r);
    if (inColoringSet(r.serial)) return { r, build, g: 2 * CAST_ORDER.length + 3, sub: COLORING_LEVEL_ORDER.indexOf(pageLevel(r.serial, r.where)), group: coloringGroupName(build) };
    const self = /^C\d/.test(r.serial) ? personOf(r.serial) : null; const who = people(r);
    if (self) return { r, build, g: 2 * CAST_ORDER.indexOf(self), sub: FIRST_REFERENCE[self] === r.serial ? 0 : Number(REFERENCE_NAMES[r.serial].split(' - ')[1]), group: `${self}: references` };
    if (who.length === 1) return { r, build, g: 2 * CAST_ORDER.indexOf(who[0]) + 1, sub: gradeAt(r), group: who[0] };
    if (who.length > 1) return { r, build, g: 2 * CAST_ORDER.length, sub: gradeAt(r), group: 'Two or more of the cast' };
    return { r, build, g: 2 * CAST_ORDER.length + (r.grade ? 1 : 2), sub: gradeAt(r), group: r.grade ? gradeLabel(r.grade) : noGradeGroupName(build) };
  });
  return keyed.sort((a, b) => a.build - b.build || a.g - b.g || a.sub - b.sub || firstAt.get(storyKey(a.r)) - firstAt.get(storyKey(b.r)) || a.r.at - b.r.at);
}

// The trial's rows (Q44, Q145): each of TRIAL_PAGES whose kind is still waiting, once, in the order the pages are listed, painted
// from its words alone and judged before any other coloring page; once approved, each is saved as its level's coloring style.
export const TRIAL_GROUP = `Coloring trial (Q44, Q145): five pages on ${MODEL}, painted first and judged, each then saved as its level's coloring style`;
export function trialRows(rows) {
  return TRIAL_PAGES.filter((s) => COLORING_TRIAL[coloringKind(s)] === 'waiting').flatMap((s) => {
    const r = rows.find((x) => x.serial === s); if (!r) return [];
    const style = COLORING_STYLES[pageLevel(s, r.where)];
    return [{ r, group: TRIAL_GROUP, model: MODEL, settings: `${PAINT_PLACE}, 1:1 (asked in the prompt), 2K, 4 images, no custom style; no reference, so the page is judged on its words alone, and once approved it is saved as the custom style ${style}`, status: 'Trial' }];
  });
}
// The spreadsheet as text, the header and one line per ledger row in generationOrder, after the trial's rows (the ledger test
// compares the file with it). Since pass OG a row's prompt is its folded prompt with the reference sentence before it, where
// the row uploads references, and the shape sentence after it (referenceSentence and ratioSentence, above).
export function csvText(ledger, earmarks = '', { build = null } = {}) {
  const cell = (t) => '"' + String(t).replace(/"/g, '""') + '"';
  const replan = replanSerials(earmarks);
  const boxOf = (serial) => { const m = Object.values(MAPS).find((x) => x.art === serial); return m ? m.box : null; };
  const rows = ledgerRows(ledger).map(([serial, where, scene, prompt, negative, status], at) => {
    const f = foldPrompt(prompt, negative); const refs = (f.sheets || '').split(/[,\s]+/).filter(Boolean);
    const asked = [referenceSentence(serial, refs), f.prompt, ratioSentence(ratioFor(serial, boxOf(serial)))].filter(Boolean).join(' ');
    return { serial, where, scene, prompt: asked, negative, refs, at, grade: gradeOfWhere(where), status: replan.has(serial) && status === 'Needed' ? 'Re-plan first (A6)' : status };
  });
  const out = [['order', 'build', 'group', 'serial', 'reference name', 'where', 'grade', 'scene', 'model', 'settings', 'references to attach', 'prompt (bans folded in)', 'bans (already in the prompt)', 'status'].map(cell).join(',')];
  // The coloring trial (Q44, Q145) comes first, while its outcome is waiting: each trial page once, with no reference and no
  // coloring style, so it is judged on its words alone. Its pages are not listed again later.
  const trial = trialRows(rows);
  const later = generationOrder(rows.filter((r) => !trial.some((t) => t.r === r)));
  // The trial's rows open build 1; a row's number is the same in the whole spreadsheet and in its build's own file.
  [...trial.map((t) => ({ ...t, build: 1 })), ...later].forEach(({ r, build: inBuild, group, model, settings, status }, k) => {
    if (build !== null && inBuild !== build) return;
    out.push([k + 1, BUILDS[inBuild], group, r.serial, REFERENCE_NAMES[r.serial] || '', r.where, r.grade ? gradeLabel(r.grade) : '', r.scene, model || modelFor(r.serial), settings || settingsFor(r.serial, r.refs, boxOf(r.serial), r.where), r.refs.map(referenceLabel).join(', '), r.prompt, r.negative, status || r.status].map(cell).join(','));
  });
  return out.join('\n');
}

// The spreadsheet, when run on its own (the name check works from a folder with a space in its path, as iCloud Drive's has).
// Run: node tools/prompts-csv.mjs > docs/LEONARDO-PROMPTS.csv (both builds) and node tools/prompts-csv.mjs --build 1 > docs/LEONARDO-PROMPTS-EARLY.csv.
if (process.argv[1] && process.argv[1].endsWith('prompts-csv.mjs')) {
  const at = process.argv.indexOf('--build'); const build = at > 0 ? Number(process.argv[at + 1]) : null;
  if (build !== null && !BUILDS[build]) { console.error('--build takes 1 or 2'); process.exit(2); }
  console.log(csvText(readFileSync('docs/ART-REQUESTS.md', 'utf8'), readFileSync('docs/EARMARKS.md', 'utf8'), { build }));
}
